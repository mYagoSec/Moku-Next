# Documentação central — Moku + Tsunagu

**Fonte única de verdade documental:** [mYagoSec/Moku-Next](https://github.com/mYagoSec/Moku-Next), branch `work/windows-desktop`. Backend: [mYagoSec/Tsunagu-Next](https://github.com/mYagoSec/Tsunagu-Next), branch `work/windows-desktop`. Os repositórios antigos em FujiKrieg são somente referências de leitura.

## Direção atual

A base da nova linhagem está escolhida e fixada: Moku v0.17.0 (6f758488e7a35f3d4c73833fbff3936e0e3f180b) + Tsunagu v0.10.0 (d96c6b3d7870b5c2ce3eb73903a866d5794f537c).

O trabalho será executado em lotes grandes. O Lote 1 reúne idioma/variantes e importação Suwayomi integral, mais o reuso imediato da capa na ficha/prévia. Não reconstruir recursos nativos equivalentes ou melhores. Comparar sempre qualidade e completude com as implementações aprovadas dos forks antigos: Popular Right Now e Pesquisa Global do upstream são inferiores; ambiência da Home requer verificação; Discord requer teste runtime. Os forks antigos são fonte ativa de funcionalidades superiores, código e testes.

## Prompt para iniciar uma nova conversa

- [Prompt curto de entrada](docs/START_HERE_CONTINUATION_PROMPT.md) — instrução simples; as regras completas permanecem nos documentos abaixo.

## Documentos centrais do produto

- [docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md](docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md) — lista mestra linear das 217 funcionalidades do produto. Nem todos os itens são trabalho novo: consultar a reconciliação da base.
- [docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md](docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md) — descrição funcional detalhada, contratos e limites.
- [docs/MOKU_017_BASELINE_RECONCILIATION.md](docs/MOKU_017_BASELINE_RECONCILIATION.md) — o que a base 0.17 já oferece, o que preservar e lacunas confirmadas.
- [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md) — roadmap atual com 11 lotes, prioridades, dependências, escopos e critérios de teste.
- [docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md) — avaliação manual do 0.17 feita pelo usuário.

## Leitura obrigatória para continuar

1. [CURRENT_HANDOFF.md](CURRENT_HANDOFF.md) — estado atual e próxima ação.
2. [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md) — ordem ativa por lote e checklist de entrega.
3. [docs/MOKU_017_BASELINE_RECONCILIATION.md](docs/MOKU_017_BASELINE_RECONCILIATION.md) — evita reconstruir recursos nativos.
4. [docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md](docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md) — escopo de produto, 217 itens.
5. [docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md](docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md) — contratos funcionais detalhados.
6. [docs/PROJECT_EXECUTION_PLAN.md](docs/PROJECT_EXECUTION_PLAN.md) — fonte de verdade dos estados e gates.
7. [PROJECT_READINESS_MATRIX.md](PROJECT_READINESS_MATRIX.md) — resumo dos estados.
8. [docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md](docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md) — prompt autossuficiente de retomada.
9. [docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md](docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md) — critérios de reconhecimento da base e aceite.
10. [docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md) — feedback manual original da base.
11. [docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md](docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md) — recursos dos forks antigos e evidências.
12. [docs/FORK_ROLLBACK_FEATURE_AUDIT.md](docs/FORK_ROLLBACK_FEATURE_AUDIT.md) — histórico/SHAs do próprio fork.
13. [docs/LOST_FEATURES_RECOVERY.md](docs/LOST_FEATURES_RECOVERY.md) — referência histórica para recursos próprios a recuperar.
14. [docs/FUTURE_FEATURES_BACKLOG.md](docs/FUTURE_FEATURES_BACKLOG.md) — referência histórica, somente após conferir o histórico.
15. [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) e [USER_FEEDBACK_AND_REMEDIATION_PLAN.md](USER_FEEDBACK_AND_REMEDIATION_PLAN.md) — contexto técnico e decisões.
16. [docs/EXECUTION_LOG.md](docs/EXECUTION_LOG.md) — histórico cronológico de decisões, SHAs, testes e artefatos.

## Responsabilidade dos documentos

| Documento | Responsabilidade |
|---|---|
| CURRENT_HANDOFF.md | Estado atual e próxima ação. |
| docs/MOKU_TSUNAGU_BATCH_ROADMAP.md | Escopo, prioridade, dependências, lotes e checklist de entrega. |
| docs/PROJECT_EXECUTION_PLAN.md | Estados oficiais, ciclo de trabalho e gates. |
| PROJECT_READINESS_MATRIX.md | Resumo do plano. |
| docs/MOKU_017_BASELINE_RECONCILIATION.md | Não regressão e deltas da base escolhida. |
| docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md | Escopo total do produto. |
| docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md | Descrição/contratos de comportamento. |
| docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md | Instruções autossuficientes de continuidade e registro. |
| docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md | Testes de base e critérios de aceite dos lotes. |
| docs/EXECUTION_LOG.md | Registro append-only da execução. |

## Referências históricas

- docs/CLEAN_REBUILD_MASTER_PLAN.md e docs/CLEAN_REBUILD_FEATURE_CATALOG.md: planejamento anterior, substituído pelo roteiro de lotes de 01/01/2027.
- docs/audits/: auditorias técnicas dos forks.
- docs/CHAT_HISTORY_REVIEW_2026-12-30.md: histórico e marcos do Test #28.
- docs/LOST_FEATURES_RECOVERY.md e docs/FUTURE_FEATURES_BACKLOG.md: pesquisa histórica, não uma ordem de execução atual.
- docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md e docs/UPSTREAM_017_STAGED_PORT_PLAN.md: histórico da linhagem antiga/port do leitor; não substituem a roadmap atual.

## Regra documental

Todo avanço funcional deve atualizar roadmap, plano, readiness, handoff e log. Se o escopo mudar, atualizar também a lista mestra, especificação, prompt e índice. Registrar fatos, hipóteses, escolhas, SHAs, testes, CI, artefato e aceite separadamente.


## Política de preservação de provedores de metadados (01/01/2027)

Não desenvolver recursos novos de AniList/MyAnimeList, mas preservar integralmente o comportamento upstream existente, incluindo enriquecimento de descrições, gêneros, tags e relações/alternativas por provedores como AniList/MangaBaka. Não remover, desativar, bloquear, substituir ou refatorar integrações, dependências, dados ou chamadas já existentes. Tratar como comportamento herdado congelado para não regressão.
