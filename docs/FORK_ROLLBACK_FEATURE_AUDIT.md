# Auditoria histórica do rollback — Moku + Tsunagu

**Estado:** marcos identificados; auditoria funcional completa ainda aberta.  
**Objetivo:** identificar recursos que existiram em versões posteriores do nosso próprio fork e desapareceram quando voltamos ao baseline aprovado.

## Baseline técnico registrado

O histórico de continuidade registra o Moku Test #28 como referência aprovada:
- Moku: `cf6d60f6fa3a2587f6b617ecace6433f65138837` — 21/12/2026.
- Tsunagu: `2b49df858754d14a38e9929ca5cd04e9eaa09d40` — 21/12/2026.

O histórico de revisão informa que o Setup exato associado ao #28 não foi identificado com segurança. Os SHAs são os marcos de código conhecidos; é necessário conferir o checkout/backup restaurado e continuar procurando o artefato exato.

## Snapshot posterior encontrado

Heads da branch antiga `work/windows-desktop` consultados:
- Moku: `986db9536f0320a7607a74112d44a56511a82cec` — 30/12/2026.
- Tsunagu: `296015172b9d55404c51c20244ed03c43e743aa2` — 30/12/2026.

Ainda é necessário confirmar se esses heads são o snapshot posterior correto ou se houve um build/commit posterior mais adequado como referência.

## Resultado estrutural do compare Git

| Projeto | Baseline | Snapshot posterior | Commits posteriores | Arquivos/caminhos alterados |
|---|---|---|---:|---:|
| Moku | `cf6d60f6fa3a2587f6b617ecace6433f65138837` | `986db9536f0320a7607a74112d44a56511a82cec` | 910 | 193 |
| Tsunagu | `2b49df858754d14a38e9929ca5cd04e9eaa09d40` | `296015172b9d55404c51c20244ed03c43e743aa2` | 820 | 167 |

Esses totais incluem código, testes, documentação, workflows, correções e refatorações. Não são quantidade de funcionalidades perdidas. A consulta comparativa retornou no máximo 250 commits; é necessário paginar o histórico completo.

## Grupos candidatos que aparecem nos diffs

Pistas para auditoria, não perdas já comprovadas:

**Moku:** Home/Activity/Heatmap/Highlights; busca e Popular com sessões e estado; biblioteca por Source/variante; health e configurações de extensões; identidade de idiomas; biblioteca, capas e virtualização; ficha/capítulos; leitor, seek, Long Strip, presets e retomada; preview e migração.

**Tsunagu:** backup portátil v3 e pacote separado de extensões; importação/restauração e snapshots; identidade por repositório, variantes, runtime ID e proveniência; Sync V2; aquecimento/invalidação de capas; histórico/métricas de Biblioteca; fontes locais, downloads, automação e lifecycle do sandbox.

Cada grupo precisa ser quebrado em funcionalidades individuais e comparado nos dois marcos.

## Tarefas da auditoria

| ID | Tarefa | Estado |
|---|---|---|
| ROL-AUD-01 | Confirmar que o estado restaurado corresponde aos SHAs do baseline | EM ANÁLISE |
| ROL-AUD-02 | Confirmar o snapshot posterior correto | EM ANÁLISE |
| ROL-AUD-03 | Percorrer e classificar todos os 910 commits do Moku | NÃO INICIADA |
| ROL-AUD-04 | Percorrer e classificar todos os 820 commits do Tsunagu | NÃO INICIADA |
| ROL-AUD-05 | Comparar árvores/código por funcionalidade, seguindo UI → estado → API → backend → banco | NÃO INICIADA |
| ROL-AUD-06 | Correlacionar commits com testes, CI, Setup e feedback manual | NÃO INICIADA |
| ROL-AUD-07 | Separar recursos preservados, perdidos no rollback, parciais e mudanças internas | NÃO INICIADA |
| ROL-AUD-08 | Identificar o que nunca foi implementado e atualizar o backlog futuro | NÃO INICIADA |

## Classificações obrigatórias

- **Preservada no baseline:** já existia na versão aprovada.
- **Perdida no rollback — comprovada:** foi implementada posteriormente, está presente no snapshot avançado e ausente no estado restaurado.
- **Candidata a perdida:** há indícios, mas falta comprovação funcional ou do estado após rollback.
- **Parcial/não aceita:** houve código ou protótipo, mas não chegou a funcionar de ponta a ponta ou ser aceito.
- **Mudança interna:** correção, refatoração, teste ou infraestrutura sem funcionalidade independente.
- **Futura/nunca implementada:** não existiu funcionalmente em nenhuma versão histórica do fork.

Não classificar uma ideia como futura antes de pesquisar todo o histórico. Não contar correções internas como funcionalidades perdidas.

## Critério de conclusão

Cada funcionalidade deve ter descrição, estado no baseline, primeiro commit posterior, estado no snapshot avançado, evidência de ausência após rollback, caminhos de código, testes/Setup/aceite e decisão de recuperar ou não.

A auditoria permanece aberta até percorrer o intervalo completo e reconciliar cada item. Não declare conclusão só pelo tamanho do diff ou pelos títulos dos commits.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.
