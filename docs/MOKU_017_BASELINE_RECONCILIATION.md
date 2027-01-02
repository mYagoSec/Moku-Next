# Reconciliação da base Moku 0.17.0 — o que já existe e o que realmente precisa ser feito

**Estado:** auditoria documental e de código realizada para orientar o plano por lotes.  
**Base fixada pelo usuário:** Moku 0.17.0 + Tsunagu 0.10.0.  
**Regra:** não reconstruir uma função nativa que seja equivalente ou melhor que o produto aprovado. Porém, a simples existência de uma tela/componente com o mesmo nome não basta: comparar profundidade, opções, controle, qualidade, velocidade, estabilidade e comportamento com a implementação própria aprovada nos forks antigos. A avaliação manual de 30/12/2026 em [UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md](UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md) é a interpretação mais recente do usuário para idiomas/ALL e prevalece sobre formulações antigas de 18/12/2026 que descreviam ALL de forma diferente.

## 1. SHAs de referência

| Projeto | Versão/base | SHA |
|---|---|---|
| Moku | upstream 0.17.0 | 6f758488e7a35f3d4c73833fbff3936e0e3f180b |
| Tsunagu | upstream 0.10.0 | d96c6b3d7870b5c2ce3eb73903a866d5794f537c |

Os dois SHAs foram consultados diretamente no GitHub e existem. A branch de trabalho documental permanece work/windows-desktop. O baseline antigo Moku Test #28 é somente referência histórica para a auditoria de rollback; não é a base escolhida pelo usuário nesta decisão.

## 2. Funcionalidades da base 0.17 que devem ser preservadas — não reconstruir

A lista abaixo reúne o que está demonstrado pelo aceite manual do usuário e/ou pelo código da versão 0.17. Deve entrar na matriz de não regressão, não como uma nova implementação.

### 2.1 Variantes de idioma e entradas independentes na Biblioteca

- O usuário confirmou que a mesma extensão pode oferecer variantes distintas, por exemplo XComic ALL e XComic PT-BR.
- A mesma obra adicionada por variantes diferentes aparece como entradas independentes na Biblioteca.
- A identidade da variante deve ser preservada ao abrir a obra, navegar capítulos, escolher versão e retomar leitura.
- O usuário aprovou esse comportamento visual/funcional do 0.17.

**Não reconstruir:** separação básica de entradas da Biblioteca por variante.

**Ainda precisa ser concluído no lote de idioma:** garantir que EN seja visível e tratada como idioma de primeira classe, definir a preferência global ordenada e a semântica correta de ALL, mostrar idioma/origem nos lugares em que ainda faltam e provar que a identidade chega intacta às páginas e ao progresso.

### 2.2 Navegação por Source e menu de contexto

- A tela de Sources lista extensões instaladas e permite abrir as obras daquela Source.
- A tela de Source tem filtro Language e modos de navegação suportados pela extensão.
- O menu de contexto por botão direito de Source/variante existe.
- O código de SourceTab contém seletor de idioma, lista de fontes, pins e menu de contexto.

**Não reconstruir:** uma tela básica para listar extensões, abrir uma Source e abrir o menu de contexto.

**Ainda pode exigir ajustes:** garantir que o filtro Language represente corretamente ALL/EN/PT-BR e que o idioma efetivamente selecionado permaneça correto na obra e nos capítulos.

### 2.3 Agrupamento de variantes de scan dentro da Source selecionada

- O 0.17 agrupa versões/scans do mesmo capítulo lógico e mostra um expansor com a quantidade de alternativas.
- Essas alternativas pertencem ao site/extensão e à Source que o usuário já selecionou para abrir a obra. Não são versões coletadas de outras extensões, repositórios ou Sources associadas à obra.
- O usuário aprovou escolher uma versão específica dentro do grupo.
- O componente ChapterList usa o agrupamento nativo; preservar essa estrutura.

**Não reconstruir:** o agrupamento/expansor básico e não converter a lista de variantes em uma agregação entre Sources.

**Ainda precisa de ajuste, quando aplicável:** identificar o idioma efetivo e o scanlator/grupo/edição de cada variante; agrupar visualmente por idioma para evitar intercalar línguas; abrir exatamente o scan selecionado. Não repetir o nome da Source, extensão ou repositório em cada variante. A identidade da Source continua sendo a do contexto já aberto, não uma opção de origem dentro do expansor.

### 2.4 Biblioteca e capas durante a navegação

- O usuário aprovou a experiência da Biblioteca do 0.17: as capas ficam disponíveis durante a navegação, sem depender de esperar cada nova leva ao rolar.
- O usuário esclareceu agora que não quer criar outro sistema de pré-carga de capas, workers, cache persistente ou varredura de toda a Biblioteca.
- Portanto, a carga de capas da Biblioteca é comportamento nativo a preservar.

**Não reconstruir nem ampliar:** CoverWarmup, fila de pré-carga de capas, cache durável global, novos workers, varredura de todas as capas ou rotina de preload de biblioteca. Não duplicar essas estruturas do 0.17.

**Único aprimoramento solicitado sobre capas:** ao abrir a página de uma obra ou a prévia flutuante/menu da obra, mostrar imediatamente a capa que já está disponível na Biblioteca/resultado de origem. Reutilizar o objeto/imagem/URL já carregado, sem começar por uma capa vazia ou esperar uma segunda busca desnecessária. Isso deve ser tratado no Lote 1 como reuso de imagem existente, não como um novo sistema de cache.

**Evidência de implementação a revisar:** SeriesDetail.svelte resolve primeiro a identidade da mídia e depois executa loadSeries; SeriesHeader.svelte recebe a obra após o carregamento; MediaPreview.svelte já recebe a obra focal e a usa como dado inicial; Thumbnail.svelte trata o carregamento/decoding da imagem. O ajuste deve ser pequeno e direcionado: conservar a entrada/capa encontrada na Biblioteca e passá-la imediatamente ao cabeçalho/prévia enquanto o restante da ficha carrega.

### 2.5 Popular Right Now

O 0.17 tem uma funcionalidade Popular básica e seu carregamento/disponibilidade podem servir como referência técnica de desempenho. Isso não significa que ela substitui o Popular Right Now aprimorado dos forks antigos. O usuário informou que a implementação própria era muito superior e tinha controles/granularidade que não estão disponíveis na experiência simples do upstream.

**Diretriz:** recuperar código, histórico, requisitos e testes do Popular Right Now dos forks antigos e usá-los como referência principal de produto no Lote 5. Comparar opção por opção, inclusive seleção individual de Sources, habilitar/desabilitar fontes específicas, Select all/Select none, composição/intercalação, shuffle/refresh e preservação de estado/snapshot, conforme a implementação aprovada documentar.

**Preservar:** qualquer caminho nativo de carregamento que seja objetivamente rápido e possa ser reutilizado sem reduzir os controles. Não preservar uma limitação de UX sob o argumento de que Popular já existe.

**Não fazer:** substituir a experiência própria por uma lista Popular genérica do 0.17; reescrever o pipeline de carregamento antes de medir; misturar Popular com Pesquisa Global.

### 2.6 Pesquisa Global

O 0.17 contém uma implementação de Pesquisa Global, mas o usuário já informou que a considera ruim. Os forks antigos possuem uma experiência própria aprimorada e aprovada, incluindo resultados agrupados por Source e preservação de estado/contexto.

**Diretriz:** o upstream Search não está aprovado como solução final apenas por existir. No Lote 5, recuperar e comparar a implementação dos forks antigos (código, commits, testes e feedback); portar sua experiência e seus controles. Preservar componentes ou partes do backend do 0.17 somente quando forem equivalentes/mais fortes e não eliminarem os comportamentos aprovados.

### 2.7 Progresso da obra e do capítulo

O usuário aprovou os indicadores de progresso da obra na ficha e do capítulo individual. Preservar os indicadores e a associação com a variante correta. Só corrigir divergências reais de fonte/idioma ou persistência.

### 2.8 Ficha, leitor, capítulos e suporte a novels

A versão 0.17 já fornece a estrutura de página de obra, capítulos, versões, leitura e suporte a manga/novels. Não criar outra ficha, outro ChapterList ou outro leitor do zero. O trabalho futuro deverá ser incremental e limitado às melhorias documentadas por lote, com testes de não regressão.

### 2.9 Hero, descrição, atividade e ambiência

O 0.17 já possui Home/Hero com obra em continuação, ações básicas, descrição em Markdown e apresentação visual baseada na capa. Também há componentes de atividade e histórico na base.

**Não reconstruir:** uma Home básica, Hero básico, descrição básica ou feed básico de atividade.

**Ainda não confirmado:** a auditoria documental atual não confirma que a ambiência do 0.17 corresponda aos modos aprovados pelo usuário. Um backdrop baseado na capa ou uma apresentação colorida não é prova suficiente de equivalência.

No Lote 7, comparar os modos reais do upstream com a especificação e com o fork anterior: Off, Home, Home+Preview e All title pages, além de backdrop, blur/scrim, cor dominante e fallback. Se a base não oferecer os mesmos modos e comportamento, implementar somente o delta que falta.

### 2.10 Discord Rich Presence

A integração existe no código do 0.17, mas não foi validada aqui em runtime. Portanto, não classificá-la como funcional/concluída por inspeção estática. Fazer smoke test antecipado e validação do ciclo completo no Lote 11: Browsing/Reading, título/capítulo/arte/tempo, troca/fechamento, limpeza, configuração liga/desliga e reconexão quando Discord abre antes/depois.

### 2.11 Backups e armazenamento que já existem

O 0.17 já inclui:
- importação/exportação básica do formato Suwayomi/Mihon .tachibk;
- snapshots SQLite do Tsunagu e opções básicas de backup/restauração;
- exportação/importação dos dados/configurações do aplicativo.

**Não reconstruir:** botões, telas e formatos básicos que já existem. O trabalho é melhorar a semântica do importador e a portabilidade que realmente faltar.

## 2.12 Reconciliação resumida dos 217 itens da lista mestra

Esta tabela evita interpretar cada item da lista como uma nova implementação. É uma triagem de base baseada no aceite manual do usuário, nos arquivos inspecionados e nos inventários históricos. A classificação não substitui a auditoria do lote ativo no código exato antes de alterar arquivos.

| IDs da lista mestra | Situação preliminar em 0.17 | Diretriz |
|---|---|---|
| 1–5 | São identidade/regras gerais do produto, não uma feature isolada | Aplicar a todos os lotes; manter Windows x64, foco leitura, performance e proteção de dados. |
| 6–8 | Parcial: o 0.17 já tem variantes e filtro de idioma, mas a semântica global/ALL e o percurso completo EN/PT-BR precisam ser fechados | Lote 1 completa a identidade e não reconstrói o seletor/telas do zero. |
| 9–29 | Misto: catálogo, extensões, Sources, preferências, health e backend já têm componentes; colisões entre repositórios, proveniência e alguns fluxos precisam ser confirmados | Lote 3 audita cada capacidade e implementa apenas a lacuna real. |
| 30–43 | Pesquisa Global existe no 0.17, mas foi considerada ruim; a solução própria anterior é superior e precisa ser recuperada/comparada | Lote 5 porta a experiência própria aprovada; a presença do upstream não conta como aceite. |
| 44–51 | Navegação por Source, filtro Language, menu de contexto e adição à Biblioteca existem parcialmente/nativamente | Lote 5 preserva os componentes e completa saved/recent search e Quick Add conforme necessário. |
| 52–60 | Tags e Popular básico existem; Popular do 0.17 é inferior à implementação própria aprovada | Lote 5 recupera o Popular aprimorado dos forks antigos, preservando o que for útil do carregamento nativo. |
| 61 | Descoberta por metadados depende do dado exposto na ficha e dos atalhos existentes | Lote 5 só completa o que não estiver conectado. |
| 62–86 | Ficha, Source list, capítulo, agrupamento de versões, progresso e leitor básico existem | Lote 1 estabelece identidade exata de idioma/variante; Lote 2 completa gestão da ficha/múltiplas Sources, inventário, gaps, filtros e progresso sem fundir estados independentes. |
| 87–102 | Biblioteca, pastas, vistas e estados básicos existem | Lote 4 aperfeiçoa ações em lote, filtros/sorts, diagnósticos e fluidez somente onde o código demonstrar lacuna. |
| 103–111 | O 0.17 tem estrutura de migração/link/merge, mas a experiência individual/em lote e transferência precisam de verificação por cenário | Lote 6 melhora o fluxo existente, sem reconstruir um sistema paralelo. |
| 112–117 | Importação .tachibk existe, mas foi confirmado que entradas remotas são ignoradas quando sua Source não está instalada; prévia/relatório por obra e tolerância a falhas também são insuficientes | Lote 1 corrige importação e preservação de todas as entradas. |
| 118–120 | Exportação Mihon/Tachiyomi, snapshots SQLite e restore de banco já existem | Lote 11 valida round-trip e amplia apenas formatos/manifestos/segurança que estiverem faltando. |
| 121–147 | Hero, descrição e atividade existem; equivalência da ambiência aprovada ainda não foi confirmada; configurador completo de Highlights é mais amplo | Lote 7 preserva o que for equivalente e implementa os modos/opções de ambiência e Highlights que faltarem. |
| 148–166 | Single/Double/Long Strip, controles principais e leitor de novels são nativos | Lote 8 corrige contratos e regressões, testa e adiciona apenas lacunas comprovadas; não reescreve os leitores. |
| 167–181 | Há sistema de downloads/automação no código, mas o produto solicitado é Preparação para processamento, não download offline convencional | Lote 9 reorganiza o objetivo e implementa a fila de preparação/upscale/tradução sem polling agressivo. |
| 182–194 | Integração local de upscale do escopo aprovado ainda é uma capacidade nova a construir sobre Upscayl/CLI | Lote 9. |
| 195–201 | Pipeline integrado de tradução por OCR/inpainting/lettering é uma capacidade nova e complexa | Lote 10, separado do upscale e posterior a ele. |
| 202 | Discord Rich Presence está integrado no código, mas ainda não foi validado em runtime | Smoke test antecipado e validação completa/reparo no Lote 11; não marcar como funcional apenas por existir. |
| 203–210 | Armazenamento e alguns diagnósticos já existem; instrumentação/relatórios e limites variam | Lote 11 inspeciona por item e completa só as lacunas, preservando StorageInfo e snapshots. |
| 211–217 | Prévia flutuante, menus de contexto, diálogos e interações já têm componentes nativos | Preservar. A correção de capa imediata pertence ao Lote 1; demais melhorias só se houver falha observada/necessidade aprovada. |

**Status dessa tabela:** triagem inicial para evitar duplicação. Para qualquer linha descrita como “misto”, “parcial” ou “depende”, o lote correspondente deve consultar código e testes antes de alterar. Não usar esta tabela como afirmação de que cada subitem está 100% concluído.

---

## 3. Auditoria concreta do importador .tachibk do 0.17

Arquivos oficiais inspecionados na base fixada:

- Moku: src/lib/components/settings/sections/BackupSection.svelte e src/lib/server-adapters/tsunagu/storage.ts.
- Tsunagu: backend/internal/backup/mihonfile.go, backend/internal/backup/import.go, backend/internal/backup/restore.go e backend/internal/backup/snapshot.go.

### O que já faz

- Lê protobuf comprimido com GZIP.
- Importa categorias/pastas.
- Quando a Source é reconhecida, resolve/cria a obra e associa à Biblioteca.
- Importa metadados presentes no arquivo, como título, URL externa, descrição, autor/artista, status e gêneros.
- Importa capítulos, número, nome, URL, ordem, data e scanlator.
- Importa bookmark/favorito.
- Importa estado lido.
- Importa last_page_read convertendo a numeração de página do Mihon para a do Moku.
- Importa histórico com timestamp e duração quando o capítulo pode ser associado.
- Preservar, sem reescrever, os campos e caminhos de tracking/enriquecimento que já existirem no upstream. Não acrescentar novos fluxos de conta/tracking nem retirar o comportamento atual.

### Defeitos e lacunas confirmados no código

1. **A obra é pulada quando a Source não está instalada.** Em import.go, quando bm.Source não é encontrado em extBySourceID, o importador incrementa MangaSkipped, adiciona warning e retorna sem criar uma entrada preservada da obra. Isso é incompatível com o requisito do usuário: nenhuma obra normal do backup pode desaparecer porque sua extensão está ausente.
2. **Não há uma prévia completa de resolução antes da importação.** BackupSection chama a mutação diretamente e apresenta contagem final e warnings depois. Não oferece ao usuário um inventário prévio de entradas, conflitos e fontes não resolvidas para revisar.
3. **O relatório é agregado e limitado.** O resultado principal informa contagens e warnings; não oferece estado/resultado navegável e retomável para cada obra com decisões individuais.
4. **Falha dentro de um lote pode abortar aquele lote.** ImportDB trabalha em batches de 25 por transação. Um erro na execução da transação faz rollback do batch atual e interrompe o fluxo; não existe isolamento completo de falha por obra na função observada.
5. **Idempotência e reconciliação precisam de prova.** Não declarar a reimportação perfeita apenas porque há consultas de lookup. Criar testes de importação repetida e conflitos com entradas já existentes, verificando capítulos, pastas, progresso e duplicatas.
6. **Origem ambígua precisa permanecer preservada.** O arquivo pode conter Source ID e nome, mas não fornece por obra uma chave canônica de repositório. Se houver mais de uma candidata ou não houver Source instalada, a importação precisa manter o registro sem associação remota e oferecer vínculo manual futuro.

## 4. Correção específica de capas — escopo autorizado

O requisito de capa fica limitado a:

- Ao abrir uma obra pela Biblioteca, usar imediatamente a capa/thumb que já veio do item da Biblioteca.
- Ao abrir a prévia flutuante/menu da obra, usar imediatamente a capa/thumb do próprio item que disparou a prévia.
- A tela deve apresentar a imagem enquanto os demais detalhes carregam; não começar com um espaço vazio nem trocar a imagem por um placeholder quando ela já está disponível.
- Se for necessário obter uma versão de maior resolução, fazê-lo sem bloquear a apresentação inicial da imagem já carregada.

Não criar:
- novo cache de capas;
- novo cache persistente;
- CoverWarmup/worker de pré-carga;
- varredura de toda a Biblioteca;
- download de capas em lote no startup;
- pré-carregamento de páginas de capítulos disfarçado de pré-carga de capas.

## 5. Funcionalidades/estruturas que não devem ser reconstruídas

| Capacidade já existente no 0.17 | Regra |
|---|---|
| Variantes de Source e itens independentes na Biblioteca | Preservar; testar o fluxo completo |
| Navegação por Source e menu de contexto | Preservar; somente melhorar o filtro/identificação |
| Agrupamento de versões de capítulo | Preservar; completar os rótulos de idioma/origem |
| Biblioteca e carga de capas aprovada | Preservar; não criar preload/cache alternativo |
| Popular Right Now básico | Não é equivalente à implementação própria superior; recuperar controles e experiência dos forks antigos no Lote 5 |
| Pesquisa Global upstream | Existe, mas é inferior ao requisito aprovado; recuperar a implementação própria dos forks antigos no Lote 5 |
| Discord Rich Presence | Código presente; funcionamento ainda depende de teste runtime e ciclo de reconexão |
| Ficha, lista de capítulos e leitor | Preservar; correções pontuais por contrato |
| Hero/descrição e atividade | Preservar o que for equivalente; verificar os modos de ambiência antes de declarar concluído |
| Importação/exportação .tachibk básica e snapshots SQLite | Preservar; corrigir lacunas do importador |
| Backup de dados/configurações do app | Preservar; não criar sistema duplicado |

## 6. Excluídos/decisões que permanecem

- AniList/MyAnimeList e provedores relacionados: não desenvolver novas integrações ou fluxos de tracking/sync/score/estatísticas externas; preservar integralmente os enriquecimentos de metadados e chamadas que já vierem do upstream, inclusive fontes como MangaBaka. Não remover, desativar ou refatorar esse comportamento.
- Sync entre instalações: decisão funcional pendente; não é requisito de lote.
- Downloads convencionais de capítulos não são o objetivo da área principal; a direção aprovada é Preparação para upscale/tradução. Não iniciar nem monitorar download offline sem ação explícita.
- Não adicionar filtros de imagem do leitor ou anotações privadas Markdown por obra.
- Não executar merge, relink ambíguo, migração, remoção, limpeza ou sobrescrita destrutiva automaticamente.

## 7. Limite desta auditoria

O aceite manual do usuário no documento UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md é evidência de comportamento observado, não prova de todo caminho técnico. Os arquivos citados foram conferidos na tag fixada. Antes de cada lote, a equipe ainda deve verificar o checkout real e seguir o caminho UI → estado → adapter → GraphQL/REST → backend → banco → testes. Qualquer recurso listado como nativo deve ser reavaliado se o código exato da branch de trabalho tiver divergido do SHA fixado.


## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.
