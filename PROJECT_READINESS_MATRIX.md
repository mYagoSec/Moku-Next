# Matriz de prontidão — Moku + Tsunagu

**Snapshot:** 01/01/2027  
**Fonte de verdade:** [docs/PROJECT_EXECUTION_PLAN.md](docs/PROJECT_EXECUTION_PLAN.md) e [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md).

## Estado geral

- Base de código escolhida: Moku upstream 0.17.0 — 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Base de backend escolhida: Tsunagu upstream 0.10.0 — d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Reconciliação inicial da base nativa concluída documentalmente, mas a classificação passa a exigir comparação de qualidade com os forks antigos. A mera existência no upstream não comprova equivalência.
- Popular Right Now e Pesquisa Global do 0.17 são inferiores às implementações próprias aprovadas; recuperação prevista no Lote 5.
- Ambiência da Home: equivalência com os modos aprovados ainda não verificada; comparar no Lote 7.
- Discord Rich Presence está no código, porém runtime/ciclo de reconexão ainda precisa ser testado.
- O importador .tachibk do baseline 0.10 pulava obras cuja Source não estava instalada. A branch ativa agora preserva essas entradas como MediaSource com Source ID legado; Source IDs ambíguos não são associados automaticamente.
- Moku: ALL não deduplica variantes por nome; PT-BR/EN filtram códigos normalizados; navegação explícita respeita a Source alvo. O seletor global de Source language foi removido; preferredExtensionLang permanece apenas como campo legado inerte. A capa da Biblioteca é reaproveitada na ficha por identidade exata, sem cache/preload novo.
- No HEAD Moku 555dfb8dda378d1b2ab397d901a3636c73c12006, Desktop Validation run 53141034819 e Windows Rust Validation run 53141035059 passaram. Setup run 53141034804 falhou no `go test ./...` executado no Windows: uma asserção nova de data e dois testes preexistentes dependentes de POSIX. `go build ./...` e `go vet ./...` já tinham passado.
- Tsunagu branch HEAD b246054163493aa7382ea57ebf04ae83a5192a1d contém a implementação source-aware (import/export) de ea229080587964e9a968d66510c597fc638ed37e. Moku Setup run 53150971603 fixou o SHA 4e7f7436ad3376e618152724eb640f8e8ad82a9c (código igual, commit documental); o job Ubuntu/Nix está validando Go build/vet/test + seis cross-compilações antes do Windows. Não declarar run remoto Tsunagu como success.
- Exportador .tachibk agora preserva Source ID legado e DateFetch; LastPageRead e BackupHistory já eram exportados. Teste de round-trip fixture incluído. Comparação com um backup Suwayomi real ainda pendente.
- A validação atual exige o job Ubuntu/Nix do Setup 53150971603 no Tsunagu 4e7f7436ad3376e618152724eb640f8e8ad82a9c, cujo código contém o source-aware round-trip; gates ainda não terminaram.
- Nenhum Setup elegível entregue; nenhum banco real, AppData, instalação normal ou backup original foi alterado.

## Estado dos lotes

| Ordem | Lote | Prioridade | Estado |
|---|---|---|---|
| 1 | Idiomas/variantes + importação integral Suwayomi + capa imediata | P0 | EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA |
| 2 | Ficha, Sources associadas, capítulos e progresso | P1 | PLANEJADO |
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
