# Especificação funcional detalhada — Moku + Tsunagu

**Estado:** especificação de produto baseada nos requisitos já registrados e nas clarificações mais recentes do usuário.  
**Objetivo:** explicar cada funcionalidade como algo que possa ser entendido, revisado e implementado sem depender de interpretações de títulos genéricos.  
**Regra:** esta especificação detalha finalidade e comportamento. Para revisão completa sem agrupamento por categoria, a referência principal é [USER_APPROVED_COMPLETE_FEATURE_LIST.md](USER_APPROVED_COMPLETE_FEATURE_LIST.md), com 217 funcionalidades numeradas individualmente.

---

## 0. Decisões e pontos que não podem ser presumidos

**Base de comportamento:** para saber o que já é nativo e não deve ser reconstruído, consultar [MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md). O plano de trabalho está em [MOKU_TSUNAGU_BATCH_ROADMAP.md](MOKU_TSUNAGU_BATCH_ROADMAP.md). A especificação descreve o resultado desejado, não declara que todos os itens sejam trabalho novo.


1. **AniList/MyAnimeList — não desenvolver recursos novos, mas preservar o upstream.** Não criar novas telas, contas, login, tracking, sincronização de status, score ou estatísticas externas. Não remover, desativar, substituir ou alterar os enriquecimentos de metadados e integrações que já vierem no upstream (incluindo descrições, gêneros, tags, relações/alternativas e provedores como AniList/MangaBaka). A atividade/estatística própria do Moku continua calculada pelos registros locais.
2. **Discord Rich Presence permanece desejado.** É a integração externa aprovada nesta área.
3. **A aba chamada Downloads não deve ser tratada como uma ferramenta comum para baixar capítulos para leitura offline.** O uso pretendido pelo usuário é preparar capítulos/páginas para processamento, principalmente upscale e tradução. A experiência deve ser concebida como uma área de Preparação/Processamento, ainda que algum componente interno ou legado tenha o nome Downloads.
4. **Não executar verificações ou polling agressivo de downloads.** O usuário relatou a lembrança de que o Moku talvez verificasse downloads repetidamente; isso ainda não está confirmado como diagnóstico histórico. Mesmo assim, a arquitetura nova deve evitar ciclos contínuos de consulta, tarefas recorrentes sem necessidade e consumo de recursos em repouso.
5. **A aquisição de páginas para processar não equivale a baixar um capítulo para a biblioteca offline.** Quando uma tarefa de preparação precisar buscar imagens da Source, isso deve ocorrer como etapa explícita do processamento, com armazenamento temporário/cacheado conforme necessário, sem criar silenciosamente uma cópia offline tradicional.
6. **Sync entre instalações ainda precisa de definição/aprovação funcional explícita.** O termo é explicado na seção 15. Não tratar a existência de código Sync V1 nem menções técnicas a Sync V2 como prova de que o usuário quer a função ativa.
7. **A prévia flutuante deve ser preservada, mas não redesenhada por iniciativa própria.** A função geral está descrita na seção 17; gatilho, conteúdo exato e comportamento visual devem ser confirmados pelo inventário do código existente antes de alterações.
8. O produto é para Windows x64 e deve ser distribuído como instalador Setup .exe. Não criar edição portátil ZIP, AppImage, pacote Linux ou macOS.
9. A interface do aplicativo pode ser PT-BR ou inglês. Isso é diferente do idioma das obras e das variantes PT-BR/EN/ALL das Sources.
10. Nunca apagar, mesclar, substituir, migrar ou desinstalar dados automaticamente. Ações destrutivas ou que alterem a identidade de uma obra exigem ação explícita e feedback compreensível.

## 1. Identidade do produto e princípios

### 1.1 Identidade do produto
**O que é:** a definição do tipo de aplicativo que o Moku deve ser, para quem serve e quais conteúdos e tarefas constituem sua experiência principal. Não é uma função de tela nem uma decisão sobre logotipo.

**Comportamento esperado:**
- Aplicativo desktop pessoal para Windows x64, com Moku como interface e Tsunagu como serviço/backend.
- Instalação por Setup .exe.
- Experiência principal voltada a manga, manhwa, HQs e comics. Novels continuam suportadas quando houver Source compatível, especialmente em português.
- Anime não faz parte da navegação principal. A interface não deve usar “Episodes/Episódios” como se o produto fosse um gerenciador de anime.
- O aplicativo não deve ocultar obras por gênero, conteúdo adulto, Source ou uma classificação de conteúdo. Não reintroduzir modos Strict/Moderate/Unrestricted nem uma aba Content.
- Não presumir que o usuário queira baixar capítulos inteiros para leitura offline; o foco da área de preparação é o processamento de páginas.

### 1.2 Princípios de experiência
**O que é:** regras de qualidade que todas as telas e operações precisam respeitar.

**Comportamento esperado:**
- Interface responsiva, fluida e consistente; não bloquear a navegação à espera de tarefas secundárias.
- Mostrar primeiro os dados já disponíveis e completar inventários, capas e metadados progressivamente.
- Manter hierarquia visual clara, alinhamento, legibilidade, estados de carregamento, vazio, erro e nova tentativa.
- Funcionar em diferentes tamanhos de janela e níveis de zoom, com mouse e teclado.
- Evitar chamadas remotas repetidas sem necessidade, recargas de tela e trabalho de fundo que concorra com a leitura.
- Preservar identidade, progresso e dados da obra através de todas as áreas.
- A interface pode ter uma direção visual premium e refinada, mas não se deve inventar redesign ou mudar comportamentos já aprovados sem revisão.

### 1.3 Identidade do produto versus identidade de uma Source
São conceitos diferentes:
- **Identidade do produto:** o que é o Moku, seu público, foco, visual e princípios.
- **Identidade da Source/obra:** qual repositório, extensão, Source, idioma/variante e obra externa originaram determinado item. Essa identidade técnica precisa acompanhar a obra para que PT-BR não seja confundido com EN e fontes distintas não sejam misturadas.

## 2. Idiomas, Sources, extensões e repositórios

### 2.1 Idioma da interface
**O que é:** idioma dos menus, botões, mensagens e configurações do próprio Moku.

**Comportamento esperado:** oferecer português brasileiro e inglês. Alterar esse idioma não deve alterar o idioma das obras, mudar Sources escolhidas nem converter uma variante em outra.

### 2.2 Seleção central de idiomas para configurações de extensões

**O que é:** uma seleção de vários idiomas de conteúdo, disponível na aba Extensions, que permite aplicar em massa a mesma escolha às configurações nativas de idioma das extensões compatíveis. Ela não é o idioma da interface, nem um filtro global de busca/navegação.

**Comportamento esperado:**

- PT-BR e EN devem estar disponíveis como idiomas de primeira classe; outros idiomas podem ser selecionados quando forem efetivamente oferecidos pelas extensões/Sources.
- Permitir selecionar e desmarcar vários idiomas e persistir a seleção após reiniciar o Moku.
- Aplicar a seleção a todas as extensões/Sources instaladas que exponham controles nativos compatíveis com múltiplos valores (multi-select ou toggles independentes), usando os códigos/opções reais de cada extensão.
- Ao instalar ou atualizar uma extensão, detectar se ela oferece um controle compatível e aplicar a seleção central sem modificar credenciais nem configurações não relacionadas a idioma.
- Se o controle aceitar somente um idioma, não existir ou não reconhecer um dos valores selecionados, não inventar parâmetros, não forçar um valor e não sobrescrever silenciosamente a configuração. Mostrar que a extensão não oferece suporte à seleção múltipla.
- A engrenagem individual continua disponível para as demais opções nativas da extensão. A seleção central altera somente os campos de idioma compatíveis.
- A seleção central não oculta, prioriza ou troca Sources/variantes; não restringe o filtro Language=ALL e não muda a identidade/progresso de uma obra.
- Não confundir idioma de conteúdo com o idioma da interface do Moku.

### 2.3 Idioma/variante do catálogo de extensões

**O que é:** o idioma declarado para cada entrada de extensão no catálogo do repositório (por exemplo ALL, EN, PT-BR). É o metadado da extensão publicada, não o idioma da interface nem, necessariamente, o idioma de todo conteúdo que ela pode retornar.

**O que o código atual comprova:**
- A tela `Extensions.svelte` inicia com `langFilter=null`, consulta o catálogo sem parâmetro `lang` e apresenta o estado “All”. Nesse filtro, ausência de idioma significa consulta sem restrição de idioma, não uma seleção vazia.
- O SQL `QueryExtensions` filtra pelo campo `extensions.lang` quando recebe um valor e exclui registros cujo `package_name` contém `#`; o catálogo mostra as entradas base de extensão, não as Sources adicionais descobertas dentro delas.
- Logo, o filtro de idioma do catálogo e os toggles de Sources adicionais descritos abaixo são mecanismos diferentes.

**Relato do usuário a reproduzir no fluxo real no Lote 1.5:** a escolha de variante ALL/EN/PT-BR influencia quais entradas de extensão/Sources aparecem ou carregam para pesquisa/navegação. O usuário também relatou que, sem escolher uma variante, não vê/carrega as extensões esperadas. Esse relato ainda precisa ser reproduzido na tela/caminho exato antes de mudar a semântica do filtro do catálogo, pois o caminho atual acima usa `null = All`.

**Contrato:** preservar os códigos reais publicados e normalizar apenas equivalentes (`pt_BR`/ `pt-BR`); não tratar ALL como agregador universal, sinônimo de EN ou fallback automático. Ao pesquisar/abrir uma obra, preservar repositório, package, Source ID/runtime ID e identidade até Biblioteca, ficha, capítulos, leitor, progresso e retomada. Quando o usuário escolhe um filtro específico, a variante correspondente deve ser a variante principal do grupo de extensão (inclusive package usado pelo card para abrir biblioteca/configurações e instalar/remover); a preferência legada `preferredExtensionLang` só é fallback quando o filtro está em All. Comparações de códigos equivalentes devem ser normalizadas.

#### Sources adicionais por idioma oferecidas por uma extensão

Uma extensão instalada pode expor várias entradas nativas em `ExtensionSources`: a Source principal e Sources adicionais identificadas por package names como `package#sourceId`. O backend mantém essas linhas separadas por Source ID e idioma. As Sources adicionais são criadas com `enabled=false` e começam ocultas da navegação; a tela `ExtensionSettingsPanel.svelte` apresenta um switch “browse language” para habilitar/desabilitar cada Source adicional. A tradução existente do hint diz: “Switch on the languages you want to browse. Titles you already have work either way.” O resolver `ListInstalledExtensions` lista somente linhas `installed=true AND enabled=true`. A desativação oculta aquela Source de novas navegações; não deve apagar nem invalidar títulos já salvos nela.

Isso é um controle de disponibilidade de Sources individuais dentro da extensão. Não é o filtro do catálogo, não é uma preferência de idioma de conteúdo e não é a seleção central do Lote 3. Manter o package e Source ID de cada linha, sem colapsar as Sources por idioma ou nome.

### 2.4 Configurações nativas de idioma do conteúdo

Uma extensão/Sources pode expor, por meio de suas configurações nativas, opções como lista, multi-seleção ou toggles para definir quais idiomas de conteúdo retornar. O usuário confirmou o caso de uma extensão cuja variante publicada é ALL poder ser configurada para entregar conteúdo PT-BR, EN ou ambos. A variante da extensão permanece ALL; os valores selecionados são opções internas de conteúdo. Só mostrar/aplicar valores realmente declarados pelo schema nativo.

A seleção central que aplica uma lista múltipla de idiomas aos controles nativos compatíveis continua alocada ao Lote 3. Ela não substitui o filtro do catálogo, não habilita automaticamente Sources adicionais e não troca a identidade da Source.

### 2.5 Idioma individual de variante/scan de capítulo

Este é um quarto dado, independente da variante da extensão, da Source adicional habilitada e das configurações de conteúdo. Exibir/ordenar idioma por scan somente quando a extensão/backend fornecer metadado individual confiável. O contrato atual `CHAPTER_FIELDS` e o tipo frontend `Chapter` não expõem `lang`; não copiar `Source.lang=ALL` para todos os scans nem inferir pelo scanlator ou título. O expansor mantém o mecanismo nativo Moku 0.17 e permanece restrito à extensão/Source selecionada, sem agregar variantes de outras Sources.

### 2.6 Catálogo de extensões e Sources
**O que é:** a área para descobrir quais fontes de conteúdo existem e quais estão instaladas.

**Comportamento esperado:**
- Pesquisar o catálogo e filtrar extensões por idioma, tipo e estado.
- Mostrar nome, ícone, repositório de origem, idioma/variante, versão, estado instalado/habilitado e atualização disponível.
- Diferenciar instaladas, disponíveis e com atualização.
- Exibir rapidamente as extensões instaladas, sem aguardar a contagem de obras salvas de todas elas.
- Quando a tela tiver contagens de obras por Source, carregar essas contagens em segundo plano e sem travar a listagem.

### 2.7 Gerenciamento de extensões e repositórios
**O que é:** instalar e manter as extensões que conectam o Moku a sites e catálogos de leitura.

**Comportamento esperado:**
- Instalar, atualizar, habilitar, desabilitar e remover uma extensão mediante ação explícita.
- Importar arquivo/sideload quando o runtime suportar.
- Tentar novamente operações que falharam e mostrar a etapa e o motivo do erro.
- Adicionar URL de repositório, sincronizar seu catálogo, atualizar, arquivar e reativar repositórios.
- Mostrar claramente de qual repositório veio cada extensão.
- Permitir coexistência de extensões com o mesmo nome ou package name quando vierem de repositórios diferentes.
- Isolar binário, configuração, cookies, cache, Sources e estado de instalação por identidade de repositório. Não assumir que nomes iguais significam a mesma extensão.
- Não remover uma extensão automaticamente por falha de saúde; avisar sobre obras salvas e deixar a decisão para o usuário.

### 2.8 Configurações individuais e credenciais
**O que é:** painel que apresenta as opções nativas de cada extensão ou Source.

**Comportamento esperado:**
- Renderizar os tipos de configuração que a extensão realmente expõe: alternância, lista, seleção múltipla e texto.
- Permitir editar, salvar e restaurar padrões quando suportado.
- Detectar sinais de que uma Source exige login, e-mail, usuário, senha, token, API key, secret ou cookie.
- Distinguir uma exigência confirmada de uma suspeita de que há configuração pendente.
- Mascarar segredos, não revelar o valor salvo ao reabrir o campo e nunca incluir credenciais em logs ou diagnósticos.
- Se uma extensão possuir várias Sources, identificar a Source antes de apresentar as configurações correspondentes.

### 2.9 Saúde das extensões
**O que é:** um diagnóstico que testa se as Sources estão respondendo, sem confundir uma falha de teste com prova de que a extensão inteira está quebrada.

**Comportamento esperado:**
- Teste individual ou em lote, com concorrência limitada e possibilidade de cancelar.
- Registrar horário, estado, resposta e erro sanitizado.
- Distinguir operação normal, desafio Cloudflare, Source removida/não encontrada, serviço temporariamente indisponível, rate limit, rede/timeout, erro de parsing e erro interno.
- Diferenciar resposta vazia de falha.
- Não desinstalar, desabilitar nem apagar obras por causa do resultado do health check.
- O teste não deve afirmar que a leitura de capítulos funciona só porque Popular ou Latest respondeu.

### 2.10 FlareSolverr
**O que é:** serviço auxiliar para lidar com desafios anti-bot de algumas páginas, quando a Source realmente exige isso.

**Comportamento esperado:**
- Tentar a requisição normal primeiro; recorrer ao FlareSolverr apenas quando houver indício de desafio compatível.
- O serviço gerenciado pelo Moku pode ficar pronto enquanto o aplicativo está aberto, mas deve permanecer ocioso sem requisições.
- Não manter navegador/Chrome aberto continuamente.
- Distinguir serviço ausente, inicialização falha, porta ocupada, serviço externo saudável e desafio não resolvido.
- Nunca encerrar um processo externo que não tenha sido iniciado e controlado pelo próprio Moku.

### 2.9 Login isolado por Source
**O que é:** permitir autenticação interativa em uma Source sem compartilhar cookies e sessões indiscriminadamente.

**Comportamento esperado:** abrir uma WebView apenas quando necessária, isolar sessão por extensão/domínio, pedir consentimento, não registrar credenciais e fechar a janela após a autenticação. Depois do login, as requisições comuns devem seguir pelo fluxo normal do backend, sem manter um navegador permanente.

### 2.10 Identidade e proveniência da obra
**O que é:** registrar com precisão de onde cada obra veio.

**Comportamento esperado:**
- Identidade suficiente para diferenciar repositório, extensão, Source/variante e identificador externo da obra.
- Não usar somente título, nome da extensão, package name ou Source ID isolado como prova de identidade.
- Preservar a origem mesmo se uma extensão for removida ou ficar indisponível.
- Se não houver evidência suficiente, mostrar origem desconhecida/não associada em vez de adivinhar.
- Permitir associação posterior somente com correspondência única verificável e confirmação explícita.
- A obra continua na Biblioteca mesmo quando a extensão de origem não existe mais.

### 2.11 Acervo de uma extensão/Source
**O que é:** uma visualização das obras já salvas provenientes de uma determinada extensão ou Source.

**Comportamento esperado:** abrir o acervo diretamente, pesquisar títulos localmente, filtrar estados, mostrar contagens e permitir abrir a obra ou iniciar uma migração. A tela também deve preservar referências a Sources removidas. Conteúdo local importado por arquivo/pasta deve ser identificado como local, e não como extensão remota.

## 3. Pesquisa e descoberta

### 3.1 Pesquisa Global
**O que é:** pesquisar um título em várias Sources ao mesmo tempo, sem obrigar o usuário a escolher uma extensão antes.

**Comportamento esperado:**
- Disparar a consulta para as Sources participantes e apresentar resultados em trilhos horizontais separados por Source.
- Identificar cada trilho por nome, ícone, idioma e quantidade de resultados quando disponível.
- Permitir escolher quais Sources participam da Pesquisa Global. Essa seleção é independente das Sources escolhidas para Popular.
- Permitir ordenar/priorizar Sources manualmente; não deixar a ordem visual depender apenas de qual servidor respondeu mais rápido.
- Mostrar resultados assim que cada Source responder. Uma fonte lenta, vazia ou com erro não deve bloquear as demais.
- Manter resultados de Sources diferentes separados. Não eliminar uma versão EN porque existe uma PT-BR com título parecido.
- Ordenar resultados por relevância e título normalizado, reconhecendo aliases e títulos alternativos sem perder a origem.
- Mostrar total de capítulos por obra/Source quando a informação for confiável; mostrar lacunas somente quando houver evidência. Não inventar zero.
- Enriquecimento de metadados deve ser cacheado, limitado e cancelável; resultados principais aparecem antes.
- Ao abrir uma ficha e retornar, restaurar termo, filtros, Sources, resultados já carregados e posição exata de scroll.
- Manter histórico global de pesquisas com reutilização, remoção individual e limpeza.
- Oferecer Quick Add com escolha explícita de pasta/destino e indicação se a obra já está salva.

### 3.2 Busca de capas em várias Sources
**O que é:** uma busca específica para encontrar capas alternativas para uma obra, aproveitando Sources habilitadas, em vez de depender somente da capa retornada pela fonte atual.

**Comportamento esperado:**
- Pesquisar candidatos por título, alias e metadados conhecidos em Sources globais habilitadas.
- Mostrar de qual Source veio cada candidato e permitir comparar as imagens antes de selecionar.
- A seleção é uma substituição visual da capa da obra atual; não muda sua Source, idioma, capítulos ou identidade.
- A busca não deve modificar a capa até o usuário escolher um resultado.
- Se a busca falhar ou não encontrar opção melhor, manter a capa atual.
- A capa selecionada deve ser reutilizada na ficha, Biblioteca, Home/Hero e Recent Activity.

### 3.3 Navegação por Source
**O que é:** explorar uma extensão individualmente, usando os modos que ela oferece.

**Comportamento esperado:**
- Apresentar Popular, Recentes/Latest Updates e Search quando forem suportados pela Source.
- Exibir os filtros nativos da extensão, mesmo que sejam campos complexos ou agrupados.
- Permitir paginação/infinite scroll perto do fim, cancelando consultas antigas quando o usuário muda de Source ou termo.
- Não apagar os resultados já carregados por causa de uma falha em página seguinte; oferecer retry.
- Permitir ocultar obras já salvas e adicionar uma nova obra pelo Quick Add.
- Guardar histórico de pesquisas recente independente do histórico global e das pesquisas salvas.

### 3.4 Pesquisas salvas por Source
**O que é:** guardar um conjunto de termo e filtros de uma Source para reutilizá-lo depois.

**Comportamento esperado:** salvar com nome, aplicar novamente, renomear e excluir. A entrada deve conter somente filtros que a Source realmente suporta. O histórico recente é separado: histórico registra o que foi pesquisado; pesquisas salvas são atalhos que o usuário decidiu manter.

### 3.5 Tags e gêneros
**O que é:** descobrir obras por gêneros/tags, combinando mais de um critério.

**Comportamento esperado:**
- Modo **AND** exige que a obra corresponda a todas as tags selecionadas.
- Modo **OR** aceita qualquer uma das tags.
- Respeitar filtros nativos sempre que existirem.
- Quando a Source não oferecer filtros nativos, usar fallback de metadados/texto com indicação de resultados não verificados.
- Normalizar sinônimos/aliases somente quando houver relação verificável.
- A mesma combinação deve continuar valendo nas páginas seguintes e nos resultados da Biblioteca.
- Tags clicáveis na ficha devem abrir essa descoberta com o filtro correspondente.

### 3.6 Popular Right Now
**O que é:** uma vitrine agregada de obras populares em várias Sources. Não é a Pesquisa Global e não depende de um termo digitado.

**Comportamento esperado:**
- Permitir escolher suas próprias Sources participantes.
- Misturar resultados para que uma Source não ocupe toda a lista.
- Embaralhar a amostra e preservar versões/idiomas legítimos.
- Carregar páginas progressivamente com limite de concorrência.
- Manter snapshot estável durante a sessão: abrir uma obra e voltar preserva a lista, a ordem e o scroll.
- Shuffle deve reorganizar a amostra já carregada; refresh explícito ou nova sessão pode obter nova amostra.
- A Home pode usar Popular como uma das origens dos destaques, mas com seleção de Sources independente e explícita.

## 4. Ficha da obra, capítulos, capas e progresso

### 4.1 Ficha da obra
**O que é:** página de detalhes de uma obra específica.

**Comportamento esperado:** mostrar título, capa, sinopse, autor, artista, status, tags/gêneros e origem/idioma reais. A ficha deve carregar os dados básicos primeiro; inventário completo de capítulos e tarefas secundárias podem terminar depois. Não apresentar placeholders vazios como se fossem informação real.

### 4.2 Identificação de Sources e variantes da obra
**O que é:** mostrar as diferentes origens disponíveis para uma obra, inclusive quando existem versões em idiomas diferentes.

**Comportamento esperado:** listar Source, repositório, idioma/variante, disponibilidade e total de capítulos por origem. O usuário deve saber qual versão está abrindo. PT-BR e EN não podem se misturar silenciosamente.

### 4.3 Visualização ampliada da capa
**O que é:** abrir a imagem da capa em tamanho maior apenas para consulta.

**Comportamento esperado:** visualização somente leitura. Essa ação não deve trocar a capa nem alterar a obra.

### 4.4 Editor e substituição de capa
**O que é:** escolher manualmente uma nova capa para a obra.

**Comportamento esperado:**
- Pesquisar opções em Sources habilitadas, incluindo busca global de candidatos.
- Mostrar os candidatos e sua procedência.
- Permitir selecionar uma imagem e, quando necessário, ajustar/cortar a composição.
- A capa personalizada é um override visual. Não altera a origem da obra, os metadados nem os capítulos.
- Não substituir uma capa válida se a nova busca falhar.
- Reaproveitar a nova capa em todos os lugares que exibem a obra e invalidar apenas os caches derivados necessários.

### 4.5 Lista e inventário de capítulos
**O que é:** a relação de capítulos oferecidos pela extensão/Source que o usuário selecionou para abrir a obra.

**Comportamento esperado:** apresentar número, título, data, idioma, scanlator e estado de leitura, além dos demais dados que essa própria Source fornecer. O contexto da obra já identifica a Source selecionada; não é necessário repetir a extensão ou a Source em cada linha de capítulo ou variante. Mostrar o inventário disponível sem esperar indefinidamente por tarefas auxiliares.

### 4.6 Variantes de scan do mesmo capítulo dentro da mesma Source
**O que é:** um capítulo lógico pode ter mais de uma versão/scan oferecido pelo mesmo site por meio da mesma extensão e da mesma Source selecionada. As diferenças podem incluir idioma, scanlator, tradução, edição ou qualidade, conforme os metadados que a Source fornecer.

**Comportamento esperado:** manter um único capítulo lógico e oferecer um expansor com suas variantes locais àquela Source. Nunca combinar scans vindos de outras extensões, repositórios ou Sources associadas à obra. Cada alternativa deve mostrar o idioma efetivo e, quando disponível, o scanlator/grupo/edição, mas não repetir nome da Source, extensão, package ou repositório. A escolha abre exatamente o scan selecionado.

Na visão ALL, agrupar as alternativas por idioma normalizado, mantendo variantes do mesmo idioma juntas em vez de intercalar EN, PT-BR e outros idiomas. Dentro de cada grupo, preservar uma ordem estável, preferencialmente a ordem da própria Source. Nos filtros PT-BR ou EN, mostrar somente as variantes daquele idioma, sem remover o expansor quando houver múltiplos scans nessa língua. Não inferir idioma nem inventar rótulos quando os metadados forem insuficientes.

A associação de várias Sources à mesma obra lógica é uma funcionalidade separada: cada Source mantém seu próprio inventário de capítulos e seus próprios expansores. Não criar fallback nem agregação de variantes entre Sources.

### 4.7 Detector de capítulos ausentes
**O que é:** analisar a numeração conhecida para indicar possíveis intervalos que não aparecem na lista da Source.

**Comportamento esperado:** mostrar intervalos e quantidade faltante somente quando houver evidência. Tratar especiais, decimais, extras, capítulos sem número, numeração irregular e scanlators diferentes de modo conservador. Não criar capítulos falsos nem interpretar ausência de dados como zero.

### 4.8 Filtros e ordenação de capítulos
**O que é:** permitir reduzir ou reorganizar a lista de capítulos.

**Comportamento esperado:** filtros por lido/não lido, baixado quando existir, favorito/bookmark, scanlator e demais estados oferecidos pela Source; ordenação pela ordem da Source, número ou data. Preferências devem ser salvas por obra sem afetar outras.

### 4.9 Progresso de leitura
**O que é:** registrar onde o usuário parou e permitir continuar do ponto correto.

**Comportamento esperado:** manter obra, variante/Source, capítulo, página/posição, bookmarks e histórico. O progresso de PT-BR não deve sobrescrever o de EN quando forem entradas distintas. Reabrir o mesmo capítulo retoma sua posição; abrir capítulo diferente segue o contrato do leitor descrito na seção 9.

### 4.10 Atualização do inventário
**O que é:** consultar a Source para verificar se chegaram capítulos novos ou se a lista mudou.

**Comportamento esperado:** atualização individual, por pasta ou pela Biblioteca, com resultado real por obra. Não executar consulta remota contínua sem solicitação ou regra de automação definida. Erros devem permitir retry sem apagar o inventário já conhecido.

## 5. Biblioteca e gerenciamento de obras

### 5.1 Abas principais
**O que é:** separar a coleção em visões de conteúdo salvo, coleção geral e estado de conteúdo baixado que já exista.

**Comportamento esperado:** oferecer Saved/All e manter compatibilidade com dados legados de Downloaded, sem fazer dessa aba o fluxo principal do usuário. O estado de capítulo armazenado para processamento não deve transformar automaticamente a obra em um download offline tradicional.

### 5.2 Pastas e categorias
**O que é:** organizar a coleção em grupos definidos pelo usuário.

**Comportamento esperado:** criar, renomear, excluir, reordenar e escolher pasta padrão; ocultar/mostrar abas; manter contagens e opção de marcar pastas para atualizações específicas quando isso for configurado. Mover uma obra não deve criar duplicata nem perder seu progresso.

### 5.3 Grade e lista
**O que é:** duas maneiras de visualizar as mesmas obras.

**Comportamento esperado:** alternar entre cartões em grade e linhas em lista, mantendo as informações essenciais e a seleção/filtros quando possível.

### 5.4 Pesquisa, filtros e ordenação da Biblioteca
**O que é:** localizar obras que já estão salvas, sem fazer consulta remota às Sources.

**Comportamento esperado:** busca local por título; filtros por status, iniciadas/não lidas, favoritos/bookmarks e pasta; ordenação por nome, capítulos, data de adição, última leitura e última atualização/obtenção. Não oferecer filtro de status de AniList/MAL, pois essas integrações estão fora do escopo.

### 5.5 Ações individuais e em lote
**O que é:** executar a mesma ação em uma obra ou em várias obras selecionadas.

**Comportamento esperado:** mover, adicionar/remover de pasta, marcar estados, atualizar capítulos e abrir diretório quando existir. Ações em lote precisam mostrar progresso e resultado por obra; uma falha isolada não deve cancelar silenciosamente todo o restante.

### 5.6 Membership e prevenção de duplicatas
**O que é:** deixar claro se a obra está salva e em quais pastas.

**Comportamento esperado:** adicionar em outra pasta sem criar outra obra; remover de uma pasta somente com ação confirmada; Cancelar preserva a coleção. Duplicatas possíveis devem ser apresentadas para revisão manual, sem merge automático.

### 5.7 Capas e desempenho da Biblioteca
**O que é:** preservar a experiência de capas já oferecida pela base Moku 0.17, sem duplicar seu cache ou sua rotina de preparação.

**Comportamento esperado:**
- Manter a carga de capas da Biblioteca que já existe na base escolhida.
- Não criar outro cache persistente, CoverWarmup, workers de pré-carga, varredura de startup ou downloads em lote de capas.
- Ao abrir uma ficha ou a prévia flutuante, reutilizar imediatamente a capa/thumb que já está disponível no resultado/Biblioteca. A capa deve aparecer enquanto os metadados restantes carregam, sem esperar uma consulta de imagem redundante.
- Se só houver imagem de baixa resolução já carregada, ela aparece primeiro; qualquer resolução superior é melhoria secundária e não bloqueia a primeira apresentação.
- Ao mudar de pasta, a lista deve começar no topo da nova pasta.

### 5.8 Diagnóstico da Biblioteca
**O que é:** relatório para identificar possíveis duplicatas, capas ausentes, Sources indisponíveis e problemas de carga.

**Comportamento esperado:** mostrar evidências e permitir abrir/revisar cada caso. Não corrigir, mesclar ou apagar automaticamente.

## 6. Migração de obras entre Sources

### 6.1 Migração individual
**O que é:** trocar a origem principal de uma obra por outra Source, mantendo os dados de leitura que possam ser associados com segurança.

**Comportamento esperado:**
- Iniciar pela ficha da obra.
- Buscar candidatas em várias Sources, sem exigir que o usuário escolha primeiro uma extensão.
- Comparar título, capa, metadados, idioma, origem, contagem de capítulos e lacunas confiáveis.
- Permitir abrir “Show entry” para inspecionar a ficha completa da candidata.
- Manter “Migrate” como uma ação separada. Abrir uma candidata não inicia a migração.
- Exigir seleção e confirmação antes de efetivar.
- Comparar origem e destino e transferir progresso, capítulo/página, bookmarks e pastas quando houver correspondência verificável.
- Não remover a origem automaticamente.

### 6.2 Migração em lote
**O que é:** preparar a troca de Source para várias obras numa única operação revisável.

**Comportamento esperado:** cada obra tem sua própria candidata, estado, erro e progresso. Permitir escolher outra candidata, pular temporariamente, retirar um item do lote, cancelar, tentar novamente e retomar rascunhos. Uma obra ambígua não pode ser migrada silenciosamente. Ao fechar/reabrir a janela, preservar as escolhas feitas.

### 6.3 Associação de Source versus mesclagem versus migração
São ações diferentes:
- **Associar uma Source:** acrescentar outra origem à obra sem trocar a origem principal.
- **Mesclar:** unir dois registros que foram identificados como a mesma obra, somente após revisão e confirmação.
- **Migrar:** mudar a origem principal/entrada usada, tentando transferir o progresso.
A interface precisa explicar qual dessas operações está prestes a executar.

## 7. Backup, restauração e portabilidade

### 7.1 Importar backup Suwayomi/Mihon
**O que é:** trazer a biblioteca existente de um arquivo de backup compatível para o Moku.

**Comportamento esperado:** importar obras, metadados, URLs, capas disponíveis, pastas, capítulos, estados lidos, bookmarks, página lida, histórico e campos complementares presentes no arquivo, preservando-os como dados importados sem ativar integrações externas. A falta de uma extensão não pode impedir a importação da obra.

### 7.2 Obras importadas sem Source disponível
**O que é:** manter uma obra cujo site/extensão original não está instalado ou não pode ser identificado.

**Comportamento esperado:** preservar título, capa, metadados, capítulos e progresso disponível; marcar a origem como indisponível/não associada; permitir consultar o registro local e oferecer associação posterior explícita. Não adivinhar repositório, idioma ou Source por título.

### 7.3 Prévia e relatório de importação
**O que é:** mostrar o que será feito antes e depois da importação.

**Comportamento esperado:** apresentar contagem, conflitos, itens já existentes, possíveis associações, falhas e progresso por obra. Uma falha isolada não deve esconder o restante do relatório. Reimportar o mesmo arquivo deve ser idempotente, sem duplicar tudo.

### 7.4 Backup portátil completo do Moku
**O que é:** criar um arquivo que permita levar a configuração e a biblioteca do Moku para outra instalação.

**Comportamento esperado:** incluir, conforme a versão do formato, biblioteca, configurações, repositórios, extensões/binários compatíveis, variantes, proveniência, capas e manifesto com hashes. Verificar integridade antes de restaurar. Não prometer que cache temporário ou conteúdo não incluído no formato está dentro do backup.

### 7.5 Pacote de extensões
**O que é:** exportar/importar repositórios e artefatos de extensões sem precisar exportar a biblioteca inteira.

**Comportamento esperado:** registrar origem, versão, tipo de binário, package name e hash; validar antes de instalar; não instalar silenciosamente em repositório diferente.

### 7.6 Snapshot e restauração segura
**O que é:** cópia recuperável do banco de dados do aplicativo.

**Comportamento esperado:** snapshots periódicos com retenção configurável, validação antes de restaurar, cópia do estado atual antes da substituição e aplicação de migrations compatíveis. Restore não pode significar apagar ou substituir a instalação existente sem confirmação.

### 7.7 Diferença entre backup e Sync
Backup é uma cópia exportada/restaurável de um momento. Sync, se aprovado, seria comunicação entre instalações para propagar alterações ao longo do tempo. Um não substitui o outro.

## 8. Home e suas funcionalidades independentes

### 8.1 Hero
**O que é:** a área principal de destaque da Home, que apresenta a obra em continuação ou escolhida para destaque.

**Comportamento esperado:** mostrar capa, título, sinopse/descrição, metadados, progresso e ações para retomar, abrir detalhes e navegar. A descrição deve aparecer como conteúdo legível separado; a ambiência é somente fundo e não pode substituí-la, ocultá-la ou sobrepor o texto. A obra mais recentemente lida pode ocupar o destaque principal; posições adicionais podem receber pins manuais. O Hero não é o feed de atividade completo. Em 125%, revisar a altura da faixa superior para reduzir rolagem excessiva sem retirar conteúdo.

### 8.2 Pins manuais
**O que é:** fixar obras escolhidas pelo usuário nos slots de destaque.

**Comportamento esperado:** permitir fixar/remover até o limite configurado, navegar entre slots e preservar as escolhas. A fixação não altera a ordem nem o progresso da Biblioteca.

### 8.3 Highlights configuráveis
**O que é:** construtor que define de onde vêm as obras exibidas nos destaques da Home.

**Origens previstas:** últimas lidas, últimas adicionadas, Popular Now (com seleção de Sources), aleatórias, mais lidas pelo próprio usuário e uma pasta/Biblioteca escolhida.

**Comportamento esperado:** escolher a origem, limitar a quantidade de itens (1–10), priorizar até cinco pins manuais e evitar duplicatas. A configuração precisa ser realmente conectada à Home; não basta existir um helper ou uma tela de configuração sem efeito visível.

### 8.4 Rotação automática de destaques
**O que é:** alternar automaticamente a obra em destaque.

**Comportamento esperado:** permitir desligar a rotação ou escolher intervalos como 5, 8, 10, 15 ou 30 segundos. Ter transição suave e setas manuais. Pausar durante foco, configuração ou interação do usuário.

### 8.5 Ambiência da capa
**O que é:** fundo visual da Home derivado da capa da obra destacada.

**Comportamento esperado:** extrair e cachear cor dominante, ampliar/blur a imagem e aplicar escurecimento/gradiente para preservar legibilidade. Oferecer os modos Off, Home, Home + Preview e All title pages, conforme definido na configuração. Home + Preview também aplica a ambiência à área de prévia flutuante descrita na seção 17; o comportamento exato deve ser confirmado no componente existente. Não aplicar a ambiência como wallpaper do aplicativo inteiro. Respeitar a opção de movimento reduzido. A ambiência é apenas backdrop e nunca substitui, encobre ou apaga a sinopse/descrição.

### 8.6 Recent Activity
**O que é:** pequeno feed com as obras lidas mais recentemente.

**Comportamento esperado:** apresentar até cinco obras distintas, capa, título, capítulo/página final, horário (quando disponível) e ação para retomar. Ter modo compacto/horizontal sem perder metadados essenciais. Diferente do Hero: o Hero destaca uma obra; Recent Activity lista várias sessões recentes. Melhorar o aproveitamento do espaço livre no bloco sem retirar metadados, datas ou ações.

### 8.7 Heatmap de atividade
**O que é:** calendário visual no estilo GitHub que mostra em quais dias houve leitura e a intensidade da atividade.

**Comportamento esperado:** células por dia, intensidade baseada nos registros disponíveis, meses/dias da semana, tooltip com data e quantidade, indicação do dia atual e adaptação ao tamanho/zoom da janela. Os rótulos dos meses precisam de fonte legível, sem letras cortadas, com baseline, alinhamento, espaçamento e distribuição consistentes; validar especialmente em 125%.

### 8.8 Detalhe de um dia
**O que é:** ao clicar numa célula do heatmap, abrir o histórico daquele dia.

**Comportamento esperado:** mostrar obras, capítulos, horário HH:mm, páginas e duração quando os dados existirem. Permitir abrir a obra/capítulo correspondente. Não inventar horário ou duração ausente.

### 8.9 Visão mensal e navegação histórica
**O que é:** agrupar atividade de leitura por mês e navegar por períodos.

**Comportamento esperado:** mostrar capítulos, obras e tempo total do mês, distribuição por dia e lista de obras/capítulos lidos. Permitir navegar entre meses e anos.

### 8.10 Estatísticas de leitura
**O que é:** números calculados a partir do histórico interno do Moku.

**Indicadores previstos:** capítulos lidos, tempo total de leitura, atividade da semana, média diária, séries iniciadas, sequência atual de dias lendo, melhor sequência e última leitura. Mostrar somente números calculáveis a partir dos dados existentes. Usar “capítulos”, não “episódios”. Não depender de AniList ou MyAnimeList.

### 8.11 Histórico completo
**O que é:** registro pesquisável/navegável das sessões de leitura.

**Comportamento esperado:** agrupar por data e mostrar obra, capítulo, página, horários de início/fim e duração quando disponíveis. Permitir retomar a sessão/capítulo. Limpar histórico exige confirmação e deve explicar o que será removido.

### 8.12 Densidade e adaptação responsiva da Home
**O que é:** ajuste incremental da composição existente para aproveitar melhor o espaço da janela, sem redesenhar ou descaracterizar a Home.

**Comportamento esperado:**
- Usar zoom 125% como cenário principal de avaliação, por ser a preferência relatada pelo usuário; comparar também 100% e tamanhos de janela relevantes. Não alterar à força a escala do Windows nem impor o mesmo zoom a outros usuários.
- Reavaliar altura/espaço vazio da área superior/Hero (obra, capítulos, metadados e descrição) e aproximar os elementos com cuidado para mostrar mais conteúdo útil em 125%, reduzindo rolagem excessiva.
- Manter a sinopse/descrição separada da ambiência e visível quando houver dado disponível.
- Aproveitar melhor o espaço livre do Recent Activity, mantendo datas, informações e ações.
- Corrigir rótulos dos meses do heatmap: fonte, cortes, baseline, alinhamento, distribuição e espaçamento.
- Preservar todas as interações já existentes: clique na célula, tooltip, detalhe/histórico diário, seletor e navegação por mês/ano e estatísticas.
- Fazer ajustes incrementais e continuar permitindo rolagem quando a altura física da janela realmente exigir.

## 9. Leitor de manga, HQs e comics

### 9.1 Modos de leitura
**O que é:** escolher como as páginas são apresentadas.

**Comportamento esperado:** Single Page, Double Page e Long Strip. Trocar o modo não pode corromper o progresso nem a ordem das páginas.

### 9.2 Ajuste de imagem
**O que é:** definir como cada página ocupa a área do leitor.

**Comportamento esperado:** modos Width, Height, Screen/Fill e Original; presets e configurações salvas. Normalização de dimensões deve ser opcional e desligada por padrão. O modo Original respeita o tamanho/proporção nativa.

### 9.3 Zoom e pan
**O que é:** ampliar e movimentar a página para ler detalhes.

**Comportamento esperado:** zoom por mouse/trackpad e gestos suportados; pan por arraste. A posição deve ser previsível e não pode disparar avanço de capítulo por engano.

### 9.4 Seek e Chapter Picker
**O que é:** navegação direta para uma posição ou capítulo.

**Comportamento esperado:** barra/seek para avançar a página e seletor para escolher capítulo/página. A seleção deve abrir a posição solicitada, não apenas aproximar a rolagem.

### 9.5 Controles e atalhos
**O que é:** comandos por mouse, teclado e overlay do leitor.

**Comportamento esperado:** anterior/próximo capítulo, página anterior/seguinte, abrir seletor, exibir progresso e navegar LTR/RTL quando aplicável. Os atalhos devem ser consistentes e configuráveis quando houver essa função.

### 9.6 Regra de retomada
**O que é:** definir como o leitor escolhe o ponto inicial.

**Comportamento esperado:** ao abrir capítulo diferente — por navegação, seletor ou auto-append — começar visualmente na página 1 desse capítulo. Reabrir o mesmo capítulo retoma o progresso salvo. Resposta tardia de rede/decodificação não pode sobrescrever seek, rolagem manual ou mudança explícita de capítulo.

### 9.7 Long Strip
**O que é:** leitura vertical contínua, carregando páginas em sequência.

**Comportamento esperado:** append progressivo, ordem monotônica, janela/buffer limitado, trim de páginas antigas e preservação da âncora visual. Uma página carregada tarde não pode fazer a leitura saltar para trás ou para outra posição.

### 9.8 Progresso e apresentação
**O que é:** manter indicador, página física, capítulo, posição visual e barra de controles coerentes.

**Comportamento esperado:** lidar corretamente com spreads Double, offsets e layouts diferentes. Barra inferior deve caber na largura real do leitor mesmo em janela não maximizada.

### 9.9 Derivados processados
**O que é:** permitir que o leitor exiba imagem upscaled ou traduzida quando ela já estiver pronta.

**Comportamento esperado:** usar o derivado compatível sem atrasar a abertura. Se não existir, abrir o original imediatamente. O processamento nunca deve ocorrer no caminho crítico de virar página.

## 10. Novels

### 10.1 Leitor de texto
**O que é:** experiência específica para obras em formato de texto, sem simular uma página de manga.

**Comportamento esperado:** ler capítulos de texto das Sources suportadas, navegar entre capítulos e preservar posição/progresso.

### 10.2 Sources locais e fontes em português
**O que é:** suporte às fontes de novels disponíveis, inclusive fontes locais/LNReader quando compatíveis.

**Comportamento esperado:** manter identidade exata da Source/capítulo, permitir retomar a posição e não misturar novels com contadores de manga/HQ.

### 10.3 Arquivos e pastas locais
**O que é:** importar conteúdo local quando o formato/runtime suportar.

**Comportamento esperado:** identificar mídia como local, preservar capa, arquivos/capítulos e progresso; não inventar uma Source remota para esse conteúdo.

## 11. Preparação, automação e fila de processamento

### 11.1 Área Preparação
**O que é:** espaço de trabalho para preparar páginas/capítulos para upscale e tradução. É o uso principal pretendido para a antiga área de Downloads.

**Comportamento esperado:**
- Mostrar tarefas de preparação, não incentivar download convencional de capítulos offline.
- Permitir escolher obra, Source/variante e intervalo inclusivo de capítulos.
- Mostrar por capítulo e por etapa se está aguardando, buscando dados necessários, aplicando upscale, traduzindo, concluído, pausado ou com erro.
- Permitir abrir o resultado, comparar com o original e retomar a preparação.
- Não criar uma cópia offline da biblioteca sem que o usuário solicite isso expressamente.

### 11.2 Obtenção de páginas como insumo
**O que é:** buscar da Source as imagens necessárias para processar uma tarefa escolhida.

**Comportamento esperado:** obter somente o material necessário para a preparação selecionada, respeitando autenticação e variante. O material pode ficar em cache temporário/derivado para permitir processamento e retry. Isso não deve ser apresentado como download offline de capítulo nem disparar prefetch amplo de obras não selecionadas.

### 11.3 Fila unificada de processamento
**O que é:** organizar tarefas de upscale, tradução ou combinação numa fila visível.

**Comportamento esperado:** status e progresso reais por obra/capítulo/etapa; pause, resume, cancel e retry; prioridade controlada; impedir duas execuções idênticas concorrentes; preservar tarefas interrompidas. ETA só aparece quando há dados suficientes.

### 11.4 Automação por obra ou pasta
**O que é:** permitir que o usuário defina uma regra de preparação para determinadas obras/pastas, em vez de repetir manualmente a configuração.

**Comportamento esperado:** escolher quais etapas serão executadas, em quais obras/capítulos e sob quais condições. A automação não pode ampliar silenciosamente o escopo para toda a Biblioteca. Regras, limites, horário/condição de execução e resultado devem ser visíveis e editáveis. Uma regra não pode iniciar downloads convencionais sem opção explícita.

### 11.5 Agendamento e manutenção em segundo plano
**O que é:** decidir quando os jobs aguardando podem executar.

**Comportamento esperado:** respeitar limites de CPU/GPU/RAM/disco, prioridade da leitura ativa e condição de inatividade escolhida. Nada de polling contínuo ou varredura remota infinita. Workers devem dormir quando não houver trabalho. Operações longas devem ser canceláveis e cooperativas.

### 11.6 Notificações de conclusão
**O que é:** avisar quando uma preparação solicitada termina ou precisa de atenção.

**Comportamento esperado:** notificação local com obra/capítulo e ação para abrir o resultado. Não notificar por verificações vazias e repetitivas.

### 11.7 Downloads convencionais
**Estado do requisito:** não são o objetivo principal do usuário e não devem comandar a experiência da aba.

**Limites:** qualquer capacidade legada de guardar capítulos offline deve permanecer separada, discreta e acionada explicitamente. Não iniciar downloads automáticos, não converter a preparação em download de toda a obra e não verificar continuamente se há downloads para buscar. A necessidade exata de preservar ou remover essa função legada deve ser avaliada antes de alterar dados ou interfaces existentes.

## 12. Upscale

### 12.1 Integração local com Upscayl
**O que é:** usar o mecanismo/CLI local do Upscayl no Windows, sem automatizar cliques na interface gráfica.

**Comportamento esperado:** detectar executável, modelos e suporte Vulkan; permitir informar caminhos manualmente quando a detecção falhar; comunicar claramente quando o engine não estiver disponível.

### 12.2 Laboratório de comparação por obra
**O que é:** testar visualmente o upscale numa página antes de escolher como processar os capítulos da obra.

**Comportamento esperado:**
- Escolher uma página específica ou uma página aleatória.
- Comparar original 1x com resultados 2x, 3x e 4x quando suportados.
- Usar comparação lado a lado ou slider, com zoom, pan e enquadramento sincronizados.
- Permitir escolher modelo/escala e guardar um perfil por obra.

### 12.3 Perfil de upscale por obra
**O que é:** conjunto de parâmetros preferidos para uma obra específica.

**Comportamento esperado:** registrar modelo, versão, escala e parâmetros; permitir repetir, editar ou desativar o perfil. Não aplicar um perfil global cegamente a todas as obras.

### 12.4 Preservação dos originais
**O que é:** manter arquivos originais intactos e guardar o upscale como derivado independente.

**Comportamento esperado:** nunca substituir o original por uma versão processada ou reduzida. Cache de derivados deve usar hash da origem e parâmetros/versão do engine. Limpar um derivado não pode apagar a origem nem o progresso.

### 12.5 Tamanho visual e modos de exibição
**O que é:** decidir se a imagem ampliada ocupa mais espaço na tela ou mantém o tamanho visual da página original.

**Comportamento esperado:** oferecer “Tamanho visual original”, que apresenta uma imagem 2x/4x aproximadamente no tamanho visual do original, além de Pixels 1:1 e Ajustar à largura como opções diferentes. Aplicar o comportamento de modo coerente em Single, Double, Long Strip e PDF quando houver derivado compatível.

### 12.6 Fallback instantâneo
**O que é:** impedir que a falta de uma imagem processada impeça a leitura.

**Comportamento esperado:** usar o derivado automaticamente quando estiver pronto e for compatível; caso contrário, exibir o original imediatamente e continuar o processamento em background.

## 13. Tradução de páginas

### 13.1 Pipeline de tradução
**O que é:** processo opcional que transforma uma página original em uma versão traduzida, preservando o original.

**Etapas previstas:**
1. obter a página original selecionada;
2. aplicar upscale antes do OCR quando o perfil indicar que isso ajuda;
3. detectar e segmentar regiões de texto;
4. executar OCR;
5. interpretar e traduzir levando em conta contexto, sequência e glossário;
6. remover/inpaintar o texto original;
7. renderizar o texto traduzido em português brasileiro;
8. salvar o resultado como derivado separado.

### 13.2 Contexto e consistência
**O que é:** evitar tradução isolada de cada balão sem considerar nomes, termos e continuidade.

**Comportamento esperado:** manter contexto entre páginas/capítulos quando disponível, glossário configurável e consistência de nomes/termos. A tradução deve indicar quando OCR ou resultado forem incertos, em vez de fingir precisão.

### 13.3 Revisão e qualidade
**O que é:** permitir avaliar o resultado sem perder a versão original.

**Comportamento esperado:** comparar original e traduzido; manter resultados intermediários/erros identificáveis; permitir repetir uma etapa. Tradução/OCR/inpainting ocorrem em background, nunca ao virar página.

### 13.4 Original e derivados separados
**O que é:** manter versões original, upscaled, traduzida e combinada como arquivos/estados independentes.

**Comportamento esperado:** escolher qual versão visualizar quando necessário. Falha ou exclusão de um derivado não afeta o original.

## 14. Discord Rich Presence

### 14.1 Estado no Discord
**O que é:** exibir no perfil do Discord o que o usuário está fazendo no Moku.

**Comportamento esperado:**
- Estado de navegação/browsing quando estiver explorando o catálogo.
- Estado de leitura com título e capítulo quando estiver lendo.
- Usar capa/imagem e tempo decorrido quando a API e os dados permitirem.
- Atualizar o estado ao entrar/sair de uma obra ou capítulo.
- Ao fechar o leitor, voltar para Browsing ou limpar a presença conforme configuração.
- Permitir desligar a integração.
- Reconectar quando o Discord abrir antes ou depois do Moku.
- Não enviar credenciais de Sources nem informações privadas além dos campos de presença definidos.

## 15. Sync entre instalações — explicação e decisão pendente

### 15.1 O que significa Sync
**O que é:** sincronização de dados entre duas instalações do Moku, por exemplo, o Moku no computador principal e outra instalação em um segundo computador. Não é o mesmo que atualizar capítulos de uma Source.

Em termos simples:
- **Backup:** gera um arquivo/cópia que pode ser guardado e restaurado depois.
- **Sync:** as instalações trocam alterações entre si ao longo do tempo, para tentar manter o mesmo estado de leitura nos dois lugares.
- **Tracking externo:** envia status para serviços como AniList/MyAnimeList. Não desenvolver nem ampliar esse fluxo nesta linha; preservar qualquer comportamento herdado do upstream sem modificá-lo.

### 15.2 Que dados uma função Sync poderia sincronizar
A finalidade técnica registrada é manter coerentes dados pessoais como progresso de leitura, capítulo/página, bookmarks e referências de Sources/variantes. Para uma versão futura também seria necessário decidir se sincronizaria pastas, histórico, pins e configurações. Essa lista ainda precisa de definição funcional do usuário.

### 15.3 Por que existe uma questão de compatibilidade
Instalações diferentes podem ter IDs locais diferentes, e uma mesma extensão/package name pode existir em repositórios distintos. O Sync precisa reconhecer que uma Source em um computador corresponde à mesma origem no outro, sem misturar duas extensões parecidas. Se uma instalação for antiga e não entender a nova identidade, a troca deve ser interrompida com uma mensagem clara, em vez de perder ou associar progresso errado.

### 15.4 Estado da decisão
**Não presumir aprovação funcional.** O repositório contém referências técnicas a Sync V1/V2, mas a finalidade e o conjunto de dados ainda não foram confirmados pelo usuário nesta revisão. Não colocar o Sync como requisito obrigatório nem gastar implementação nessa função até que seja explicado e aprovado.

## 16. Diagnósticos, armazenamento e desempenho

### 16.1 Diagnóstico geral do aplicativo
**O que é:** tela que ajuda a entender problemas de inicialização, Sources, leitor, banco, cache e operações.

**Comportamento esperado:** mostrar estados e métricas compreensíveis, sem expor conteúdo privado. Falhas devem ser categorizadas e associadas à operação correspondente.

### 16.2 Diagnóstico da Biblioteca
**O que é:** análise específica da coleção para localizar capas ausentes, possíveis duplicatas, Sources indisponíveis e gargalos de carregamento.

**Comportamento esperado:** apresentar evidências e ações de revisão. Nunca corrigir ou apagar automaticamente.

### 16.3 Relatórios e logs sanitizados
**O que é:** exportar informações suficientes para diagnosticar um problema sem revelar dados privados.

**Comportamento esperado:** remover credenciais, cookies, tokens, URLs com segredo, títulos privados e caminhos sensíveis. Registrar categorias/etapas/durações quando seguro, não payloads privados.

### 16.4 Instrumentação de desempenho
**O que é:** medir quanto cada etapa demora para saber onde está o gargalo real.

**Medições previstas:** inicialização, consultas GraphQL, Sources, Pesquisa Global, ficha, inventário de capítulos, páginas/imagens, leitor, scroll, cache frio/quente, Biblioteca, processamento, CPU/RAM/disco/rede. Não alegar melhora sem medição comparável.

### 16.5 Gerenciador de armazenamento
**O que é:** mostrar quanto espaço é usado por tipos diferentes de arquivo.

**Categorias:** originais, arquivos temporários de preparação, cache, thumbnails, derivados de upscale e tradução e, caso a função legada seja mantida, downloads offline convencionais.

**Comportamento esperado:** permitir identificar e limpar somente derivados/cache escolhidos. Nunca apagar original, progresso ou backup silenciosamente. Exibir o efeito de cada limpeza antes de confirmar.

### 16.6 Manutenção e tarefas em repouso
**O que é:** organizar limpeza de cache e trabalhos secundários quando o usuário não está interagindo.

**Comportamento esperado:** respeitar limites e inatividade, não competir com leitura, não executar loops de verificação sem trabalho e permitir interromper operações longas.

## 17. Prévia flutuante, menus e interação

### 17.1 Prévia flutuante de obra
**O que é:** uma pequena apresentação temporária da obra dentro da tela atual, para consultar informações sem abrir a ficha completa e abandonar o contexto de navegação.

**Comportamento esperado confirmado:** preservar a prévia flutuante existente e não redesenhar nem mudar seu comportamento sem aprovação. Melhorias futuras já registradas incluem carregamento mais rápido, barra/indicador de progresso e truncamento de textos longos para que não ultrapassem os limites da prévia.

**Ponto a verificar antes de implementar:** o gatilho exato (hover, clique ou ação dedicada), os campos apresentados e as ações internas precisam ser inventariados no componente atual. Não inventar outro tipo de preview nem presumir que a prévia é igual à ficha completa.

### 17.2 Ficha versus prévia
A ficha é a página completa da obra. A prévia é um resumo temporário para consulta rápida sem navegação completa. Uma não substitui a outra.

### 17.3 Menu de contexto
**O que é:** menu de ações aberto pelo botão direito sobre uma obra, pasta ou item.

**Comportamento esperado:** manter separado da engrenagem de configurações e da prévia flutuante. Antes de alterar, inventariar as ações que já existem e consultar o usuário quando a mudança alterar o conjunto de comandos.

### 17.4 Diálogos, popovers e seletores
**O que é:** janelas e menus menores usados para escolher pasta, confirmar operação ou editar configuração.

**Comportamento esperado:** fechar ao clicar fora quando apropriado, responder a Escape quando seguro, preservar estado quando o usuário cancelar e mostrar resultado/erro da operação.

### 17.5 Interação e acessibilidade
Mouse, teclado, foco, arraste, scroll, loading, vazio, erro, retry e foco visível devem ser consistentes. Arrastar um trilho horizontal não deve abrir um cartão por engano; cancelar uma janela não pode gravar uma ação.

## 18. Exclusões explícitas

- Desenvolvimento de novas integrações, contas, tracking ou espelhamento de status/score para AniList/MyAnimeList. Preservar integralmente as integrações e o enriquecimento de metadados que já vierem no upstream, sem remoção, desativação ou refatoração.
- Funcionalidades de anime e terminologia de episódios na experiência principal.
- Downloads convencionais de capítulos como fluxo principal, downloads automáticos ou polling contínuo de estado.
- Filtros de imagem do leitor não aprovados (brilho, contraste, grayscale, hue, inversão, saturação, sépia ou RGBA).
- Anotações privadas em Markdown por obra.
- Merge, exclusão, migração, desinstalação ou limpeza automáticos.
- Redesign da prévia flutuante ou mudança de seu gatilho sem inspeção e aprovação.
- Implementar Sync como requisito obrigatório antes da confirmação funcional do usuário.
- Tratar qualquer sugestão técnica de auditoria como requisito aprovado sem evidência de aprovação.

## 19. Relação com os demais documentos

- docs/USER_APPROVED_PRODUCT_SCOPE.md é o resumo consolidado do escopo.
- docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md registra o inventário técnico dos forks antigos e suas evidências; sua classificação de implementação não substitui esta especificação de produto.
- Este documento explica o significado e o comportamento esperado de cada funcionalidade e registra as decisões mais recentes do usuário.
- A auditoria de rollback e o plano de execução continuam separados: não confundir requisito aprovado com estado do código ou ordem de implementação.


## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.
