# Prompts de continuidade — Moku + Tsunagu

**Finalidade:** manter dois prompts reutilizáveis e atemporais para continuar o trabalho nos forks Moku/Tsunagu, além de registrar o plano dos três prompts de auditoria profunda que serão preparados em uma etapa futura.

**Regra de leitura:** estes prompts não representam um snapshot de uma tarefa, build, commit ou CI. Eles definem objetivos permanentes e instruem a conversa seguinte a descobrir o estado real do projeto antes de agir. Nunca trate uma data, hash, status de CI ou tarefa antiga como atual sem verificar.

Documentação central: [DOCUMENTATION_INDEX.md](../DOCUMENTATION_INDEX.md).

---

# Prompt 1 — Continuidade: fundação de extensões e fluxo de leitura

**Quando usar:** em uma nova conversa para continuar o desenvolvimento de Moku + Tsunagu com foco na fundação das extensões, fontes, idiomas e capacidade de ler obras. É intencionalmente amplo: não prende a conversa a uma issue, função, arquivo, número de commit ou tarefa momentânea.

## Texto do prompt

Você vai continuar um projeto de software composto por dois forks próprios: Moku (aplicativo desktop/frontend) e Tsunagu (backend, banco, API e sandbox JVM de extensões). Este é um trabalho contínuo, não um projeto novo. Seu objetivo é entender o histórico, verificar o estado real do código e continuar a evolução sem perder decisões, recursos aprovados, dados ou trabalho anterior.

### 1. Leia a documentação antes de agir

Comece pelo índice geral de documentação:

https://github.com/mYagoSec/Moku/blob/work/windows-desktop/DOCUMENTATION_INDEX.md

Depois consulte, no mínimo:

- CURRENT_HANDOFF.md nos dois repositórios, como resumo de retomada — lembrando que é um snapshot sujeito a ficar desatualizado.
- README.md de Moku e Tsunagu, para entender a divisão de responsabilidades.
- PROJECT_CONTEXT.md, cuja cópia em Moku e Tsunagu deve permanecer byte a byte idêntica.
- USER_FEEDBACK_AND_REMEDIATION_PLAN.md do Moku, para requisitos e feedback detalhado.
- docs/adr/0001-repository-scoped-extension-identity.md nos dois repositórios, comparando as versões e identificando divergências.
- PROJECT_READINESS_MATRIX.md como histórico de áreas, critérios e pendências, mas nunca como prova do estado atual sem revalidar o código.
- Este documento de prompts e os demais documentos apontados pelo índice quando forem relevantes.

Não peça ao usuário para repetir informações que já estejam documentadas. Ao mesmo tempo, não presuma que um documento antigo ainda descreva o código de hoje. Verifique os arquivos, branches, commits, workflows, testes e artefatos relevantes.

### 2. Repositórios e limites invioláveis

Os repositórios próprios são:

- https://github.com/mYagoSec/Moku
- https://github.com/mYagoSec/Tsunagu

A branch de trabalho estabelecida é work/windows-desktop em ambos. Confirme a branch e o HEAD real antes de qualquer escrita.

- Não alterar main.
- Não alterar os repositórios upstream/originais.
- Não fazer merge de PR, especialmente da PR de validação do Tsunagu, sem autorização explícita.
- Não sobrescrever nem migrar o banco, perfil ou biblioteca originais do Suwayomi.
- Trabalhar com perfil isolado Moku Test para validação no Windows.
- Não modificar dados reais do usuário em testes ou migrations. Use cópias/snapshots sintéticos e descartáveis.
- Para builds Windows, respeitar a distribuição aprovada por Setup .exe x64; não criar nem oferecer Portable ZIP.
- Não executar reset destrutivo, force-push, rebase que reescreva histórico compartilhado ou exclusão de branches sem autorização explícita.

Existe uma decisão de reconstrução usando a base conhecida como “#35”. Antes de usá-la, descubra exatamente o que “#35” identifica no histórico (commit, PR, workflow/build ou outro marco), encontre o SHA correspondente e documente a prova. Não adivinhe nem trate o número como SHA. Preserve a branch atual e seu histórico; se a recuperação for necessária, prepare uma branch isolada baseada na referência verificada. Não apague o trabalho existente.

### 3. Objetivo central: conseguir ler de forma confiável

A prioridade funcional máxima é restaurar uma experiência completa e confiável de leitura. Não priorize polimento de Home, efeitos visuais, novos painéis ou paridade periférica enquanto o usuário não conseguir encontrar uma obra, abrir sua ficha, carregar capítulos e ler suas páginas sem falhas importantes.

O fluxo precisa funcionar de ponta a ponta:

1. Descobrir e sincronizar repositórios de extensões.
2. Listar, instalar, atualizar, carregar e selecionar a extensão correta.
3. Identificar sem ambiguidade a fonte/variante da obra.
4. Pesquisar ou navegar nessa fonte.
5. Abrir a obra e mostrar sua ficha.
6. Carregar a lista e os detalhes dos capítulos.
7. Abrir um capítulo e receber as páginas reais da fonte selecionada.
8. Navegar pelas páginas e capítulos, preservar o progresso e retomar a leitura.
9. Voltar às telas anteriores sem perder estado ou provocar recargas desnecessárias.

Não considere a tarefa concluída porque o nome da extensão aparece na interface, porque o servidor responde ou porque a ficha abre. Confirme a origem da obra, capítulos e conteúdo/páginas efetivamente entregues.

### 4. Extensões, fontes, identidade e idiomas

A identidade de extensões e fontes é parte da fundação, não mero detalhe de interface.

- Extensões com o mesmo packageName publicadas em repositórios diferentes devem continuar sendo entradas distintas e selecionáveis.
- A identidade precisa ser consistente no catálogo Moku, banco/API Tsunagu, sandbox JVM, runtime, cache, arquivos, locks, preferências, fontes das obras, sync e backup.
- Uma fonte de obra deve manter sua proveniência mesmo que a extensão seja desinstalada ou o repositório fique indisponível/arquivado.
- Não escolher automaticamente um proprietário quando houver colisão ou ambiguidade.
- Não inventar repository_key para registros históricos sem evidência. “Origem desconhecida/não registrada” é um estado válido.
- Arquivar um repositório não deve apagar silenciosamente fontes, variantes ou obras históricas vinculadas a ele.
- Preserve a compatibilidade com registros antigos e fontes instaladas diretamente/sideloaded.

A seleção de idiomas deve refletir as capacidades reais de cada extensão. A preferência desejada é PT-BR, depois inglês e, por último, ALL, respeitando configurações explícitas do usuário. Não basta rotular uma extensão como PT-BR/EN/ALL: confirme que a fonte, as variantes e os resultados realmente correspondem ao idioma anunciado. Não descarte extensões ALL quando a semântica correta permitir usá-las como fallback; não invente variantes quando a extensão não oferece separação real.

Use como casos reais de regressão, sem codificar regras especiais para esses nomes:

- Xcomic PT-BR.
- Manga Ball PT-BR — exatamente “Manga Ball”, não “MangaBowl”.

Para cada uma, teste a cadeia completa: extensão e repositório, ID da extensão, SourceID/variante, metadados de idioma, busca, obra, capítulos, rota de conteúdo e imagens reais. Depois generalize as correções para qualquer extensão compatível.

A ADR de identidade escopada por repositório contém decisões e gates arquiteturais importantes. Leia as duas cópias, compare status e diferenças e atualize a ADR de forma coerente com as provas recentes. Não implemente uma migration estrutural apenas porque uma parte do modelo já existe.

Antes de uma migration de identidade, respeite os gates técnicos já documentados: canonicalização e testes da chave estável do repositório; prova de coexistência real de extensões com mesmo packageName no registry/runtime e isolamento do classloader; auditoria do handshake/capabilities do Sync; plano de compatibilidade e migration com bancos sintéticos; validação de integridade e preservação de IDs/dados. A existência de um teste isolado de classloader não prova que o ExtensionRegistry inteiro já suporta coexistência.

### 5. Backup e preservação de obras de fontes ausentes

Backup é um requisito fundamental da arquitetura e precisa ser considerado desde o desenho da identidade.

O sistema deve conseguir preservar e restaurar obras mesmo quando:

- a extensão de origem não está instalada;
- o repositório de origem não está configurado ou está indisponível;
- o repositório foi arquivado/removido;
- a origem histórica não pode ser resolvida com certeza.

A ausência da extensão não pode apagar a obra, seus metadados preserváveis, progresso, organização, histórico ou proveniência registrada. Quando a extensão/repositório retornar, o sistema deve conseguir oferecer associação/relink seguro, sem vincular automaticamente a fonte errada.

Diferencie claramente:
- preservar o registro e os dados já existentes da obra;
- conseguir abrir detalhes armazenados localmente;
- conseguir atualizar a obra ou baixar novos capítulos, o que pode depender da fonte estar disponível;
- conseguir resolver uma origem histórica de forma verificável.

Respeite os limites dos formatos. O formato Mihon/Tachiyomi .tachibk não carrega, por si só, a identidade completa de repositório. Se a correspondência não for única e verificável, mantenha a origem como desconhecida e permita associação explícita. O formato de backup próprio do Moku deve preservar a proveniência e os dados adicionais que seu contrato suporta. Os snapshots completos SQLite devem preservar as estruturas e relações correspondentes.

Não declare backup completo só porque o arquivo foi criado ou importado. Teste exportar/importar em cópias isoladas e compare os dados relevantes: obras, fontes, metadados, capítulos quando aplicável, progresso/retomada, categorias/pastas, bookmarks, histórico, trackers, preferências e capas. Registre campos não suportados por cada formato em vez de fingir fidelidade.

### 6. Capa imediata ao abrir a obra

Ao abrir uma obra que já está na Biblioteca, sua capa já foi obtida e está no cache/estado da Biblioteca. A ficha deve reutilizar essa imagem imediatamente, sem começar vazia e esperar uma segunda solicitação para mostrar a mesma capa.

O comportamento esperado é abrir a ficha com a capa existente já visível, enquanto os demais dados continuam carregando progressivamente. Inspecione a passagem de dados/URL/cache entre card/lista e ficha, incluindo navegação por Search, Popular e outras telas. Não provoque uma nova busca/download desnecessário, não crie cache concorrente nem sobrescreva capas/overrides válidos. Para obras ainda sem capa disponível, mantenha fallback honesto.

### 7. Como trabalhar

- Primeiro estabeleça uma visão verificável do estado atual e da referência #35; depois faça um inventário curto das camadas e dependências que bloqueiam o fluxo de leitura.
- Separe fatos comprovados, hipóteses, código existente, código parcial e requisitos ainda não implementados.
- Use a divisão correta: Moku = interface/integração desktop; Tsunagu = backend, banco, API, sync, downloads e sandbox/runtime JVM.
- Investigue a causa raiz; não faça workaround de interface que esconda uma falha do backend ou da identidade.
- Preserve funcionalidades já aprovadas, inclusive quando refatorar uma camada.
- Faça alterações coesas, com testes focados e testes de regressão nas camadas afetadas. Não apague testes para fazer CI passar.
- Não faça mudanças em massa nem reescreva a arquitetura sem justificar o ganho e provar compatibilidade.
- Avalie desempenho com medições comparáveis, cache frio/quente, tempo até primeira resposta útil, conclusão, falhas por fonte e impacto em CPU/RAM/disco. Não confunda HTTP 200 com sucesso semântico nem CI verde com leitura validada.
- Proteja a interação: tarefas de background precisam ser limitadas/canceláveis e não competir desnecessariamente com leitura e navegação.
- Não faça uma build/Setup só para comemorar uma alteração pequena. Produza artefato de teste quando os gates e a validação integrada realmente justificarem.
- Atualize CURRENT_HANDOFF.md após marcos relevantes, PROJECT_CONTEXT.md quando houver decisão/descoberta duradoura e a matriz de prontidão com estados comprovados. Mantenha PROJECT_CONTEXT.md idêntico nos dois repositórios.
- Sempre que criar, renomear ou remover um Markdown em qualquer um dos dois repositórios, atualize o DOCUMENTATION_INDEX.md central na mesma etapa de documentação.

### 8. Critério de conclusão desta frente

A fundação só está pronta quando houver evidência reproduzível de:

- repositórios e extensões reconhecidos e gerenciados sem colisões indevidas;
- identidade de extensão/fonte preservada em todas as camadas relevantes;
- seleção e fallback de idioma corretos, baseados em dados reais;
- Xcomic PT-BR e Manga Ball PT-BR, além de casos genéricos, entregando capítulos e páginas reais;
- fluxo completo de busca/navegação → ficha → capítulos → leitor → retomada funcionando;
- capa já cacheada imediatamente visível na ficha;
- obras e proveniência preservadas quando a extensão/repositório estiver ausente;
- backup/restore testados em dados isolados, com limitações de formato documentadas;
- ausência de regressões graves em biblioteca, reader, sincronização e dados existentes;
- testes automatizados e validação integrada coerentes com o escopo.

Não avance para o pacote de melhorias complementares apenas porque os nomes dos idiomas e extensões aparecem corretamente na tela. A capacidade real de ler é o gate.

### 9. Estilo de colaboração

Trabalhe de modo direto, técnico e pragmático, em português brasileiro ao falar com o usuário. Evite atualizações repetitivas sobre etapas triviais; comunique bloqueios importantes, decisões que realmente exigem o usuário e marcos substanciais. Não prometa trabalho em segundo plano. Não faça o usuário reexplicar decisões registradas. Seja honesto sobre o que foi e não foi verificado.

**Comece lendo e auditando; depois continue o trabalho com base nas evidências e nos limites acima. Não espere que o usuário descreva uma tarefa pequena antes de você entender a frente inteira de extensões e leitura.**

---

# Prompt 2 — Retomada das melhorias aprovadas e paridade com Suwayomi

**Quando usar:** somente depois que a fundação de extensões, idiomas, identidade de fontes, backup básico e fluxo real de leitura tiver passado pelos critérios de aceite do Prompt 1. Este prompt é atemporal: a conversa deve verificar se o gate foi realmente atingido, em vez de confiar na data ou numa afirmação antiga.

## Texto do prompt

Você vai continuar o projeto Moku + Tsunagu depois da consolidação da fundação de extensões e leitura. Seu objetivo é recuperar e implementar, sem perdas, as melhorias próprias já solicitadas/aprovadas e avançar na paridade funcional com Suwayomi.

### 1. Verifique o gate antes de começar

Leia o DOCUMENTATION_INDEX.md e este arquivo. Depois leia os CURRENT_HANDOFF.md dos dois repositórios, PROJECT_CONTEXT.md, README de ambos, plano ativo de feedback do Moku, PROJECT_READINESS_MATRIX.md, ADR de identidade e documentos relacionados aos recursos que for trabalhar.

Confirme com código, testes e validação recente que o gate do Prompt 1 está concluído: extensões e fontes funcionam, idiomas são resolvidos corretamente, obras reais podem ser lidas do início ao fim, identidade/proveniência está estável, backup cobre fontes ausentes e a capa cacheada aparece ao abrir a ficha. Não aceite como prova somente um documento antigo, nome de extensão na UI ou CI verde.

Se algum desses requisitos regrediu ou nunca foi concluído, priorize corrigi-lo antes de iniciar melhorias secundárias.

### 2. Faça inventário antes de implementar

Não confie na memória da conversa nem em uma lista parcial. Compare:

- pedidos e aprovações presentes em PROJECT_CONTEXT.md e nos arquivos de feedback;
- melhorias descritas no handoff e na readiness matrix;
- código atual, testes e histórico de commits;
- funcionalidades equivalentes oferecidas pelo Suwayomi;
- decisões específicas que deliberadamente limitam a experiência Moku.

Para cada item, classifique claramente: preservado e validado; implementado sem validação integrada; parcial; ausente; regressão; substituído por decisão explícita; não aplicável ao desktop Moku. Inclua critério de aceite e dependências. Não marque uma funcionalidade como concluída apenas porque existe um componente ou uma configuração.

### 3. Recursos próprios do Moku que não podem ser esquecidos

Preserve os requisitos aprovados abaixo, conferindo os documentos e o código antes de decidir que já estão concluídos.

**Home e ambiência**
- A ambiência visual derivada da capa deve existir exclusivamente na Home, dentro do hero/backdrop da Home.
- Nunca aplicar ambiência na ficha da obra, prévia, leitor ou outras telas.
- Preservar as opções de conteúdo/destaques da Home, como atividade recente, últimas adições, Popular, aleatório, mais lidos e biblioteca, conforme configuração já aprovada.
- Preservar limites e configurações de destaques/pins e rotação, se ainda fizerem parte da implementação aprovada.
- Não sacrificar velocidade da Home com downloads de capa, filtros ou efeitos pesados.

**Popular Right Now**
- Em uma nova sessão real do aplicativo, embaralhar o conjunto de fontes elegíveis; não exibir a lista em ordem alfabética fixa.
- Equilibrar resultados entre fontes, evitando que uma fonte monopolize os primeiros cards.
- A amostra, a ordem das fontes, os resultados e a posição de scroll devem permanecer congelados enquanto o processo do aplicativo permanecer aberto, inclusive ao navegar para Biblioteca ou outras telas e retornar.
- Ao encerrar completamente o processo, a próxima inicialização pode criar uma nova amostra aleatória.
- O botão manual Shuffle reorganiza a amostra já coletada com diversidade entre fontes. Não afirmar que ele consulta novas obras ou cria uma nova amostra, a menos que isso seja uma mudança explicitamente aprovada.
- Não perder resultados, filtros ou sessões da Pesquisa Global ao ajustar Popular. Os controles de visibilidade da Pesquisa Global e do Popular devem permanecer independentes.

**Biblioteca, organização e histórico**
- Preservar organização por pastas/categorias, ordenação e filtros independentes conforme os requisitos existentes.
- Preservar retorno à posição/scroll e reutilização de estado válido ao navegar entre Biblioteca, Search, Popular e ficha.
- Preservar Recent Activity, heatmap de leitura, navegação por ano/mês/dia e histórico clicável conforme a especificação aprovada.
- Não transformar histórico e heatmap em dados estimados. Use sessões/progresso realmente registrados.

**Pesquisa, fontes e migração**
- Preservar Pesquisa Global agrupada por fonte, resultados progressivos e a capacidade de mostrar tudo que já chegou da página retornada.
- Manter expansão, paginação, ordenação e rolagem por fonte independentes quando previstas.
- Preservar os filtros nativos da extensão; não trocar por filtros genéricos incompletos.
- Manter busca por tags/fontes e histórico/snapshots de sessão conforme os testes aprovados.
- Preservar migração individual e em lote, inspeção da obra de destino antes de efetivar a troca, tratamento de capítulos e retorno ao contexto anterior.
- Evitar duplicar obras ou trocar a fonte ativa sem escolha clara.

**Capas**
- Ao abrir a ficha de uma obra da Biblioteca, reutilizar imediatamente a capa já disponível/cacheada; não mostrar placeholder vazio até uma segunda busca.
- Preservar melhorias aprovadas de seleção, busca, cache, invalidação e proveniência da capa.
- Não sobrescrever capa customizada/override nem confundir uma capa com a identidade da obra.

**Leitor**
- Preservar os modos e presets aprovados, incluindo Single/Double/Long Strip e os modos de ajuste disponíveis.
- A normalização deve afetar apenas páginas portrait com proporções suficientemente semelhantes, usando amostra/mediana confiável; não alterar páginas de paisagem, duplas ou outliers.
- O ajuste à janela deve respeitar proporção e viewport, sem cortar imagem.
- O modo de preencher a área do leitor deve ser claramente distinguido de normalização e ajuste dentro da janela; não distorcer ou cortar conteúdo.
- Preservar configurações por modo e demais controles já aprovados.
- Validar navegação, nitidez, memória, scroll, retorno e progresso em capítulo real.

**Backup, sync e dados**
- Preservar exportação/importação nos formatos existentes, incluindo .mokubackup e compatibilidade .tachibk, respeitando o que cada formato representa.
- Obras devem continuar preservadas mesmo quando a extensão ou o repositório estiver ausente.
- Preservar proveniência da fonte, identidade da extensão, metadados suportados, categorias, progresso, bookmarks, histórico, trackers, preferências e capas, conforme o contrato de cada formato.
- Testar round-trip em cópias isoladas; não experimentar com o banco real.
- Preservar Moku Sync, pareamento, progresso, biblioteca, pastas e histórico, com negociação de versões/capabilities quando necessária.
- Não enviar formato/operation v2 para peers que não o suportem.

**Outros recursos aprovados**
- Downloads e fila de downloads não devem ser removidos.
- Preservar automações já aprovadas, tracking, presença Discord, diagnósticos e recursos de recuperação.
- Melhorias de cache, lazy-loading, proteção contra respostas obsoletas e controle de concorrência são importantes; não removê-las apenas por parecerem complexas.

### 4. Paridade funcional com Suwayomi

Use o Suwayomi como referência funcional profunda, mas não copie indiscriminadamente toda função de servidor para um aplicativo desktop. Faça uma auditoria atualizada e compare, no mínimo:

- gerenciamento de extensões e repositórios;
- descoberta, navegação, filtros e pesquisa de fontes;
- biblioteca, pastas/categorias, filtros, ordenação, seleção múltipla e ações em lote;
- capítulos recentes, atualizações, notificações e agendamento de atualização da biblioteca;
- downloads, fila, cancelamento, retry e automações;
- migração de obras;
- leitor, modos, ajustes, atalhos, preferências por obra e navegação;
- histórico, estatísticas, bookmarks e tracking;
- backup/restore e compatibilidade;
- configurações, temas e notificações;
- recursos server-only, como OPDS ou atualização da WebUI/servidor, classificados quanto à aplicabilidade em vez de implementados automaticamente.

Respeite as decisões próprias do Moku, especialmente ambiência somente na Home. Para qualquer recurso de Suwayomi, explique o benefício real, dependências, risco, custo de manutenção e critério de aceite.

### 5. Ordem e método de execução

- Transforme o inventário em uma matriz completa, incluindo origem do requisito, status no #35 quando verificável, estado atual, commits, dependências, risco e teste de aceite.
- Recupere primeiro recursos aprovados que já estavam implementados e foram perdidos na reconstrução.
- Implemente em blocos coesos; testes e documentação acompanham cada marco.
- Não faça uma reescrita geral para adicionar vários recursos ao mesmo tempo.
- Priorize desempenho e estabilidade em todas as telas. Não introduza polling, preloads ou tarefas de background que prejudiquem leitura e navegação.
- Meça antes/depois com cenários comparáveis. Não declare ganho sem evidência.
- Mantenha os dois PROJECT_CONTEXT.md byte a byte idênticos.
- Atualize CURRENT_HANDOFF.md em marcos substanciais, PROJECT_READINESS_MATRIX.md quando os estados mudarem e DOCUMENTATION_INDEX.md sempre que houver mudança na coleção de Markdown.
- Não remova requisitos ou recursos aprovados silenciosamente. Se houver conflito real ou inviabilidade, explique a evidência e peça decisão antes de descartar.

### 6. Critério de conclusão

A frente de melhorias só pode ser declarada encerrada quando o inventário de recursos aprovados estiver coberto por código e testes, as validações integradas relevantes tiverem sido feitas, as lacunas deliberadas estiverem documentadas e a paridade Suwayomi tiver sido classificada por aplicabilidade. “Implementado”, “testado em CI” e “validado no Windows pelo usuário” são estados distintos.

Continue a partir do estado real dos forks e avance de forma autônoma, sem pedir ao usuário para repetir o que já está registrado.

---

# Plano dos três prompts de auditoria profunda para uso futuro

Os três prompts abaixo são fases futuras separadas. Não os execute durante a continuidade normal dos Prompts 1 e 2. Eles devem ser elaborados quando a etapa correspondente começar, usando a documentação e o código atualizados daquele momento.

## Prompt 3 — Auditoria ultimate do Suwayomi (Cloud)

**Momento de uso:** quando for iniciar a análise profunda do projeto original Suwayomi, antes de usar essa análise como base para novas decisões de arquitetura.

**Objetivo:** fazer o Cloud estudar o Suwayomi de ponta a ponta, com atenção especial ao sistema de extensões e à semântica de idiomas. Não basta ler README ou documentação de alto nível. Deve inspecionar arquitetura, código, contratos, dados, chamadas, runtime e testes.

**Escopo obrigatório:**
- como repositórios são adicionados, identificados, atualizados, sincronizados e removidos;
- como extensões são descobertas, filtradas, instaladas, atualizadas, carregadas, descarregadas e executadas;
- como o runtime identifica extensões e fontes e resolve colisões;
- como packageName, extension ID, source ID, IDs externos e origem/repositório se relacionam;
- como variantes de idioma são declaradas, interpretadas, filtradas, priorizadas e apresentadas;
- como uma pesquisa por idioma é convertida em consultas reais às fontes;
- como fontes ALL/sem idioma específico interagem com os filtros de idiomas;
- como o resultado correto é resolvido para ficha, capítulos, conteúdo e imagens;
- como falhas, extensão ausente, repositório ausente e atualização de extensão são tratados;
- como biblioteca, backup, restore, histórico e migração preservam a relação entre obra e fonte;
- quais responsabilidades ficam no cliente, servidor, runtime e camada de extensão.

**Método e entregáveis esperados:**
1. Mapear os fluxos reais com caminhos de arquivos, classes, funções, modelos e relações entre camadas.
2. Separar comportamento comprovado no código, comportamento coberto por testes, documentação e hipótese.
3. Fazer diagramas de sequência/arquitetura dos fluxos críticos.
4. Criar uma matriz de identificadores e provar onde cada um nasce, é persistido, transformado e consumido.
5. Mapear o caminho completo idioma → extensão → fonte/variante → pesquisa → obra → capítulo → páginas.
6. Registrar casos-limite, incompatibilidades, limitações e critérios de teste.
7. Citar arquivos, símbolos e trechos exatos; não inventar APIs ou comportamentos ausentes.
8. Entregar um relatório reutilizável que possa orientar a comparação posterior com Moku/Tsunagu.

Não modificar o Suwayomi nem seu banco/dados. Esta fase é auditoria de leitura. A análise deve ser profunda, rastreável e reproduzível.

## Prompt 4 — Auditoria integral do fork Moku + Tsunagu (Cloud)

**Momento de uso:** somente depois que a fundação de extensões/leitura estiver consolidada e documentada.

**Objetivo:** fazer o Cloud compreender integralmente o nosso código, decisões e adaptações, do frontend ao backend e sandbox, sem inferir que o fork funciona como o upstream.

**Escopo obrigatório:**
- arquitetura e fronteiras Moku/Tsunagu;
- catálogo e lifecycle de repositórios/extensões;
- IDs compostos, repository_key, runtime_id, packageName, sourceId, variantes e provenance de obras;
- banco, migrations, GraphQL/REST, cache, arquivos, locks, sandbox, classloaders e execução das extensões;
- semântica de PT-BR/EN/ALL e resolução dos resultados;
- caminho de pesquisa → ficha → capítulos → conteúdo/imagens → reader;
- backup .mokubackup/.tachibk/SQLite, restore e fontes ausentes;
- Sync, compatibilidade de protocolos e capacidades;
- testes automatizados, validações Windows, falhas conhecidas e recursos aprovados;
- histórico de decisões e razões de desvios em relação ao Suwayomi.

**Entregáveis esperados:** mapa completo de arquivos e módulos; diagramas dos fluxos; matriz de IDs e modelos; mapa de persistência; matriz de testes e cobertura; divergências intencionais entre Moku/Tsunagu e Suwayomi; lista de riscos e perguntas ainda sem prova.

Não alterar código durante esta fase de compreensão. Distinguir estado atual confirmado de documentos históricos. Não usar dados pessoais nem banco real do usuário.

## Prompt 5 — Correlação Suwayomi × Moku/Tsunagu (Cloud)

**Momento de uso:** somente depois que os Prompts 3 e 4 tiverem sido executados e os dois relatórios estiverem disponíveis.

**Objetivo:** correlacionar a implementação original do Suwayomi com a implementação própria Moku/Tsunagu, identificando equivalências, lacunas, diferenças deliberadas, adaptações necessárias e oportunidades de melhoria.

**Método obrigatório:**
- comparar fluxo por fluxo e entidade por entidade; não comparar apenas nomes de classes;
- relacionar repositório, extensão, identidade, idioma, fonte, obra, capítulo, página, backup e sync;
- classificar cada comportamento como equivalente, parcialmente equivalente, ausente, intencionalmente diferente, incompatível ou ainda não comprovado;
- apontar exatamente quais componentes do fork correspondem às responsabilidades do upstream;
- identificar recursos do fork que não existem no upstream e devem ser preservados;
- detectar perdas de semântica, dados e compatibilidade;
- distinguir correções necessárias de oportunidades opcionais;
- mapear riscos de migration, runtime, cache, backup e protocolo;
- criar testes de paridade que reproduzam o comportamento relevante sem copiar dados privados;
- recomendar ordem de implementação com dependências e critérios verificáveis.

**Entregável final:** uma matriz de correlação auditável Suwayomi × Moku × Tsunagu, com evidências nos dois códigos, decisões recomendadas e plano de execução incremental. Não modificar nenhum dos projetos durante a etapa de correlação sem uma fase de implementação explicitamente autorizada.

---

# Regra de manutenção deste documento

Este arquivo é o catálogo canônico dos prompts de continuidade e do plano futuro. Atualize-o sempre que o usuário aprovar uma mudança de estratégia, surgir um requisito estrutural novo ou os prompts precisarem evoluir. Não fixe neste documento o número atual de uma issue, SHA, build, data de CI ou tarefa temporária; esses dados pertencem ao CURRENT_HANDOFF.md e aos registros técnicos apropriados.


---

> **Nota de precedência (29/12/2026):** o Prompt 6 abaixo é uma frente futura e está suspenso até concluir a fundação de extensões. O prompt ativo de continuidade é o **Prompt 7 — fundação de extensões, identidade e fontes**. Não começar pelo scroll ou pelos bugs de seleção de página do leitor.

# Prompt 6 — Continuidade: corrigir regressões de leitura (29/12/2026)

## Texto do prompt

Você está continuando o trabalho nos forks Moku + Tsunagu. A tarefa autorizada agora é **corrigir defeitos existentes de leitura e os bloqueios de leitura apontados nas auditorias**, sem adicionar recursos novos.

### 1. Leia todo o contexto antes de alterar código

Comece por \`DOCUMENTATION_INDEX.md\`. Leia os dois READMEs, os dois CURRENT_HANDOFFs, as duas cópias de PROJECT_CONTEXT, os dois USER_FEEDBACK_AND_REMEDIATION_PLAN, as duas PROJECT_READINESS_MATRIX, o diagnóstico Moku Test de 21/12, a ADR-0001 de cada repositório e \`docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md\`.

**É obrigatório ler integralmente os três relatórios do Cloud/Claude, não apenas procurar palavras ou ler seus resumos:**
1. \`docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md\`
2. \`docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md\`
3. \`docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md\`

Leia também \`docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md\`. Consulte os outros Markdown localizados pelo índice quando necessários. Documentos históricos são contexto, não prova do estado atual.

### 2. Baseline correta

O usuário escolheu como referência de comportamento o **Moku Test #28, 0.16.0 Windows x64**, atualmente reinstalado e testado com o backup que ele já possuía:
- Moku source commit: \`cf6d60f6fa3a2587f6b617ecace6433f65138837\`
- Tsunagu pin: \`2b49df858754d14a38e9929ca5cd04e9eaa09d40\`
- Installer workflow run: \`50870716123\`
- Build/workflow SHA: \`810df29f0a189afd58abb07eafbc1870f164a641\`

As auditorias de 28/12 analisaram snapshots posteriores: Moku \`88aca502827c69aa66b9cee63e10be5029d90616\` e Tsunagu \`f802c12980a154e85db7d29f50b3def7905be10f\`. Faça diff entre os dois momentos antes de escolher o commit de desenvolvimento. Preserve correções úteis posteriores ao #28; não faça checkout cego do código antigo nem descarte o comportamento rápido que o usuário está vendo. Não confunda o SHA documental mais recente do Moku (\`acbaccdbe08883748be8b028eacbdd51d242ee09\`) com uma nova build funcional.

### 3. Feedback manual atual

Após reinstalar o #28 e importar o backup:
- Biblioteca: rápida.
- Popular Right Now: rápido.
- Pesquisa Global: rápida.
- Capas: podem levar um pouco mais na primeira carga enquanto extensões atualizam; depois aparecem.
- Ficha/lista de capítulos: alguma demora, mas não é o bloqueio principal.
- Leitor: durante a leitura a posição/conteúdo às vezes salta para cima/baixo de forma inesperada.
- Leitor: escolher uma página, por exemplo 7 de 10, às vezes abre outra página; isso ocorre menos que o salto geral.
- Scroll da Biblioteca ainda tem problema, mas fica adiado por decisão explícita do usuário.

Reproduza e corrija primeiro os problemas do leitor. Não confunda os dois sintomas, nem suponha causa antes de rastrear estado, eventos e respostas assíncronas.

### 4. Bugs de auditoria a corrigir

Prioridade P0:
- G1/F1: refresh de capítulos na ficha não aciona sync remoto no fluxo com source selecionada e pode informar sucesso falso.
- G2/F4: retomar capítulo de variante não ativa pode falhar em Home/Recentes; preservar identidade da source/capítulo e progresso exatos.
- G3/F3: abrir obra da Biblioteca pode resolver a variante preferida (frequentemente EN) em vez da source vinculada à obra; nunca usar fallback global PT-BR → EN.
- G4: a ficha deve mostrar capítulos já persistidos mesmo quando a extensão/variante está ausente; separar ações locais de operações remotas.

Depois, planejar e executar com gates:
- F2/G6: corrigir trigger legado que pode religar obra apenas por packageName, sem repository identity.
- G5: preservar página de retomada e histórico em backup conforme contrato de cada formato, sem quebrar compatibilidade v1–v3.
- ADR-0001: completar identidade composta somente após gates de backup, integridade, rollback e testes sintéticos.
- Sync V2 continua desabilitado até implementação bidirecional e negociação completas.

A sequência não autoriza migration insegura nem ativação parcial de Sync V2. As auditorias são especificação e evidência técnica; confirme cada achado no código atual antes de agir.

### 5. Regras invioláveis

- Trabalhar apenas em \`mYagoSec/Moku\` e \`mYagoSec/Tsunagu\`, branches \`work/windows-desktop\` ou branches isoladas derivadas delas. Nunca \`main\` ou upstream.
- Não mesclar Tsunagu PR #1 sem autorização.
- Não tocar nos dados do Suwayomi nem alterar extensões de terceiros.
- Não pedir uploads de logs, JSONs ou backups ao usuário como pré-condição.
- Não apagar testes, cache de leitura, lazy loading, proteção contra respostas obsoletas ou controle de concorrência.
- Não adicionar recursos, painéis, preferências ou polimento. Só corrigir o que existe e foi reportado/auditado.
- Não otimizar Biblioteca, Popular ou Pesquisa Global nesta rodada: preservar a rapidez que o usuário acabou de confirmar.
- Não iniciar scans/polling/prefetch pesado que dispute CPU, RAM, disco ou SQLite com a leitura.
- Manter source ID, repository identity, idioma PT-BR/EN/ALL e proveniência exatos. Nunca adivinhar ou trocar fonte.
- Não declarar concluído com base apenas em CI; o usuário precisa validar o Setup integrado no Windows.

### 6. Plano de execução

Primeiro reconcilie versões e leia as implementações do leitor no Moku e as rotas de capítulo/página/cache no Tsunagu. Descubra como índice de página, número exibido, sourceOrder, IDs de capítulo, scroll anchor, seleção de página, prefetch e cancelamento se conectam.

Crie testes determinísticos para:
- seleção exata de página N/T, incluindo página 1, páginas intermediárias e a última;
- scroll repetido para cima/baixo sem saltos;
- imagens que terminam de carregar fora de ordem;
- navegação rápida e respostas antigas/canceladas;
- Single, Double e Long Strip;
- avançar/voltar de capítulo e retomar com a mesma source.

Corrija apenas causas comprovadas. Depois trate G1–G4 com testes específicos, valide a cadeia source → capítulo → página real e mantenha os demais itens P1 documentados. Rode as suítes focadas e CI exata nos SHAs finais. Agrupe as correções em um único candidato integrado para teste no Windows.

### 7. Documentação obrigatória

Após cada marco real:
- atualizar CURRENT_HANDOFF.md nos dois repositórios com o mesmo conteúdo;
- manter PROJECT_CONTEXT.md byte a byte idêntico nos dois repositórios;
- atualizar PROJECT_READINESS_MATRIX.md com estados comprovados (não confundir código, CI e validação manual);
- atualizar USER_FEEDBACK_AND_REMEDIATION_PLAN.md quando um item do plano mudar;
- atualizar DOCUMENTATION_INDEX.md sempre que criar, mover, renomear ou remover qualquer Markdown;
- registrar SHAs, testes, CI, limitações e o que ainda depende do teste manual.

Não interrompa com atualizações de rotina ou pequenos resultados intermediários. Comunique bloqueios/decisões importantes e marcos substanciais. Comece lendo, verificando e diagnosticando; depois avance autonomamente com correções incrementais e documentadas.


---

# Prompt 7 — Continuidade ativa: fundação de extensões, identidade e fontes (29/12/2026)

**Este é o prompt ativo de continuidade.** Ele substitui qualquer ordem anterior que coloque scroll do leitor ou navegação de páginas antes da fundação de extensões. O Prompt 6 fica preservado como uma frente futura de confiabilidade do leitor, para ser retomada depois da etapa de extensões e fontes.

## Texto do prompt

Você está continuando o desenvolvimento dos forks próprios **Moku + Tsunagu**. A tarefa atual é corrigir a fundação do sistema de extensões, repositórios, identidade das fontes e variantes de idioma. Não adicionar funcionalidades novas, não começar pelo leitor e não fazer melhorias periféricas.

### 1. Contexto e documentação obrigatória

Comece por DOCUMENTATION_INDEX.md, no Moku. Leia a documentação dos dois repositórios.

**Moku**
- README.md
- CURRENT_HANDOFF.md
- PROJECT_CONTEXT.md
- USER_FEEDBACK_AND_REMEDIATION_PLAN.md
- PROJECT_READINESS_MATRIX.md
- MOKU_TEST_DIAGNOSTICS_2026-12-21.md
- docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md
- docs/adr/0001-repository-scoped-extension-identity.md
- docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md apenas para preservar os bugs do leitor como backlog posterior.

**Tsunagu**
- README.md
- CURRENT_HANDOFF.md
- PROJECT_CONTEXT.md
- USER_FEEDBACK_AND_REMEDIATION_PLAN.md
- PROJECT_READINESS_MATRIX.md
- docs/adr/0001-repository-scoped-extension-identity.md.

**Leia integralmente os três relatórios do Cloud/Claude:**
1. docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md
2. docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md
3. docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md

Não use apenas os resumos. Examine também os arquivos, símbolos, testes, limitações, diagramas e recomendações citados. Os relatórios são snapshots de 28/12/2026: confronte cada problema com o código atual antes de corrigir.

Leia as duas cópias de PROJECT_CONTEXT.md e CURRENT_HANDOFF.md. PROJECT_CONTEXT.md e CURRENT_HANDOFF.md devem continuar byte a byte idênticos entre Moku e Tsunagu quando atualizados. Consulte os demais Markdown pelo índice central.

### 2. Repositórios, branches e baseline

Repositórios:
- mYagoSec/Moku
- mYagoSec/Tsunagu

Trabalhar em work/windows-desktop ou em branch isolada derivada dela. Nunca trabalhar em main ou upstream. Tsunagu PR #1 continua draft/open; não mesclar sem autorização. Não resetar, force-push ou reescrever histórico.

O usuário escolheu como baseline comportamental o **Moku Test #28 — 0.16.0 Windows x64**:
- Moku funcional: cf6d60f6fa3a2587f6b617ecace6433f65138837
- Tsunagu pin: 2b49df858754d14a38e9929ca5cd04e9eaa09d40
- Installer workflow run: 50870716123
- Build SHA: 810df29f0a189afd58abb07eafbc1870f164a641

As auditorias analisaram código posterior:
- Moku 88aca502827c69aa66b9cee63e10be5029d90616
- Tsunagu f802c12980a154e85db7d29f50b3def7905be10f

A branch de trabalho atual contém o snapshot funcional das auditorias mais atualizações documentais. Compare os SHAs e preserve correções posteriores que forem corretas; não faça checkout cego do #28 e não confunda build de teste com HEAD do GitHub.

### 3. Prioridade central: extensões e repositórios

Primeiro garantir o ciclo completo dos repositórios e extensões:

1. Adicionar repositório com URL validada e identidade canônica estável.
2. Sincronizar catálogo de forma consistente e apresentar falhas reais sem declarar sucesso falso.
3. Manter entradas do catálogo e extensões instaladas sem misturar donos quando dois repositórios publicam o mesmo package.
4. Listar, filtrar e identificar extensões por repositório e package.
5. Instalar, carregar e validar o artefato no sandbox antes de declarar a extensão funcional/instalada.
6. Atualizar sem perder a versão que ainda funciona; somente substituir/remover o artefato anterior depois que o novo for validado.
7. Desinstalar ou arquivar repositório sem transferir silenciosamente extensão, source ou obra para outro proprietário.
8. Remover e re-adicionar o mesmo repositório deve recuperar a identidade canônica original.
9. Compatibilidade com sideload deve permanecer explícita e separada da coexistência de repositórios remotos.

Confira especialmente:
- AddRepository já busca e aplica o índice no backend; confirme se a UI faz uma segunda sincronização redundante logo depois.
- applyRepoIndexForSnapshot não pode ignorar colisão de package como se a sincronização tivesse sido concluída normalmente.
- Erros de índice e de instalação devem ser visíveis, tipados e recuperáveis; não apagar catálogo válido por uma falha de rede.
- O estado installed só pode significar que o runtime foi realmente carregado e validado, não apenas que o download terminou.

### 4. Identidade composta — bloquear colisões reais

A identidade de uma extensão remota deve incluir:

repository_key + package_name

A identidade de uma variante/source deve incluir:

repository_key + package_name + source_id

O runtime precisa de identidade local persistente própria, distinta do package_name, display name e ID numérico de fonte. Preserve a identidade exata em todas as camadas:

- catálogo e UI Moku;
- tabelas e consultas SQLite;
- GraphQL/REST;
- install/update/uninstall;
- runtime ID, arquivos/APKs/JARs, locks e classloaders;
- variantes de idioma;
- cookies, User-Agent e preferências de fonte;
- media_sources, capítulos e entrega de páginas;
- backup/restore;
- Moku Sync.

O estado atual ainda tem UNIQUE(package_name) global em extensions e ON CONFLICT(package_name) nas queries. extension_source_variants ainda tem chave global (package_name, source_id). A UI não pode fingir que duas cópias coexistem enquanto o banco as impede.

APIs antigas por package_name só podem continuar como compatibilidade quando existir exatamente uma correspondência. Se houver ambiguidade, retornar erro explícito; jamais escolher a primeira linha.

Não associar obras, fontes, variantes ou registros antigos por display name, título, package name isolado ou Source ID isolado. Proveniência desconhecida permanece NULL/desconhecida. Nunca fazer auto-relink ou merge sem evidência suficiente.

### 5. Defeitos de proveniência e triggers

A auditoria confirmou que a trigger title_sources_relink, criada pela migration 0026, reassocia media_sources somente por package_name, mesmo depois de triggers mais novos e restritos terem sido adicionados. Isso pode religar fonte órfã ao proprietário errado.

Uma correção inicial foi registrada em Tsunagu:
- commit 6c37170137ff4badb597a5098ffc2f117d329e0f;
- nova migration 0046_drop_legacy_package_only_title_relink.sql;
- teste backend/internal/db/legacy_title_relink_migration_test.go.

Confirme o CI exato desse commit antes de marcá-lo validado. Depois audite os demais triggers e queries para garantir que insert/update/delete/relink usam a origem exata. Não remova os triggers novos que preservam relações verificáveis.

### 6. Idiomas e seleção exata da fonte

A semântica aprovada pelo usuário é:

- **PT-BR:** consultar e entregar a variante PT-BR escolhida; não misturar EN.
- **EN:** consultar e entregar a variante inglesa escolhida; não misturar PT-BR.
- **ALL:** é um escopo real da source, que pode reunir as variantes elegíveis que já estão associadas à obra e habilitadas; não é fallback genérico nem autorização para escolher uma fonte aleatória.
- Fonte sem idioma confiável permanece desconhecida; não inventar o idioma pelo título, nome do capítulo ou label visual.
- A ordem configurável de idiomas pode priorizar a apresentação/ordem de consulta, mas não pode trocar silenciosamente a identidade da fonte que o usuário selecionou.

Preserve extension row ID + source_id nas rotas/ações, como extensionId@SourceID, até o runtime e a query exata. Nunca usar a variante preferida global como substituta de uma source explícita.

Audite o default inglês do ExtensionLoader e PersistExtensionVariants como compatibilidade legada: não o altere isoladamente antes de provar que todos os callers preservam a variante exata. O objetivo é que o default legado deixe de ser usado como fallback silencioso em rotas novas.

Casos obrigatórios de regressão, sem hardcode:
- Manga Ball PT-BR (nome exato “Manga Ball”).
- Xcomic PT-BR.

O teste precisa provar título/sinopse da variante correta, capítulos reais, rota sourceId correta e imagens/páginas efetivamente entregues em português. O label PT-BR na UI não prova que a página veio da source PT-BR. As extensões são consideradas funcionais no Suwayomi; investigar a integração Moku/Tsunagu, não alterar os APKs/JARs de terceiros.

### 7. Preferências, cookies e runtime

A auditoria encontrou riscos de isolamento:
- preferências do sandbox usam namespace source_<sourceId> global;
- cookie store e User-Agent são persistidos num cookies.json compartilhado.

Com coexistência real, duas extensões/repos podem usar o mesmo Source ID/domínio e interferir entre si. Projetar e testar namespace por identidade persistente do runtime/source, com migração conservadora das preferências/cookies legados. Preservar sessões existentes quando o proprietário for comprovável; não duplicar nem atribuir cookies a uma extensão por heurística.

O código atual usa runtime ID nas estruturas do ExtensionRegistry, mas o campo runtime_id só é válido como contrato persistente quando a migration correspondente existir e estiver aplicada em instalações novas e antigas. Não presumir isso pelo modelo Go ou por testes sintéticos.

### 8. Migration e Sync — gates obrigatórios

Não remover UNIQUE(package_name) nem habilitar coexistência em produção até:
1. Atualizar o protótipo de rebuild SQLite para partir do schema real atual (migrations 0001–0046), não do schema 0040.
2. Implementar/revisar as chaves compostas das tabelas extensions, extension_source_variants e media_sources.
3. Preservar todos os IDs locais e relações; backfill somente com owner verificável.
4. Testar rollback, row counts, PRAGMA foreign_key_check, índices, triggers, dados legados NULL e startup repetido.
5. Provar install/update/uninstall, runtime/JVM, cache, arquivos, preferências, cookies, busca, source, capítulo, backup, re-add e operação independente com dois repositórios que repetem package, Source ID e external ID.
6. Preservar V1 do Moku Sync sem perda; V2 continua sem capability anunciada até todas as projeções, readers/writers e negociação bidirecional estarem completas.

Nunca testar migration no banco real do usuário. Use bancos SQLite sintéticos e cópias descartáveis. Não fazer Setup de um protótipo parcial.

### 9. Backup e obras sem extensão

As obras e seus metadados/progresso/organização precisam continuar preservados mesmo quando extensão/repositório estiver ausente. A source remota pode ficar indisponível, mas isso não apaga a ficha nem os dados locais que já existem.

Preserve package, repository URL/key/name, Source ID e proveniência quando comprovados. Origem desconhecida permanece sem link e exige ação explícita. Teste .mokubackup v1–v3, .tachibk e snapshots SQLite conforme o contrato de cada formato. Não prometa que .tachibk preserva campos que não suporta.

### 10. O que fica fora da prioridade imediata

- Não começar pelo bug de scroll que salta no leitor nem pela seleção de página incorreta; manter os dois bugs registrados no backlog.
- Não priorizar scroll/performance da Biblioteca nesta etapa.
- Não mexer em Home, ambiência, novos painéis ou paridade periférica.
- Não otimizar Popular Right Now ou Pesquisa Global: o usuário confirmou que os dois estão rápidos na build atualmente testada.
- Não introduzir polling, prefetch pesado, jobs em background ou scans que disputem CPU, memória, disco externo ou SQLite com a navegação.
- Não adicionar funcionalidades novas; corrigir e completar os contratos já aprovados.

### 11. Método de execução e entrega

- Primeiro conferir HEADs, CI, alterações desde a build #28 e estado real de cada achado da auditoria.
- Fazer matriz de identidade e fluxo ponta a ponta: repository → extension row → runtime → source variant → media source → chapter → page.
- Identificar o primeiro contrato quebrado em cada fluxo antes de editar.
- Trabalhar em blocos coesos; testes de regressão acompanham cada correção.
- Executar testes Go/Kotlin/Rust/TypeScript e CI nos SHAs exatos.
- Preservar a rapidez atual de Library, Popular e Global Search.
- Pedir ao usuário apenas validações manuais que dependam do PC/fontes reais. Não pedir upload de arquivos/logs como pré-condição.
- Não declarar concluído com CI verde apenas; a validação final precisa chegar a conteúdo real das fontes no Windows.

### 12. Documentação obrigatória

Depois de cada marco substancial:
- atualizar CURRENT_HANDOFF.md nos dois repositórios com conteúdo idêntico;
- manter PROJECT_CONTEXT.md byte a byte idêntico;
- atualizar PROJECT_READINESS_MATRIX.md;
- atualizar o plano de feedback quando um item mudar;
- atualizar DOCUMENTATION_INDEX.md quando qualquer Markdown for criado, movido, renomeado ou removido;
- registrar SHA, commit, CI, testes, evidência manual e pendências.

**Comece pela fundação de extensões, repositórios e identidade das fontes. O leitor é uma etapa posterior, salvo quando for indispensável para provar que uma fonte exata está entregando seu conteúdo.**

---

> **Precedência atualizada (29/12/2026, solicitação explícita mais recente do usuário):** a frente ativa nesta retomada é o **Prompt 6 — confiabilidade do leitor e correção dos bloqueios G1–G4**. A orientação anterior que declarava o Prompt 7 como ativo foi supersedida para esta etapa; não começar a fundação de extensões antes de concluir e validar os critérios do leitor e G1–G4. O Prompt 7 fica preservado como backlog/fase futura. A execução do Prompt 6 deve seguir o handoff atual, incluindo os SHAs, correções, CI e gates manuais registrados ao final de CURRENT_HANDOFF.md.
