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
- O importador .tachibk já existe, mas a inspeção confirmou que pula obras cuja Source não está instalada; isso precisa ser corrigido no Lote 1.
- Não criar novo cache/preload de capas. Preservar o comportamento de capa da base e corrigir somente o reuso imediato no detalhe/prévia.
- Nenhuma implementação funcional dos lotes foi iniciada por esta atualização. Apenas documentação e planejamento foram alterados.

## Estado dos lotes

| Ordem | Lote | Prioridade | Estado |
|---|---|---|---|
| 1 | Idiomas/variantes + importação integral Suwayomi + capa imediata | P0 | PRONTO PARA INICIAR |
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
