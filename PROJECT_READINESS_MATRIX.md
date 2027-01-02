# Matriz de prontidão — Moku + Tsunagu

**Snapshot:** 02/01/2027 — Moku code HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`; Desktop/Rust success no SHA funcional anterior `040b8d7c0d33abc3a16ef09a9e48dc65d0484841` (`53299878453`/`53299878462`). Tsunagu code HEAD `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`; CI run `53308846704` status `in_progress`, pin `pendente`; SHA atual ainda sem aprovação confirmada. O SHA final ainda não foi validado.
**Fonte de verdade:** [docs/PROJECT_EXECUTION_PLAN.md](docs/PROJECT_EXECUTION_PLAN.md) e [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md).

## Estado geral

- Base de código escolhida: Moku upstream 0.17.0 — 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Base de backend escolhida: Tsunagu upstream 0.10.0 — d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Reconciliação inicial da base nativa concluída documentalmente, mas a classificação passa a exigir comparação de qualidade com os forks antigos. A mera existência no upstream não comprova equivalência.
- Popular Right Now e Pesquisa Global do 0.17 são inferiores às implementações próprias aprovadas; recuperação prevista no Lote 5.
- Ambiência da Home: equivalência com os modos aprovados ainda não verificada; comparar no Lote 7.
- Discord Rich Presence está no código, porém runtime/ciclo de reconexão ainda precisa ser testado.
- O importador .tachibk ativo preserva Sources indisponíveis e, após DOC-039, também entradas sem URL externa/URL local inválida como itens de Biblioteca não vinculados; nunca adivinha Source por título/ID numérico isolado. Duplicatas da mesma identidade exata são reconciliadas com união de pastas/capítulos/metadados e estado de leitura.
- Moku: semântica das variantes de extensão ALL/EN/PT-BR está em revalidação; não confundir código da extensão, Sources adicionais, opções nativas de conteúdo dentro de uma extensão ALL e idioma individual do scan. DOC-029 corrigiu agrupamento da tela Extensions para preservar `repositoryId` e restringir os membros do cartão ao idioma filtrado; Desktop `53288414256` e Windows Rust `53288414224` passaram no SHA `7cccd9df1b1691e3eacfe35670cb86a7a55da1f4`; runtime/manual ainda pendentes. A seleção central de configurações nativas continua no Lote 3. A capa é reaproveitada por identidade exata, sem cache/preload novo.
- **Regra de variante de capítulo (ADR-0002, 02/01/2027):** as variantes são scans/edições oferecidos pela mesma extensão/Source selecionada; não agregam outras Sources/repositórios. As alternativas mostram idioma e scanlator/edição quando disponível, não repetem nome de Source/extensão e ficam agrupadas por idioma. A associação de várias Sources a uma obra no Lote 2 não altera esse escopo.
- Exportador .tachibk agora preserva Source ID legado e DateFetch; LastPageRead e BackupHistory já eram exportados. Teste de round-trip fixture incluído. Comparação com um backup Suwayomi real ainda pendente.
- Setup `L1-v1.0.0` retirado: apesar do bundle ID próprio, Tsunagu usava `%APPDATA%\Tsunagu`. Fix Moku `af193b49a4bfad332a26427f6d50cb4a1f758624`; runtime Windows do novo diretório ainda pendente.

## Estado dos lotes

| Ordem | Lote | Prioridade | Estado |
|---|---|---|---|
| 1 | Idiomas/variantes + importação integral Suwayomi + capa imediata | P0 | CORREÇÕES NECESSÁRIAS — ciclo 1.5 |
| 2 | Ficha, Sources associadas, capítulos e progresso | P1 | BLOQUEADO até aceite do Lote 1; release inicial L2-v1.0.0 |
| 3 | Extensões, Sources, repositórios, credenciais e saúde | P1 | PLANEJADO |
| 4 | Biblioteca e gerenciamento de coleção | P1 | PLANEJADO |
| 5 | Descoberta: Global Search, Source browse, Tags e Popular | P1 | PLANEJADO |
| 6 | Migração individual e em lote | P1 | PLANEJADO |
| 7 | Home: Highlights, Hero, ambiência e atividade | P2 | PLANEJADO |
| 8 | Leitor manga/comics e novels | P2 | PLANEJADO |
| 9 | Preparação, automação e upscale local | P2 | PLANEJADO |
| 10 | Tradução de páginas contextual | P3 | PLANEJADO |
| 11 | Diagnósticos, armazenamento, portabilidade e acabamento | P2/P3 | PLANEJADO |

## Regra de aceite

Cada lote terá uma entrega integrada, Setup Windows x64 .exe quando aplicável, checklist manual completo e rodada de teste do usuário. Erros permanecem no lote ativo até correção e novo teste. Não gerar builds para cada detalhe isolado.


## Repositórios ativos

- `mYagoSec/Moku-Next`, branch `work/windows-desktop`, base `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- `mYagoSec/Tsunagu-Next`, branch `work/windows-desktop`, base `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`.
- `FujiKrieg/Moku` e `FujiKrieg/Tsunagu`: referência somente.


## Política de preservação de provedores de metadados (01/01/2027)

Não desenvolver recursos novos de AniList/MyAnimeList, mas preservar integralmente o comportamento upstream existente, incluindo enriquecimento de descrições, gêneros, tags e relações/alternativas por provedores como AniList/MangaBaka. Não remover, desativar, bloquear, substituir ou refatorar integrações, dependências, dados ou chamadas já existentes. Tratar como comportamento herdado congelado para não regressão.


## Auditoria documental integral

- A documentação central está em Moku-Next, branch `work/windows-desktop`.
- Os 50 Markdown do repositório antigo foram espelhados; o novo prompt global eleva a contagem a 51. Os 16 assets de documentação também foram confirmados.
- O índice contém 52 links internos verificados, sem destinos ausentes.
- O prompt de continuidade é global e determina o lote atual dinamicamente; não fixa Lote 1.


- Moku Desktop Validation run 53140286571 e Windows Rust Validation run 53140286585 passaram no HEAD documental 80f917ac8d1a2a80bbceafd43ae07d312a56ab82. As mudanças posteriores de compatibilidade do seletor global aguardam uma nova rodada no HEAD final.


- O primeiro Setup falhou e não gerou artefato elegível. A nova arquitetura de validação ainda aguarda execução no SHA final; sem Setup até todos os gates passarem.


- Tentativa Setup 53151850065: Go build passou; vet falhou somente no fixture por endereço de constante. Corrigido em Tsunagu 0efb392aed4aee53a69014d6be85f557c45197e6; testes/cross-compilações ainda não executados nesse SHA. Nova rodada obrigatória.


- Setup run 53152878922: Moku frontend/Rust success; Go build/vet success; `go test ./...` falhou em 2 asserções do novo fixture porque `Food` é canonizado pelo vocabulário para `Cooking`. Corrigido em Tsunagu 4f93a99f7e51e4d6aee64c37bf2f04bdbd06e25e; cross-compilações ainda não executadas. Nova rodada obrigatória.


- Setup run 53153778883: frontend/Rust/Go build/vet passed; `go test ./...` falhou somente no teste de segunda reinstalação. Causa: trigger legacy exigia package_name vazio após primeira associação. Migration 0047 corrigiu o fallback por Source ID único quando package name mudou; Moku Setup deve validar Tsunagu HEAD 1eb56ae6af658783da1b79688c1c25fe585d59a1 antes de qualquer artefato.


- Setup run 53154663060: Linux Go build/vet/test + seis cross-compilações, Moku frontend/Rust e backend Windows passaram; Gradle falhou apenas em UriTest (literal POSIX) e TextLayoutTest (comparação AWT sem tolerância). Tsunagu 2d063658 corrigiu ambas as expectativas sem pular testes; nova execução Setup obrigatória.


## Atualização de prontidão — Setup 53204317968

- Moku Desktop Validation `53204318397` e Windows Rust Validation `53204317964` passaram no commit `6f4cac3c9f50454b026573a61642b4d6adc0b79b`.
- O gate Linux/Nix do Setup `53204317968` passou em `go build ./...`, `go vet ./...` e `go test ./...`; as seis cross-compilações estavam em andamento na última consulta.
- O Setup ainda não está elegível: Windows/Gradle, jlink, Tauri/NSIS, manifesto/checksum e upload ainda não foram confirmados. Nenhum artefato foi entregue.
- Tsunagu HEAD antes da execução: `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`, incluindo normalização do URI de arquivo Windows, teste de limites reais de desenho e diagnóstico completo do Gradle.
- Estado do Lote 1 permanece **EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA**. Comparação com backup Suwayomi real e aceite manual continuam pendentes.


## Atualização de prontidão — commits 868ff280 / 3c2dd670

- Moku HEAD `868ff280d0a1b1aa5a1941d04f46eed79bcbb223`: Desktop Validation run `53206568937` success; Windows Rust Validation run `53206568931` ainda em execução na última verificação. A fonte GraphQL `lang` agora é preservada pelo adapter e exibida na ficha, no leitor de mangá, no leitor de novels e nas versões alternativas de capítulo. Helper tem seis casos de teste.
- Tsunagu HEAD `3c2dd670e7a2f891cf3194d4a897a6491212235e`: cada título importado tem transação própria; falhas de um item são reportadas sem rollback de vizinhos. Teste de falha simulada inserido. A suíte Go no SHA exato ainda aguarda nova execução integrada.
- O Setup run `53206568956` começou no Moku HEAD `868ff280`, mas antes de `3c2dd670`; não usar como validação do importador isolado. Na última consulta, Go build/vet passaram e Go tests estavam em execução. Sem artefato.
- **Prévia pré-importação:** implementada em Tsunagu `bf59c41` e conectada à UI Moku `ba06ded`; exibe classificação individual e agregados antes da confirmação. Ainda depende de CI Go no SHA exato, testes de equivalência preview/import e teste integrado do usuário.
- Comparação com backup Suwayomi real e review manual permanecem pendentes. Estado geral não é elegível para Setup nem aceite.


## Atualização de prontidão — DOC-2027-01-01-020

- Moku HEAD `ba06dedcbf1c0171e1354892c96389414134120c`: Desktop Validation `53208087065` e Windows Rust Validation `53208087041` passaram. A UI .tachibk chama prévia read-only antes de permitir confirmação; rótulos usam o catálogo i18n.
- Tsunagu HEAD `bf59c4111009bf2bf71ded22ef2ba5966e1202da`: endpoint/serviço de prévia, limites de arquivo e upload, limpeza de multipart, isolamento transacional por obra e política de skip para duplicatas/URLs vazias. A suite contém testes de read-only, falha isolada, cache de Source, entradas nil, duplicatas e proveniência ambígua.
- Setup run `53208087125` falhou em testes Go executados no Tsunagu `7a44eeb`, anterior ao HEAD atual. Build e vet passaram; testes revelaram uma contagem esperada incorreta e a expectativa de erro fatal incompatível com transações por obra. Corrigidos em Tsunagu `bf59c41`. Cross-compilações/Windows/Gradle/NSIS não executaram. Sem artefato.
- **Situação:** Lote 1 continua EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA. Nova rodada integrada no HEAD exato ainda obrigatória; comparação de backup real e review manual permanecem pendentes. Não entregar Setup antes de todos os gates.


## Atualização de prontidão — DOC-2027-01-01-021

- Moku HEAD `cecc3bd`: além da prévia e confirmação, operações concorrentes que alterariam/apagariam backup/DB/AppData estão bloqueadas enquanto a prévia está pendente.
- Tsunagu branch HEAD `f332219`, com correção de build no código `c5ee3b9`; aguardando validação.
- Integrated run `53209085452` comprovou que o job resolveu Tsunagu `c0dc379` e falhou na compilação Go por variável `err` fora de escopo. A correção está em `c5ee3b9`; nenhum teste Go/cross-compile/Windows/NSIS dessa rodada passou a ser considerado válido. Sem Setup.
- Moku Desktop `53209085365` e Rust `53209085337` passaram em `c6583a4`, mas antecedem o novo lock UI `cecc3bd`. Nova rodada obrigatória.
- Cover reuse: auditoria estática confirmou cache existente da Biblioteca reaproveitado por identidade exata da Source antes do carregamento da ficha; nenhum cache/preload novo foi adicionado. Teste visual manual pendente.
- **Status:** Lote 1 permanece EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA. Não entregar Setup nem avançar ao Lote 2 antes da CI atual e do review do usuário.


## Atualização de prontidão — DOC-2027-01-02-022 (02/01/2027)

- Moku código validado: `4e95e591a107602e042feaace5aa8b1287bcf5df`; Tsunagu exato validado: `f332219eaee5ce0632db0f123bd339a5884b52b1`.
- Integrated Windows Setup run `53209540262`: Linux Go build/vet/test + seis cross-compilações e Windows backend/Gradle/jlink/Tauri/NSIS/manifest/checksum/upload passaram. Desktop `53209540332` e Rust Windows `53209540276` passaram.
- Artifact `18430680923`, Setup `Moku-Next-Test_0.17.0_x64-setup.exe`, 127,961,267 bytes. SHA-256 verificado localmente: `3e2c344e49de80f240b03f19efd8e596fc0467ded9e627a84e4bae9ee0aa5bff`. O ZIP do artifact tem digest `def79ab62df9f4377367ea4550af621650d1274b7a870dce899c215bcd44fde5`.
- NSIS produziu warnings não fatais 6040 sobre `choowHowToInstall` ausente; o build e a verificação do payload passaram.
- **Estado Lote 1: AGUARDANDO TESTE DO USUÁRIO.** Instalação/execução no computador, fluxo de Source/reader, preview/cancel/confirm e round-trip de backup apenas em cópia descartável seguem pendentes. Não alterar backup original/perfil normal; não avançar ao Lote 2.


## Requisito confirmado — seleção central de idiomas nas extensões (02/01/2027)

- O usuário confirmou que deseja uma opção na aba Extensions em que possa selecionar múltiplos idiomas (por exemplo, PT-BR e EN) e aplicar automaticamente essa seleção às configurações de idioma de todas as extensões/Sources que ofereçam controles nativos compatíveis com múltiplos valores.
- A configuração não pode ser confundida com fallback/filtro global: não restringe Language=ALL, não oculta variantes e não troca a Source escolhida. Controles single-select, ausentes ou incompatíveis não recebem parâmetros inventados nem são sobrescritos.
- Requisito registrado na lista mestra como item 6 e alocado ao Lote 3 junto do item 9. Não está no Setup entregue; o Lote 1 permanece aguardando teste/aceite do usuário.


## Decisão de produto — variantes de scan do capítulo (02/01/2027)

A definição oficial está em [ADR-0002](docs/adr/0002-chapter-scan-variant-scope.md). Não usar documentos históricos ambíguos para propor agregação entre Sources. A lista de variantes de um capítulo pertence exclusivamente à extensão/Source que o usuário abriu. Nenhuma implementação deve buscar scans em outras extensões.


## Decisão/ajuste de variantes de scan — 02/01/2027

- Escopo oficial: [ADR-0002](docs/adr/0002-chapter-scan-variant-scope.md). Variantes são exclusivamente scans/edições dentro da mesma extensão/Source aberta; não agregar outras extensões ou Sources.
- A linha de variante não deve repetir Source/extensão/repositório. A exibição redundante foi removida pontualmente em Moku commits 8bf186d e 9eb9564; isso não altera o algoritmo de agrupamento nem completa a ordenação por idioma.
- O adapter atual solicita/carrega scanlator, mas não idioma individual por capítulo (CHAPTER_FIELDS não contém lang e o tipo frontend Chapter não o declara). O Lote 2 deve investigar a disponibilidade desse metadado no contrato da extensão/backend, sem inferência a partir de Source.lang quando a Source é ALL/Multi.
- A ordenação por grupos de idioma e a filtragem das variantes dentro da Source atual continuam requisitos pendentes de implementação e teste no Lote 2.
- Também é obrigatório comprovar que a lista entregue ao groupVersions está restrita à Source selecionada: hoje a chave de agrupamento não inclui Source ID e o tipo Chapter não a expõe. Essa ausência não prova falha funcional; é uma verificação de escopo a concluir antes de qualquer refatoração.


## DOC-2027-01-02-024 — Estado atual

- Lote 1.5 — CORREÇÕES NECESSÁRIAS; Lote 1 não aceito; Lote 2 bloqueado.
- Fix app-specific Tsunagu em Moku `af193b49a4bfad332a26427f6d50cb4a1f758624`; Desktop `53280665944` e Windows Rust `53280665943` success. Setup `53280665954` disparado pelo push antigo, sem release ID, não é entrega.
- Testar no Windows caminho real fora de `%APPDATA%\\Tsunagu`; não limpar esse diretório.
- Importação pessoal do backup Suwayomi adiada para início do Lote 2 depois do aceite; fixtures permitidas.
- `L1-v1.0.0` withdrawn; `L1-v1.0.1`/`0.17.1` planned; futura release inicial do lote 2 `L2-v1.0.0`.
- Feedback de Home 125%/Hero/descrição/ambiência/Recent Activity/labels de mês foi alocado ao Lote 7, sem antecipação.


## DOC-2027-01-02-025 — Auditoria de idioma e Sources adicionais

- A consulta do catálogo Moku inicia `langFilter=null`, que corresponde a “All” e não aplica filtro `lang`; o SQL Tsunagu filtra as entradas base de extensão e exclui package names com `#`.
- Uma extensão pode registrar Sources adicionais `package#sourceId`, uma por idioma que ela fornece. O backend as cria `enabled=false`; o usuário habilita cada Source pelo switch “browse language”; a listagem navegável contém apenas installed+enabled.
- Teste de backend `TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` comprova que inicialmente somente a Source principal é listada e que habilitar uma adicional faz ela aparecer.
- Preferências nativas de conteúdo por Source (incluindo extensões ALL), e idioma individual por scan, são outros conceitos. O campo de capítulo ainda não possui idioma.
- Relato do usuário “sem selecionar idioma as extensões não aparecem” ainda precisa ser localizado no fluxo exato: não corresponde ao estado inicial do filtro do catálogo, mas pode se referir ao toggle de Sources adicionais. Não alterar até reproduzir.

## DOC-2027-01-02-027 — Seleção da variante principal

- Filtro específico podia manter um grupo por conter PT-BR, mas `primary` continuava ALL/EN pela preferência legada; o card usa o package primário para abrir Biblioteca/Settings e executar mutações.
- Moku `a1acfe06fdedbddf6e16eeab324603204ea139ca`: filtro explícito escolhe `primary`, comparação usa `sameLang`, preferência antiga só atua em All.
- Testes novos em `extensionVariant.test.ts`. CI Desktop `53283148561` e Windows Rust `53283148585` ainda em execução na última checagem.
- Lote 1 continua em correções/revalidação. Nenhuma alteração de leitor, Sources adicionais, preferências internas ou capítulo foi feita.


## DOC-2027-01-02-028 — Resultados CI e descarte da build automática

- Desktop Validation `53283148561`: success; Windows Rust Validation `53283148585`: success, ambos no Moku código `a1acfe06fdedbddf6e16eeab324603204ea139ca`.
- Setup antigo `53280665954`: success, artifact `18458753842`, ZIP SHA-256 `1a12b3531616df72f990825683e9649e1a5b22bebd6cf8bb113bb99bad8f4884`, versão `0.17.0`, sem release ID. Registrar como build interna não distribuível; não entregar/testar.
- A próxima release elegível continua `L1-v1.0.1`/app `0.17.1` PLANNED, bloqueada até fechar Lote 1.5.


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


## DOC-2027-01-02-034 — Pipeline de Setup e isolamento de perfil (02/01/2027)

- Auditoria de `.github/workflows/windows-test-build.yml`: antes de compilar, `validate-release` exige `BUILD-RELEASE.json.status == ready`, release ID pedido exato, versão igual em `package.json`, `tauri.conf.json`, `Cargo.toml` e `Cargo.lock`, identidade fixa `Moku Next Test` / `io.github.MokuProject.Moku.Next.Test` e NSIS `currentUser`. O estado atual está `planned`, e os arquivos de versão ainda estão em `0.17.0` enquanto o próximo release reservado pede `0.17.1`; não fazer bump nem marcar ready antes dos gates.
- O job `validate-tsunagu` resolve com `git ls-remote` o HEAD exato de `mYagoSec/Tsunagu-Next:work/windows-desktop`, baixa esse SHA, executa Go build/vet/test e seis cross-compilações. O job Windows posterior faz checkout do mesmo SHA e o manifesto registra SHA e execução. Portanto o Setup integrado futuro não depende do pin upstream em `flake.lock`; esse flake ainda aponta para `moku-project/Tsunagu` para o dev shell genérico, mas o pipeline de Setup usa explicitamente o fork Next.
- O build usa `src-tauri/tauri.windows.test.conf.json`, com productName e identifier Test, e valida que a instalação permanece current-user. `backend.rs` resolve `app_data_dir()` do identifier do app (fallback para `app_config_dir()`), acrescenta `Tsunagu` e não usa o antigo fallback global `dirs::config_dir()/Tsunagu`. O log do backend inclui nome, identifier, versão e caminho efetivo; o comando `backend_data_dir` expõe o caminho para diagnóstico.
- Isso é evidência estática da configuração e do gate do instalador, não prova runtime Windows. Ainda é obrigatório instalar/testar em ambiente de teste e conferir o caminho real no log antes do aceite; nenhum diretório de AppData foi acessado nesta sessão.
- Moku Desktop Validation `53290151615` passou no HEAD `1a13fe2356af96e61c82aed4b54a4601c305e636`; Windows Rust Validation `53290151645` estava em execução no momento inicial do registro. Acompanhamento deve atualizar o estado final antes de declarar a CI completa.
- Tsunagu código `7fa4ab884e339a93de466ef2245fcf4f21e01854`; continuidade `099a273344e4d2dd8c5bb333dd8b35abd372571a`. Nenhum run/status independente foi exposto para o SHA Tsunagu; o teste de fallback cruzado EN/PT-BR continua não executado até a validação do pipeline integrado.


## DOC-2027-01-02-035 — Atualização de prontidão (02/01/2027)

- **Implementado/CI verde:** resolução de capítulo histórico por `chapterId + sourceId`; consulta de inventário somente da Source persistida; snapshot temporário sem fusão no inventário ativo; continuidade de Home/Recentes/Histórico com página; rótulo do leitor mangá/novel pela extensão/idioma exatos. Testes Moku passaram Desktop `53294216428` e Windows Rust `53294216405` no SHA `6ea7718c4445f9775263111ce2ddbeab363686e2`.
- **Backend integrado/CI verde:** Tsunagu SHA exato `099a273344e4d2dd8c5bb333dd8b35abd372571a`, validado pelo Moku workflow `53292870981`: Go build/vet/test, seis cross-compilações e Gradle Sandbox.
- **Ainda não aceito:** runtime Windows com perfil Moku Next Test isolado; Sources EN/PT-BR/ALL reais e toggle/filtro correto; reader E2E com duas Sources, páginas/imagens, progresso, bookmarks, avanço/retomada e offline/download local; modos Single/Double/Long Strip e regressões de scroll/page selection; capa imediata; .tachibk round-trip em DB descartável; smoke do Discord Rich Presence; aceite explícito do Lote 1.
- Release `L1-v1.0.1` permanece `planned`. Nenhum Setup, instalação, AppData, DB real ou backup pessoal foi alterado. Lote 2 continua bloqueado.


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
