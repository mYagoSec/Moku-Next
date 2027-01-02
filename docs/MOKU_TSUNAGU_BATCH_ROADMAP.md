# Roteiro de desenvolvimento por lotes — Moku + Tsunagu

**Base escolhida pelo usuário:** Moku 0.17.0 + Tsunagu 0.10.0.  
**Estado:** Lote 1 não aceito; Lote 1.5 ativo. Moku code HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`; Desktop/Rust aprovados somente no SHA funcional anterior `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`. Tsunagu HEAD `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`; run CI `53308846704` status `in_progress`, pin `pendente`; validação do HEAD atual ainda pendente. O run `53297662062`/job `165081898258` segue pendente de encerramento pós-etapas e rerun. DOC-039/040 detalham preservação e idempotência. Fixture .tachibk, CI do SHA exato, gates Windows e aceite pendentes; Lote 2 bloqueado; Setup `L1-v1.0.1` não liberado.
**Objetivo:** desenvolver grupos grandes e coerentes, com uma entrega integrada por lote e uma rodada completa de testes do usuário, evitando instalar uma build para cada ajuste pequeno.

## 1. Direção principal

O Moku é, antes de tudo, um programa para encontrar e ler as obras que o usuário quer ler. As duas condições que tornam o produto utilizável são:

1. **Idioma e identidade corretos:** inglês deve ser tratado como idioma de primeira classe, igual a PT-BR e aos demais idiomas oferecidos pelas Sources. A variante escolhida precisa ser preservada desde a descoberta até a página, os capítulos, o leitor e o progresso.
2. **Importação Suwayomi completa:** todas as obras do backup devem chegar ao Moku com o máximo de dados disponíveis, sem desaparecer porque a extensão original não está instalada ou não pode ser identificada.

Essas duas frentes formam juntas o **Lote 1 — prioridade máxima**. Não serão divididas em duas entregas pequenas porque se complementam: não adianta importar uma biblioteca que misture idiomas, nem resolver idiomas e depois descobrir que a migração da biblioteca perdeu obras/dados.

Depois do Lote 1, os lotes ampliam a experiência. Cada um será grande o suficiente para agrupar funcionalidades relacionadas, mas limitado por dependências para não misturar mudanças incompatíveis.

## 2. Base de código fixada

| Projeto | Base | SHA |
|---|---|---|
| Moku | upstream v0.17.0 | 6f758488e7a35f3d4c73833fbff3936e0e3f180b |
| Tsunagu | upstream v0.10.0 | d96c6b3d7870b5c2ce3eb73903a866d5794f537c |

Esses são os SHAs escolhidos para a nova linhagem. O baseline Moku Test #28 dos forks antigos permanece como referência histórica para localizar código e comportamentos que foram aprovados anteriormente; ele não substitui a base 0.17 escolhida agora.

Os forks antigos continuam preservados como fonte de funcionalidades, implementação, testes e decisões. Não fazer merge amplo nem copiar commits/diretórios inteiros sem revisão.

## 2.1 Repositórios ativos e preservação dos forks anteriores

- Moku ativo: https://github.com/mYagoSec/Moku-Next — branch `work/windows-desktop`.
- Tsunagu ativo: https://github.com/mYagoSec/Tsunagu-Next — branch `work/windows-desktop`.
- Branches criadas a partir dos SHAs fixados: Moku `6f758488e7a35f3d4c73833fbff3936e0e3f180b`; Tsunagu `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`.
- Desenvolver exclusivamente nessas branches. Não alterar `main`.
- Os antigos https://github.com/FujiKrieg/Moku e https://github.com/FujiKrieg/Tsunagu são somente referências de leitura. Nunca fazer commits, pushes ou workflows neles.

## 2.2 Integrações de metadados existentes — preservar sem desenvolver

## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.


## 3. Regra fundamental: comparar a base com o produto aprovado, não apenas procurar se a função existe

A lista de 217 funcionalidades descreve o produto desejado, mas não é uma ordem para reconstruir 217 coisas. Da mesma forma, encontrar uma tela ou função com o mesmo nome no 0.17 não prova que o requisito esteja atendido. A auditoria deve comparar a experiência nativa com a implementação aprovada que já existiu nos forks antigos.

Para cada funcionalidade, avaliar comportamento real, opções, controle/granularidade, qualidade, velocidade, estabilidade, feedback, preservação de estado e identidade dos dados, além da cobertura dos cenários da lista mestra e da especificação funcional.

Classificações obrigatórias:
1. Nativa equivalente ou melhor: preservar e testar; não reconstruir.
2. Nativa parcial: preservar o que funciona e completar somente o delta aprovado.
3. Nativa, porém inferior à implementação própria aprovada: não marcar como concluída; recuperar/portar a implementação melhor ou suas capacidades, mantendo o que houver de útil na base.
4. Nativa com regressão/instabilidade: corrigir e provar por teste.
5. Ausente: implementar conforme o escopo aprovado.
6. Incerta/não auditada: não presumir; investigar antes de decidir.

O documento MOKU_017_BASELINE_RECONCILIATION.md é a triagem inicial, não autorização para declarar equivalência sem comparação. Os forks antigos são fonte ativa de recursos e soluções melhores, não apenas arquivos históricos. Comparar upstream e fork anterior antes de fechar cada lote.

### 3.1 Exemplos conhecidos que exigem comparação especial

- Biblioteca e capas: a experiência de capas do 0.17 foi aceita para navegação. Preservar esse comportamento. Não criar outro cache/preloader. A melhoria autorizada continua limitada a mostrar imediatamente na ficha/prévia a capa já disponível.
- Popular Right Now: o Popular básico do 0.17 pode servir como referência de carregamento, mas não substitui o Popular Right Now aprimorado dos forks antigos. O usuário considera a implementação própria muito superior, com controles e granularidade de seleção que não podem ser reduzidos ao Popular nativo. O Lote 5 deve recuperar e comparar a implementação anterior e portar o conjunto aprovado de opções/controles, incluindo seleção individual de Sources, Select all/Select none, composição/intercalação, shuffle/refresh e estado/snapshot, sem sacrificar velocidade.
- Pesquisa Global: existir uma Pesquisa Global no 0.17 não significa atender ao requisito. A pesquisa upstream foi considerada ruim pelo usuário. O Lote 5 deve recuperar a implementação própria aprovada, com resultados organizados por Source, carregamento progressivo, controles, identidade de idioma e preservação de busca/scroll/contexto. Não aceitar a tela upstream como substituta só por existir.
- Home e ambiência: Hero, descrição e atividade nativos devem ser aproveitados onde forem equivalentes. A existência de backdrop/efeito visual baseado em capa não prova que os modos de ambiência aprovados estejam implementados. Conferir código e comportamento contra os modos documentados; implementar o delta no Lote 7 se faltar.
- Discord Rich Presence: a integração nativa existe no código, mas não deve ser considerada funcional apenas por estar presente. Fazer teste real de conexão, entrada/troca/fechamento de capítulo, Browsing/Reading, reconexão e limpeza do estado. Corrigir falhas comprovadas no lote apropriado.
- Demais recursos: aplicar a mesma comparação às funcionalidades vindas dos forks antigos. Não reduzir uma implementação aprovada a uma versão upstream mais simples sem registrar a perda e obter decisão do usuário.

### 3.2 Recursos com estrutura nativa a preservar

- Variantes de idioma podem gerar entradas independentes na Biblioteca; o Lote 1 fecha a identidade exata de Source e a semântica de ALL/PT-BR/EN. Não usar preferência global/fallback para escolher ou ocultar variante.
- Navegação por Source, filtro Language e menu de contexto existem; preservar a estrutura, corrigindo dados/identidades.
- Capítulos com variantes de scan já são agrupados dentro da própria extensão/Source selecionada; preservar esse agrupamento. Nunca agregar scans de outras extensões, repositórios ou Sources associadas à obra.
- A Biblioteca tem comportamento de capas aprovado; não duplicar cache/pré-carga.
- Ficha, lista de capítulos, leitor de manga/novels, Hero, descrição e atividade têm estruturas nativas; aproveitar sem pressupor que todas as opções avançadas estejam concluídas.
- Importação/exportação básica do formato .tachibk, snapshots SQLite e backup dos dados do aplicativo já existem; melhorar lacunas sem duplicar telas/formatos básicos.

## 4. Lotes e prioridades

### Lote 1 — Idiomas/variantes + importação integral Suwayomi + capa imediata
**Prioridade P0 — essencial para poder usar o aplicativo.**

**Objetivo:** garantir que o usuário encontre e importe as obras certas e consiga começar a ler sem perda de origem, idioma ou progresso.

#### Frente A — idioma como identidade de primeira classe

- ALL, EN, PT-BR e outras linguagens são códigos de variantes de extensão/Sources publicados nos repositórios. Não confundir essa variante com idioma da interface, idioma do conteúdo retornado ou idioma individual de um scan.
- Relato do usuário: selecionar as variantes habilitadas determina quais extensões aparecem/carregam; sem variante selecionada, extensões não aparecem; habilitar ALL mostra variantes publicadas como ALL; habilitar EN/PT-BR mostra as variantes correspondentes. Reproduzir no fluxo real durante Lote 1.5.
- Uma extensão publicada como ALL pode ter opções nativas próprias que fazem a mesma Source retornar conteúdo PT-BR, EN ou vários idiomas. A Source continua sendo variante ALL; idiomas retornados são uma camada distinta.
- Não tratar ALL como agregador universal, sinônimo de EN, fallback global ou união automática de todas as extensões. Respeitar o código da extensão e suas opções nativas.
- Distinguir quatro camadas: (1) metadado lang da entrada de extensão no catálogo; (2) Sources adicionais que a extensão reporta como package#sourceId, criadas disabled e habilitáveis individualmente na tela de Source settings; (3) preferências nativas de idioma de conteúdo dentro de uma Source, inclusive ALL; (4) idioma individual de cada scan/capítulo, se houver metadado real.
- Evidência atual: Extensions.svelte inicia langFilter=null e consulta catálogo sem lang (All); SQL QueryExtensions filtra o lang da entrada base e exclui package_name contendo '#'. ExtensionSources retorna a linha principal mais Sources adicionais; UpsertExtensionLanguage cria as adicionais enabled=false; a UI ExtensionSettingsPanel tem switch para mostrar/ocultar Sources adicionais; ListInstalledExtensions consulta installed=true AND enabled=true. O teste extension_languages_test.go verifica que inicialmente só a Source principal aparece para navegação e que habilitar uma adicional a expõe.
- Portanto, a frase do usuário “sem selecionar idioma, extensões não aparecem” ainda precisa ser associada à tela/caminho exato: não corresponde ao estado inicial do filtro de catálogo (null = All), mas pode se referir ao toggle de Sources adicionais. Reproduzir antes de alterar.
- groupExtensions() escolhia a variante primary apenas pela preferência legada preferredExtensionLang, mesmo quando o usuário filtrava uma língua específica. Como o card usa o package de primary para abrir Biblioteca/Configurações e instalar/remover, a variante principal precisa obedecer ao filtro selecionado; fix Moku a1acfe06fdedbddf6e16eeab324603204ea139ca adicionou essa prioridade e testes.
- A seleção central que propaga idiomas para configurações nativas compatíveis continua no Lote 3; não confundir com seleção das variantes de catálogo nem com o toggle individual de Sources adicionais.
- Preservar identidade composta (repositório + package + Source ID/runtime ID); não substituir silenciosamente a Source selecionada.
- A mesma obra em entradas independentes PT-BR e EN mantém estados independentes quando essa for a semântica da origem.
- A ficha/leitor devem identificar a variante real da Source, sem repetir Source em cada linha do expansor de scans. Na tela Extensions, filtro explícito seleciona o package/Source primário do card; a preferência legada só escolhe o padrão no estado All.
- Não reescrever navegação por Source nem agrupamento nativo Moku 0.17. Corrigir somente dados/identidades que a auditoria provar errados.

**Testes essenciais:**
- uma extensão que ofereça All, EN e PT-BR;
- filtrar cada variante separadamente e depois ALL;
- ativar/desativar e reordenar idiomas e reiniciar o aplicativo;
- mesma obra salva em EN e PT-BR sem um estado marcar a outra como salva;
- abrir a mesma obra a partir de cada variante e conferir título, nome da Source, capítulos, cabeçalho do leitor, páginas e progresso;
- testar Manga Ball PT-BR e XComic PT-BR, além de pelo menos uma Source em inglês;
- confirmar que uma Source sem filtro nativo não recebe parâmetros inventados.

#### Frente B — importar .tachibk sem descartar obra ou dados

- Ler backups Suwayomi/Mihon compatíveis, incluindo o protobuf comprimido em GZIP.
- Fazer uma prévia antes de alterar a Biblioteca: quantidade total, obras já existentes, conflitos, fontes resolvidas/não resolvidas e dados que não podem ser associados.
- Importar todas as obras normais presentes no backup, inclusive quando a extensão/repositório original não está instalado.
- Quando a Source for identificada de modo único, associar a obra à variante exata.
- Quando a Source não puder ser identificada, criar/preservar a entrada local com origem “indisponível/não associada”. Não pular a obra, não inventar idioma e não associar por título aproximado.
- Preservar título, URL externa, nome/identificador legado da Source, descrição, autor, artista, status, gêneros, capa e data, conforme disponíveis.
- Converter categorias em pastas e aplicar as pastas às obras corretas.
- Preservar capítulos e seus dados: URL, número original, título, ordem, data e scanlator.
- Preservar leitura concluída, estado lido/não lido, bookmark/favorito e página exata.
- Preservar histórico, horário/data e duração quando presentes.
- Preservar os metadados e provedores que o upstream já utiliza, sem alterar seu comportamento. Não desenvolver novas contas, tracking, sync, score ou estatísticas externas; não remover nem desativar enriquecimentos existentes.
- Mostrar progresso e relatório individual por obra: importada, já existente, origem não associada, conflito, aviso ou falha.
- Erro em uma obra não pode descartar as demais. Uma falha isolada deve ser recuperável sem reiniciar/importar tudo.
- A importação deve ser idempotente: importar o mesmo arquivo novamente não duplica obras, capítulos ou pastas.
- Nenhuma obra pode ser removida/substituída silenciosamente. Resolver conflitos com regra explícita e prévia.
- No final, reconciliar contagens do arquivo de origem com o resultado importado: toda entrada precisa ter um resultado explicado; nenhuma pode simplesmente sumir.
- Durante o Lote 1.5, validar com fixtures e cópias descartáveis. A importação do backup pessoal Suwayomi será feita somente no início do Lote 2, após o aceite do Lote 1; não importar esse backup agora.

**Testes essenciais:**
- backup com todas as Sources instaladas;
- backup com Source removida/não instalada;
- backup com mais de uma candidata para um Source ID;
- obra local do Suwayomi;
- obra com capítulos lidos, não lidos, bookmarks e página exata;
- histórico com duração e timestamp;
- pastas aninhadas/nomes repetidos, se presentes;
- títulos já existentes no Moku;
- arquivo truncado/inválido;
- falha simulada em uma obra do lote;
- reimportação do mesmo arquivo;
- comparação antes/depois de todos os contadores e campos.

#### Frente C — capa pronta ao abrir ficha/prévia

- A página completa deve receber a capa já disponível no item da Biblioteca/rota antes de terminar a consulta dos demais detalhes.
- A prévia deve usar a capa do item que a acionou imediatamente.
- Os metadados podem continuar carregando; a imagem conhecida não deve desaparecer enquanto isso.
- Não criar sistema novo de cache/pré-carga.

**Entrega do Lote 1:** uma única build integrada Setup Windows x64, com manifesto/SHAs/checksums, cobrindo as duas frentes essenciais e a melhoria pontual de capa. O usuário recebe um checklist único e testa o lote completo. Não entregar build separada para cada subcorreção.

---

### Lote 2 — Ficha, associação de Sources, inventário de capítulos e progresso
**Prioridade P1.**

**Objetivo:** construir a camada completa de gestão e apresentação da obra depois que o Lote 1 garantir a identidade técnica exata de idioma/variante. Este lote não refaz o sistema de idiomas do Lote 1: usa essa identidade para mostrar e operar corretamente múltiplas origens associadas à mesma obra lógica.

- Completar a ficha com a lista de todas as Sources/variantes associadas, mostrando repositório, extensão, Source, idioma e disponibilidade.
- Permitir associar uma nova Source à mesma obra lógica somente quando houver evidência suficiente de identidade; distinguir Adicionar Source, Mesclar obras e Migrar origem principal.
- A associação a uma mesma obra lógica não funde entradas independentes da Biblioteca: variantes PT-BR/EN permanecem registros separados quando a identidade da Source/variante assim exige, com progresso, capítulos e estado próprios. Relacionar Sources nunca pode mesclar estados automaticamente.
- **Associação de Sources e variantes de scan são coisas diferentes:** quando o usuário abre a obra em uma Source, a lista de capítulos e as variantes de cada capítulo vêm somente daquela Source. O vínculo de outras Sources à mesma obra não autoriza reunir scans delas no mesmo expansor.
- Antes de mudar o agrupador, rastrear SeriesDetail → loadSeries → libraryEntry/Tsunagu → activeChapterList. O groupVersions atual usa chapterNumber (ou id quando sem número) como chave e o tipo Chapter não carrega Source ID próprio; comprovar que a lista já está restrita à Source ativa. Se não estiver, corrigir proveniência/escopo na camada de dados antes de agrupar. Não presumir mistura nem presumir isolamento sem teste.
- Mostrar total de capítulos por Source e estados distintos para contagem conhecida, ainda carregando, indisponível e zero real.
- Preservar o agrupamento nativo de scans/edições do mesmo capítulo **dentro da mesma extensão e Source selecionadas**; completar idioma, scanlator/edição e ordenação agrupada por idioma. Não mostrar nome da Source/extensão/repositório em cada variante e nunca misturar variantes de Sources diferentes.
- Antes de exibir/ordenar idioma por variante, auditar o dado realmente fornecido pela extensão. O modelo `Chapter` atual do Moku carrega `scanlator`, mas não possui campo explícito de idioma por capítulo. Não copiar `Source.lang` para cada scan quando a Source selecionada for ALL/Multi, nem inferir idioma pelo scanlator/título. Se o idioma individual não vier do dado real, manter “não identificado” até existir uma fonte confiável para esse metadado.
- Detector conservador de lacunas, indicando intervalos e grau de confiança. Não apontar falsos gaps por especiais, decimais, extras, numeração alternativa ou scanlators diferentes.
- Filtros de capítulos por lido/não lido, bookmark/favorito, scanlator e estado de disponibilidade/obtenção quando aplicável.
- Ordenação por ordem da Source, número ou data; preferências salvas por obra.
- Progresso visual e operacional de obra/capítulo baseado na variante exata já estabelecida no Lote 1; retomar o mesmo Source, capítulo e página.
- Atualização do inventário com status, retry, cancelamento seguro e sem sincronizações duplicadas.
- Não substituir a ficha ou a lista de capítulos da base: completar a experiência existente e os fluxos ausentes.

**Fora do escopo deste lote:** redefinir preferência global de idioma, semântica de ALL, resolução básica do Source ID ou corrigir importação .tachibk; esses fundamentos pertencem ao Lote 1.

**Teste do lote:** obra associada a várias Sources, mas com inventários separados; grupos de variantes com vários idiomas e vários scans no mesmo idioma dentro de uma única Source; conferir agrupamento por idioma sem intercalamento e filtros PT-BR/EN mantendo apenas os scans daquele idioma; confirmar que nenhuma variante de outra Source aparece no expansor. Também testar Source associada/indisponível, associação ambígua, contagens carregando/zero/erro, gaps, filtros, ordenações, atualização, progresso e retomada.

### Lote 3 — Extensões, repositórios, configurações, credenciais e coexistência
**Prioridade P1 — reavaliável conforme bloqueios descobertos nos Lotes 1 e 2.**

**Objetivo:** gerir várias extensões e repositórios simultaneamente sem colisões, perda de configuração ou associação incorreta das obras.

**O que cada termo significa neste roteiro:**
- **Configurações:** opções expostas pela própria extensão/Source (preferências, filtros e parâmetros disponíveis no formulário nativo). Preservar os controles que a extensão oferece; não inventar parâmetros que ela não suporta. O Lote 3 também inclui a seleção central de idiomas na aba Extensions, que aplica em massa somente valores de idioma a controles nativos compatíveis com múltipla seleção.
- **Credenciais:** dados de autenticação exigidos por determinadas Sources, como usuário/senha, sessão, cookies ou tokens. Devem ser isolados por Source, mascarados na interface e guardados de forma segura; nunca aparecer em logs/relatórios. Login WebView só quando necessário e suportado.
- **Coexistência:** manter mais de um repositório ativo e extensões de origens diferentes ao mesmo tempo. Se dois repositórios fornecerem extensões com o mesmo nome, package/slug ou Source ID, o sistema precisa distinguir a origem e impedir que instalar/atualizar uma sobrescreva silenciosamente a outra, suas configurações, credenciais ou associações com obras. A identidade composta proposta é repositório + pacote/extensão + Source ID, desde que a auditoria confirme que a base não oferece solução segura equivalente.

**Escopo:**
- Auditar catálogo nativo, listagem rápida de extensões instaladas e gestão de repositórios.
- Descobrir variantes sem duplicar ações de instalar/remover o mesmo pacote.
- Gerenciar URLs de repositório: adicionar, sincronizar, atualizar, arquivar e reativar; mostrar origem e permitir filtrar por repositório.
- Instalar, atualizar, habilitar, desabilitar, remover e sideload com progresso, erro e retry. Remover extensão nunca remove obras da Biblioteca.
- **Seleção central de idiomas:** oferecer na aba Extensions uma lista de idiomas de conteúdo selecionáveis (PT-BR, EN e outros efetivamente suportados) e sincronizá-la com os controles nativos de idioma de todas as extensões/Sources instaladas que aceitem múltiplos valores. Detectar o schema real da configuração, mapear códigos/valores suportados e reaplicar ao instalar/atualizar extensões. Controles single-select, ausentes ou incompatíveis não recebem parâmetros inventados nem são sobrescritos; exibir claramente a limitação. Não alterar filtros de navegação, Language=ALL, identidade da Source, credenciais ou parâmetros não relacionados a idioma.
- Preservar e exportar/importar configurações de extensão quando suportado; isolar configuração por origem/pacote.
- Tratar credenciais com armazenamento seguro, máscara, validação, sessão isolada e recuperação clara de falha.
- Painel de saúde: Check individual/Check all, concorrência limitada, progresso, cancelamento e classificação de erros.
- FlareSolverr Managed/External/Disabled se a comparação demonstrar que a capacidade aprovada não está presente ou está incompleta; acionar somente diante de desafio compatível, sem processo/browser permanente.
- Preservar obras de extensões removidas como não associadas, sem apagá-las.

**Teste do lote:** dois ou mais repositórios ativos; extensões de nomes/packages repetidos; Source IDs colidentes; instalar/atualizar/remover sem sobrescrita ou exclusão de obras; seleção central PT-BR+EN aplicada às extensões com multi-select/toggles; idioma extra suportado; extensão single-select e sem configuração de idioma sem alteração indevida; persistência após reiniciar e após atualizar a extensão; ALL permanece inalterado; settings e credenciais isolados; sessão inválida; fontes offline, Cloudflare, rate limit e vazias.

### Lote 4 — Biblioteca e gerenciamento de coleção
**Prioridade P1.**

**Objetivo:** tornar a coleção grande fácil de organizar e manter, sem refazer a Biblioteca que a base 0.17 já oferece.

- Preservar abas e pastas nativas; completar Saved/All e compatibilidade com estados legados Downloaded.
- Pastas personalizadas, aninhadas, padrão, contagem, reordenação, mostrar/ocultar abas e caminho completo no seletor.
- Grid/List e suas preferências.
- Pesquisa local, filtros e ordenações por status, não lidas, iniciadas, marcadas, quantidade de capítulos, data adicionada, última leitura, última sincronização e última obtenção.
- Ações individuais e seleção múltipla: mover, marcar, atualizar, diagnosticar e demais ações seguras.
- Atualizações de Biblioteca/pasta/obra com progresso por item, sem falha global silenciosa.
- Membership: mesma obra em mais de uma pasta sem criar duplicata.
- Detector de possíveis duplicatas para revisão manual, nunca merge/delete automático.
- Diagnóstico de capa indisponível, Source removida e carregamento.
- Fluidez/virtualização/scroll em bibliotecas grandes e retorno da ficha à posição correta.
- Preservar o comportamento de capas do 0.17; não criar outro preloader/cache persistente.

**Teste do lote:** Biblioteca pequena/grande, pastas simples/aninhadas, grid/list, filtros e sort, ações individuais/em lote, scroll por pasta, troca de capa, duplicatas e Sources removidas.

### Lote 5 — Descoberta: Pesquisa Global, Source browse, Tags e Popular
**Prioridade P1.**

**Objetivo:** recuperar a experiência de descoberta aprovada nos forks antigos. A pesquisa e o Popular nativos do 0.17 são referências técnicas, não substitutos automaticamente aceitos.

- **Pesquisa Global:** recuperar e comparar a implementação própria anterior. Manter trilhos/resultados separados por Source, identidade visual e idioma, ordem configurável, resultados progressivos, participação independente do Popular, pins/prioridades, estado loading/resultado/vazio/erro/cancelado, ocultação opcional de Sources sem resultados, cancelamento de buscas antigas, histórico e restauração de filtros/scroll/contexto ao voltar de uma ficha. Não portar a Pesquisa Global upstream como solução final sem demonstrar equivalência e aceite.
- **Source browse:** preservar tela e navegação nativas onde funcionarem; completar modos Popular/Latest/Search, filtros suportados, paginação/infinite scroll, retry e retorno ao contexto.
- **Tags/gêneros:** completar AND/OR, filtros nativos ou fallback transparente, metadados cacheados e paginação.
- **Popular Right Now:** recuperar a implementação aprimorada dos forks antigos, que o usuário considera muito superior ao Popular simples do 0.17. Incluir seleção independente e individual de Sources, busca na lista, Select all/Select none, habilitar/desabilitar cada Source, composição/intercalação equilibrada, shuffle/refresh e snapshot estável/retorno de estado. Popular deve permanecer independente da Pesquisa Global. Usar o carregamento rápido nativo como referência ou peça reutilizável somente se a auditoria comprovar que pode coexistir com os controles sem degradar a experiência.
- Não deduplicar obras/edições/variantes de Sources diferentes só por título parecido.
- Medir velocidade e primeira resposta útil antes/depois; não trocar uma implementação melhor por uma mais simples.

**Teste do lote:** várias Sources rápidas/lentas/vazias, idiomas, aliases, tags AND/OR, paginação e retorno; Pesquisa Global sem resultados e cancelada; Popular com seleção individual, todas/nenhuma, fontes indisponíveis, shuffle, refresh e snapshot.

### Lote 6 — Migração individual e em lote entre Sources
**Prioridade P1.**

**Objetivo:** mudar a origem de obras sem perder progresso ou confundir operações diferentes.

- Ação Migrar visível na ficha.
- Pesquisa global de candidatas por título atual, idioma e Sources elegíveis.
- Mostrar metadados, capa, total de capítulos e gaps confiáveis.
- Separar Show entry (inspecionar) de Migrate (efetivar).
- Retorno da inspeção restaura busca, filtros, candidatos e scroll.
- Seleção manual de alternativa, pular temporariamente, excluir do lote atual, cancelar e retry por obra.
- Migração em lote com estado independente, concorrência limitada e rascunho persistente.
- Transferir progresso/página/bookmarks/histórico/pastas quando houver correspondência segura.
- Informar o que não foi mapeado.
- Não remover a Source original nem mesclar automaticamente.

**Teste do lote:** migração individual, destino alternativo, Show entry/Back, confirmação, conflitos, capítulos sem correspondência, lote com sucesso/falha/cancelamento/reabertura e idempotência.

### Lote 7 — Home completa: Highlights, Hero, ambiência e atividade
**Prioridade P2.**

**Objetivo:** ampliar o Hero nativo para o sistema completo de destaques configuráveis, preservando a Home que já existe.

- Até 10 destaques visíveis, configuráveis de 1 a 10; padrão 10.
- Até 5 pins manuais, com prioridade e ordem.
- Origens independentes que podem ser combinadas:
  1. Recently read / últimas lidas;
  2. Recently added / últimas adicionadas;
  3. Popular Now;
  4. Random titles;
  5. Most read by you;
  6. Library ou uma pasta específica escolhida pelo usuário.
- Popular Now deve ter seleção individual de Sources/repositórios, busca na lista e Select all/Select none; não consultar todas as extensões ao abrir Home.
- A origem Library não pode ser apenas genérica: permitir escolher a pasta exata.
- Ordem fixa da composição: pins → últimas lidas → últimas adicionadas → Popular Now → aleatórias → mais lidas → Biblioteca/pasta.
- Deduplicar sem ocultar edições/obras diferentes.
- Cache/TTL e refresh em background sem bloquear a Home.
- Rotação Off/5/8/10/15/30 segundos, padrão 8, setas manuais, indicador de posição e pausa no hover/foco/modal.
- Preservar sinopse Markdown; buscar apenas a descrição do item ativo quando necessário. A descrição permanece visível separada da ambiência, que é somente fundo visual.
- Antes de implementar, comparar a ambiência do fork aprovado com os modos/efeitos realmente presentes no 0.17. Só preservar como concluído se houver equivalência observável; caso contrário, completar Off/Home/Home+Preview/All title pages, backdrop baseado na capa, blur/scrim, cor dominante cacheada e fallback.
- Recent Activity até cinco obras, layout atual + opção compacta/horizontal; aproveitar melhor espaços livres sem perder metadados ou ações.
- Heatmap estilo GitHub, clique em dia, detalhes diário, visão mensal/anual, histórico e estatísticas internas do Moku; rótulos dos meses legíveis, sem corte, com fonte/baseline/espaçamento/alinhamento consistentes.
- Não desenvolver recursos novos de AniList/MAL; preservar os enriquecimentos upstream já existentes, sem remover ou modificar. A atividade/estatística própria do Moku continua baseada em registros locais.

**Teste do lote:** feeds isolados e combinados, 1/10 itens, 5 pins, pasta exata, Popular com Select all/none, dedupe, rotação e pausas, sinopse presente/ausente sem ser substituída pela ambiência, quatro modos de ambiência, histórico/heatmap/estatísticas, zoom 125% como referência e 100% como comparação, tamanhos de janela, nomes dos meses legíveis/alinhados, Hero mais compacto e Recent Activity melhor distribuída. Preservar clique, tooltip/detalhe diário, navegação mês/ano, histórico e estatísticas.

### Lote 8 — Leitor de manga/comics e novels: estabilidade e controles
**Prioridade P2.**

**Objetivo:** preservar o leitor 0.17 e fechar os contratos de leitura sem reescrever o reader inteiro.

- Single Page, Double Page e Long Strip nativos.
- Ajustes Width/Height/Screen/Fill/Original, presets, zoom/pan, LTR/RTL.
- Seek/barra de progresso e Chapter Picker para destino exato.
- Ao entrar em capítulo diferente, começar visualmente na página 1; ao reabrir o mesmo, retomar posição salva.
- Long Strip monotônico: não repetir páginas antigas, não voltar de capítulo e não aceitar callback obsoleto.
- Buffer/trim com âncora visual estável durante carregamento e reindexação.
- A mesma página lógica deve alimentar indicador, progresso e posição visível, inclusive Double spreads.
- Barra inferior/controles devem caber na largura do contêiner em janela restaurada/não maximizada.
- Manter leitor de novels e fontes em português/locais compatíveis.
- Não adicionar filtros de brilho/contraste/etc. não aprovados.
- Derivados processados devem ter fallback instantâneo para original, sem processamento no caminho crítico.

**Teste do lote:** Single/Double/Long Strip, seek nos limites e spreads, capítulo novo/reabertura, append/trim/reverse scroll, callbacks tardios, zoom/pan, resize não maximizado e novels.

### Lote 9 — Preparação de capítulos, automação e upscale local
**Prioridade P2.**

**Objetivo:** transformar a antiga área Downloads em espaço de Preparação para upscale/tradução, não em centro de downloads offline convencionais.

- Escolher obra, Source/variante exata e intervalo inclusivo de capítulos.
- A partir da ficha e do leitor, preparar capítulo atual ou intervalo.
- Obter somente as páginas necessárias como insumo temporário de processamento; não criar cópia offline tradicional automaticamente.
- Fila tipada por obra/capítulo/etapa: obter páginas, upscale, tradução e pipeline combinado.
- Estados reais: aguardando, obtendo, processando, pronto, falhou, pausado, cancelado; pause/resume/cancel/retry/prioridade.
- Retomar tarefa interrompida e reutilizar derivado compatível por hash/parâmetros; impedir jobs duplicados.
- Automação individual por obra e por pasta, com regras visíveis/editáveis e escopo limitado.
- Preparar capítulos novos apenas quando a regra explícita disser para isso.
- Prefetch pequeno/adaptativo (referência inicial 2–3 capítulos) somente se habilitado; leitura tem prioridade.
- Workers dormem sem fila. Não usar polling rápido/varredura contínua.
- Limites de CPU/GPU/RAM/disco e concorrência; reduzir ritmo durante leitura.
- Integração local ao Upscayl CLI, detectar engine/modelo Anime/Vulkan; caminho configurável manualmente.
- Laboratório de amostra por obra, página selecionada/aleatória, comparar 1x/2x/3x/4x quando realmente suportados.
- Comparação lado a lado/slider sincronizado, perfil por obra, manter originais.
- Cache de derivados por hash da origem e parâmetros; limpar derivado sem tocar original.
- Modos Tamanho visual original, Pixels 1:1 e Ajustar à largura; master de alta resolução permanece intacto.
- Fallback imediato ao original se derivado não estiver pronto.
- Não automatizar GUI do Upscayl nem embutir modelos pesados sem decisão separada.

**Teste do lote:** seleção de intervalo, variante correta, queue state/retry/cancel/restart, idle CPU/polling, limitação de recursos, comparação de imagem, perfil por obra, original preservado, fallback e leitura enquanto processa.

### Lote 10 — Tradução de páginas com pipeline contextual
**Prioridade P3.**

**Objetivo:** produzir derivados traduzidos em PT-BR sem substituir a página original.

- Obter original e opcionalmente usar upscale antes do OCR.
- Detectar/segmentar balões e regiões de texto.
- OCR com identificação de incerteza.
- Tradução contextual entre balões/páginas/capítulos, com glossário e consistência de nomes.
- Inpainting para remover texto original.
- Lettering PT-BR na resolução final; nunca aplicar upscale depois do lettering.
- Revisar/comparar original, upscale e traduzido.
- Permitir repetir somente etapa com erro.
- Manter original, upscale, traduzido e combinação como derivados independentes.
- Todo processamento ocorre em background; nunca no caminho crítico de virar página.

**Teste do lote:** páginas simples/complexas, OCR incerto, nomes recorrentes, inpainting, quebra/posicionamento, repetição parcial, comparação e preservação do original.

### Lote 11 — Diagnósticos, armazenamento, portabilidade e acabamento operacional
**Prioridade P2/P3.**

**Objetivo:** fornecer observabilidade e segurança de operação, sem duplicar recursos de backup ou armazenamento que já funcionam no 0.17.

- Diagnóstico geral e da Biblioteca, com evidências por operação.
- Métricas de Search, Popular, Source, ficha, capítulos, imagens, leitor, Library, extensão, inicialização, cache frio/quente e requests.
- Exportação de logs/relatórios sanitizados, sem tokens, cookies, segredos, URLs privadas ou conteúdo sensível.
- Gerenciador de armazenamento distinguindo originais, temporários de preparação, caches, thumbnails, derivados de upscale/tradução e downloads legados.
- Limpeza seletiva com prévia e confirmação; nunca apagar originais/progresso/histórico.
- Verificação de espaço no destino antes de preparar arquivos.
- Manutenção idle sem loops/polling agressivo.
- Melhorias do menu de contexto, diálogos/popovers, scrollbars e acessibilidade apenas onde o inventário de base comprovar lacuna.
- Preservar Discord Rich Presence do 0.17; só corrigir problemas comprovados e testar lifecycle.
- Completar/validar formatos próprios .mokubackup e .mokuext, snapshots e restauração conforme necessário.
- Não desenvolver funções novas de AniList/MAL; preservar integrações existentes. Não tornar Sync entre instalações obrigatório.

**Teste do lote:** diagnósticos, sanitização de logs, StorageInfo, limpeza seletiva, espaço insuficiente, restore em DB descartável, Discord antes/depois do Moku, menus/teclado e regressões de performance.

## 5. Rastreabilidade: quais itens da lista mestra entram em cada lote

A numeração refere-se a docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md. Os itens nativos da base são preservados e testados; não são reconstruídos.

| Lote | Itens da lista mestra |
|---|---|
| Lote 1 | 7–8;
| Lote 2 | 62–86 |
| Lote 3 | 6; 9–29 |
| Lote 4 | 87–102 |
| Lote 5 | 30–61 |
| Lote 6 | 103–111 |
| Lote 7 | 121–147 |
| Lote 8 | 148–166 |
| Lote 9 | 167–194 |
| Lote 10 | 195–201 |
| Lote 11 | 118–120; 202–210; 212–217 |

Itens 1–5 são regras gerais de produto/qualidade e valem para todos os lotes. Itens 65–72 devem ser lidos junto da reconciliação da base: troca de capa/propagação de override pode exigir ajuste, mas cache persistente e pré-carga de capa já existentes no 0.17 não viram novas tarefas. Item 71/72 (cache/pré-carga) não será refeito nem ampliado.

## 6. Como cada lote será entregue

O ciclo de entrega é único por lote, não por funcionalidade:

1. **Preparação interna:** conferir SHAs, branch, documentação, código real, backend, banco, testes e CI. Mapear o que já existe e quais lacunas entram no lote.
2. **Contrato do lote:** definir comportamento, dependências, dados/migrations, riscos, limites e checklist manual completo antes de codificar.
3. **Implementação em conjunto:** trabalhar todas as funcionalidades do lote que não sejam nativas; fazer commits internos quando conveniente, sem pedir ao usuário teste a cada commit.
4. **Validação técnica consolidada:** testes unitários, integração, diagnóstico, typecheck, build frontend/backend, migrations e CI nos SHAs exatos.
5. **Um Setup integrado:** gerar somente um Setup Windows x64 .exe para o lote, com manifesto de SHAs e SHA-256, quando houver alteração executável.
6. **Checklist completo para o usuário:** entregar uma lista única com todos os cenários do lote, dados de teste e o que observar.
7. **Rodada do usuário:** o usuário testa o lote inteiro e relata defeitos. Não avançar ao próximo lote.
8. **Correções:** reproduzir, corrigir e repetir os testes/regressões do mesmo lote; se a correção exigir novo Setup, ele continua pertencendo ao mesmo lote.
9. **Aceite:** registrar o que passou, falhou, ficou limitado, SHA/Setup testado e aceite explícito. Somente então iniciar o lote seguinte.

Não esperar por atualizações futuras nem prometer trabalho em segundo plano. A execução será feita em cada sessão disponível, retomando do handoff e do plano.

## 7. Como novas ideias e pedidos entram no plano

Quando o usuário disser que uma funcionalidade seria interessante, pedir uma alteração ou descrever um novo comportamento:

1. entender a intenção e procurar se já existe na base, nos forks antigos, na lista mestra e na documentação;
2. evitar duplicar algo que o 0.17 já oferece;
3. se for uma mudança válida, incluir/ajustar a funcionalidade na lista mestra de 217 itens (ou acrescentar novo item sem apagar rastreabilidade);
4. associar a ideia ao lote correspondente, ou criar lote/sub-lote se não couber com segurança;
5. registrar prioridade P0/P1/P2/P3, dependências, impacto em dados e performance, testes e motivo da posição;
6. atualizar esta roadmap, plano de execução, handoff, índice e prompt de continuidade;
7. não começar a implementar a ideia imediatamente só porque foi mencionada. Primeiro avaliar a ordem segura. Exceção: o usuário pode explicitamente pedir que a solicitação entre no lote ativo ou seja tratada como urgente.

Alterar a ordem dos lotes requer justificativa registrada. P0 de leitura/importação não pode ser adiado por melhorias visuais ou recursos de conveniência.

## 8. Status oficiais

Usar estes estados por lote:
- AGUARDANDO PARECER DO USUÁRIO
- PLANEJADO
- EM IMPLEMENTAÇÃO
- EM VALIDAÇÃO TÉCNICA
- AGUARDANDO TESTE DO USUÁRIO
- CORREÇÕES NECESSÁRIAS
- ACEITO
- BLOQUEADO

Estado inicial:
- Pré-flight de base: documentação/código parcialmente conferidos; build isolada e verificação completa ainda necessárias.
- Lote 1: NÃO ACEITO; ciclo Lote 1.5 — CORREÇÕES NECESSÁRIAS. O Setup `L1-v1.0.0` foi retirado porque o backend usava `%APPDATA%\Tsunagu`; fix `af193b49a4bfad332a26427f6d50cb4a1f758624` passou Desktop/Rust CI, mas o runtime Windows ainda precisa validar o caminho app-specific. Próximo candidato `L1-v1.0.1`/app `0.17.1` permanece PLANNED.
- Lotes 2–11: PLANEJADOS, condicionados ao aceite do lote anterior.
- Nenhuma funcionalidade nova implementada por este roteiro.

## 9. Itens fora de escopo obrigatório

- AniList/MyAnimeList: não desenvolver novas funções de conta, tracking, status, score, sync ou estatísticas externas; preservar os enriquecimentos já fornecidos pelo upstream, inclusive provedores como MangaBaka. Não remover nem desativar o que existe.
- Sync entre instalações: não aprovado como requisito; não incluir nos lotes sem decisão explícita.
- Downloads offline convencionais como finalidade principal: não. A área é Preparação.
- Novo cache persistente/preload de capas/CoverWarmup: não. Reutilizar a capa já disponível ao abrir ficha/prévia é o único ajuste aprovado.
- Filtros visuais adicionais do leitor e anotações Markdown privadas: não aprovados.
- Merge, migração, associação ambígua, exclusão ou limpeza automáticos: proibidos.

## 10. Próxima ação

Continuar o ciclo Lote 1.5 em validação de runtime: executar uma única build versionada Moku Next Test quando a reserva `L1-v1.0.1` estiver pronta e testar o perfil app-specific; Sources EN/PT-BR/ALL; Home/Recentes/Histórico; navegação, progresso e bookmarks por Source; retomada quando pageCount é descoberto só após fetch; leitura online/offline; Single/Double/Long Strip; capa imediata; G1/G3/G4; .tachibk em DB descartável; e Discord Rich Presence. Não usar `L1-v1.0.0`, não tocar `%APPDATA%\\Tsunagu` nem o backup pessoal. O aceite do usuário continua obrigatório antes de abrir o Lote 2.


## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.


### Atualização da validação do Lote 1 — 01/01/2027

A rodada Moku Setup `53204317968` foi acionada após as correções de portabilidade do sandbox Kotlin. Moku frontend e Rust passaram; Go build, vet e suíte completa passaram no job Linux/Nix. As seis cross-compilações estavam em andamento na última consulta. A etapa Windows ainda precisa validar o backend Windows e Gradle (incluindo os testes corrigidos), produzir o runtime jlink, montar Tauri/NSIS e verificar Setup + manifesto + SHA-256. A entrega continua bloqueada até todos esses gates e teste manual integrado; nenhum artifact está aprovado neste momento.


### Atualização técnica do Lote 1 — 01/01/2027

- Moku `868ff280d0a1b1aa5a1941d04f46eed79bcbb223`: idioma da Source atravessa o adapter da Biblioteca e é exibido na ficha, leitor de mangá, leitor de novels e versões alternativas de capítulo. A normalização vem do idioma da Source exata; não usa preferência global/fallback.
- Tsunagu `3c2dd670e7a2f891cf3194d4a897a6491212235e`: importação agora é transacional por obra. Um item defeituoso não desfaz entradas vizinhas nem interrompe as posteriores; há teste com trigger de falha simulada.
- O código de importação preserva metadados de Source separadamente dos campos enriquecidos por provedores. Nenhum provedor AniList/MAL/MangaBaka foi modificado.
- **Gate ainda ausente:** prévia/reconciliação read-only do .tachibk antes de importar. Deve identificar new/existing, Source instalada/resolvida, Source ausente (a preservar), Source ID ambígua (sem associação automática), conflito e entrada não associável; só depois de revisão/confirm o backend pode gravar.
- A execução Setup `53206568956` foi iniciada antes de Tsunagu `3c2dd67` e não valida a correção per-item. O Moku Desktop run `53206568937` passou no SHA `868ff28`; Rust/Setup estavam em andamento. Sem Setup aprovado.
- Comparação de backup real e teste manual isolado permanecem pendentes. Não avançar para o Lote 2.


### Atualização técnica do Lote 1 — DOC-2027-01-01-020 (01/01/2027)

- A prévia pré-importação deixou de ser pendência de implementação: Tsunagu `bf59c41` fornece `POST /api/backups/preview`; Moku `ba06ded` exige essa etapa e confirmação explícita antes de chamar o importador.
- Classificação por entrada inclui new/existing/conflict/invalid/unassociable e Source local/resolved/unavailable/ambiguous; matching usa Source ID + ExternalID exatos, sem heurística por título/nome. Prévia não altera banco nem cria pastas.
- O importador executa uma obra por transação e continua após falha isolada; duplicatas do arquivo e URLs vazias são puladas com warning. Proveniência ambígua persistida não escolhe uma linha arbitrária.
- O run Setup `53208087125` falhou no Go test mas fixou Tsunagu antigo `7a44eeb`, antes do HEAD `bf59c41`. Build/vet passaram; uma expectativa de contagem e outra de isolamento falharam e foram corrigidas em `bf59c41`. Nenhuma cross-compilação/etapa Windows/Setup foi executada; nenhum artifact.
- Moku Desktop `53208087065` e Rust `53208087041` passaram no HEAD `ba06ded`.
- **Status:** Lote 1 permanece EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA. Gate imediato é CI integrada no par atual; depois Setup isolado, checagem de capa/source/progresso, comparação com backup descartável e review manual. Não avançar ao Lote 2.


### Atualização técnica do Lote 1 — DOC-2027-01-01-021 (01/01/2027)

- Moku `cecc3bd` bloqueia ações que podem mudar o DB ou apagar o backup enquanto a prévia está pendente. Isso evita confirmar resultado calculado sobre estado mutado.
- Tsunagu código `c5ee3b9` corrige erro de compilação no handler de prévia de backup armazenado, introduzido pelo uso do leitor com limite.
- Run integrado `53209085452` fixou `c0dc379` e falhou em Go build por `undefined: err`; vet/test/cross-compile/Windows não executaram. Correção ainda não testada pela CI.
- Cover reuse audit: a ficha reutiliza imediatamente a thumbnail que já pertence à obra da Biblioteca, por identidade de Source; nenhuma nova cache/preload. Teste visual manual segue pendente.
- Estado continua EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA. O próximo gate é uma nova CI integrada em Moku `cecc3bd` + Tsunagu `f332219`; sem Setup/aceite ainda.


### DOC-2027-01-02-022 — Setup integrado Lote 1 aprovado em CI (02/01/2027)

- Moku código `4e95e591a107602e042feaace5aa8b1287bcf5df`; Tsunagu código exato testado `f332219eaee5ce0632db0f123bd339a5884b52b1`.
- CI integrada `53209540262`: Go build/vet/test, seis cross-compilações, backend Windows, Gradle test + shadowJar, jlink, Tauri/NSIS x64, manifesto/SHA-256 e upload passaram; Moku frontend `53209540332` e Rust `53209540276` também passaram.
- Setup `Moku-Next-Test_0.17.0_x64-setup.exe`, 127,961,267 bytes, identifier `io.github.MokuProject.Moku.Next.Test`. SHA-256 `3e2c344e49de80f240b03f19efd8e596fc0467ded9e627a84e4bae9ee0aa5bff`.
- NSIS mostrou três warnings 6040 sobre LangString `choowHowToInstall`; não houve erro de build/payload. Registrar para revisão de acabamento, sem reconfigurar dependências após a CI aprovada.
- Estado: **AGUARDANDO TESTE DO USUÁRIO**; não iniciar Lote 2 até review/aceite e eventual correção no mesmo lote.


#### Refinamentos da Home confirmados em 02/01/2027 — Lote 7, não implementar agora

- Usar 125% como zoom de referência preferido; comparar 100% e tamanhos de janela relevantes, sem alterar à força a escala do Windows.
- Compactar cuidadosamente a área superior/Hero com obra, capítulos, metadados e descrição, melhorando a densidade e reduzindo scroll excessivo sem descaracterizar o design.
- Exibir a descrição/sinopse quando disponível, separada da ambiência; o fundo nunca substitui o texto.
- Aproveitar melhor o espaço livre de Recent Activity sem retirar dados ou ações.
- Corrigir fonte/cortes/baseline/alinhamento/distribuição/espaçamento dos nomes dos meses do heatmap.
- Preservar clique no dia, tooltip/detalhes, histórico, seletor e navegação mês/ano e estatísticas.
- Refinamento de itens de Home existentes; não entra no Lote 1.5.


#### Evidência técnica adicional de idioma/Sources — DOC-025 (02/01/2027)

- Tsunagu `extensions.sql`: `QueryExtensions`/ `ListExtensionLanguages` excluem `package_name` contendo `#`; o campo `lang` do filtro se aplica às entradas base do catálogo.
- Tsunagu `ListExtensionSources` retorna a Source da extensão primeiro e depois entradas com package `base#sourceId`.
- Tsunagu `UpsertExtensionLanguage` cria Sources adicionais com `enabled=false`; `ListInstalledExtensions` retorna somente `installed=true AND enabled=true`.
- Teste `backend/internal/sync/extension_languages_test.go::TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` comprova: antes de habilitar uma língua adicional, a navegação só lista a Source principal; depois de habilitar a Source adicional, ela também aparece; desinstalar o package base desinstala seus filhos.
- Moku `ExtensionSettingsPanel.svelte` exibe switch “browse language” para linhas com package `#` e atualiza o estado ao alternar. O filtro de idioma da tela `Extensions.svelte` é separado (null = All).
- Não confundir o toggle de Source adicional com as preferências nativas de conteúdo na mesma Source ou com o idioma por capítulo. O fluxo visto pelo usuário precisa ser reproduzido antes de mudar implementação.

### DOC-2027-01-02-026 — Evidência textual do toggle de idiomas e estado do workflow antigo

- O locale inglês existente em `src/lib/i18n/locales/en.json` traz `extensions.sourceSettings.languagesHint`: “Switch on the languages you want to browse. Titles you already have work either way.” O label é `Browse {{name}}`. Isso confirma que o painel pede para ligar as línguas que a pessoa deseja navegar e informa que títulos já salvos continuam funcionando quando uma língua é desligada.
- Esse texto é evidência de que o controle de Sources adicionais é intencional; ainda não comprova que seja a tela que você estava descrevendo. A tela/caminho exato precisa ser identificado antes de qualquer alteração.
- A execução Setup antiga `53280665954` continua em progresso no job Windows no momento desta atualização; o job Linux/Nix passou, mas não há artifact ainda. Foi disparada automaticamente antes da remoção do trigger de push, não tem release ID e permanece proibida para distribuição.
- Corrigida a duplicação de título na numeração da especificação §2 (catálogo agora aparece uma única vez como §2.6). Próxima ação da roadmap corrigida para Lote 1.5, sem indicar que o Setup anterior aguarda review.


### DOC-2027-01-02-028 — Resultado das validações (02/01/2027)

- Correção da variante primária Moku `a1acfe06fdedbddf6e16eeab324603204ea139ca`: Desktop CI `53283148561` e Windows Rust CI `53283148585` concluíram success.
- Run de Setup antigo `53280665954` concluiu e gerou artifact `18458753842`, mas não tinha release ID e usou `0.17.0`; é build interna não distribuível, não solicitar teste.
- O próximo candidato versionado segue `L1-v1.0.1`/0.17.1 PLANNED; gates Lote 1.5 continuam ativos.


## DOC-2027-01-02-029 — Correção de agrupamento e filtro de variantes

A auditoria comparativa com o fork aprovado encontrou duas regressões na tela Extensions: (1) o agrupamento descartava `repositoryId` e misturava extensões homônimas de repositórios diferentes; (2) o filtro concreto escolhia o package primário correto, mas ainda passava irmãos EN/ALL ao cartão expandido. O novo helper `src/lib/core/extensionGrouping.ts` restaura a chave por repositório/tipo/nome-base, filtra os membros do grupo por idioma e fornece uma chave estável para lista/expansão. Testes cobrem isolamento por repositório, PT-BR sem irmãos de outros idiomas e visão All irrestrita. Código Moku `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288`; run Desktop `53288200645` identificou cinco propriedades duplicadas apenas no fixture do teste; correção do fixture em `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`; a validação posterior, pendente no momento do registro DOC-029, foi concluída com sucesso e está registrada em DOC-030. Tsunagu inalterado em `42247c388b6f1007a274da41b9c86417cf6cf86d`. Lote 1.5 permanece ativo; sem Setup.


## DOC-2027-01-02-030 — CI e auditorias concluídas nesta sessão

Moku Desktop Validation `53288414256` e Windows Rust Validation `53288414224` concluíram **success** no SHA `7cccd9df1b1691e3eacfe35670cb86a7a55da1f4`. Frontend check/diagnósticos, traduções, testes unitários, build estático e testes Windows Tauri passaram. A falha anterior `53288200645` era fixture de teste com propriedades duplicadas, corrigido em `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`.

Auditoria da capa: cache da rota reutiliza somente o mesmo media ID e, para Source, também exige `extensionId + sourceEntryId`; quatro testes existem. A ficha entrega a capa via `seriesState.activeManga`/fallback do cabeçalho, sem novo preload; runtime visual ainda pendente.

Auditoria estática do importador atual Tsunagu: 12 testes já existem; código preserva Source indisponível/ambígua, capítulos, DateFetch, bookmarks, progresso, histórico, categorias e tracking. O teste de enriquecimento verifica preservação de metadados do provider, separando-os da descrição da Source. Nenhum provedor foi alterado. Não foi executado novo Go suite nesta sessão e nenhum workflow Actions foi retornado para o HEAD Tsunagu `42247c388b6f1007a274da41b9c86417cf6cf86d`.

Lote 1.5 continua ativo; Setup `L1-v1.0.1` permanece PLANNED. Gates manuais: isolamento real do diretório Tsunagu no Windows, reprodução precisa do filtro/idioma relatado, teste visual da capa e fixtures .tachibk em DB temporário. Sem ações em instalações/AppData/banco/backups reais; sem avanço para Lote 2 e sem Setup nesta etapa.


## DOC-2027-01-02-032 — Reader com Source exata

Foi confirmado que o backend novo usava `titles.Try` em `Chapter.Pages`, `servePage` e prefetch. `Try` podia preferir uma Source alternativa lembrada por 30 min; `ListChapterAlternates` do SQL atual não filtrava idioma. O fork antigo limitava fallback a idioma conhecido/igual, mas ainda cruzava Sources — incompatível com a regra mais recente de Source independente registrada em `PROJECT_CONTINUITY.md`.

Tsunagu adiciona `Serving.Own` e usa a Source gravada no próprio capítulo em Graph Pages, REST imagem, prefetch e texto de novels. Downloads locais seguem primeiro. Teste novo força uma fallback genérica para Source B e comprova que Own ainda retorna Source A. Código `0cef187`, HEAD final `becef41`. O workflow Go/Sandbox deveria rodar build/vet/test/cross-compile/Gradle, mas não há runs nem commit checks expostos para este SHA; o teste novo segue sem execução. Sem Setup: reader end-to-end, CI Tsunagu, isolamento Windows, idioma/capa e aceite continuam bloqueadores do Lote 1.5.


## DOC-2027-01-02-035 — Retomada por Source exata (02/01/2027)

Lote 1.5: Moku resolve capítulo histórico pelo ID, confirma `mediaId + sourceId`, consulta somente `chapters(mediaId, extensionId, externalId)` e mantém inventário alternativo em snapshot temporário separado da Source ativa. Home/Recentes/Histórico preservam capítulo e página; cabeçalho mangá/novel mostra o idioma da extensão exata. Testes recusam inventário misto/obra errada e patches cruzados. Moku Desktop `53294216428` e Windows Rust `53294216405` passaram no SHA `6ea7718c4445f9775263111ce2ddbeab363686e2`. Tsunagu run integrado `53292870981` passou Go build/vet/test, seis cross-compilações e Gradle no SHA pinado `099a273344e4d2dd8c5bb333dd8b35abd372571a`. Isso fecha CI automatizada de código; **não** fecha o teste end-to-end no Windows. Permanecem runtime isolado, Sources EN/PT-BR/ALL reais, reader Single/Double/Long Strip, páginas/imagens reais, progresso, offline/local, capa imediata, filtro/toggle exato, .tachibk em DB descartável e aceite do Lote 1. Nenhum Setup; Lote 2 bloqueado.


## DOC-2027-01-02-036 — Carregamento e ações pelo registro da Source do leitor (02/01/2027)

### Último fechamento técnico
- Moku HEAD de código: `0ab22a1184d84fff5e310f4a4cf839530534ea29`. Além do fluxo Home/Recentes/Histórico já descrito em DOC-035, a busca do capítulo usada pelo carregador de páginas agora prefere o snapshot da Source atualmente aberta e só recorre ao inventário ativo quando o capítulo não está no snapshot.
- `getPagesForChapter()` e o cálculo de `opening/lastPageRead` em `chapterLoader.ts` consultam `readerChapterRecord(mediaId, chapterId)`. Isso mantém no mesmo contexto a decisão sobre páginas locais, PDF, page count e retomada de capítulos de Sources alternativas; não basta apenas obter o capítulo certo na rota.
- `MangaReader.chapterById()` também resolve ações de página/bookmark pelo registro source-scoped, em vez de procurar primeiro a lista do reader filtrada e depois o cache ativo. O helper `findReaderChapterRecord()` prefere o snapshot da Source exata e usa a lista ativa somente como fallback.
- `readerPageFromProgress()` mapeia a fração de progresso e o page count para `lastPageRead` 1-based, como no inventário normal. O `jumpTo` explícito vindo da Home/Recentes/Histórico continua tendo prioridade sobre esse fallback. Testes cobrem inventário alternativo vs ativo, progresso válido, progresso ausente/concluído e limite inferior.
- Nenhuma lista da Biblioteca é unida à lista alternativa; não há alteração de Source ativa, contagens globais, migration ou schema GraphQL.

### Validação automatizada — SHAs exatos
- Moku Desktop Validation run `53298831844`: **success** no SHA `0ab22a1184d84fff5e310f4a4cf839530534ea29`; passaram Svelte/TypeScript, traduções, testes unitários e build frontend de produção.
- Windows Rust Validation run `53298831827`: **success** no mesmo SHA; `cargo test --lib` passou.
- Tsunagu branch `work/windows-desktop` HEAD documental: `0160c7cbbfb08f74e044182415ed58e7b41c0aad`. O commit é documental; o código backend testado é o mesmo do ancestral funcional `7fa4ab884e339a93de466ef2245fcf4f21e01854`.
- Moku workflow backend run `53297662062` fixou o SHA Tsunagu exato `0160c7cbbfb08f74e044182415ed58e7b41c0aad` e concluiu **success** em Go build/vet/test, seis cross-compilações (Windows/Darwin/Linux amd64/arm64) e Gradle Sandbox. Logs confirmam o SHA pinado, as seis plataformas e `BUILD SUCCESSFUL`.
- Avisos do cache Nix/limite de API foram não fatais; a conclusão do workflow e todos os passos de build/test/cross-compile/Gradle foram success.

### Estado do lote e validação que falta
- Implementação e CI automatizada de código estão verdes; isso **não** comprova leitura end-to-end com uma extensão real nem aceite do Lote 1.
- No Windows, testar capítulo de Source alternativa por Home/Recentes/Histórico, retomada na página correta, navegação seguinte/anterior, páginas e imagens, ações de bookmark/mark-read e progress saver. Confirmar também o cabeçalho com a variante correta e que a Biblioteca/contagem da Source ativa não absorve o snapshot.
- Exercitar source original indisponível ou falhando, Source alternativa disponível, capítulo já baixado com extensão ausente e PDF/local; verificar que o leitor permanece na identidade do próprio capítulo e que os capítulos vizinhos só vêm do inventário dessa Source.
- Continuam abertos: isolamento real do diretório Tsunagu sob o Moku Next Test (nunca `%APPDATA%\\Tsunagu`), filtro/toggle ALL/EN/PT-BR na tela exata, Single/Double/Long Strip, seleção de página 1/intermediária/final, scroll/jump, late decode/reflow/cancelamento, G1 refresh, G3 abertura pela linha exata da Biblioteca, G4 offline/local, reuso visual imediato de capa, .tachibk em DB descartável e Discord Rich Presence.
- Nenhuma instalação, AppData, DB real, backup pessoal, migration ou integração AniList/MAL/MangaBaka foi alterada. O Lote 1 não foi aceito; Lote 2 permanece bloqueado; nenhum Setup foi gerado e `L1-v1.0.1`/app `0.17.1` continua `planned`.


## DOC-2027-01-02-037 — Retomada pós-fetch e bookmarks de Sources alternativas (02/01/2027)

### Correções finais desta rodada
- Moku HEAD de código: `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`.
- Quando a Source não informa `pageCount` antes de consultar as páginas, `chapterLoader.ts` agora usa a quantidade real de URLs retornadas para converter a fração `readingProgress.progress` em página 1-based. O helper compartilhado `readerPageFromProgress()` faz a conversão; `jumpTo` explícito de Home/Recentes/Histórico e `resumePoint` exato continuam tendo prioridade.
- A consulta de conteúdo, o cálculo de retomada, o page count/PDF/local e as ações por capítulo usam `readerChapterRecord(mediaId, chapterId)`, que prefere o snapshot da Source aberta e só usa o inventário ativo como fallback.
- `BookmarkList` deixou de exigir um objeto Chapter vindo da lista ativa. Mostra o nome persistido do bookmark quando a Source não está carregada e abre por `chapterId + page`. Leitores e ficha encaminham a rota exata, para o backend/Moku resolverem o `sourceId` persistido; não é necessário fundir inventários nem procurar por número/título.
- A primeira CI após mudar o contrato detectou um consumidor antigo em `SeriesActions.svelte` que ainda passava Chapter; corrigido em `040b8d7`. A CI final abaixo cobre o contrato atualizado em BookmarkList, ReaderControls e SeriesDetail.

### CI exata
- Moku Desktop Validation run `53299878453`: **success** no SHA `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`; Svelte/TypeScript, traduções, testes unitários e build frontend de produção passaram.
- Windows Rust Validation run `53299878462`: **success** no mesmo SHA; testes da biblioteca Tauri passaram.
- Tsunagu permanece sem alteração de código nesta correção; o backend exato `0160c7cbbfb08f74e044182415ed58e7b41c0aad` já passou no run integrado `53297662062`: Go build/vet/test, seis cross-compilações e Gradle Sandbox. Esse SHA é documentalmente mais novo, mas o seu código de backend é o que foi verificado no job.
- Não houve Setup/artefato, bump de versão, acesso a AppData, instalação, DB real, migration ou uso de backup pessoal.

### Validação manual ainda necessária
- Abrir um bookmark de uma Source alternativa tanto no popover do leitor quanto no popover da ficha; confirmar que abre o chapterId certo, a Source real no cabeçalho e a página salva.
- Para Sources online sem `pageCount` inicial, confirmar retomada pela fração quando a lista de páginas revela o total; confirmar que o page jump explícito do histórico e o resumePoint do servidor prevalecem.
- Exercitar a navegação entre capítulos da Source alternativa, páginas/imagens reais, progresso/mark-read, leitura local com extensão removida, Source original falhando e variante alternativa disponível.
- Lote 1.5 segue em correções/revalidação; Lote 1 não aceito e Lote 2 bloqueado. `L1-v1.0.1`/app `0.17.1` continua `planned`. Continuam pendentes perfil Tsunagu app-specific no Windows, semântica real ALL/EN/PT-BR, reuso visual da capa, G1/G3/G4, regressão Single/Double/Long Strip, .tachibk em DB descartável, Discord Rich Presence e aceite explícito do usuário.


## DOC-2027-01-02-038 — preservar LastPageRead de capítulos concluídos (02/01/2027)

- Correção no Tsunagu-Next, branch `work/windows-desktop`, commit `41c315e6d9789fe5e911754c1e7a99f0eafd0292` (pai `0160c7cbbfb08f74e044182415ed58e7b41c0aad`).
- Antes, a importação .tachibk só restaurava `LastPageRead` quando `Read=false`; para capítulos concluídos, mantinha o estado lido, mas descartava a página física. A exportação também omitia a página salva quando `Read=true`.
- Agora o import restaura separadamente `Read/Completed` e `LastPageRead`; a conversão permanece Mihon 0-based para Moku 1-based. O export grava a página persistida independentemente de `Read`.
- O fixture `TestARestoredBackupExportsTheSameReadingState` agora inclui um capítulo concluído com `LastPageRead=8`, exigindo round-trip sem perda. Não houve alteração de schema/migration e nenhum banco ou backup real foi usado.
- Validação integrada: rerun do job `165056128579` na execução Moku `53297662062`, tentativa 2, criou job `165068054123`. Checkout e verificação de SHA foram concluídos; Go build/vet/test/cross-compile ainda estava **in progress** e Gradle Sandbox pendente na última consulta. O commit funcional Tsunagu desta correção é `41c315e6d9789fe5e911754c1e7a99f0eafd0292`; depois, o registro de continuidade gerou o HEAD documental `621a95c68da4c5ed5e41c60dd393558024233715`, sem mudanças de código. Falta confirmar nos logs que o job pinou o commit funcional 41c315e e o resultado final.
- Release `L1-v1.0.1` / app `0.17.1` permanece **planned**. A correção não fecha gates manuais nem autoriza Setup ou aceite.

## DOC-2027-01-02-039 — Preservação de entradas órfãs e reconciliação de duplicatas Suwayomi (02/01/2027)

### Objetivo e decisão

O usuário reiterou que nenhuma obra do backup Suwayomi/Tachiyomi pode desaparecer, em especial obras já lidas ou terminadas. A retomada exata do capítulo é desejável, mas opcional quando não houver identidade/URL confiável. A prioridade é conservar cada obra e o seu estado verificável, sem associação aproximada por título.

### Estado inicial e comparação com a implementação aprovada

- Moku-Next branch `work/windows-desktop`: HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`.
- Tsunagu-Next branch `work/windows-desktop`: HEAD inicial `621a95c68da4c5ed5e41c60dd393558024233715`.
- Fork antigo FujiKrieg/Tsunagu foi consultado somente para leitura; nenhum arquivo, branch ou workflow antigo foi alterado.
- O importador ativo já tinha transações por obra, associação por identidade exata, Source indisponível, capítulos, bookmarks, progresso, página, histórico e DateFetch. A comparação mostrou que o importador antigo descartava URLs locais inválidas, não restaurava LastPageRead/DateFetch e limpava gêneros globais da obra; a implementação ativa é superior nesses pontos e foi mantida. A correção de duplicatas completa esse comportamento sem copiar regressões do fork antigo.

### Alterações no Tsunagu-Next

Commits sequenciais em `work/windows-desktop`:
- `8dcf71c526d8c95bc349846becc3111ca7298e8b` — implementação inicial de preservação sem URL, IDs internos para capítulos sem URL, export round-trip e migration 0048.
- `6015446df09c0508b2dc7bb595a1e4577e12205e` — correção de prévia/import local inválido.
- `f3f9c162a2f7643cb841035f39836502bcb59500` — conversão nullable do status.
- `39927a2b1b0e05ae028986f23eb6d6b3994e1b0b` e `5dd78a133479f92e1f401bfe1488ed51826bd749` — separar estado do registro de Source não associável e corrigir os totais da prévia.
- `b457346f8927f44e8c0e0099ffa4fa2f69642da0` — mesclar metadados incompletos sem apagar dados mais ricos e manter a maior página salva entre linhas duplicadas.
- `cf5d4766ea255a11d94f38aeb03d5a65808a7f51` — não rebaixar progresso concluído quando duplicata posterior indica estado parcial.
- `1d3e6f4361eda8ef662f90b6e28cf00e980cd3c0` — mesma proteção para metadados de Sources locais; export não emite histórico sem URL de capítulo confiável.

Arquivos funcionais:
- `backend/internal/backup/import.go`: entradas sem URL externa ou com URL Local inválida passam a ser preservadas como registros de Biblioteca, com `extension_id=NULL`, `package_name=""` e o ID numérico legado retido. Não se atribui extensão por número ou título. IDs de sincronização determinísticos mantêm entradas órfãs distintas; a reimportação do mesmo backup permanece idempotente.
- Duplicatas com par exato `Source ID + URL` são reconciliadas na mesma obra, em vez de a segunda linha ser descartada. Pastas, capítulos, progresso concluído, bookmarks, gêneros e metadados disponíveis são unidos. Campos vazios de uma linha posterior não substituem título/descrição/capa/autor/artista/status existentes. Para o mesmo capítulo, conclusão é monotônica e a maior página salva prevalece entre duplicatas do mesmo backup.
- Capítulos sem URL recebem identificador interno reservado, distinto por entrada/capítulo; o identificador sintético nunca é exportado como URL. O backup exportado mantém URL vazia. Histórico que não pode ser ligado por URL não é exportado como se tivesse identidade confiável.
- O helper mantém a descrição compartilhada de metadados de provedor fora da escrita do backup; as rotas existentes `titles.Resolve` e o merge de gêneros por Source continuam ativos. Nenhum código de integração AniList/MyAnimeList/MangaBaka foi removido, desativado ou refatorado.
- `backend/internal/backup/preview.go`: a linha mostra `novo/existente` como estado do registro e `Source não associável` como condição distinta. Isso não transforma a obra preservável em item inválido nem bloqueia a importação.
- `backend/internal/backup/export.go`: IDs legados incluindo o reservado 0 são preservados quando a Source atual não existe; IDs sintéticos de capítulo são convertidos de volta para URL vazia.
- Migration `0048_keep_unaddressable_mihon_entries_unlinked.sql`: os quatro gatilhos de reassociação automática exigem `external_id != ''`; Source ID numérico sozinho não pode associar obra sem URL.
- `backend/internal/backup/identity.go`: identidade determinística local para entradas/capítulos não endereçáveis.
- `backend/internal/backup/importdb_test.go`: acrescentados testes de reconciliação de duplicatas com capítulos/pastas/estado concluído e metadados esparsos; preservação/idempotência de entradas sem URL; exportação round-trip e proteção contra relink por Source ID isolado. O teste de duplicata verifica página 1-based 16, progresso 1, descrição/título preservados e dois capítulos concluídos.

### Validação e limites

- O Tsunagu SHA anterior `41c315e6d9789fe5e911754c1e7a99f0eafd0292` foi validado pelo job integrado Moku run `53297662062`, job `165068054123`, que terminou `success` (Go build/vet/test, seis cross-compilações e Gradle Sandbox). Isso valida apenas aquele SHA anterior, não os commits deste registro.
- Para o código novo, foi reexecutado o job integrado Moku `53297662062`; job da tentativa atual `165081898258` estava `in_progress` na última consulta. A execução precisa comprovar o SHA exato pinado e terminar com `success` antes de considerar a validação técnica concluída.
- Não houve compilação/teste local nesta sessão; não declarar os testes novos aprovados até resultado efetivo da CI.
- Migration 0048 foi criada, mas não executada em banco. Nenhum backup pessoal, banco real, AppData, instalação, repositório de extensões, arquivo do usuário ou Setup foi alterado/usado.
- Sem URL de obra/capítulo não há identidade remota segura para abrir a Source nem para reconstituir histórico exato. O catálogo, metadados disponíveis, capítulos e estado lido/bookmark/página permanecem preservados como item não associável; não fabricar uma URL nem associação. A retomada de leitura desse item permanece uma limitação aceita nesta fase.

### Estado do lote e próximo passo

Lote 1.5 continua ativo; Lote 1 não foi aceito e Lote 2 continua bloqueado. Nenhum Setup foi gerado. Próximo passo: encerrar a execução CI que está em pós-etapas, examinar a falha Go quando os logs estiverem acessíveis, validar exatamente `d80bb60ccfe2229867c0ab8b721cbe53be4d689e` e corrigir no mesmo lote. Em seguida: fixture .tachibk descartável, runtime Windows, gates integrados e review/aceite. Somente depois considerar `L1-v1.0.1` / app `0.17.1`.


## DOC-2027-01-02-040 — Chaves estáveis, prévia de preservação e CI pendente (02/01/2027)

### Escopo e decisão

Continuação do DOC-039 dentro do Lote 1.5. Nenhuma obra do backup pode ser descartada por falta de URL/Source; status de leitura/conclusão deve permanecer. Retomada exata é opcional quando o capítulo não possui uma identidade externa confiável. Nunca associar por título aproximado.

### Estado exato antes desta revisão

- Moku-Next `work/windows-desktop` code HEAD: `5428e2e37f2cba10fd9fb67841adf25eac30e025`; neste ciclo só documentação canônica Moku foi atualizada, sem alteração funcional no Moku.
- Tsunagu-Next `work/windows-desktop` code HEAD atual: `d80bb60ccfe2229867c0ab8b721cbe53be4d689e`.
- Moku docs commit anterior: `c284f4397e74e2b16032722836879c19aa1d5eaf`.
- Tsunagu docs espelho anterior: `67e5ed54b40c17bfb73c8f0069095795143b8e6d`.
- Os repositórios FujiKrieg antigos foram somente leitura. Nenhum branch `main`, upstream, instalação, AppData, banco ou backup pessoal foi modificado.

### Alterações de backend após DOC-039

Commits adicionais no Tsunagu, sempre em `work/windows-desktop`:
- `46217199728f4fe7f63ca775a0b845842d694980` — torna as chaves locais de entradas/capítulos sem URL independentes de progresso, leitura, bookmark, fetch, categorias e outras propriedades mutáveis. A identidade local usa posição da obra/capítulo e campos estáveis (Source numérico legado, título, autor/artista; nome/número do capítulo). Isso evita que progresso atualizado reimporte como outra obra/capítulo. Sem URL, mudanças de posição/título/autor/artista ainda podem exigir um novo item: a implementação prefere uma possível duplicata visível a uma associação falsa.
- `d80bb60ccfe2229867c0ab8b721cbe53be4d689e` — a prévia volta a contabilizar uma obra cujo Source não é associável em `unassociableEntries`, sem mudar o status individual da obra (`new`/`existing`) nem somá-la como inválida. A UI Moku já apresenta `invalidEntries + unassociableEntries` e mantém a linha individual, portanto o contador agregado volta a refletir corretamente as entradas sem Source vinculável. Testes foram atualizados para o total 2 em fixtures com duas entradas órfãs.
- A proteção anterior de duplicatas exatas continua ativa: une capítulos/pastas/gêneros/progresso e não permite que uma linha esparsa posterior apague metadados melhores, conclusão anterior ou a página mais avançada.
- A migration `0048_keep_unaddressable_mihon_entries_unlinked.sql` continua limitando os quatro gatilhos de reassociação a registros com URL externa não vazia.
- Export não expõe as URIs internas sintéticas como URLs de Source/capítulo; histórico sem URL confiável não é exportado como se tivesse vínculo válido.
- AniList/MAL/MangaBaka e demais enriquecimentos herdados ficaram intocados.

### Testes adicionados/ajustados

- `TestImportDBMergesDuplicateIdentityAndPreservesUnaddressableEntry`: duas linhas do mesmo Source ID + URL devem unir duas pastas/capítulos, metadados e estado lido; uma linha posterior esparsa não pode apagar título/descrição, conclusão/progresso 1 ou página salva 16.
- `TestImportExportPreservesUnaddressableSourceAndChapterURLs`: mantém Source ID legado, URL vazia, capítulo concluído, página e bookmark no round-trip; prévia reconhece itens existentes e os conta como não associáveis.
- `TestPreviewImportReconcilesEntriesWithoutMutatingDatabase`: itens com Source indisponível, ID ambíguo e URL Local inválida continuam diferenciados; entradas preservadas sem URL aumentam a contagem de não associáveis, mas mantêm status individual novo/existente. Prévia não muta o banco.
- Reimportação com progresso alterado em entrada sem URL deve manter o mesmo item e capítulo (sem duplicar), atualizar a página e não rebaixar uma conclusão já registrada.

### Validação CI e limitação atual

- Tsunagu SHA `41c315e6d9789fe5e911754c1e7a99f0eafd0292` continua tendo validação anterior aprovada: Moku run `53297662062`, job anterior `165068054123`, com Go build/vet/test, seis cross-compilações e Gradle Sandbox.
- A tentativa posterior desse mesmo run, attempt 3/job `165081898258`, iniciou em `2027-01-02T13:46:30Z`. Pin/checkout/verificação de SHA concluíram, porém **Go build/vet/test/cross-compilation terminou em failure** e Gradle foi skipped. O job ficou em `in_progress` nas etapas pós-execução de Nix/cache; tentativa de rerun foi recusada porque o workflow ainda estava running. Download do log retornou `404 BlobNotFound`, portanto não foi possível inspecionar a mensagem específica nem extrair o SHA pinado. Essa execução necessariamente precede o Tsunagu HEAD final `d80bb60` e **não valida** esse SHA.
- A execução local foi tentada via `git clone --single-branch --branch work/windows-desktop` de Tsunagu-Next, mas o container não resolveu `github.com` (DNS), logo não houve build/test local. Não declarar aprovação do novo código.
- O SHA final `d80bb60` ainda precisa de validação Go build/vet/test, seis cross-compilações e Gradle Sandbox no SHA exato. Corrigir falhas no mesmo Lote 1.5.
- Nenhuma migration executada em banco real; nenhum fixture derivado do backup pessoal foi utilizado.

### Estado e próximo passo

Lote 1.5 continua ativo; Lote 1 não aceito; Lote 2 bloqueado; nenhum Setup foi gerado. Próximo passo obrigatório: liberar/concluir a tentativa CI em andamento e executar CI para o Tsunagu exato `d80bb60ccfe2229867c0ab8b721cbe53be4d689e`; identificar a falha anterior nos logs quando disponíveis; corrigir no mesmo lote. Depois disso, rodar round-trip com fixture .tachibk descartável, confirmar catálogo total e estados (read/completed/bookmarks/pages/folders/metadata), reexportar/reimportar e executar os gates manuais de Windows. Só após validação consolidada e review/aceite poderá ser considerado o Setup `L1-v1.0.1` / app `0.17.1`.


## DOC-2027-01-02-041 — Isolamento de Source IDs ambíguos (02/01/2027)

### Decisão de segurança

Um ID numérico Mihon não é identidade suficiente quando corresponde a mais de uma extensão/origem. Isto é especialmente importante para fontes/idiomas distintos. Nesses casos, preservar cada linha separadamente e sem Source vinculada é preferível a mesclar ou associar à extensão errada. A retomada por capítulo pode ficar indisponível enquanto não existir identidade externa segura; nenhuma obra ou conclusão deve desaparecer.

### Estado e commits

- Tsunagu-Next, branch `work/windows-desktop`, código atual: `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`.
- Moku-Next, branch `work/windows-desktop`, HEAD de documentação/workflow atual: `1cd01f9494c09f0d87e500b3b94d777bbaf05baf`; código funcional Moku continua no SHA previamente aprovado `5428e2e37f2cba10fd9fb67841adf25eac30e025` (nenhuma lógica funcional Moku alterada nesta rodada).
- A execução integrada mais recente consultada: run `53308846704`, status `in_progress`, conclusão `pendente`, attempt `1`. Job(s): 165091192992:in_progress/pending. SHA Tsunagu pinado nos logs: `ainda não recuperado`. A validação só conta para o código atual se o SHA pinado for exatamente `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d` e Go/cross-compile/Gradle concluírem com sucesso.

### Mudanças no Tsunagu

- `lookups.ambiguousSourceIDs` marca IDs com mais de uma extensão instalada e IDs descritos por nomes conflitantes no cabeçalho Sources do backup.
- A deduplicação `Source ID + URL` é desativada para esses IDs. As entradas são importadas em registros individuais com proveniência local `mihon-ambiguous-source:`, URL original e Source ID legado conservados, mas `extension_id=NULL` e `package_name=""`. Não se usa título ou semelhança textual para escolher a origem.
- A chave de proveniência é estável para progresso/metadados mutáveis e inclui a ocorrência da entrada no backup. Na reimportação, o marcador persistido é consultado antes de resolver a Source; o registro continua sem vínculo mesmo depois da remoção de uma das extensões que causou a colisão.
- Nova migration `0049_keep_ambiguous_mihon_source_ids_unlinked.sql` substitui os quatro gatilhos de reassociação numérica e impede que registros marcados como ambíguos sejam religados automaticamente, mesmo que o ID passe a ser único.
- `preview.go` separa `SourceStatus=ambiguous`, mantém o estado individual `new/existing` e conta cada entrada como não associável. O motivo explica que várias identidades de extensão compartilham o Source ID.
- Testes existentes foram atualizados para exigir que a remoção de uma extensão não religue uma entrada antes ambígua. Novo teste `TestImportKeepsAmbiguousSourceEntriesSeparateAndUnlinked` usa duas extensões com mesmo ID e duas obras com a mesma URL: espera duas obras, dois capítulos, dois progressos concluídos, duas Sources não vinculadas, preview com dois itens ambíguos, nenhuma mesclagem e nenhuma reassociação após remover uma extensão e reimportar.

### Preservação já coberta neste lote

- Obras sem URL e URLs locais inválidas continuam na Biblioteca sem associação inventada.
- Duplicatas com identidade realmente exata são reconciliadas, unindo pastas, capítulos, gêneros, bookmarks e progresso. Linhas esparsas posteriores não removem dados melhores, conclusão já registrada ou página mais avançada.
- IDs internos de capítulos sem URL nunca são exportados como URLs externas; estado conhecido é preservado mesmo sem retomada remota exata.
- Enriquecimento AniList/MyAnimeList/MangaBaka e `titles.Resolve` permanecem intocados.

### Validação e limites

- A tentativa anterior (run `53297662062`, attempt 3/job `165081898258`) falhou no teste de pastas porque o fixture omitia `BackupCategory.Order`; o importador corretamente usa esse campo. O fixture foi corrigido para `Order: 0` e `Order: 1`.
- A tentativa posterior do run 53297662062 (job `165086013432`) ainda precisa ser confirmada por logs/resultado; ela antecede a proteção de IDs ambíguos.
- CI para o HEAD atual permanece obrigatória. Não houve build local porque o ambiente não resolveu github.com; não declarar os testes aprovados sem resultado da CI exata.
- Migration 0049 não foi executada em banco real. Nenhuma instalação, AppData, banco pessoal ou backup real foi aberto/alterado.
- O workflow integrado Moku ganhou acionamento manual `workflow_dispatch` e passou a incluir seu próprio YAML no filtro de paths, para permitir uma nova validação sem commit funcional artificial. Isso é alteração de automação apenas; não altera comportamento Moku.

### Estado do lote

Lote 1.5 ativo; Lote 1 não aceito; Lote 2 bloqueado; nenhum Setup gerado. Próximo passo: aguardar/confirmar CI que pinte exatamente `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`, corrigir qualquer falha no mesmo lote; depois validar com fixture .tachibk descartável, conferir total de obras/obras concluídas, pastas, capítulos, bookmarks e progresso, exportar/reimportar e executar os gates de Windows/runtime. Setup `L1-v1.0.1` só após validação integral e aceite.
