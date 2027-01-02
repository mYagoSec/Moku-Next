# Moku + Tsunagu — handoff atual

**Atualizado:** 02/01/2027
**Estado atual:** **Lote 1.5 — CORREÇÕES NECESSÁRIAS**. Lote 1 não aceito; Lote 2 bloqueado; `L1-v1.0.0` segue withdrawn por compartilhar `%APPDATA%\\Tsunagu` (não instalar). Moku code HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`; Desktop/Rust aprovados apenas no SHA funcional anterior `040b8d7c0d33abc3a16ef09a9e48dc65d0484841` (runs `53299878453`/`53299878462`). Tsunagu code HEAD atual `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`. CI integrada run `53297662062`, attempt 3/job `165081898258`: etapa Go failure, Gradle skipped; pin/checkout passaram, mas SHA exato e detalhe da falha não ficaram acessíveis (logs 404); job segue `in_progress` em pós-etapas, bloqueando rerun. Essa execução precede `d80bb60` e não o valida. Chaves órfãs estáveis e contagem de prévia corrigidas; DOC-039/040 e log registram. Nenhum Setup. `L1-v1.0.1`/0.17.1 continua planned.

## Base fixa

- Moku upstream 0.17.0: 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Tsunagu upstream 0.10.0: d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Branch ativa: `work/windows-desktop` nos dois novos repositórios.
- O Setup `Moku-Next-Test_0.17.0_x64-setup.exe` (`L1-v1.0.0`) está **WITHDRAWN**: o log do Moku Next Test confirmou `C:\Users\Yago\AppData\Roaming\Tsunagu`, compartilhado com o perfil normal. Não solicitar novo teste dessa build. A correção de resolução do diretório está em Moku `af193b49a4bfad332a26427f6d50cb4a1f758624`; runtime Windows ainda precisa ser revalidado.

Os repositórios antigos foram transferidos para FujiKrieg/Moku e FujiKrieg/Tsunagu. São referências de leitura apenas; nunca fazer push/commit/workflow neles. Suas implementações continuam sendo referência obrigatória e podem ser superiores ao upstream.

## Decisões recentes do usuário

1. Distinguir três camadas: variante publicada da extensão/Source (ALL, EN, PT-BR etc.); opções nativas de conteúdo configuradas dentro de uma extensão ALL (que podem retornar PT-BR, EN ou ambos); idioma individual de cada scan, somente se houver metadado confiável. O usuário relatou que a seleção das variantes habilitadas controla quais extensões aparecem/carregam; reproduzir esse fluxo no Lote 1.5. Não tratar ALL como agregador universal/fallback. A seleção central que preenche configurações nativas compatíveis é outra funcionalidade do Lote 3.
2. Primeira prioridade: importação Suwayomi completa, sem descartar obras porque a Source não está instalada e preservando metadados, pastas, capítulos, lido/não lido, bookmarks, página e histórico disponíveis.
3. Esses dois fundamentos compõem juntos o Lote 1.
4. Sobre capas: não criar cache persistente, CoverWarmup, workers ou pré-carga adicional. A única melhoria desejada é reutilizar imediatamente a capa já disponível ao abrir página da obra ou prévia flutuante.
5. Não entregar uma build/teste por pequena funcionalidade. Cada lote será uma entrega consolidada com checklist abrangente; corrigir defeitos do mesmo lote antes de avançar.
6. Não desenvolver novas funções AniList/MAL; preservar integralmente enriquecimentos e integrações herdados (descrições, gêneros, tags, relações/alternativas e provedores como AniList/MangaBaka). Não remover/desativar/refatorar. Discord Rich Presence permanece e precisa de smoke test.
7. A comparação com o 0.17 deve considerar qualidade, opções e controle, não só existência. O Popular Right Now e a Pesquisa Global próprios dos forks antigos são superiores às versões simples do upstream e precisam ser recuperados no Lote 5.
8. Hero, descrição e atividade da Home nativos devem ser aproveitados; a ambiência precisa ser comparada explicitamente aos modos aprovados, sem presumir que o 0.17 já os tenha.
9. O Lote 2 foi delimitado como gestão/apresentação de ficha, múltiplas Sources, inventário de capítulos, gaps, filtros/ordenação e progresso operacional; não reimplementa o fundamento de identidade de idioma/Source do Lote 1. Associar Sources não pode fundir entradas independentes da Biblioteca. A associação de Sources na ficha é separada das variantes de scan: cada lista/expansor de capítulo contém somente variantes da própria Source selecionada, nunca de outra extensão/Source.
10. No Lote 3, configurações são opções da extensão; credenciais são dados de autenticação por Source; coexistência é manter vários repositórios/extensões simultaneamente sem colisões de pacote/Source ID ou sobrescrita de configurações/associações.
11. A seleção central de idiomas da aba Extensions (lista múltipla PT-BR/EN e demais idiomas suportados, aplicada a configurações nativas compatíveis de todas as extensões) está confirmada como requisito e será implementada no Lote 3. Ela não integra o Setup atual nem altera a identidade de uma Source.
12. **Variantes de capítulo são locais à extensão/Source selecionada.** São scans/edições do mesmo capítulo oferecidos pelo próprio site; nunca misturar alternativas de outras extensões, repositórios ou Sources associadas. Mostrar idioma e scanlator/edição quando disponíveis, não repetir nome da Source/extensão/repositório em cada variante e agrupar por idioma, sem intercalar idiomas. Ver ADR-0002.

## Documentos principais

- [Índice da documentação](DOCUMENTATION_INDEX.md)
- [Roteiro por lotes](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md)
- [Reconciliação Moku 0.17](docs/MOKU_017_BASELINE_RECONCILIATION.md)
- [Lista mestra de 217 funcionalidades](docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md)
- [Especificação funcional](docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md)
- [Plano operacional](docs/PROJECT_EXECUTION_PLAN.md)
- [Matriz de prontidão](PROJECT_READINESS_MATRIX.md)
- [Prompt base de continuidade](docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md)
- [Aceitação manual do upstream 0.17](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md)
- [Inventário técnico dos forks antigos](docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md)
- [Registro cronológico](docs/EXECUTION_LOG.md)

## Lotes e estado

| Ordem | Lote | Estado |
|---|---|---|
| 1 | Idiomas/variantes + importação Suwayomi + capa imediata | CORREÇÕES NECESSÁRIAS — ciclo 1.5 |
| 2–6 | Ficha/capítulos; extensões/repositórios/credenciais; Biblioteca; descoberta (inclui recuperação de Popular e Pesquisa Global próprios); migração | PLANEJADOS |
| 7–11 | Home; leitor/novels; Preparação/upscale; tradução; diagnósticos/portabilidade | PLANEJADOS |

## Execução técnica confirmada nesta sessão — 01/01/2027

### Moku-Next
- HEAD de work/windows-desktop: 555dfb8dda378d1b2ab397d901a3636c73c12006 (antes da atualização do gate Linux nesta execução).
- Correção de Language=ALL, filtro PT-BR/EN, Sources fixadas/ativas e navegação explícita: commits 433f07a3b0f8829a3fcdfc4c5dbce2115933cdfa, cf23a0a14c5d777129c5089af4291d71ccc34963 e c46457b69da301ab1334f489077cf6dda4d61ee1.
- Reuso imediato da capa: commit fd5efcb1466ca1dabd2b0bf4773076d29b7fbc04; a ficha reutiliza a linha de Biblioteca somente quando media ID, extension ID e sourceEntryId coincidem. Não há associação por título nem novo cache.
- Moku Desktop Validation no SHA f7268dc1d1fe766817fad7cadb178ec84ff30917 concluiu success (run 53139660694); Windows Rust Validation no mesmo SHA também concluiu success (run 53139660732).
- No SHA 555dfb8dda378d1b2ab397d901a3636c73c12006, Moku Desktop Validation run 53141034819 e Windows Rust Validation run 53141035059 concluíram success. O Windows Test Installer run 53141034804 falhou no gate Go: o teste novo de DateAdded usava strftime incompatível com a representação de data do SQLite; dois testes existentes também pressupõem paths/sinais POSIX e falham no runner Windows. Go build/vet passaram antes do teste.

### Tsunagu-Next
- HEAD de work/windows-desktop: b246054163493aa7382ea57ebf04ae83a5192a1d (inclui a correção funcional 4dcacc6be569beccda455225e92c127353739d60).
- Importação .tachibk preserva Sources ausentes, Source ID legado, capítulos, progresso, bookmarks, página, datas, histórico e reimportação idempotente; IDs ambíguos não recebem associação arbitrária.
- Migrations 0045_mihon_unavailable_sources.sql e 0046_imported_chapter_fetch_date.sql. A descrição do backup fica na MediaSource e não substitui media.description enriquecida pelos provedores herdados.
- O GitHub ainda não expôs workflow run/check remoto para o Tsunagu. O workflow do Moku cria um job Ubuntu obrigatório com Nix, executa build/vet/test completos + seis cross-compilações; o job Windows usa o mesmo SHA, compila backend Windows e executa Gradle antes de empacotar.


### Última rodada concluída antes da consolidação final
- No HEAD documental 80f917ac8d1a2a80bbceafd43ae07d312a56ab82, Moku Desktop Validation run 53140286571 e Windows Rust Validation run 53140286585 concluíram success. Esse SHA incluía as correções de idioma e reuso de capa; a alteração desta rodada remove o seletor global residual da tela Geral e mantém o campo serializado antigo inerte.
- O Setup antigo 53140151222 foi iniciado no SHA 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d, antes da correção de capa e da remoção do seletor global; não é artefato apto para entrega. A nova consolidação dispara outro build sobre o SHA final.
- O antigo seletor global de Source language foi removido de General Settings e preferredExtensionLang permanece inerte como campo legado. Isso não implementa a nova seleção central da aba Extensions: essa funcionalidade foi confirmada agora para o Lote 3, com semântica separada e sem filtro/fallback global.

### Gates ainda abertos
- Setup Windows x64 `.exe` foi gerado/baixado e verificado (CI + hash local); falta instalação e teste manual pelo usuário.
- O exportador .tachibk já escrevia LastPageRead e BackupHistory; agora também exporta DateFetch e conserva Source ID legado/metadados da Source ativa mesmo com a extensão ausente. Teste fixture verifica esses campos; comparação com backup Suwayomi real ainda pendente.
- Nenhuma instalação normal, AppData, banco real, backup Suwayomi original ou perfil do usuário foi alterado; migrations não foram executadas em banco real.

## Próxima ação

Continuar o Lote 1.5: validar no Windows que Tsunagu usa o diretório abaixo do AppData específico de `io.github.MokuProject.Moku.Next.Test`, nunca `%APPDATA%\Tsunagu`; auditar e reproduzir a semântica de variantes ALL/EN/PT-BR, configurações internas de extensão ALL e identidade de Source até Biblioteca/leitor/progresso; revalidar o reuso imediato da capa e os gates técnicos. A importação real do backup pessoal Suwayomi fica adiada para o início do Lote 2, após aceite do Lote 1; fixtures/DB descartáveis seguem permitidos. Não apagar, mover ou limpar `%APPDATA%\Tsunagu`, não tocar no backup original nem no perfil normal. Não produzir Setup até gates completos; próximo release candidato `L1-v1.0.1` permanece PLANNED. Não avançar ao Lote 2 sem aceite explícito.

## Restrições

Não alterar main/upstream, instalações normais, AppData, banco real ou backups originais. Não criar repositórios sem autorização explícita. Não entregar builds de teste incrementais por pequenas mudanças; um Setup Windows x64 por lote consolidado.


## Repositórios novos verificados

- Moku: https://github.com/mYagoSec/Moku-Next — `work/windows-desktop`, base `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Tsunagu: https://github.com/mYagoSec/Tsunagu-Next — `work/windows-desktop`, base `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`.
- Antigos: https://github.com/FujiKrieg/Moku e https://github.com/FujiKrieg/Tsunagu (somente leitura).
- Iniciar o Lote 1 sem pedir nova aprovação de escopo; o usuário já indicou que podemos prosseguir.


## Política de preservação de provedores de metadados (01/01/2027)

Não desenvolver recursos novos de AniList/MyAnimeList, mas preservar integralmente o comportamento upstream existente, incluindo enriquecimento de descrições, gêneros, tags e relações/alternativas por provedores como AniList/MangaBaka. Não remover, desativar, bloquear, substituir ou refatorar integrações, dependências, dados ou chamadas já existentes. Tratar como comportamento herdado congelado para não regressão.


## Integridade documental confirmada — 01/01/2027

- A documentação central está neste repositório novo, na branch `work/windows-desktop`; não está apenas no repositório antigo.
- Foi comparada a árvore documental de FujiKrieg/Moku (branch antiga de referência) com Moku-Next: os 50 arquivos Markdown da origem estão presentes no destino, além do prompt global novo `docs/START_HERE_CONTINUATION_PROMPT.md` (51 Markdown no total).
- Os 16 assets não-Markdown sob `docs/` (banners e screenshots) também estão presentes.
- O índice foi ampliado para apontar documentos ativos, complementares, auditorias e arquivos históricos; foram verificados 52 links locais sem destinos ausentes.
- O prompt curto agora é global: não fixa Lote 1; determina o lote atual pelo handoff, roadmap, plano, log e código.
- Tsunagu-Next mantém `PROJECT_CONTINUITY.md`, que direciona para a documentação central em Moku-Next.


### Isolamento adicional do instalador — 01/01/2027

- O identificador usado inicialmente para o Setup de teste coincidia com o perfil Moku Test pré-existente. Para não reutilizar nem tocar em seu AppData, o Setup do Lote 1 foi isolado com produto/janela `Moku Next Test`, Tauri identifier `io.github.MokuProject.Moku.Next.Test`, nome de artefato próprio e `installMode=currentUser`.
- O Setup anterior com identificador `io.github.MokuProject.Moku.Test` não é elegível para entrega, mesmo que conclua; ele foi supersedido antes de qualquer instalação/execução local. Os hooks NSIS continuam vazios e não encerram processos nem alteram Firewall.


### DOC-2027-01-01-011 — Correção do gate Go e diagnóstico do primeiro Setup

- A execução Windows Test Installer run 53141034804 no SHA Moku 555dfb8dda378d1b2ab397d901a3636c73c12006 chegou ao checkout exato do Tsunagu e passou por `go build ./...` e `go vet ./...`, mas falhou durante `go test ./...`.
- O log identificou um teste novo do importador que usava `strftime('%s', added_at)`; a validação agora lê `added_at` como `sql.NullTime` e compara epoch em milissegundos. Também apareceram dois testes existentes que pressupõem semântica Linux (rebasing de caminhos POSIX e sinais POSIX), sem relação com o instalador Windows.
- Correção Tsunagu funcional: commit `4dcacc6be569beccda455225e92c127353739d60`. Adiciona teste de DateAdded compatível com SQLite, evita mudar enabled para extensão não instalada e reanexa MediaSource sem package provenance quando Source ID antes ambíguo passa a único após delete/update. Testes cobrem a resolução da ambiguidade.
- O branch Tsunagu inclui ainda o registro de continuidade em HEAD `6b3f0bcaaecfbb4c1b22192cb11888d5f6583ec5`.
- O workflow de Setup foi reorganizado: job Ubuntu Nix obrigatório (mesmo dev shell da CI oficial do Tsunagu) fixa SHA, roda build/vet/test completo e seis cross-compilações. O job Windows depende dele, usa o SHA passado pelo output, compila o servidor Windows, monta runtime Java/sandbox Gradle e só então empacota o Setup isolado `Moku Next Test`.
- O Setup run 53141034804 falhou e não produziu artifact elegível; nenhum instalador foi baixado ou executado. Não houve alteração de AppData, instalação normal, banco real ou backup original.


### Atualização de round-trip .tachibk — 01/01/2027

- Tsunagu-Next HEAD: `ea229080587964e9a968d66510c597fc638ed37e`.
- O exportador já preservava LastPageRead (0-based) e BackupHistory; a afirmação histórica de que esses dois campos estavam ausentes foi corrigida.
- Adicionado DateFetch no exportador a partir de `chapters.date_fetched_at`.
- O exportador agora resolve o Source ID pela MediaSource ativa: usa Source ID atual da extensão quando disponível e `legacy_source_id` quando a extensão está ausente; não converte obras de extensão ausente em Source ID 0/Local. Sem ID atual/legado seguro, falha explicitamente.
- O backup agora representa os campos e gêneros da MediaSource ativa, preservando a separação entre metadados da Source e enriquecimento de provedores no registro compartilhado.
- Teste de round-trip acrescentado ao caso Source ausente: verifica ID/nome da Source, título/descrição/autor/artista/capa/gêneros da origem, capítulos, read/bookmark, LastPageRead, DateFetch e History.
- Código de round-trip está commitado; a execução de Setup anterior é anterior a esses commits. Nova execução Linux/Nix + Windows/Gradle é obrigatória e o teste real com backup Suwayomi continua pendente.


### Resultado do gate Go da execução 53151850065 — 01/01/2027

- Moku Desktop/Rust estão sendo validados no SHA correspondente ao workflow atual. O job Ubuntu/Nix fixou o Tsunagu anterior ao commit de teste 0efb392, executou `go build ./...` com sucesso e falhou no `go vet ./...`.
- A mensagem foi `invalid operation: cannot take address of backupDescription (untyped string constant ...)` em `backend/internal/backup/importdb_test.go`. A variável foi corrigida de `const` para `var` no Tsunagu commit 0efb392aed4aee53a69014d6be85f557c45197e6.
- `go test ./...` e cross-compilações não foram executados nesse run. Nenhum Setup válido foi produzido.
- A pipeline seguinte deve resolver a branch após 0efb392; o gate continua sendo build + vet + testes + seis cross-compilações antes de Windows/Gradle/NSIS.


### Resultado do teste completo Go — 01/01/2027

- No Setup run `53152878922`, frontend e Rust Moku passaram, Go build/vet passaram, mas `go test ./...` falhou em duas novas asserções de tags. O vocabulário canoniza o alias `Food` como `Cooking`; as consultas de teste procuravam o rótulo não canônico.
- Corrigido no Tsunagu commit `4f93a99f7e51e4d6aee64c37bf2f04bdbd06e25e`; as duas asserções agora verificam `Cooking`, sem alterar a entrada `Food` nem o comportamento do resolvedor.
- O run falho não executou as seis cross-compilações, Windows backend ou Gradle e não produziu artefato. Nova execução necessária no branch pós-fix.


### Resultado da suíte Go e correção de reinstalação repetida — 01/01/2027

- Na execução Moku Setup `53153778883`, o frontend, Rust, `go build ./...` e `go vet ./...` passaram. A suíte completa executou todos os pacotes e falhou apenas em `TestImportPreservesUnavailableMihonEntryAndReattachesWhenSourceReturns`.
- O cenário falhava no segundo ciclo de remoção/reinstalação: após a primeira associação por Source ID, a linha MediaSource guarda o package_name antigo; os triggers numéricos exigiam package_name vazio e não reconheciam essa proveniência na volta seguinte.
- Tsunagu adicionou migration `0047_relink_legacy_sources_after_package_change.sql`, mantendo 0045 imutável. O relink por package name exato continua prioritário; somente quando ele não associa, o fallback por legacy Source ID pode vincular, e apenas quando esse ID é globalmente único. A guarda contra duplicidade package+external ID continua.
- Tsunagu HEAD após a correção: `1eb56ae6af658783da1b79688c1c25fe585d59a1`. Migrations 0045, 0046 e 0047 constam na branch; o teste existente cobre o segundo retorno com package name diferente.
- A nova execução Moku deve validar esse estado antes do próximo Setup. O run anterior não chegou a cross-compilar nem a compilar Windows/Gradle e não gerou artefato.


### Correção dos testes Gradle no Windows — 01/01/2027

- Setup run 53154663060 passou Linux/Nix (Go build/vet/test + seis cross-compilações), frontend/Rust Moku e compilação do backend Windows, mas falhou em `gradle test` em dois testes da camada de compatibilidade Android: `UriTest` e `TextLayoutTest`. Não gerou Setup.
- Tsunagu commit `2d06365895cb854fc3e41e661266d18a3403363a` corrige apenas as expectativas multiplataforma dos testes: URI de arquivo é comparada ao caminho absoluto efetivo do host; layout admite somente 1 px de tolerância de arredondamento AWT, mantendo limite de largura e teste de desenho.
- Nenhum teste foi desativado ou ignorado. A nova execução precisa repetir a cadeia inteira, inclusive Gradle, jlink, Tauri/NSIS e checksum.


### Continuidade da validação integrada — 01/01/2027

- Correções adicionais no sandbox Kotlin do Tsunagu-Next, todas na branch `work/windows-desktop`:
  - `1249c58c60218b6c04b3c2736589168e8a42fb50`: `Uri.fromFile()` normaliza o separador nativo do host para `/`, evitando serializar barras invertidas em URIs de arquivo Windows.
  - `0542f701b8867871ba0ca40cba496e9d3d71bb1e`: o teste de URI compara o caminho URI com o caminho absoluto do host normalizado e verifica o escape de espaços.
  - `f549b90240e43f0d778ba2b90b22c1067a582f60`: o teste de layout mede os pixels efetivamente desenhados e garante que o texto visível permaneça dentro da área horizontal e vertical; não depende de largura lógica com espaços finais.
  - `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`: Gradle imprime detalhes completos das falhas de testes no CI.
- Tsunagu HEAD antes da nova execução: `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`.
- Moku commit de integração/manifesto: `6f4cac3c9f50454b026573a61642b4d6adc0b79b`.
- Moku Desktop Validation run `53204318397` passou; Windows Rust Validation run `53204317964` passou.
- Windows Test Installer run `53204317968`: o job Ubuntu/Nix concluiu `go build ./...`, `go vet ./...` e `go test ./...` com sucesso. Na última consulta, a etapa das seis cross-compilações ainda estava em execução. O job Windows ainda não havia começado; Gradle, jlink, Tauri/NSIS, manifesto/checksum final e upload ainda não estavam confirmados.
- Nenhum Setup foi baixado ou executado; não houve alteração em AppData, instalação Moku preexistente, banco real, firewall ou backup Suwayomi original. O comparativo com backup real e o teste manual do Lote 1 continuam pendentes.


## Atualização ativa — 01/01/2027

- Moku HEAD: `868ff280d0a1b1aa5a1941d04f46eed79bcbb223`. A ficha, o leitor de mangá, o leitor de novels e as linhas de versões alternativas agora recebem a identidade de idioma da Source, sem preferência global ou inferência a partir de outra variante.
- Tsunagu HEAD: `3c2dd670e7a2f891cf3194d4a897a6491212235e`. Cada obra do .tachibk tem agora uma transação própria; falha isolada gera aviso e não interrompe as próximas.
- Moku Desktop Validation run `53206568937` passou no HEAD atual. Windows Rust run `53206568931` e Setup run `53206568956` precisam ser rechecados; o Setup run iniciou antes do último commit Tsunagu, portanto não certifica a nova lógica per-item.
- A prévia pré-importação está ausente e é requisito bloqueador do Lote 1. Não executar imports de backups reais sem a futura etapa de revisão/confirm.
- SourcePicker do modal de migração ainda tem comportamento legado de idioma; registrar para Lote 6 e não alterar no Lote 1.
- Nenhuma integração de metadados AniList/MAL/MangaBaka foi alterada. Nenhuma instalação normal, AppData, DB ou backup real foi tocado.


## Atualização ativa — DOC-2027-01-01-020 (01/01/2027)

**HEADs de trabalho**
- Moku-Next: `ba06dedcbf1c0171e1354892c96389414134120c` — idioma da Source na ficha/leitores e fluxo UI de prévia read-only + confirmação explícita.
- Tsunagu-Next: `bf59c4111009bf2bf71ded22ef2ba5966e1202da` — prévia read-only, limites de upload/leitura, cleanup de multipart, transação por obra, isolamento de falhas, skip explícito de duplicatas e URLs vazias.

**Prévia/importação implementadas**
- `POST /api/backups/preview` aceita upload .tachibk ou nome seguro de arquivo armazenado, sem persistir o upload nem mutar Biblioteca/pastas.
- A prévia classifica cada entrada: nova/existente/conflito/inválida/não associável e Source local/resolvida/indisponível/ambígua. Usa Source ID exato; não faz associação por título, nome ou URL aproximada.
- Moku exige revisão e confirmação antes de chamar o importador. Cancelar descarta o estado em memória.
- Importação final executa transações por obra. Erro isolado deixa aviso e não reverte vizinhas; proveniência persistida ambígua é recusada para aquela obra; duplicata interna e URL vazia são puladas com aviso.
- Limites e proteções: corpo multipart/upload limitado, leitura comprimida limitada, arquivo armazenado lido com limite, cleanup dos temporários e gravação de backup importado com criação exclusiva para não sobrescrever outro arquivo.

**CI observada**
- Moku Desktop Validation run `53208087065`: success no Moku `ba06ded`.
- Windows Rust Validation run `53208087041`: success no Moku `ba06ded`.
- Integrated Setup run `53208087125`: failure no job Linux/Nix, mas fixou Tsunagu antigo `7a44eeb4dad74c8b65170f66132f2d66a20c79f0`, não o HEAD atual `bf59c41`. `go build ./...` e `go vet ./...` passaram; `go test ./...` encontrou duas expectativas de teste desatualizadas; cross-compilações foram skipped e job Windows/Setup também skipped. Não houve artifact.
- Correções em `bf59c41`: prévia conta a entrada preservável com Source ID ambíguo como nova MediaSource; teste de ambiguidade valida skip isolado + aviso (em vez de falha fatal do arquivo inteiro), preservando zero associação arbitrária. O teste também confirma que o título não é duplicado.
- A nova CI deve resolver e fixar o Tsunagu atual `bf59c41`; nenhum run ainda o validou. Não usar o run 53208087125 como gate aprovado.

**Pendências do Lote 1**
- Nova CI integrada em HEAD exato: frontend, Rust, Go build/vet/test, seis cross-compilações, backend Windows, Gradle, jlink, Tauri/NSIS, manifesto/SHA-256.
- Verificar reuso imediato da capa existente ao abrir ficha/prévia, sem cache/preload adicional.
- Percorrer Source PT-BR/EN/ALL → ficha → versões de capítulo → leitores → progresso/retomada.
- Comparar import/export com backup Suwayomi somente em cópia/perfil de teste isolado. Não tocar no original.
- Setup consolidado e review manual do usuário. Sem aceite, não avançar ao Lote 2.

Nenhuma instalação normal, AppData, DB ou backup real foi aberta/alterada. AniList/MAL/MangaBaka e o enriquecimento herdado não foram modificados.


## Atualização ativa — DOC-2027-01-01-021 (01/01/2027)

- Moku code commit `cecc3bdc59685f5247fa2d7eb2fd14ca39f54d22`: impede restaurar DB, apagar backup ou importar AppData enquanto uma prévia .tachibk estiver pendente; também serializa preview/import contra essas operações. Isso evita confirmar uma reconciliação construída sobre a Biblioteca ou arquivo de origem que mudou.
- Tsunagu code commit `c5ee3b9ee28f69d3743fa6e417f5028bc3f4afcc`: corrige escopo de `err` na leitura de backup armazenado em `BackupPreviewHandler`.
- A execução integrada `53209085452` fixou Tsunagu `c0dc3792f4a1a64fd1c42accafa8e8cbb4d62d29` (confirmado no log), mas falhou em `go build ./...` devido ao `err` não declarado. Go vet/test, cross-compilações e Windows/NSIS foram skipped. Não houve artifact. A correção `c5ee3b9` ainda não foi validada pela CI.
- Moku Desktop `53209085365` e Rust Windows `53209085337` passaram em Moku `c6583a4`; ambos precisam ser repetidos após `cecc3bd`.
- Auditoria do cover path: `SeriesDetail` consulta o cache já carregado da Biblioteca com identidade da Source e sem esperar o fetch da ficha; `SeriesHeader` consome a thumbnail existente. `seriesRouteCache.test.ts` protege a chave exata. Não foi criado novo cache ou preload; review visual manual continua pendente.
- Próximo gate: nova CI integrada sobre os HEADs atuais, seguida da verificação do Setup isolado e teste manual. Nenhuma instalação, AppData, DB real ou backup real foi tocado.


## DOC-2027-01-02-022 — Setup Lote 1 gerado e aguardando review (02/01/2027)

**Código validado**
- Moku-Next `work/windows-desktop`: `4e95e591a107602e042feaace5aa8b1287bcf5df`.
- Tsunagu-Next `work/windows-desktop`: `f332219eaee5ce0632db0f123bd339a5884b52b1`.
- O job Windows confirmou checkout exato do Tsunagu `f332219`; o manifesto lista o mesmo commit como SHA validado pelo job Linux/Nix.

**CI integrada — run `53209540262`**
- Linux/Nix job `164775076893`: Go build, vet, suíte `go test ./...` e seis cross-compilações concluídos success.
- Windows job `164777632633`: frontend/Moku e Tsunagu exatos; backend Go Windows, `gradle test`, `shadowJar`, jlink/runtime Java, validação de componentes, Tauri x64, NSIS, manifesto, checksum e upload concluídos success.
- Moku Desktop Validation `53209540332` e Windows Rust Validation `53209540276`: success.
- NSIS imprimiu três warnings 6040 para LangString `choowHowToInstall` ausente no idioma English. Não causaram falha de empacotamento nem do verificador do artefato; registrar para avaliação, sem upgrade de dependência no lote já empacotado.

**Artefato**
- GitHub Artifact ID: `18430680923`; nome `Moku-Next-Test-Windows-x64-4e95e591a107602e042feaace5aa8b1287bcf5df`; ZIP 127,699,429 bytes; digest `sha256:def79ab62df9f4377367ea4550af621650d1274b7a870dce899c215bcd44fde5`.
- Setup: `Moku-Next-Test_0.17.0_x64-setup.exe`; 127,961,267 bytes (~122.03 MiB).
- SHA-256 do executável, conferido localmente contra o sidecar e manifesto: `3e2c344e49de80f240b03f19efd8e596fc0467ded9e627a84e4bae9ee0aa5bff`.
- Tauri identifier: `io.github.MokuProject.Moku.Next.Test`; build marker `MOKU_NEXT_TEST_BUILD: 1`; NSIS hooks de teste vazios, sem ações globais de processo/firewall. Install mode `currentUser`.
- O arquivo foi extraído do artifact ZIP e hash recalculado. O Setup não foi executado no computador do usuário nem em instalação real.

**Status e próximos gates**
- Lote 1: **AGUARDANDO TESTE DO USUÁRIO**. O usuário deve testar somente o Moku Next Test isolado.
- Validar abertura/boot e backend+runtime, Sources PT-BR/EN/ALL, identificação da Source no contexto da obra/leitor e, nas variantes de capítulo, idioma + scanlator/edição sem repetir Source/extensão, agrupamento por idioma, progresso/retomada, preview/cancel/import e avisos por entrada.
- Round-trip .tachibk real deve usar cópia descartável e o perfil Moku Next Test, nunca o backup original/perfil normal.
- Corrigir no mesmo lote e produzir outro Setup consolidado se necessário. Não iniciar Lote 2 até review e aceite.
- Nenhuma instalação, AppData, banco ou backup real foi alterado durante esta sessão.


## Decisão corretiva — variantes de scan de capítulo (02/01/2027)

- Decisão oficial: [ADR-0002 — Variantes de scan de capítulo são locais à Source selecionada](docs/adr/0002-chapter-scan-variant-scope.md).
- Uma variante é um scan/edição oferecido pelo mesmo site, dentro da mesma extensão e Source selecionadas. Não juntar alternativas de outra extensão, repositório ou Source associada à mesma obra.
- O expansor mantém um capítulo lógico, mostra idioma e scanlator/grupo/edição quando disponíveis, não repete nome da Source/extensão/repositório e agrupa as alternativas por idioma, sem intercalar línguas. PT-BR/EN filtram as variantes daquele idioma; ALL permanece no escopo da Source atual e dos idiomas configurados para ela.
- A associação de várias Sources à mesma obra no Lote 2 é independente: cada Source mantém seu próprio inventário/expansor.
- Código Moku: src/lib/components/series/ChapterList.svelte e src/lib/components/series/SeriesDetail.svelte receberam uma correção pontual para remover o nome da Source das linhas de variantes. Commits: 8bf186dd487f327fdac80698b6c8527f6ddd2ac5 e 9eb9564f3607e1496faacdd562dd6778ef0b040c. O agrupamento não foi reescrito nesta correção.
- Lacuna técnica confirmada para o Lote 2: CHAPTER_FIELDS e o tipo Chapter atuais do adapter Moku solicitam/carregam scanlator, mas não um idioma individual por capítulo. Investigar se a extensão expõe idioma em cada scan e propagar somente metadado real. Não copiar Source.lang de uma Source ALL/Multi para todos os scans e não inferir idioma pelo nome do scanlator.
- Verificação de escopo obrigatória no Lote 2: groupVersions() usa chapterNumber (ou id quando sem número) como chave, sem Source ID explícito no modelo Chapter. Isso não comprova mistura, pois a lista pode já estar restrita à Source selecionada. Rastrear SeriesDetail → loadSeries → libraryEntry/Tsunagu → activeChapterList e provar esse escopo antes de modificar o agrupador. Se os capítulos não estiverem limitados a uma Source, resolver a proveniência na camada de dados antes de agrupar.
- Ainda não há Setup de teste nem aceite visual desta alteração. Não considerar a ordenação por idioma implementada até a lacuna de metadados ser resolvida e o comportamento validado no lote apropriado.


## DOC-2027-01-02-024 — Continuidade atualizada (02/01/2027)

- Tsunagu usava `dirs::config_dir()/Tsunagu` e compartilhava `%APPDATA%\\Tsunagu`, apesar do bundle ID separado. Moku commit `af193b49a4bfad332a26427f6d50cb4a1f758624` corrigiu para `app_data_dir()` do produto, fallback `app_config_dir()`, subpasta Tsunagu estável, falha segura sem fallback compartilhado, log completo de caminhos e testes unitários. Desktop CI `53280665944` e Windows Rust CI `53280665943` passaram; runtime Windows ainda precisa ser validado. Setup run `53280665954` foi disparado pelo antigo push e não é release distribuível.
- Não limpar/mover/migrar `%APPDATA%\\Tsunagu`. Não repetir o Setup retirado `L1-v1.0.0`.
- Importador continua no escopo Lote 1 com fixtures e DB descartável. Backup pessoal Suwayomi só será importado no início do Lote 2, após o aceite do Lote 1.
- Revalidar quatro camadas: (1) `lang` da entrada base no catálogo; (2) Sources adicionais `package#sourceId` reportadas por uma extensão, que começam disabled e são ativadas no switch “browse language”; (3) preferências nativas de conteúdo dentro da Source, inclusive ALL configurada para PT-BR/EN; (4) idioma individual do scan somente com metadado. O filtro do catálogo em `Extensions.svelte` começa com `langFilter=null` (All), enquanto os filhos adicionais começam disabled; descobrir qual desses fluxos corresponde ao relato “sem seleção não aparece”. Não presumir ALL como agregador/fallback.
- Home feedback fica no Lote 7: zoom 125% como referência; faixa superior/Hero mais compactos; descrição visível separada da ambiência; Recent Activity usando melhor o espaço; nomes dos meses no heatmap sem corte e com alinhamento/espaçamento; preservar clique/detalhe por dia, mês/ano, histórico e estatísticas.
- Política de releases: `L1-v1.0.0` retirada/consumida; `L1-v1.0.1`/`0.17.1` PLANNED; Setup seguinte deve atualizar a mesma instalação Moku Next Test.


## DOC-2027-01-02-025 — Auditoria de variantes adicionais de idioma (02/01/2027)

A investigação do frontend Moku e backend Tsunagu comprovou uma camada que não estava separada nos textos anteriores:

1. **Idioma do catálogo:** `Extensions.svelte` inicia com `langFilter=null`; a query sem `lang` mostra “All”. `QueryExtensions` e `ListExtensionLanguages` consultam registros base, excluindo package names contendo `#`.
2. **Sources adicionais dentro da mesma extensão:** `ExtensionSources` retorna a Source própria e entradas por idioma com package `base#sourceId`. `UpsertExtensionLanguage` cria as adicionais com `enabled=false`; `ListInstalledExtensions` lista somente installed AND enabled; `ExtensionSettingsPanel` oferece toggle “browse language” para elas. O teste Tsunagu `TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` confirma que a navegação inicialmente lista só a Source própria e que habilitar uma adicional passa a incluí-la.
3. **Preferências nativas de conteúdo da Source:** as configurações consultadas por Source podem oferecer LIST/MULTI_SELECT/SWITCH; os valores reais determinam o conteúdo que a Source retorna. Uma Source ALL pode oferecer PT-BR/EN conforme relatado.
4. **Idioma individual de scan:** não está presente no tipo `Chapter`/campos atuais; só exibir se metadado de scan for fornecido.

O locale inglês do painel traz o hint “Switch on the languages you want to browse. Titles you already have work either way.” e label “Browse {{name}}”, confirmando a intenção dos toggles de Sources adicionais. Ainda não prova que essa é a tela do relato do usuário. Identificar e reproduzir a tela exata antes de alterar. Não mudar sem reproduzir o caminho exato. Preservar as quatro camadas e não tratar ALL como agregador/fallback.

## DOC-2027-01-02-026 — Verificação documental adicional (02/01/2027)

- Locale inglês: `extensions.sourceSettings.languagesHint` = “Switch on the languages you want to browse. Titles you already have work either way.”; `browseLanguage` = “Browse {{name}}”. Isso reforça que o switch disponibiliza Sources adicionais por idioma e que títulos já salvos continuam válidos ao desligar o browse.
- Ainda não há prova de que esse seja exatamente o controle referido pelo usuário. Não alterar filtro ou toggle sem reproduzir a tela/caminho.
- Run Setup antigo `53280665954`: Linux/Nix job concluído com success; build Windows ainda em andamento e sem artifact na última checagem. O run nasceu do gatilho automático antigo e continua sem release ID, portanto nunca distribuir.
- Roadmap corrigida para não apresentar mais o Setup retirado como aguardando review: estado Lote 1.5 e próxima ação atualizados.

## DOC-2027-01-02-027 — Correção da variante principal em Extensions (02/01/2027)

- Causa confirmada em `Extensions.svelte` + `extensionHelpers.ts`: o grupo era mantido se qualquer variante correspondesse ao `langFilter`, mas `groupExtensions()` escolhia `primary` somente pela preferência antiga `preferredExtensionLang`, depois ALL/EN/fallback. Ao filtrar PT-BR, o grupo podia continuar mostrando/acionando o pacote ALL ou EN.
- `ExtensionCard.svelte` usa `primary.packageName` para abrir biblioteca/configurações e instalar/remover; não era só um selo incorreto, podia apontar a operação para outra variante.
- Moku commit `a1acfe06fdedbddf6e16eeab324603204ea139ca`: helper puro `choosePrimaryExtensionVariant()`, `langFilter` passado para `groupExtensions()`, prioridade ao filtro explícito e preferência legada somente em All. A comparação de idioma usa `sameLang()` para equivalentes `pt_BR`/`pt-BR`.
- Testes em `src/lib/core/extensionVariant.test.ts`: PT-BR sobre preferência ALL; EN sobre preferência PT-BR; All respeita preferência salva; All sem preferência mantém ALL; equivalência de aliases.
- Desktop Validation `53283148561` e Windows Rust Validation `53283148585` iniciados no SHA exato; ainda em andamento na última checagem.
- Não altera Sources adicionais `package#sourceId`, configurações nativas, agrupamento de scans nem leitor.


## DOC-2027-01-02-028 — CI da variante principal e build interna antiga (02/01/2027)

- Moku commit de código `a1acfe06fdedbddf6e16eeab324603204ea139ca`: Desktop Validation run `53283148561` success; Windows Rust Validation run `53283148585` success.
- Setup run `53280665954` concluiu success e gerou artifact `18458753842` (ZIP SHA-256 `1a12b3531616df72f990825683e9649e1a5b22bebd6cf8bb113bb99bad8f4884`). Foi um build interno antigo de push, sem release ID, com app version `0.17.0`; é não distribuível e nunca deve ser usado como teste do usuário.
- `BUILD-RELEASE.json` continua `L1-v1.0.1`/app `0.17.1` = PLANNED. Nenhum Setup versionado atual está pronto.
- Moku HEAD de documentação após os registros DOC-027/028 deve ser consultado no branch; não confundir HEAD documental com o SHA de código validado acima.


## DOC-2027-01-02-029 — Identidade de grupos de extensões e filtro exato (02/01/2027)

**Classificação:** correção de regressão de identidade no escopo de revalidação do Lote 1.5; a expansão de coexistência/gerenciamento entre repositórios continua no Lote 3.

- Comparação com o fork antigo aprovado: `FujiKrieg/Moku/src/lib/components/extensions/lib/extensionGrouping.ts` agrupava por `repositoryId + contentType + baseName`. Na nova base, `groupExtensions()` agrupava apenas por `contentType + baseName`, permitindo que extensões homônimas de repositórios diferentes compartilhassem o mesmo cartão. O cartão opera sobre o package da variante primária; portanto, não era apenas um problema visual.
- A implementação antiga também restringia a lista de variantes entregue ao cartão ao idioma filtrado. A nova implementação corrigia o package primário (DOC-027), mas ainda mantinha variantes EN/ALL no cartão PT-BR expandido.
- Correção Moku: novo helper puro `src/lib/core/extensionGrouping.ts` usa chave composta serializada de repositório, tipo e nome-base; um filtro concreto restringe os membros do grupo antes de ele chegar ao cartão. A visão sem filtro mantém as variantes da mesma extensão/repositório.
- `Extensions.svelte` passa a usar a chave completa em lista keyed e estado de expansão; `ExtensionCard.svelte` usa essa chave para alternar expansão. `extensionHelpers.ts` mantém exports compatíveis.
- Testes novos em `src/lib/core/extensionGrouping.test.ts`: (1) mesmo nome em repositórios distintos nunca compartilha grupo; (2) filtro PT-BR remove irmãos EN/ALL; (3) visão irrestrita preserva as variantes do mesmo repositório. O alias `pt_BR` é validado contra o filtro `pt-BR`.
- Moku código: commit inicial `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288`; CI Desktop run `53288200645` falhou no passo de diagnóstico por cinco propriedades duplicadas no fixture de teste (não em código de produção). O fixture foi corrigido por commit `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`; nova validação no SHA atual ainda pendente no momento deste registro.
- Tsunagu permaneceu sem alterações no SHA `42247c388b6f1007a274da41b9c86417cf6cf86d`. Nenhum dado, perfil, migration, backup ou integração de provedores de metadados foi tocado. AniList/MAL/MangaBaka permanecem intactos.
- Limitações/gates ainda abertos: runtime Windows deve confirmar o perfil Tsunagu isolado fora de `%APPDATA%\\Tsunagu`; o relato “sem selecionar idioma as extensões não aparecem” precisa ser reproduzido no controle/tela exatos; capa imediata e regressão completa do importador seguem a matriz de aceite. Não criar Setup enquanto esses gates não fecharem.


## DOC-2027-01-02-030 — Fechamento de CI e auditorias de cache/importação (02/01/2027)

### CI Moku — SHA exato
- Moku Desktop Validation run `53288414256`: **success** no SHA `7cccd9df1b1691e3eacfe35670cb86a7a55da1f4`. Passaram `pnpm check` (diagnósticos Svelte/TypeScript), validação de traduções, suite `pnpm test` e build estático de produção.
- Windows Rust Validation run `53288414224`: **success** no mesmo SHA. O job Windows Tauri library tests concluiu com sucesso.
- O SHA inclui o código `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288` e a correção de fixture `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`. A falha intermediária de Desktop run `53288200645` foi corrigida; o fixture agora separa campos obrigatórios antes de espalhar propriedades opcionais.
- Estes workflows validam o código de frontend/Tauri. Eles não representam o runtime Windows do diretório real do backend Tsunagu nem o aceite manual do Lote 1.

### Reuso imediato da capa — auditoria de código/testes
- `findCachedMangaForSeriesRoute()` em `src/lib/core/seriesRouteCache.ts` só reutiliza a linha com o mesmo media ID; em rota com Source também exige igualdade exata de `extensionId` e `sourceEntryId`. Quatro testes em `seriesRouteCache.test.ts` cobrem correspondência exata, recusa de variante diferente, recusa de inferência por título/extension e rota sem Source por ID exato.
- `SeriesDetail.svelte` coloca a linha cacheada em `seriesState.activeManga`; `SeriesHeader.svelte` usa o thumbnail ativo como fallback até `manga` detalhado chegar. `Thumbnail.svelte` conserva carregamento de imagem cacheada, sem mecanismo novo de preload/cache. O caminho de código é coerente com o comportamento aprovado; a verificação final ainda é visual/manual no Windows, com dados de teste.
- Comparação antiga: o fork aprovado colocava o snapshot da Biblioteca também em `manga`; a nova base conserva o skeleton de metadados/loading e alimenta a capa via `activeManga`. Não alterar sem evidência de falha observada; manter o gate runtime/manual aberto.

### Importação .tachibk — auditoria estática, sem dados pessoais
- Tsunagu `import.go` atual agrupa extensões por Source ID em slices, preserva a origem indisponível via `legacy_source_id`, não escolhe entre matches ambíguos, evita duplicatas por `Source ID + URL`, faz lotes transacionais de 25 obras e guarda Source descriptions separadas da descrição compartilhada enriquecida.
- O código restaura capítulos/Source ID, DateFetch, bookmarks, conclusão, LastPageRead com conversão Mihon 0-based → Moku 1-based, histórico/duração, categorias, data de adição e tracking quando há conta disponível. A suite atual contém 12 testes de importação/preview, incluindo preview sem mutação, source ausente/ambígua, relink seguro, extensão conhecida mas não instalada e variantes multilíngues.
- `TestImportLocalEntryPreservesProviderEnrichment` verifica que a descrição/provider author e tag enriquecidas permanecem, enquanto a descrição e gênero do backup ficam associados à Source. Nenhum código ou configuração de AniList, MAL, MangaBaka ou demais provedores foi alterado. A análise desta sessão foi leitura de código/testes; não afirma uma execução nova do Go suite no SHA Tsunagu atual.
- Tsunagu HEAD continua `42247c388b6f1007a274da41b9c86417cf6cf86d`; nenhum workflow Actions aparece para esse branch/SHA na consulta atual. Não houve mudança no backend nesta rodada.

### Estado e próxima ação
- Lote 1.5 permanece ativo; Lote 1 não aceito e Lote 2 bloqueado. `L1-v1.0.1`/app `0.17.1` continua PLANNED; nenhum Setup foi produzido ou distribuído.
- Pendências que ainda exigem Windows real/teste manual: confirmar que o backend resolve e grava apenas no diretório app-specific do Moku Next Test e nunca em `%APPDATA%\\Tsunagu`; reproduzir a reclamação “sem selecionar idioma as extensões não aparecem” na tela/controle exatos; testar a ficha/capa a partir de uma entrada da Biblioteca com a mesma identidade; executar fixtures .tachibk em DB temporário e completar a matriz de aceite do Lote 1.
- Nenhuma instalação, AppData, banco real ou backup pessoal foi aberta, alterada ou apagada. Não iniciar Lote 2 nem criar Setup até fechar os gates e receber o aceite explícito.


## DOC-2027-01-02-032 — Reader: manter o conteúdo ligado à Source do capítulo (02/01/2027)

### Diagnóstico confirmado no backend 0.17
- A navegação Moku solicita `Chapter.pages` e depois abre `/content/{mediaId}/{chapterId}/pages/{n}`. O caminho antigo resolvia páginas no Graph resolver e no REST `servePage` através de `titles.Try`.
- No Tsunagu atual, `titles.Try` consultava uma Source alternativa lembrada antes da Source do próprio capítulo. O fallback fica registrado por 30 minutos. Se a Source selecionada falhasse anteriormente, uma leitura futura podia continuar indo diretamente para outra Source.
- `ListChapterAlternates` no SQL novo selecionava capítulos de qualquer outro `source_id` da mesma obra e mesmo número, sem comparar idioma. O fork antigo tinha um CTE `source_languages` que restringia o fallback a idiomas conhecidos e iguais e rejeitava `all/unknown/und`; isso era mais seguro, mas ainda permitia outra Source. O requisito vigente em `PROJECT_CONTINUITY.md` é mais estrito: não misturar Sources associadas à obra durante a leitura.
- Consequência comprovável: a lista de páginas podia ser contada a partir de uma Source e a resposta real da imagem podia vir de outra; cache de fallback podia manter essa escolha por 30 minutos. Isso viola a identidade do capítulo mesmo quando ambas as Sources têm o mesmo número de capítulo.

### Correção Tsunagu-Next
- Novo método `titles.Serving.Own(ctx, chapterID)` obtém apenas o contexto persistido do capítulo via `GetChapterDownloadContext`; ignora a cache de fallback e nunca consulta `ListChapterAlternates`.
- Graph `chapterResolver.Pages`, REST `ContentHandler.servePage` e `warmChapter` agora usam essa Source exata para obter lista, servir imagens e fazer prefetch. `serveText` aplica a mesma regra ao conteúdo de novels.
- A leitura local de capítulos baixados continua prioritária e intacta: os handlers servem as páginas/texto do disco antes de pedir uma Source online. Não foi alterado o mecanismo genérico `titles.Try` nem suas rotas que não fazem parte deste caminho de leitura; não declarar todo tipo de stream corrigido.
- Teste novo `TestOwnKeepsChapterSourceAfterFallbackWasRemembered`: cria a mesma obra com duas Sources, força o fallback genérico para a Source B e comprova que o caminho `Own` continua retornando a Source A vinculada ao capítulo.
- Tsunagu código principal: `0cef187bdeafa13b0087feb9a608a623ca1d0488`; remoção de import Go não usado: `d08404026996b201d060ec2be80b83fb0ffcf7b0`; comentário final: `becef41af4e0b43fb4ba528c0ca427522823f1ce` (HEAD). Nenhum dado, migration, backup ou metadado de provedor foi alterado.

### Validação e limites
- O repositório tem `.github/workflows/ci.yml` com `go build ./...`, `go vet ./...`, `go test ./...`, cross-compile e Gradle sandbox tests. Porém, para o SHA atual `becef41`, GitHub Actions não retornou runs de push e o combined commit status está vazio. Não afirmar que o Go suite passou.
- A execução local não foi possível porque o ambiente desta sessão não consegue resolver `github.com` para clonar o repo. O teste de regressão foi adicionado, mas segue pendente de execução por CI/runtime.
- A correção garante a regra de Source no caminho manga/novel, mas não prova ainda que ela seja a única causa do relato original “This chapter has no pages”. Ainda precisam ser exercitados Source real, chapter ID, URLs e resposta de imagem end-to-end.
- Moku Desktop Validation `53289010041` e Windows Rust Validation `53289009774` passaram no HEAD documental `571621471c9b3bd8f2aee353148ac3bf62e8c638`. Moku code grouping fix `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288` e fixture `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc` permanecem validados.
- Lote 1.5 segue ativo; nenhum Setup foi criado. Antes de fechar o Lote 1: CI Go/Sandbox no SHA Tsunagu exato, leitura real com duas Sources e falha simulada na primeira, leitura local baixada, runtime Windows isolado, semântica ALL/EN/PT-BR, capa imediata e checklist manual. Importação do backup pessoal permanece adiada até o Lote 2 após aceite.


## DOC-2027-01-02-033 — Fechamento da correção Source-exata e validação cruzada (02/01/2027)

- Fixture Tsunagu fortalecido no commit `7fa4ab884e339a93de466ef2245fcf4f21e01854`: a Source alternativa `src.b` é explicitamente PT-BR enquanto a Source do capítulo selecionado é EN; o teste força `titles.Try` genérico a lembrar B e então prova que `Serving.Own` ainda devolve A. Isso reproduz a condição de mistura de idioma que a query nova permitia.
- Tsunagu continuity foi atualizado em `099a273344e4d2dd8c5bb333dd8b35abd372571a`. HEAD atual de código antes do documento: `7fa4ab884e339a93de466ef2245fcf4f21e01854`; HEAD documental após o registro: `099a273344e4d2dd8c5bb333dd8b35abd372571a`.
- Não há workflow run nem commit status exposto para o SHA Tsunagu `7fa4ab8`; a suíte Go/CI não foi executada nesta sessão e o clone local foi bloqueado por falha de resolução DNS de github.com. O teste foi adicionado, mas permanece **não executado**.
- Moku Desktop Validation `53289833389` e Windows Rust Validation `53289833385` concluíram **success** no HEAD `6fb50927f9250c3cd692a2ffa2b446c67569af12`.
- Escopo exato da correção Tsunagu: Graph `Chapter.Pages`, REST páginas/imagens, prefetch e texto de novels agora resolvem o Source associado ao capítulo. Dados baixados locais permanecem prioritários. `titles.Try` genérico e a rota de vídeo não foram alterados; não declarar fallback multimídia inteiro resolvido.
- Nenhum Setup, release, migration, acesso a instalação/AppData, alteração de banco real ou operação em backup pessoal ocorreu. O Lote 1.5 continua ativo e Lote 1 ainda precisa de gates manuais/runtime e aceite.


## DOC-2027-01-02-034 — Pipeline de Setup e isolamento de perfil (02/01/2027)

- Auditoria de `.github/workflows/windows-test-build.yml`: antes de compilar, `validate-release` exige `BUILD-RELEASE.json.status == ready`, release ID pedido exato, versão igual em `package.json`, `tauri.conf.json`, `Cargo.toml` e `Cargo.lock`, identidade fixa `Moku Next Test` / `io.github.MokuProject.Moku.Next.Test` e NSIS `currentUser`. O estado atual está `planned`, e os arquivos de versão ainda estão em `0.17.0` enquanto o próximo release reservado pede `0.17.1`; não fazer bump nem marcar ready antes dos gates.
- O job `validate-tsunagu` resolve com `git ls-remote` o HEAD exato de `mYagoSec/Tsunagu-Next:work/windows-desktop`, baixa esse SHA, executa Go build/vet/test e seis cross-compilações. O job Windows posterior faz checkout do mesmo SHA e o manifesto registra SHA e execução. Portanto o Setup integrado futuro não depende do pin upstream em `flake.lock`; esse flake ainda aponta para `moku-project/Tsunagu` para o dev shell genérico, mas o pipeline de Setup usa explicitamente o fork Next.
- O build usa `src-tauri/tauri.windows.test.conf.json`, com productName e identifier Test, e valida que a instalação permanece current-user. `backend.rs` resolve `app_data_dir()` do identifier do app (fallback para `app_config_dir()`), acrescenta `Tsunagu` e não usa o antigo fallback global `dirs::config_dir()/Tsunagu`. O log do backend inclui nome, identifier, versão e caminho efetivo; o comando `backend_data_dir` expõe o caminho para diagnóstico.
- Isso é evidência estática da configuração e do gate do instalador, não prova runtime Windows. Ainda é obrigatório instalar/testar em ambiente de teste e conferir o caminho real no log antes do aceite; nenhum diretório de AppData foi acessado nesta sessão.
- Moku Desktop Validation `53290151615` passou no HEAD `1a13fe2356af96e61c82aed4b54a4601c305e636`; Windows Rust Validation `53290151645` estava em execução no momento inicial do registro. Acompanhamento deve atualizar o estado final antes de declarar a CI completa.
- Tsunagu código `7fa4ab884e339a93de466ef2245fcf4f21e01854`; continuidade `099a273344e4d2dd8c5bb333dd8b35abd372571a`. Nenhum run/status independente foi exposto para o SHA Tsunagu; o teste de fallback cruzado EN/PT-BR continua não executado até a validação do pipeline integrado.


## DOC-2027-01-02-035 — Retomada de capítulos pela Source persistida e CI integrada (02/01/2027)

### Correção Moku: Home/Recentes → capítulo → Source exata
- A rota do leitor agora consulta `chapter(id)` quando o ID histórico não existe no inventário ativo. Confirma `mediaId` e `sourceId` antes de continuar; depois localiza a `MediaSource` pelo ID persistido e consulta `chapters(mediaId, extensionId, externalId)` para obter exclusivamente o inventário daquela Source.
- O novo helper `validateReaderSourceChapters()` recusa respostas vazias, misturas de Sources, obra diferente e ausência do capítulo alvo. Não faz match por título, número, nome de extensão nem idioma presumido. Para Source indisponível, só abre o capítulo exato se houver download local; não inventa capítulos adjacentes.
- O inventário alternativo fica em snapshot temporário separado do inventário principal da ficha/Biblioteca. A navegação do leitor usa esse snapshot; ao retornar ao inventário ativo ou sair da rota, o snapshot é limpo. Progresso e ações locais de leitura/download atualizam o snapshot sem fundir Sources ou alterar o inventário principal.
- Home Continuar, Recentes/Histórico e itens de atualização agora preservam `chapterId` e página final do histórico ao encaminhar para o leitor. O botão Continuar mantém o fluxo de próximo não lido da Source ativa quando o capítulo histórico já pertence a ela; só resolve Source alternativa quando o ID não está no inventário ativo.
- ReaderControls (mangá) e NovelReader mostram a identidade da Source do capítulo exibido, não a Source ativa da ficha. O rótulo usa a variante da extensão com o `extensionId` exato e seu `lang`; a normalização reutiliza `baseName()` para não duplicar sufixos como `(PT-BR)`. Sem metadado de idioma, preserva o nome de apresentação legado, sem inventar idioma.
- Testes novos em `readerSource.test.ts` validam Source/media exatos, rejeição de inventário cruzado, patch isolado de estado e rótulo limitado à Source correta. `sourceIdentity.test.ts` cobre PT-BR, EN, ALL, legado sem lang e ausência de sufixo duplicado. A CI Moku executa esses testes.

### Relação com a correção Tsunagu do reader
- Mantém-se a correção Tsunagu DOC-032/033: Graph `Chapter.Pages`, REST páginas/imagens, prefetch e texto de novels obtêm conteúdo pela Source registrada no próprio capítulo via `Serving.Own`; páginas/texto locais baixados continuam prioritários. `titles.Try` genérico e a rota de vídeo não foram refatorados por esta correção.
- A leitura source-scoped de capítulos usa os campos já existentes no schema GraphQL (`Chapter.sourceId`, `Media.sources`, `chapters(mediaId, extensionId, externalId)`); não houve migration nem alteração de banco.

### SHAs e validação automatizada
- Moku `work/windows-desktop` HEAD: `6ea7718c4445f9775263111ce2ddbeab363686e2`. Commits funcionais principais desta frente: `bc5f26d6b5d96dbe9ecd4b125a2af164f372205a` (resolução por Source exata), `37f140fb11e41f6e227bba30800ec150318e058e` (Home/Recentes e pipeline de validação), `ea4e34ddabc26682d864485d090a3073f7d334ce` (sincronia do snapshot), `01d1b0666c64d1253f82bf8e124414734d783f10` (rótulo da Source no leitor), `706cb805d0f5b26b8e7b69d646f5005c16cc776a` e `6ea7718c4445f9775263111ce2ddbeab363686e2` (normalização sem duplicar idioma).
- Moku Desktop Validation run `53294216428`: **success** no SHA exato `6ea7718c4445f9775263111ce2ddbeab363686e2`. Passaram Svelte/TypeScript, traduções, testes unitários e build frontend de produção.
- Windows Rust Validation run `53294216405`: **success** no mesmo SHA. O passo `cargo test --lib` concluiu success.
- Tsunagu `work/windows-desktop` HEAD: `099a273344e4d2dd8c5bb333dd8b35abd372571a`; não houve alteração de código Tsunagu nesta continuação. O workflow integrado no Moku run `53292870981` fixou explicitamente esse SHA e concluiu **success**: `go build ./...`, `go vet ./...`, `go test ./...`, seis cross-compilações (Windows/Darwin/Linux amd64/arm64) e Gradle Sandbox tests. Os logs confirmam o SHA pinado `099a273344e4d2dd8c5bb333dd8b35abd372571a` e `BUILD SUCCESSFUL` do Gradle. Avisos de cache/rate limit não impediram os passos nem alteraram a conclusão.
- O rerun integrado iniciado no Moku SHA `65d6165a6c9c86da4769f29b5c5ab66c570844ef` ainda aparecia em execução na última consulta; a execução completa `53292870981` acima já validou o HEAD Tsunagu exato `099a273`. Não tratar a execução pendente como uma segunda aprovação.

### Limites e gates manuais ainda abertos
- CI verde não comprova a cadeia de runtime: testar no Windows, em perfil Moku Next Test isolado, o histórico de uma obra com duas Sources (EN/PT-BR), falha simulada da Source original, capítulo/páginas/imagens reais e retorno ao capítulo correto. Confirmar que o cabeçalho mostra a variante do capítulo, não a Source ativa da ficha.
- Testar retomada pela Home, Recentes e Histórico incluindo a página final; marcar lido, bookmark e progresso na Source alternativa; avançar/voltar capítulo; confirmar que a Biblioteca e a contagem da Source ativa não absorvem a Source alternativa.
- Testar capítulo já baixado quando a extensão/Source não está disponível e assegurar que somente o capítulo local exato é aberto. Testar páginas já baixadas e leitura online sem redirecionamento entre Sources.
- Continuam obrigatórios Single/Double/Long Strip, páginas 1/intermediária/última, late decode/reflow, scroll/jump, cancelamento/respostas antigas e troca/retomada de capítulo. G1 refresh real, G3 abertura por registro da Biblioteca, G4 offline/local e a reclamação exata do filtro/toggle ALL/EN/PT-BR requerem smoke test no Windows.
- Validar reuso imediato da capa visualmente e round-trip .tachibk em DB descartável. A suíte do importador passou no Go suite do SHA Tsunagu `099a273`, mas o backup pessoal e o DB real não foram usados.
- Nenhuma instalação, AppData, banco, backup pessoal, migration, AniList/MAL/MangaBaka ou integração herdada foi alterada nesta sessão.
- Lote 1.5 continua ativo; Lote 1 não aceito e Lote 2 bloqueado. Nenhum Setup foi produzido. Manter `L1-v1.0.1`/`0.17.1` em `planned` até terminar os testes de runtime Windows, fechar o checklist abrangente e receber aceite explícito.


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
