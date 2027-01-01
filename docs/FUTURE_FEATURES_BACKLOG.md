# Funcionalidades futuras — Moku + Tsunagu

**Definição:** funcionalidades desejadas que ainda não foram implementadas em nenhuma versão histórica dos nossos forks.

Se um recurso foi implementado depois do baseline aprovado e desapareceu após o rollback, ele pertence a [LOST_FEATURES_RECOVERY.md](LOST_FEATURES_RECOVERY.md), não a este backlog.

## Regra de confirmação

Antes de chamar algo de futuro:
1. Pesquisar os feedbacks, documentos, issues, PRs e planejamentos.
2. Pesquisar o histórico completo de commits do Moku e Tsunagu.
3. Verificar se existiu código funcional, integração, teste, Setup ou aceite.
4. Se existiu depois do baseline, encaminhar para auditoria de rollback.
5. Se nunca existiu funcionalmente, registrar como futuro.
6. Separar pedido aprovado de ideia ocasional.

## Candidatos ainda não reconciliados

Os itens abaixo aparecem em notas anteriores, mas precisam ser cruzados com o histórico antes de serem chamados de futuros confirmados:

| ID provisório | Ideia | Situação |
|---|---|---|
| FUT-CAND-01 | Tradução opcional de capítulos, preservando o original e permitindo alternar/comparar | Pesquisar histórico/protótipos. |
| FUT-CAND-02 | Upscale local de páginas por obra, mantendo original e derivado | Pesquisar histórico/provas de conceito. |
| FUT-CAND-03 | Integração local com ferramenta de upscale | Pesquisar histórico e decisões. |
| FUT-CAND-04 | Preparação/pré-carregamento de capítulos em segundo plano | Verificar se existiu protótipo. |
| FUT-CAND-05 | Cache de páginas em disco | Verificar se já foi implementado. |
| FUT-CAND-06 | Melhorias na prévia flutuante | Separar o que já existe da melhoria desejada. |
| FUT-CAND-07 | Novos formatos de Recent Activity | Verificar feedbacks e implementações posteriores. |
| FUT-CAND-08 | Melhorias adicionais de navegação/scroll da Biblioteca | Pode já ter sido implementado após o baseline; pesquisar antes. |
| FUT-CAND-09 | Notificações nativas do Windows | Distinguir avisos internos de notificações do sistema. |
| FUT-CAND-10 | Outros provedores de tracking | Conferir os provedores já presentes em qualquer versão. |
| FUT-CAND-11 | Refinamentos de menus de contexto | Distinguir ações existentes de novas melhorias. |

## Candidatos técnicos de auditoria

Não são requisitos aprovados automaticamente:
- extensionListUrl/listas externas de repositório.
- Aviso quando extensão sai do índice.
- Identificador numérico versionCode.
- Verificação de assinatura de artefatos.
- Renovação de URL de capa expirada.
- Idiomas genéricos pt e pt-PT além de PT-BR.
- Tradução integral da interface, caso ainda não esteja coberta pela base escolhida.
- Consulta leve de Sources na prévia.
- Outros provedores de tracking.

## Regra

Não iniciar este backlog antes das prioridades essenciais. Cada item confirmado como futuro precisa de aprovação, escopo, dependências, custo/risco e critérios de teste. Estar documentado não autoriza implementação automática.


## Regra de preservação de provedores herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sincronização de status, score ou estatísticas externas para AniList/MyAnimeList. Preservar sem alteração tudo o que já vier do upstream, incluindo integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. É comportamento herdado congelado para não regressão, não um objetivo de desenvolvimento.
