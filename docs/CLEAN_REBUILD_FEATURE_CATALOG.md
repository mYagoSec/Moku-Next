> **DOCUMENTO HISTÓRICO/SUPERADO:** preservado para rastreabilidade. Não use como roteiro de execução atual. A fonte atual é `DOCUMENTATION_INDEX.md`, `CURRENT_HANDOFF.md` e `docs/MOKU_TSUNAGU_BATCH_ROADMAP.md`.

# Catálogo priorizado — reconstrução limpa Moku + Tsunagu

> **CATÁLOGO HISTÓRICO / SUPERSEDEDIDO EM 01/01/2027.** Não use a antiga ordem de auditoria → idiomas → backup → reconstrução/futuro como plano ativo. A base Moku 0.17/Tsunagu 0.10 foi escolhida. A lista mestra do produto está em [USER_APPROVED_COMPLETE_FEATURE_LIST.md](USER_APPROVED_COMPLETE_FEATURE_LIST.md); a reconciliação do que já existe está em [MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md); a execução atual está em [MOKU_TSUNAGU_BATCH_ROADMAP.md](MOKU_TSUNAGU_BATCH_ROADMAP.md). Este arquivo permanece somente como referência histórica das análises anteriores.


**Revisado:** 01/01/2027  
**Objetivo:** separar o que foi preservado no baseline, o que se perdeu no rollback do nosso próprio fork e o que nunca foi implementado. A base de código inicial da nova linhagem permanece pendente de confirmação.

## Ordem obrigatória

| Ordem | Frente | Resultado esperado |
|---|---|---|
| 0 | Auditoria histórica e definição da base | Confirmar baseline #28, snapshot posterior, perdas do rollback e funcionalidades futuras; resolver separadamente qual código será a base da nova linhagem. |
| 1 | Idiomas e Extensions | PT-BR, EN, ALL, identidade de Source/variante e pequenos aprimoramentos restantes. |
| 2 | Backup e Suwayomi | Importação completa do .tachibk e validação de .mokubackup, .mokuext e snapshots. |
| 3 | Funcionalidades próprias | Recuperar os recursos aprovados que se perderam no rollback, por dependência, sem perder os que já estavam no baseline. |
| 4 | Futuro | Somente recursos nunca implementados em nenhuma versão histórica, após aprovação. |

O ciclo de implementação e testes está em [PROJECT_EXECUTION_PLAN.md](PROJECT_EXECUTION_PLAN.md).

## Inventário detalhado

[CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md](CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md) é a descrição item a item. Ainda precisa receber classificação cronológica individual.

## Significado das categorias

- **Preservada:** já existia no baseline aprovado do nosso próprio fork.
- **Perdida no rollback:** foi implementada em versão posterior do nosso fork e desapareceu ao voltar para o baseline.
- **Parcial/não aceita:** foi iniciada, mas não chegou a existir como fluxo integrado aceito.
- **Futura:** nunca foi implementada em qualquer versão histórica do fork.
- **Nativa da base de partida:** já existe na base de código escolhida para nova linhagem; classificação independente.

A ausência de um recurso na base oficial não significa que ele foi perdido no rollback. A presença na base oficial também não apaga o fato histórico de que o fork o implementou antes.

## Base inicial da nova linhagem

Os documentos anteriores propuseram Moku 0.17.0/Tsunagu 0.10.0, mas a explicação posterior do usuário menciona usar o baseline aprovado do próprio fork como base. Confirmar a escolha antes de criar repositórios ou implementar. Não confundir base de comparação do rollback com base de implementação.

## Auditoria do rollback

Veja [FORK_ROLLBACK_FEATURE_AUDIT.md](FORK_ROLLBACK_FEATURE_AUDIT.md) e [LOST_FEATURES_RECOVERY.md](LOST_FEATURES_RECOVERY.md).

O histórico registra Moku Test #28 como baseline: Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837`, Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`. Os heads históricos posteriores consultados são Moku `986db9536f0320a7607a74112d44a56511a82cec` e Tsunagu `296015172b9d55404c51c20244ed03c43e743aa2`. Compare estrutural encontrou 910/820 commits posteriores e 193/167 paths alterados; isso ainda não é inventário de perdas.

## Funcionalidades futuras

O backlog [FUTURE_FEATURES_BACKLOG.md](FUTURE_FEATURES_BACKLOG.md) precisa conter apenas recursos nunca implementados nos forks. Itens implementados em versões posteriores e perdidos ao voltar devem ser transferidos para recuperação de rollback.

## Comparação da base de código de partida

A checagem da base escolhida serve para identificar o que já existe nativamente e evitar reconstrução desnecessária. Ela é separada da auditoria de rollback. A base de código inicial da nova linhagem deve ser confirmada antes da criação dos novos repositórios ou implementação.
