# Documentação central — Moku + Tsunagu

**Fonte única de verdade documental:** [mYagoSec/Moku-Next](https://github.com/mYagoSec/Moku-Next), branch `work/windows-desktop`. Backend: [mYagoSec/Tsunagu-Next](https://github.com/mYagoSec/Tsunagu-Next), branch `work/windows-desktop`. Os repositórios antigos em FujiKrieg são somente referências de leitura.

## Direção atual

A base da nova linhagem está escolhida e fixada: Moku v0.17.0 (6f758488e7a35f3d4c73833fbff3936e0e3f180b) + Tsunagu v0.10.0 (d96c6b3d7870b5c2ce3eb73903a866d5794f537c).

O trabalho será executado em lotes grandes. O Lote 1 reúne identidade/filtros de idioma por Source e importação Suwayomi integral, mais o reuso imediato da capa na ficha/prévia. A seleção central de idiomas da aba Extensions, que propaga vários idiomas para configurações nativas compatíveis, está planejada para o Lote 3 e não altera ALL nem faz fallback global.

## Prompt para iniciar uma nova conversa

- [Prompt curto de entrada](docs/START_HERE_CONTINUATION_PROMPT.md) — instrução simples; as regras completas permanecem nos documentos abaixo.

## Documentos centrais do produto

- [docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md](docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md) — lista mestra linear das 217 funcionalidades do produto. Nem todos os itens são trabalho novo: consultar a reconciliação da base.
- [docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md](docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md) — descrição funcional detalhada, contratos e limites.
- [docs/MOKU_017_BASELINE_RECONCILIATION.md](docs/MOKU_017_BASELINE_RECONCILIATION.md) — o que a base 0.17 já oferece, o que preservar e lacunas confirmadas.
- [docs/MOKU_TSUNAGU_BATCH_ROADMAP.md](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md) — roadmap atual com 11 lotes, prioridades, dependências, escopos e critérios de teste.
- [docs/BUILD_VERSIONING_POLICY.md](docs/BUILD_VERSIONING_POLICY.md) e [BUILD-RELEASE.json](BUILD-RELEASE.json) — política obrigatória e reserva/status da release antes de qualquer Setup.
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
17. [docs/BUILD_VERSIONING_POLICY.md](docs/BUILD_VERSIONING_POLICY.md) e [BUILD-RELEASE.json](BUILD-RELEASE.json) — obrigatórios antes de versionar, construir ou identificar Setup.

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
| docs/BUILD_VERSIONING_POLICY.md + BUILD-RELEASE.json | Versionamento humano/técnico, gates e histórico de releases. |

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


## Documentos técnicos complementares — consultar conforme o lote

Estes documentos também fazem parte da documentação do projeto. Não substituem a roadmap, a especificação nem o handoff; complementam a investigação e os testes.

- [Plano de portabilidade de extensões e Sources multilíngues](docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md) — identidade de Source, coexistência, idioma e compatibilidade de extensões.
- [ADR: identidade de extensão por repositório](docs/adr/0001-repository-scoped-extension-identity.md) — decisão arquitetural de identidade composta para extensões/repositórios.
- [ADR-0002: variantes de scan dentro da Source selecionada](docs/adr/0002-chapter-scan-variant-scope.md) — delimita as variantes de capítulo ao site/extensão/Source aberta; proíbe agregação entre Sources.
- [Revisão da integração upstream 0.17](docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md) — pesquisa técnica da integração seletiva.
- [Plano de portagem em etapas do upstream 0.17](docs/UPSTREAM_017_STAGED_PORT_PLAN.md) — histórico técnico; usar apenas onde não conflitar com a roadmap atual.
- [Diagnósticos do Moku Test](docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md) — medições, falhas e observações dos testes antigos.
- [Regressões de navegação do leitor](docs/READER_NAVIGATION_REGRESSION_2026-12-30.md) — cenários de regressão e investigação.
- [Continuidade de confiabilidade do leitor](docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md) — histórico e requisitos de confiabilidade.
- [Política de versionamento/build](docs/BUILD_VERSIONING_POLICY.md) — releases por lote, atualização da mesma instalação, manifesto e checksum.
- [Reserva/status de release atual](BUILD-RELEASE.json) — o workflow consulta o estado `ready` antes de criar Setup.
- [Revisão do histórico de conversas](docs/CHAT_HISTORY_REVIEW_2026-12-30.md) — contexto e decisões extraídas das conversas.
- [Documento de tradução](docs/TRANSLATING.md) — orientação técnica existente.
- [Prompts antigos de continuidade](docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md) — somente referência; este índice e o prompt global atual prevalecem.

## Auditorias técnicas de referência

As auditorias originais do Suwayomi e da arquitetura Moku/Tsunagu foram preservadas. Consultar principalmente ao trabalhar em importação, migração, armazenamento, fontes e identidade.

- [Auditoria completa de arquitetura do Suwayomi](docs/audits/1%20SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md)
- [Auditoria completa da arquitetura Moku + Tsunagu](docs/audits/2%20MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md)
- [Correlação arquitetural Suwayomi/Moku/Tsunagu](docs/audits/3%20SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md)

## Documentos históricos e arquivados

Os arquivos abaixo foram mantidos para rastreabilidade e consulta de decisões antigas. **Não são instruções atuais e não podem sobrepor** os documentos ativos, a roadmap, o handoff ou este prompt global.

- [Inventário antigo de funcionalidades](docs/CLEAN_REBUILD_FEATURE_CATALOG.md) — superado.
- [Plano antigo de reconstrução](docs/CLEAN_REBUILD_MASTER_PLAN.md) — superado.
- [Contexto de projeto arquivado em 20/12/2026](PROJECT_CONTEXT_ARCHIVE_2026-12-20.md).
- [Feedback/remediação arquivado em 20/12/2026](USER_FEEDBACK_AND_REMEDIATION_ARCHIVE_2026-12-20.md).
- [Arquivo de decisões anteriores](docs/archive/2026-12-31/ADR_0001_TSUNAGU_VARIANT_PRE_CLEANUP.md).
- [Exportação de conversa preservada](docs/archive/2026-12-31/CHAT_EXPORT_CONVERSA_1.md).
- [Prompts de continuidade pré-limpeza](docs/archive/2026-12-31/CONTINUITY_PROMPTS_PRE_CLEANUP.md).
- [Handoff antigo da linha 0.17.3](docs/archive/2026-12-31/CURRENT_HANDOFF_OLD_0173_PRE_CLEAN_REBUILD.md).
- [Handoff anterior à limpeza](docs/archive/2026-12-31/CURRENT_HANDOFF_PRE_CLEANUP.md).
- [Prompt mestre pré-limpeza](docs/archive/2026-12-31/MASTER_CONTINUITY_PROMPT_PRE_CLEANUP.md).
- [Diagnósticos antigos do Moku Test](docs/archive/2026-12-31/MOKU_TEST_DIAGNOSTICS_2026-12-21.md).
- [Contexto pré-limpeza](docs/archive/2026-12-31/PROJECT_CONTEXT_PRE_CLEANUP.md).
- [Readiness antigo da linha 0.17.3](docs/archive/2026-12-31/PROJECT_READINESS_MATRIX_OLD_0173_PRE_CLEAN_REBUILD.md).
- [Readiness pré-limpeza](docs/archive/2026-12-31/PROJECT_READINESS_MATRIX_PRE_CLEANUP.md).
- [Feedback/remediação pré-limpeza](docs/archive/2026-12-31/USER_FEEDBACK_AND_REMEDIATION_PLAN_PRE_CLEANUP.md).

## Integridade do acervo documental

Na migração para Moku-Next foi comparada a árvore de arquivos Markdown do repositório antigo transferido com a nova branch `work/windows-desktop`. Os documentos de arquitetura, produto, roadmap, auditoria, diagnóstico, continuidade e arquivos históricos foram copiados preservando caminhos e nomes. Os dois planos de reconstrução antigos foram copiados com aviso explícito de que estão superados. As imagens de documentação e screenshots que já acompanhavam o fork também permanecem na árvore do novo Moku-Next.

A documentação central permanece em um único lugar — Moku-Next — para evitar duas cópias que possam divergir. O arquivo `PROJECT_CONTINUITY.md` de Tsunagu-Next aponta para este índice e para o repositório de backend; não manter duplicatas da documentação central no backend.
