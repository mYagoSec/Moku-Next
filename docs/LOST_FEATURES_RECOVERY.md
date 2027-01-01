# Funcionalidades perdidas no rollback — Moku + Tsunagu

**Definição correta:** funcionalidades implementadas em versões posteriores do nosso próprio fork e que desapareceram quando voltamos para uma versão anterior aprovada.

Isso **não** significa funcionalidades ausentes na base oficial. O upstream é uma comparação separada.

## Baseline e snapshot posterior

A referência técnica registrada para a versão aprovada é Moku Test #28:
- Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837`.
- Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`.

Heads posteriores disponíveis para começar a investigação:
- Moku `986db9536f0320a7607a74112d44a56511a82cec`.
- Tsunagu `296015172b9d55404c51c20244ed03c43e743aa2`.

O Setup exato do #28 e o snapshot final anterior ao rollback ainda precisam ser confirmados. Ver [FORK_ROLLBACK_FEATURE_AUDIT.md](FORK_ROLLBACK_FEATURE_AUDIT.md).

## O que conta como perda

Um item só será **PERDIDO NO ROLLBACK — COMPROVADO** quando:
1. foi implementado no próprio fork depois do baseline;
2. seu fluxo chegou a existir funcionalmente, e não apenas como arquivo/rascunho;
3. aparece no snapshot posterior;
4. está ausente no estado para o qual voltamos;
5. commits, diff e testes/Setup/feedback sustentam essa conclusão.

## Estados

- Preservada no baseline #28.
- Candidata a perdida no rollback.
- Perdida no rollback — comprovada.
- Parcial / não aceita.
- Mudança interna (correção, refatoração, teste ou infraestrutura).
- Não encontrada / precisa de investigação.

## Grupos já identificados para investigação

- Home: Hero, highlights, ambiência, Activity, Heatmap e detalhes.
- Busca e Popular: sessões, snapshots, shuffle, diversidade, paginação e retorno ao estado anterior.
- Extensions: catálogo, configurações, health, acervo por Source/variante e migração.
- Idiomas: PT-BR/EN/ALL, identidade de variantes e origem exibida no leitor.
- Biblioteca: pastas, abas, filtros, ordenação, capas, cache, diagnósticos e scroll.
- Ficha/capítulos: múltiplas Sources, alternativas, lacunas, atualização e progresso por variante.
- Leitor: modos, seek, Long Strip, transições, presets, zoom e retomada.
- Backup/Tsunagu: .mokubackup, .mokuext, snapshots, importação, identidade e Sync.
- Operação: downloads, automação, fontes locais, FlareSolverr, tracking, Discord e diagnósticos.

Essa lista é preliminar; cada grupo deve virar itens individuais no inventário com evidências.

## Matriz a preencher

| ID | Funcionalidade | Estado no baseline | Primeiro commit posterior | Estado no snapshot avançado | Estado após rollback | Teste/Setup/aceite | Classificação | Decisão |
|---|---|---|---|---|---|---|---|---|
| ROL-0001 | Uma funcionalidade por linha | A verificar | SHA | A verificar | A verificar | Evidências | Candidata/comprovada/parcial/interna | Recuperar/preservar/descartar |

**Não** comparar esta matriz com a base oficial para decidir se um recurso foi perdido. Comparar os próprios estados históricos do Moku e do Tsunagu.

O inventário canônico é [CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md](CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md). A auditoria só fecha após reconciliar todos os itens com commits, árvores, testes e histórico.


## Regra de preservação de provedores herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sincronização de status, score ou estatísticas externas para AniList/MyAnimeList. Preservar sem alteração tudo o que já vier do upstream, incluindo integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. É comportamento herdado congelado para não regressão, não um objetivo de desenvolvimento.
