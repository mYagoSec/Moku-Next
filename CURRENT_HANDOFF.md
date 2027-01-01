# Moku + Tsunagu — handoff atual

**Atualizado:** 01/01/2027  
**Estado:** novos forks e branches verificados; documentação migrada; Lote 1 liberado para início.

## Base fixa

- Moku upstream 0.17.0: 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Tsunagu upstream 0.10.0: d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Branch ativa: `work/windows-desktop` nos dois novos repositórios.
- Nenhum código funcional do Lote 1 foi alterado e nenhum Setup foi gerado nesta preparação. Os branches de trabalho e a documentação já estão preparados.

Os repositórios antigos foram transferidos para FujiKrieg/Moku e FujiKrieg/Tsunagu. São referências de leitura apenas; nunca fazer push/commit/workflow neles. Suas implementações continuam sendo referência obrigatória e podem ser superiores ao upstream.

## Decisões recentes do usuário

1. Primeira prioridade: inglês e PT-BR como idiomas de primeira classe, com identidade da variante preservada de pesquisa até leitura/progresso.
2. Primeira prioridade: importação Suwayomi completa, sem descartar obras porque a Source não está instalada e preservando metadados, pastas, capítulos, lido/não lido, bookmarks, página e histórico disponíveis.
3. Esses dois fundamentos compõem juntos o Lote 1.
4. Sobre capas: não criar cache persistente, CoverWarmup, workers ou pré-carga adicional. A única melhoria desejada é reutilizar imediatamente a capa já disponível ao abrir página da obra ou prévia flutuante.
5. Não entregar uma build/teste por pequena funcionalidade. Cada lote será uma entrega consolidada com checklist abrangente; corrigir defeitos do mesmo lote antes de avançar.
6. Não desenvolver novas funções AniList/MAL; preservar integralmente enriquecimentos e integrações herdados (descrições, gêneros, tags, relações/alternativas e provedores como AniList/MangaBaka). Não remover/desativar/refatorar. Discord Rich Presence permanece e precisa de smoke test.
7. A comparação com o 0.17 deve considerar qualidade, opções e controle, não só existência. O Popular Right Now e a Pesquisa Global próprios dos forks antigos são superiores às versões simples do upstream e precisam ser recuperados no Lote 5.
8. Hero, descrição e atividade da Home nativos devem ser aproveitados; a ambiência precisa ser comparada explicitamente aos modos aprovados, sem presumir que o 0.17 já os tenha.
9. O Lote 2 foi delimitado como gestão/apresentação de ficha, múltiplas Sources, inventário de capítulos, gaps, filtros/ordenação e progresso operacional; não reimplementa o fundamento de identidade de idioma/Source do Lote 1. Associar Sources não pode fundir as entradas PT-BR/EN independentes da Biblioteca nem compartilhar progresso quando a variante exige estado separado.
10. No Lote 3, configurações são opções da extensão; credenciais são dados de autenticação por Source; coexistência é manter vários repositórios/extensões simultaneamente sem colisões de pacote/Source ID ou sobrescrita de configurações/associações.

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
| 1 | Idiomas/variantes + importação Suwayomi + capa imediata | PRONTO PARA INICIAR |
| 2–6 | Ficha/capítulos; extensões/repositórios/credenciais; Biblioteca; descoberta (inclui recuperação de Popular e Pesquisa Global próprios); migração | PLANEJADOS |
| 7–11 | Home; leitor/novels; Preparação/upscale; tradução; diagnósticos/portabilidade | PLANEJADOS |

## Próxima ação

Iniciar a auditoria precisa e o trabalho do Lote 1 nos novos forks, após conferir SHAs, branch e documentação. Não pedir nova aprovação de escopo já decidido; interromper apenas por bloqueio ou decisão indispensável. Se o usuário trouxer uma ideia nova, verificar se já existe e adicioná-la ao lote correto antes de decidir quando implementar.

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
