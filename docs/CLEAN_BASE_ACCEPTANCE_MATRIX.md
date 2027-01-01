# Matriz de reconhecimento e aceite — base limpa Moku + Tsunagu

**Revisada:** 01/01/2027  
**Base escolhida:** Moku v0.17.0 `6f758488e7a35f3d4c73833fbff3936e0e3f180b`; Tsunagu v0.10.0 `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`.

**Decisão confirmada pelo usuário:** esta é a base de código escolhida para a nova linhagem: Moku v0.17.0 e Tsunagu v0.10.0 nos SHAs acima. O baseline próprio #28 permanece apenas como referência histórica dos forks antigos.

Esta matriz tem duas funções:
1. verificar o que a base já oferece e deve ser preservado;
2. testar os deltas que serão implementados nos lotes da [roadmap](MOKU_TSUNAGU_BATCH_ROADMAP.md).

Não iniciar uma reconstrução de recursos que já existem. A referência detalhada da reconciliação é [MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md).

## A. Reconhecimento mínimo do upstream oficial

| ID | Verificação | Resultado esperado |
|---|---|---|
| BASE-01 | Checkout dos SHAs exatos | Código corresponde às tags oficiais fixadas. |
| BASE-02 | Build Windows x64 | Moku e Tsunagu compilam sem alterações funcionais. |
| BASE-03 | Perfil isolado | AppData, banco, logs, extensões, cache, atalhos e serviço exclusivos. |
| BASE-04 | Inicialização e encerramento | Backend, sandbox e interface iniciam/encerram normalmente. |
| BASE-05 | Catálogo de Sources | Lista Sources/extensões disponíveis, variantes e idiomas reais. |
| BASE-06 | Idiomas | Registrar comportamento nativo para PT-BR, EN e seleção ALL. |
| BASE-07 | Biblioteca | Abrir biblioteca, ficha, capítulos e estado básico de leitura. |
| BASE-08 | Leitor | Confirmar modos e controles que já existem nativamente. |
| BASE-09 | Novels | Registrar fontes e formatos locais de novels suportados. |
| BASE-10 | Backup nativo | Exportar/importar um fixture pequeno sem dados reais. |

## B. Lote 1 — Frente A: idiomas, variantes e identidade

| ID | Teste | Aceite |
|---|---|---|
| LANG-01 | Catálogo de extensões | Todas as variantes disponíveis aparecem mesmo quando não são a preferência global. |
| LANG-02 | PT-BR | Filtro mostra somente Sources PT-BR identificadas. |
| LANG-03 | EN | Filtro mostra somente Sources EN identificadas. |
| LANG-04 | ALL | Apresenta a visão agregada das variantes disponíveis dentro do escopo habilitado pela preferência global; não é EN nem uma variante que substitui o inglês. |
| LANG-05 | Preferência | Ordem global inicial PT-BR → EN pode ser alterada/persistida; a mesma lógica representa outros idiomas disponíveis e só envia parâmetros nativos quando a extensão os suporta. |
| LANG-06 | Configuração individual | Gear abre preferências da Source correta; segredos permanecem mascarados. |
| LANG-07 | Identidade | Repositório, extensão e variante não se misturam em busca, ficha e biblioteca. |
| LANG-08 | Manga Ball PT-BR | A Source Manga Ball é identificada pelo nome correto, retorna apenas a variante PT-BR no filtro PT-BR e mantém a mesma origem na ficha, capítulos e leitor. |
| LANG-09 | Xcomic PT-BR | A Source Xcomic é identificada pelo nome correto, abre a variante PT-BR e mantém cabeçalho, capítulos, progresso e retomada associados a essa variante. |
| EXT-01 | Repositórios | Adicionar/sincronizar/arquivar/reativar não perde catálogo válido. |
| EXT-02 | Instalação | Instalar, atualizar, remover e sideload apresentam resultado e estado coerentes. |
| EXT-03 | Obras salvas | Acervo por Source aparece sem exigir abertura individual prévia de cada Source. |
| EXT-04 | Health | Check individual e em lote guardam estado/data/erro sanitizado. |
| EXT-05 | Credenciais | Campos secretos não são revelados nem registrados em logs. |

## C. Lote 1 — Frente B: importação integral Suwayomi/Mihon

| ID | Teste | Aceite |
|---|---|---|
| BACK-01 | Leitura do arquivo | Abrir fixture `.tachibk` válido e rejeitar arquivo inválido com mensagem clara. |
| BACK-02 | Todas as obras | Importar todas as entradas normais da biblioteca contidas no backup. |
| BACK-03 | Source ausente | Obra nunca é descartada: continua preservada na Biblioteca como origem indisponível/não associada se não houver correspondência única. |
| BACK-04 | Identidade conhecida | Source ID que encontra variante única associa origem/idioma corretos. |
| BACK-05 | Identidade desconhecida | Obra permanece íntegra e marcada como não associada; nada é adivinhado. |
| BACK-06 | Metadados | Preservar título, URL, autores, descrição, status, gêneros, capa e data. |
| BACK-07 | Categorias | Cada categoria do backup é restaurada como pasta e aplicada às obras. |
| BACK-08 | Capítulos | Preservar lista, URL, número, título, data, ordem e scanlator. |
| BACK-09 | Leitura | Preservar lido, marcador e página exata quando o campo existir. |
| BACK-10 | Histórico | Preservar data/hora e duração das sessões quando o backup trouxer esses dados. |
| BACK-11 | Metadados legados de tracking | Preservar os campos, integrações e enriquecimentos já fornecidos pelo upstream; não desenvolver novos fluxos de conta/tracking/sync, mas também não remover, desativar ou alterar o comportamento existente. |
| BACK-12 | Idempotência | Reimportar o mesmo arquivo não cria duplicatas. |
| BACK-13 | Prévia/relatório | Mostrar prévia antes de importar e contagem/progresso/avisos/resultado individual por obra. |
| BACK-14 | Não destrutivo | A biblioteca existente não é substituída sem confirmação explícita. |

## D. Lote 11 — backup portátil e snapshots avançados

Estas validações não bloqueiam o Lote 1; a base 0.17 já possui importação .tachibk e snapshots SQLite básicos. O Lote 11 conclui os formatos próprios e a segurança de restauração.

| ID | Teste | Aceite |
|---|---|---|
| BACK-15 | `.mokubackup` | Round-trip de biblioteca, configurações, fontes/variantes e capas. |
| BACK-16 | `.mokuext` | Round-trip de repositórios/binários com identidade e hashes validados. |
| BACK-17 | Snapshot | Restore de fixture válido conserva integridade e mantém cópia anterior. |

## E. Aceite das demais funcionalidades próprias

| Área | Cenários mínimos |
|---|---|
| Global Search | Múltiplas Sources, trilhos independentes, primeira página completa, histórico, cancelamento, filtros e retorno ao scroll anterior. |
| Popular Right Now | Fontes independentes, mistura de Sources, deduplicação, paginação, shuffle e restauração de snapshot. |
| Source browse | Popular/Latest/Search, filtros nativos, saved searches, shuffle/revert e Quick Add por identidade exata. |
| Tags | AND/OR, status, filtros nativos/fallback, cache e indicação de resultados não verificados. |
| Biblioteca | Pastas, Saved/Downloaded, grid/lista, 7 ordenações, filtros, seleção múltipla, atualização e ações de pasta. |
| Ficha/capítulos | Sources/variantes, metadados, lista, gaps, progresso, marcadores e atualização. |
| Home | Hero, pins, descrição, gêneros clicáveis, ambiência, Recent Activity, Heatmap, detalhe por dia/mês e estatísticas. |
| Histórico | Data, obra, capítulo, horário, página e duração quando disponíveis; clique abre o capítulo. |
| Migração | Individual/em lote, revisão de candidata, estado retomável e transferência de progresso seguro. |
| Reader/novels | Modos nativos e recursos próprios aprovados, retomada por variante e fontes de novels. |
| Preparação/integrações | Preparação para upscale/tradução, Discord Rich Presence e diagnósticos; sem desenvolver novos fluxos AniList/MAL ou tornar Sync obrigatório; integrações upstream já existentes permanecem intactas. |
| Diagnósticos | Métricas úteis e exportação sanitizada, sem segredos. |

## F. Condições de entrega

- Perfil Windows x64 totalmente separado.
- Somente Setup `.exe` para instalação de teste.
- SHAs, versão, workflow, manifesto e SHA-256 registrados.
- CI verde não substitui teste manual.
- Não importar dados reais do usuário no laboratório.
- Cada área recebe aceite antes de ser considerada concluída.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.
