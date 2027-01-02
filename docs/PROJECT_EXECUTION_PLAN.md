# Plano de execução contínua — Moku + Tsunagu

**Revisão:** 02/01/2027  
**Base escolhida:** Moku 0.17.0 + Tsunagu 0.10.0, SHAs fixados abaixo.  
**Estado geral:** Lote 1.5 — CORREÇÕES NECESSÁRIAS. Moku code HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`; Desktop/Rust aprovados apenas no SHA funcional anterior `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`. Tsunagu code HEAD atual `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`; CI run `53308846704` em estado `in_progress`, SHA pinado `pendente`; aprovação do SHA atual pendente. Run Moku `53297662062`, attempt 3/job `165081898258`: etapa Go failure, Gradle skipped; job permanece em pós-etapas e ainda não pode ser reexecutado; SHA pinado anterior ao HEAD final e logs inacessíveis. DOC-039/040 registram alterações e testes ainda não aprovados. CI exata de `d80bb60`, fixture .tachibk descartável, runtime Windows e aceite pendentes; Lote 2 bloqueado.

## 1. Fonte de verdade

A ordem, o escopo por lote e o ciclo de entrega estão em [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](MOKU_TSUNAGU_BATCH_ROADMAP.md). Este plano registra os estados e gates de execução. O handoff indica a próxima ação. A matriz de prontidão é apenas um resumo.

Antes de qualquer implementação, ler o índice e os documentos obrigatórios listados em DOCUMENTATION_INDEX.md.

## 2. Base fixada

| Projeto | Versão | SHA |
|---|---|---|
| Moku | upstream 0.17.0 | 6f758488e7a35f3d4c73833fbff3936e0e3f180b |
| Tsunagu | upstream 0.10.0 | d96c6b3d7870b5c2ce3eb73903a866d5794f537c |

O baseline Moku Test #28 dos forks antigos continua útil para localizar implementações e decisões aprovadas, mas não é a base de código escolhida para a nova linhagem. Não reabrir a decisão de base sem solicitação explícita do usuário.

## 3. Reconciliação obrigatória antes de cada lote

Consultar [docs/MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md) e inspecionar o código real no checkout utilizado.

Regra:
- Nativo equivalente ou melhor que o comportamento aprovado: preservar e testar; não reconstruir.
- Nativo parcial: manter o que funciona e completar somente o delta comprovado.
- Nativo, mas inferior à implementação própria aprovada nos forks antigos: não marcar como concluído; recuperar/portar a implementação superior ou suas capacidades.
- Nativo com regressão/instabilidade: corrigir e testar.
- Ausente: implementar conforme a lista mestra e o lote.
- Incerto: investigar o caminho UI → estado → adapter → GraphQL/REST → backend → banco antes de alterar.

A comparação deve incluir comportamento, opções, controle/granularidade, qualidade, velocidade, estabilidade e preservação de estado/dados. “Existe no upstream” não equivale a “está aprovado”. Exemplos conhecidos: Popular Right Now e Pesquisa Global do upstream são inferiores às soluções próprias anteriores; ambiência da Home ainda precisa de comparação explícita; Discord exige validação runtime. A associação de várias Sources à mesma obra lógica no Lote 2 nunca deve colapsar entradas independentes da Biblioteca ou misturar progresso de variantes.

A lista de 217 funcionalidades é o escopo do produto, não uma ordem automática de trabalho. A roadmap liga cada faixa de IDs aos lotes. Os forks antigos são fonte ativa de recursos superiores aprovados, e não somente referência histórica.

## 4. Estados permitidos

| Estado | Significado |
|---|---|
| AGUARDANDO PARECER DO USUÁRIO | Plano/lote apresentado; falta o parecer antes de iniciar. |
| PLANEJADO | Escopo aceito e aguardando dependências/lote anterior. |
| EM IMPLEMENTAÇÃO | Alterações funcionais do lote ativo em andamento. |
| EM VALIDAÇÃO TÉCNICA | Testes locais, integração e CI consolidados. |
| AGUARDANDO TESTE DO USUÁRIO | Setup do lote entregue; falta teste manual completo. |
| CORREÇÕES NECESSÁRIAS | Falhas reportadas/reproduzidas; permanecer no mesmo lote. |
| ACEITO | Critérios e checklist completos; usuário aceitou. |
| BLOQUEADO | Depende de decisão, acesso ou condição externa. |

## 5. Ordem de execução

| Ordem | Lote | Prioridade | Estado inicial |
|---|---|---|---|
| 1 | Idiomas/variantes + importação integral Suwayomi + capa imediata | P0 — essencial para usar | CORREÇÕES NECESSÁRIAS — ciclo 1.5 |
| 2 | Ficha, Sources associadas, capítulos e progresso | P1 | BLOQUEADO até aceite do Lote 1; release inicial L2-v1.0.0 |
| 3 | Extensões, Sources, repositórios, credenciais e saúde | P1 | PLANEJADO |
| 4 | Biblioteca e gerenciamento de coleção | P1 | PLANEJADO |
| 5 | Descoberta: Pesquisa Global, Source browse, Tags e Popular | P1 | PLANEJADO |
| 6 | Migração individual e em lote | P1 | PLANEJADO |
| 7 | Home completa: Highlights, Hero, ambiência e atividade | P2 | PLANEJADO |
| 8 | Leitor de manga/comics e novels | P2 | PLANEJADO |
| 9 | Preparação, automação e upscale local | P2 | PLANEJADO |
| 10 | Tradução de páginas contextual | P3 | PLANEJADO |
| 11 | Diagnósticos, armazenamento, portabilidade e acabamento | P2/P3 | PLANEJADO |

A ordem só muda com justificativa técnica/documental. O Lote 1 é prioritário e combina a identidade correta de idioma/Source com a importação sem perdas. A seleção central de idiomas que preenche configurações nativas das extensões foi separada desse fundamento e está alocada ao Lote 3 (itens 6 e 9 da lista mestra); ela não é filtro/fallback para busca ou Language=ALL.

## 6. Regras de entrega por lote

1. Verificar base, branch, HEAD, arquivos e estado real do código.
2. Mapear o que já está nativo e o delta do lote.
3. Fechar contrato funcional, dependências, riscos, migrations e checklist antes de implementar.
4. Implementar o lote completo em blocos coerentes; não interromper para gerar um Setup a cada commit ou detalhe pequeno.
5. Executar testes unitários, integração, typecheck, lint, build e CI relevantes nos SHAs exatos.
6. Gerar uma única build integrada Setup Windows x64 .exe no fim do lote, quando aplicável; registrar manifesto e SHA-256.
7. Entregar ao usuário um checklist manual abrangente do lote.
8. Aguardar o teste completo do usuário.
9. Se houver erro, manter o lote ativo, reproduzir, corrigir e repetir regressões e checklist afetados.
10. Avançar somente depois do aceite explícito do usuário.

CI verde, existência de componente, build ou Setup não equivalem a aceite funcional.

## 7. Pedidos novos e atualização do escopo

Quando o usuário trouxer ideia, correção ou nova funcionalidade:
- procurar primeiro se já existe na base, nos forks antigos, no código e nos documentos;
- comparar a qualidade e a completude da solução nativa com a implementação própria aprovada;
- não duplicar recurso nativo equivalente ou superior; não aceitar recurso nativo inferior como concluído;
- adicionar ou revisar o item correspondente na lista mestra;
- associar o pedido ao lote correto, registrando prioridade, dependências, risco de dados/performance e critérios de teste;
- atualizar roadmap, handoff, índice, plano e prompt se a ordem/escopo mudar;
- não implementar imediatamente por padrão: respeitar a ordem de dependências. Só antecipar quando for requisito bloqueador ou o usuário pedir explicitamente.

## 8. Regras permanentes de segurança e produto

- Windows x64; entrega de teste apenas Setup .exe.
- Perfis, bancos, diretórios, logs e extensões de teste isolados.
- Não tocar em instalações normais, AppData, backups reais ou dados originais do Suwayomi.
- Não alterar main/upstream nem fazer merge de PR sem autorização.
- Não remover, mesclar, migrar, associar ambiguamente ou substituir conteúdo automaticamente.
- Não desenvolver novas funções AniList/MyAnimeList, mas preservar integralmente os enriquecimentos e integrações herdados do upstream.
- Sync entre instalações não está aprovado; não o tornar requisito.
- Discord Rich Presence deve ser preservado e testado em runtime; código presente não comprova conexão/ciclo de vida funcionais.
- Downloads convencionais não são a finalidade principal; a área é Preparação.
- Não criar cache persistente, pré-carga, worker ou CoverWarmup adicional de capas. Somente reutilizar imediatamente a imagem já disponível ao abrir ficha/prévia.
- O original de qualquer página processada deve permanecer intacto.

## 9. Próxima ação

Lote 1.5: preparar a validação integrada no Moku Next Test com o mesmo identificador/perfil app-specific; conferir caminho real de Tsunagu e testar ALL/EN/PT-BR, abertura exata pela Biblioteca, Home/Recentes/Histórico, retomada com/sem pageCount, bookmarks no leitor e na ficha, navegação e imagens da Source correta, progresso/mark-read e leitura local/offline. Testar Single/Double/Long Strip, páginas 1/intermediária/final, scroll/jump/cancelamento, G1 refresh, G3, G4, capa imediata, .tachibk em DB descartável e Discord Rich Presence. CI Moku Desktop/Rust e Go/Sandbox está verde nos SHAs registrados em DOC-037, mas não substitui teste real. Não tocar em `%APPDATA%\\Tsunagu` ou no backup pessoal. Release `L1-v1.0.1`/app `0.17.1` permanece PLANNED; não avançar ao Lote 2 sem aceite explícito.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.


## Registro da rodada de CI — 01/01/2027

A execução consolidada atual é Moku Setup `53204317968`, com Moku commit `6f4cac3c9f50454b026573a61642b4d6adc0b79b` e Tsunagu branch HEAD pré-execução `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`. Frontend Moku (`53204318397`), Rust Windows (`53204317964`) e Go build/vet/test do job Linux/Nix passaram. As seis cross-compilações ainda estavam em execução na última observação. Não declarar Setup ou Lote 1 como concluído até Windows/Gradle, jlink, Tauri/NSIS, verificação de manifesto/SHA-256, artefato e teste manual do usuário serem concluídos.


## Atualização operacional — 01/01/2027 (DOC-019)

Moku `868ff280d0a1b1aa5a1941d04f46eed79bcbb223` preserva e apresenta `Source.lang` nas páginas de obra, nos leitores de mangá/novel e nas versões alternativas de capítulo. Tsunagu `3c2dd670e7a2f891cf3194d4a897a6491212235e` troca a transação compartilhada de 25 entradas por transações por obra, com rollback isolado e continuação após falha; há teste de falha simulada.

A rodada Moku Desktop `53206568937` passou no SHA atual. Rust/Setup estavam em progresso; o Setup iniciou antes do último commit Tsunagu e não valida a correção per-item. **Nova CI integrada obrigatória.**

Próxima prioridade no Lote 1: prévia read-only do .tachibk (incluindo Source resolvida, ausente, ambígua, conflito existente e entradas não associáveis), reconciliação por entrada e confirmação explícita antes de alterar Biblioteca. O comparativo real do backup e a aceitação manual continuam pendentes. Não criar/entregar Setup nesta etapa.


## Atualização operacional — DOC-2027-01-01-020 (01/01/2027)

A prévia read-only e o fluxo de confirmação explícita agora estão implementados (Moku `ba06ded`, Tsunagu `cd1e9ef` e correções subsequentes até `bf59c41`). O endpoint reconcilia as entradas com Source ID exato, marca Source ausente/ambígua, duplicatas, entradas sem URL, títulos existentes e pastas sem alterar o banco. A importação usa transação por obra e não associa registros ambíguos.

Moku Desktop `53208087065` e Rust Windows `53208087041` passaram em `ba06ded`. O Setup `53208087125` não passou: fixou Tsunagu `7a44eeb`, não o HEAD atual, e revelou duas asserções de teste desatualizadas. As correções de expectativa estão em Tsunagu `bf59c41`; uma nova execução é obrigatória. Nenhum Setup foi produzido.

Próxima ação: disparar CI integrada no par atual de SHAs e observar até o fim dos gates Linux/Nix e Windows/Gradle/NSIS; depois, validar capa imediata, origem/progresso e importar/exportar uma cópia descartável de backup real. O teste manual do usuário e seu aceite continuam obrigatórios.


## Atualização operacional — DOC-2027-01-01-021 (01/01/2027)

A UI Moku bloqueia restauração de DB, exclusão de backup e importação AppData enquanto a prévia .tachibk estiver pendente (commit `cecc3bd`). Isso fecha uma corrida em que o estado da Biblioteca/arquivo poderia mudar entre preview e confirmação. O handler Tsunagu corrigiu a variável fora de escopo no ramo de arquivo armazenado (commit de código `c5ee3b9`).

Run `53209085452` fixou Tsunagu `c0dc379` e falhou somente no build Go por `undefined: err`; vet/test/cross-compile/Windows/NSIS foram skipped. A correção ainda precisa de CI no SHA novo. Moku Desktop/Rust passam em `c6583a4`, mas precisam repetir para o lock UI `cecc3bd`.

A auditoria do cover path confirma reutilização da thumbnail existente da Biblioteca por identidade exata da Source antes do fetch de detalhes, sem cache/preload novo; validação visual manual ainda pendente.


## Atualização operacional — DOC-2027-01-02-022 (02/01/2027)

A CI integrada aprovada é run Moku `53209540262`, com Moku código `4e95e591a107602e042feaace5aa8b1287bcf5df` e Tsunagu exato `f332219eaee5ce0632db0f123bd339a5884b52b1`. Linux Go build/vet/test + seis cross-compilações, frontend, Rust Windows, backend Go Windows, Gradle, jlink, Tauri/NSIS, manifesto, checksum e upload passaram.

Setup `Moku-Next-Test_0.17.0_x64-setup.exe` foi extraído e SHA-256 recalculado localmente com igualdade ao sidecar/manifesto. O identificador de teste é `io.github.MokuProject.Moku.Next.Test`, com hooks NSIS sem ações globais. Nenhuma instalação real foi alterada ou executada.

**Estado:** AGUARDANDO TESTE DO USUÁRIO. Realizar teste e eventual round-trip apenas com cópia descartável. Permanecer no Lote 1 até o review e aceite.


## Requisito adicionado ao escopo — seleção central de idiomas das extensões (02/01/2027)

A opção solicitada para a aba Extensions está na lista mestra (item 6) e será executada no Lote 3, em conjunto com as configurações nativas por extensão/Source (item 9). O Lote 1 permanece no estado AGUARDANDO TESTE DO USUÁRIO e não será reaberto por esta mudança de escopo. A nova preferência aplica vários idiomas somente a controles nativos que aceitem múltiplos valores; ela não filtra fontes, não afeta ALL, não cria fallback e não altera a identidade/progresso das variantes.


## Decisão de produto — variantes de scan do capítulo (02/01/2027)

Consultar [ADR-0002 — Variantes de scan de capítulo são locais à Source selecionada](adr/0002-chapter-scan-variant-scope.md) antes de alterar ficha ou lista de capítulos. Uma variante é um scan/edição do mesmo capítulo oferecido pela mesma extensão/Source que o usuário abriu. Não combinar alternativas de outras Sources, extensões ou repositórios. Mostrar idioma e scanlator/edição quando disponíveis, sem repetir nome de Source/extensão/repositório nas linhas de variantes; agrupar alternativas por idioma para não intercalar línguas. A associação de várias Sources à mesma obra é um recurso separado e não muda esse limite.


## DOC-2027-01-02-024 — Correção de estado

O Setup L1-v1.0.0 foi retirado: logs mostraram que Tsunagu usava `%APPDATA%\\Tsunagu`, apesar do bundle ID próprio. Fix Moku `af193b49a4bfad332a26427f6d50cb4a1f758624`; Desktop `53280665944` e Windows Rust `53280665943` success. Setup run `53280665954` foi disparado pelo trigger antigo, sem release ID, não é release nem entrega.

O candidato `L1-v1.0.1`/`0.17.1` segue PLANNED; o futuro primeiro Setup do Lote 2 usará `L2-v1.0.0`, mas Lote 2 permanece bloqueado. Backup pessoal Suwayomi só será importado no início do Lote 2 após aceite do Lote 1. A nova demanda Home está alocada ao Lote 7.


## DOC-2027-01-02-025 — Evidência do fluxo de Sources multilíngues

O código atual diferencia:
- Consulta do catálogo: `langFilter=null` é “All” e consulta sem `lang`; SQL exclui package names com `#`.
- Sources adicionais reportadas dentro de uma extensão: `package#sourceId`, armazenadas separadamente, criadas `enabled=false`, habilitadas por switch “browse language”. A navegação só lista registros installed+enabled. Teste Tsunagu `TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` cobre o comportamento.
- Preferências nativas do Source, que podem configurar os idiomas de conteúdo retornados, e idioma individual de scan são camadas independentes.
O relato do usuário “sem seleção não aparecem extensões” ainda precisa ser localizado na tela exata; o filtro de catálogo atual começa em All. Não alterar até reproduzir.

## DOC-2027-01-02-027 — Verificação de identidade da variante selecionada

A seleção explícita no catálogo deve dirigir também o `primary` do grupo da UI: é esse package que o card usa para abrir biblioteca/configurações e instalar/remover. `preferredExtensionLang` só escolhe a variante padrão em All. Fix Moku `a1acfe06fdedbddf6e16eeab324603204ea139ca`; confirmar Desktop/Rust CI nos runs `53283148561` e `53283148585`. Testes cobrem selected PT-BR + preferred ALL, selected EN + preferred PT-BR e All preservando o default.


## DOC-2027-01-02-028 — CI concluída para a correção de Extensions

A correção `a1acfe06fdedbddf6e16eeab324603204ea139ca` passou Desktop Validation `53283148561` e Windows Rust Validation `53283148585`. O run antigo de Setup `53280665954` também concluiu e publicou artifact `18458753842`, mas foi disparado por push sem release ID e usou app version `0.17.0`; é não distribuível. Não solicitar teste desse artefato. `L1-v1.0.1`/0.17.1 continua PLANNED.


## DOC-2027-01-02-029 — Correção de agrupamento e filtro de variantes

A auditoria comparativa com o fork aprovado encontrou duas regressões na tela Extensions: (1) o agrupamento descartava `repositoryId` e misturava extensões homônimas de repositórios diferentes; (2) o filtro concreto escolhia o package primário correto, mas ainda passava irmãos EN/ALL ao cartão expandido. O novo helper `src/lib/core/extensionGrouping.ts` restaura a chave por repositório/tipo/nome-base, filtra os membros do grupo por idioma e fornece uma chave estável para lista/expansão. Testes cobrem isolamento por repositório, PT-BR sem irmãos de outros idiomas e visão All irrestrita. Código Moku `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288`; run Desktop `53288200645` identificou cinco propriedades duplicadas apenas no fixture do teste; correção do fixture em `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`; validação posterior pendente. Tsunagu inalterado em `42247c388b6f1007a274da41b9c86417cf6cf86d`. Lote 1.5 permanece ativo; sem Setup.


## DOC-2027-01-02-030 — CI e auditorias concluídas nesta sessão

Moku Desktop Validation `53288414256` e Windows Rust Validation `53288414224` concluíram **success** no SHA `7cccd9df1b1691e3eacfe35670cb86a7a55da1f4`. Frontend check/diagnósticos, traduções, testes unitários, build estático e testes Windows Tauri passaram. A falha anterior `53288200645` era fixture de teste com propriedades duplicadas, corrigido em `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`.

Auditoria da capa: cache da rota reutiliza somente o mesmo media ID e, para Source, também exige `extensionId + sourceEntryId`; quatro testes existem. A ficha entrega a capa via `seriesState.activeManga`/fallback do cabeçalho, sem novo preload; runtime visual ainda pendente.

Auditoria estática do importador atual Tsunagu: 12 testes já existem; código preserva Source indisponível/ambígua, capítulos, DateFetch, bookmarks, progresso, histórico, categorias e tracking. O teste de enriquecimento verifica preservação de metadados do provider, separando-os da descrição da Source. Nenhum provedor foi alterado. Não foi executado novo Go suite nesta sessão e nenhum workflow Actions foi retornado para o HEAD Tsunagu `42247c388b6f1007a274da41b9c86417cf6cf86d`.

Lote 1.5 continua ativo; Setup `L1-v1.0.1` permanece PLANNED. Gates manuais: isolamento real do diretório Tsunagu no Windows, reprodução precisa do filtro/idioma relatado, teste visual da capa e fixtures .tachibk em DB temporário. Sem ações em instalações/AppData/banco/backups reais; sem avanço para Lote 2 e sem Setup nesta etapa.


## DOC-2027-01-02-032 — Reader com Source exata

Foi confirmado que o backend novo usava `titles.Try` em `Chapter.Pages`, `servePage` e prefetch. `Try` podia preferir uma Source alternativa lembrada por 30 min; `ListChapterAlternates` do SQL atual não filtrava idioma. O fork antigo limitava fallback a idioma conhecido/igual, mas ainda cruzava Sources — incompatível com a regra mais recente de Source independente registrada em `PROJECT_CONTINUITY.md`.

Tsunagu adiciona `Serving.Own` e usa a Source gravada no próprio capítulo em Graph Pages, REST imagem, prefetch e texto de novels. Downloads locais seguem primeiro. Teste novo força uma fallback genérica para Source B e comprova que Own ainda retorna Source A. Código `0cef187`, HEAD final `becef41`. O workflow Go/Sandbox deveria rodar build/vet/test/cross-compile/Gradle, mas não há runs nem commit checks expostos para este SHA; o teste novo segue sem execução. Sem Setup: reader end-to-end, CI Tsunagu, isolamento Windows, idioma/capa e aceite continuam bloqueadores do Lote 1.5.


## DOC-2027-01-02-035 — Estado da retomada source-scoped e CI (02/01/2027)

Moku agora recupera um capítulo histórico por ID e resolve a Source persistida, sem agregar inventários; Home/Recentes preservam a página e o leitor exibe o idioma da variante exata. Snapshot temporário de capítulos permanece separado da lista ativa e recebe apenas patches com a mesma obra. CI Moku Desktop `53294216428` + Windows Rust `53294216405` passou no SHA `6ea7718c4445f9775263111ce2ddbeab363686e2`. CI integrada Tsunagu via Moku run `53292870981` passou build/vet/test, seis cross-compilações e Gradle no SHA pinado `099a273344e4d2dd8c5bb333dd8b35abd372571a`. G2 tem implementação automatizada, mas ainda requer validação manual Home/Recentes/History, progress/bookmark e navegação com duas Sources reais. Não gerar Setup nem iniciar Lote 2 até fechar todos os gates manuais e obter aceite.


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
