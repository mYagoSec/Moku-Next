# Matriz de prontidão do Moku + Tsunagu

**Snapshot:** 22/12/2026  
**Branches auditadas:** `work/windows-desktop` nos dois forks  
**Objetivo:** distinguir implementação, testes automatizados, validação integrada e trabalho ainda planejado. Esta matriz é um retrato do estado conhecido, não uma promessa de prazo nem um percentual artificial de conclusão.

## Resumo executivo

O projeto já possui uma base funcional ampla: UI desktop, backend, sandbox de extensões, biblioteca, leitor, busca, Popular, backups, sync, migração e várias otimizações recentes. Os commits mais recentes passaram pelos checks automatizados correspondentes.

Ainda **não considero o produto pronto para uso diário sem ressalvas**, porque a última rodada manual do usuário no Moku Test (#28) antecede várias mudanças feitas em 22/12. Os problemas de seek/seleção de capítulo e a confirmação do desempenho real da Biblioteca continuam sem validação na build atual. CI verde demonstra que o código compila e que os testes existentes passam; não demonstra, sozinho, que a experiência completa no Windows está correta.

A funcionalidade de múltiplos repositórios também precisa de trabalho estrutural: repositórios podem trazer extensões distintas, mas extensões com o mesmo `packageName` ainda disputam uma única identidade global. O segundo repositório pode ter entradas duplicadas ignoradas. A meta de bibliotecas independentes por repositório permanece aprovada, mas ainda não implementada.

## Como ler os estados

- **Implementado + CI:** código e testes automatizados registrados; ainda pode faltar validação no Windows.
- **Implementado parcialmente:** há uma parte funcional, mas não cobre todo o requisito.
- **Validação integrada pendente:** falta testar o conjunto na build atual, com Windows/WebView2 e perfil isolado.
- **Planejado / não implementado:** existe decisão ou escopo, mas não há funcionalidade concluída.
- **Bloqueador:** não declarar o fluxo pronto enquanto o critério de saída não for cumprido.

## Matriz por área

| Área | Estado conhecido em 22/12 | O que já existe | O que falta para considerar concluído |
|---|---|---|---|
| Aplicativo Windows / backend integrado | Validação integrada pendente | Moku/Tauri e Tsunagu embarcado; CI frontend e backend/sandbox verde nos heads auditados | Uma build isolada com os dois heads atuais; confirmar primeira inicialização, Ready, encerramento/reabertura e ausência de regressão |
| Biblioteca / SQLite / desempenho | Melhorias implementadas; bloqueador de validação | Agregação de contadores, menos campos/consultas na listagem, correções de ordenação e filtros, instrumentação sanitizada e benchmarks sintéticos | Medir no Moku Test atual em cache frio e quente; comparar primeira resposta, carga completa, hidratação, GraphQL, SQLite e CPU/RAM. Os benchmarks sintéticos não substituem esta medição |
| Leitor / seek e seleção de capítulo | **Bloqueador P0** | Proteções de clique/arraste, mapeamento explícito de slots Double, rejeição de alvo stale no Long Strip, buffer limitado e diagnóstico local sanitizado | Reproduzir e fechar os casos 20/33, 28 e 34/46; seleção 13/36; Single/Double, RTL, offset, zoom, clique/arraste e troca de capítulo. Corrigir com teste de regressão e confirmar visualmente no Windows |
| Leitor / Long Strip e nitidez | Parcial | Janela de fetch limitada e priorizada à frente; imagem só é publicada após decode; testes unitários | Validar ausência de flashes/áreas pretas, rolagem rápida, consumo de memória e nitidez real após zoom. A nitidez Single/Double continua uma frente separada |
| Busca Global | Implementado em grande parte; validação pendente | Resultados progressivos por fonte, limite de concorrência, prioridade global de capas, expansão independente dos trilhos, snapshots e navegação para a ficha | Testar muitas fontes, paginação, scroll, retorno à posição anterior, cache frio/quente e memória. Comparar o tempo até o primeiro resultado e a conclusão total com o baseline histórico |
| Popular / navegação de retorno | Implementado em grande parte; um sintoma sem causa confirmada | Snapshot por fonte, ordem estável, expansão/viewport progressivos e melhorias de preparação de cards | Confirmar retorno da ficha sem refetch/reset de scroll e investigar o caso “No chapters in local library” somente com reprodução/telemetria |
| Home / histórico / pastas | Implementado + CI; validação visual pendente | Recent Activity, heatmap, histórico diário clicável, menus de pasta e ordenação/mapeamento relacionados | Conferir layout real em ultrawide/125%, capa atual, proporções e sequência de ações de pasta na build atual |
| Fontes / FlareSolverr / capas | Parcial, com correções de segurança e lifecycle | Reutilização segura de serviço FlareSolverr existente, proteção do proxy de capas contra destinos internos, diagnósticos de origem e estado das fontes | Validar Managed e External sem encerrar processo alheio; testar fontes com Cloudflare, erros transitórios, capas locais e URLs antigas |
| Extensões de repositórios distintos | Parcial | Catálogo e sincronização de repositórios; fontes preservam nome da extensão mesmo após ela deixar de estar instalada | A identidade de extensões duplicadas precisa incluir o repositório em todas as camadas; persistir proveniência e permitir seleção explícita sem takeover ou descarte silencioso |
| Origem histórica da obra | Parcial / planejado | `media_sources` preserva nome da extensão e estado indisponível | Persistir identidade e snapshot do repositório; backfill apenas quando a relação atual for confiável. Para origem antiga já perdida, exibir “não registrada”, nunca adivinhar |
| Backup / importação / migração | Implementado em grande parte; fidelidade de campos pendente | Auditoria local reportada de 453/453 títulos; importação isolada com totais e capas confirmados; wrapper `.mokubackup` com manifesto, bytes de capa e hashes | Comparação campo a campo de histórico, posição, bookmarks, trackers e preferências; round-trip exportar/importar; manter testes somente em cópias isoladas |
| Download / armazenamento | Implementado + CI; uso integrado pendente | Guard de espaço livre no volume real de Downloads, suporte a diretório ainda não criado e testes de caminhos inválidos | Validar em Windows com Downloads e Media em volumes iguais/diferentes, espaço indisponível e fila normal. Não é o principal bloqueio de leitura |
| Sync entre instâncias | Funcionalidade presente; validação de ponta a ponta pendente | Pareamento, sync de biblioteca/progresso/pastas/histórico e identificação de extensões ausentes documentados | Testar duas instâncias isoladas, conflitos, offline/retorno, backup/restore e ausência de sobrescrita de progresso |
| Upscayl / preparação visual / tradução integrada | Roadmap, não requisito da primeira versão utilizável | Escopo e restrições registrados; integração local e preparação por obra planejadas | Provas técnicas isoladas, avaliação de qualidade/recursos/cache e privacidade. Não misturar com os bloqueios P0 |

## Prioridades para terminar com segurança

### P0 — fechar a experiência principal

1. Fechar a correção do leitor com evidência: seek, Chapter Picker e troca de capítulo.
2. Validar Biblioteca na build atual: primeira carga, repetição, hidratação, contenção SQLite e resposta progressiva.
3. Confirmar startup/Ready do backend e sandbox, inclusive a primeira inicialização após instalar a build.
4. Validar Busca Global, Popular e retorno à ficha com scroll/snapshot preservados.
5. Rodar testes reais de fontes, FlareSolverr e capas sem matar serviços externos nem aceitar URLs inseguras.
6. Verificar backup/importação com dados de teste e confirmar os campos críticos antes de recomendar uso diário.

### P1 — arquitetura multi-repositório (requisito aprovado)

A meta é que cada repositório seja uma biblioteca de extensões independente. A correção não pode se limitar à interface.

A auditoria encontrou identidade global por `packageName` em banco, variantes, fontes, mutações GraphQL, cache/artefatos, catálogo Moku e registry do sandbox. O backend preserva o proprietário atual e pode ignorar silenciosamente a mesma extensão publicada em outro índice. Portanto, não adicionar o segundo repositório como workaround antes de corrigir isso.

**Recomendação de implementação:** antes de criar migrations isoladas para guardar apenas o nome/URL do repositório, fechar um desenho único de identidade que cubra também a proveniência das obras. Isso evita duas mudanças de schema parcialmente sobrepostas.

Sequência de trabalho proposta:

1. **Desenho técnico / ADR:** definir identidade estável do repositório (index URL normalizada + ID interno), identidade composta da extensão (repositório + packageName) e identidade das variantes (repositório + packageName + sourceId). Separar a identidade interna do runtime do packageName declarado no APK.
2. **Persistência e compatibilidade:** migrations aditivas e migráveis a partir dos bancos existentes; snapshot da origem nas fontes da obra (ID, URL e nome de exibição); backfill somente quando a relação antiga ainda for verificável; metadado ausente permanece explicitamente desconhecido.
3. **API e operações:** endereçar instalação, atualização, remoção, seleção, listagem e sync pela identidade composta. Uma colisão não pode trocar o proprietário automaticamente.
4. **Sandbox e cache:** isolar registry, arquivos baixados, cache e IDs de runtime por identidade de repositório; verificar classloader/execução de dois artefatos que declaram o mesmo packageName.
5. **Moku UI:** mostrar repositório e extensão na fonte da obra mesmo quando removida/não instalada; permitir navegar/instalar/atualizar a entrada do repositório escolhido; não confundir duplicatas por idioma ou nome.
6. **Matriz de regressão:** dois repositórios com packageName/sourceId/externalId iguais, APKs idênticos e diferentes; extensões exclusivas em cada índice; instalação, atualização, remoção, busca, Popular, capítulos, leitura, backup, restore e Moku Sync.
7. **Migração real:** testar upgrade de bancos antigos em cópias, downgrade/rollback quando aplicável e idempotência. Nenhum dado original do usuário pode ser usado como laboratório.

A identidade multi-repositório é uma tarefa de porte **alto** e atravessa backend, banco, GraphQL, Moku e JVM. Não é uma alteração de um único bloco nem tem estimativa honesta em horas neste momento. É viável, mas requer desenho e testes de regressão completos. Extensões com packageName diferentes podem continuar sendo úteis em repositórios distintos; a limitação crítica é a colisão de identidade.

### P2 — melhorias complementares

Upscale com Upscayl, preparação de capítulos em background e tradução/redesenho integrado ficam depois da estabilidade do leitor e da biblioteca. São recursos opcionais que também podem aumentar uso de GPU, memória, disco e complexidade. Não devem atrasar a correção dos P0 nem entrar por padrão sem medição.

## Critérios de saída para um candidato de uso diário

- CI integral verde nos heads de Moku e Tsunagu que serão empacotados juntos.
- Primeira inicialização, readiness e encerramento estáveis no Windows.
- Biblioteca utilizável sem espera excessiva ou contenção recorrente; números frio/quente registrados.
- Seek e seleção do capítulo corretos nos casos de regressão, sem salto para outra página/capítulo.
- Busca, Popular, fontes, capas e retorno à navegação sem regressões críticas.
- Backup/importação testados em cópia, com integridade dos campos essenciais demonstrada.
- Perfil isolado, instalador Setup `.exe`; nunca usar a instalação normal nem os dados originais do Suwayomi como ambiente de teste.

A coexistência independente de repositórios é um critério adicional para declarar **a funcionalidade multi-repositório** pronta. O uso de um único repositório não deve ser confundido com suporte completo à separação multi-repositório.

## Estado GitHub no snapshot

- Moku: branch `work/windows-desktop`, head documental `18805563e5d4784e0c6d41fc447c890745faefd1`; CI `51199802020` concluído com sucesso (Svelte/TypeScript, traduções, unit tests e build de produção); nenhuma PR aberta.
- Tsunagu: branch `work/windows-desktop`, head `87cf222401fc20e3ec209cd43c97ad1ed14ab7c8`; CI de PR `51199822591` concluído com sucesso (backend build/vet/test, cross-compile e Gradle/sandbox; benchmark diagnóstico não aplicável nesse commit).
- Tsunagu PR #1 continua aberta como **draft**, base `main`, head `work/windows-desktop`; 642 commits, 146 arquivos alterados. É uma PR de validação/histórico e **não deve ser mesclada**.
- O último teste manual registrado foi Moku Test #28. As alterações posteriores ainda não passaram por uma nova rodada integrada do usuário.
- Nenhuma instalação/Setup foi gerada neste levantamento. Nenhum dado original do Suwayomi ou banco do usuário foi alterado.

## Regra de progresso

Não publicar percentual de conclusão até existir uma lista fechada e ponderada de requisitos com evidência de implementação e validação. A cada item, registrar separadamente: escopo, estado de código, testes automatizados, validação integrada, evidência e bloqueios. A proporção de tarefas concluídas não substitui a gravidade dos bloqueios restantes.


## ADR-0001 — decisão detalhada e gates antes da migration

A direção arquitetural completa está em `docs/adr/0001-repository-scoped-extension-identity.md`, idêntica nos dois forks. Decisões principais:

- `repository_key` = SHA-256 versionado da URL do índice canonicalizada, independente do ID SQLite local e do nome editável. URL-espelho/path diferente fica deliberadamente separado; tokens em query distintos produzem chaves diferentes.
- `extensions` passa de UNIQUE(packageName) para UNIQUE(repository_id, packageName). A linha recebe runtime_id UUID local; Extension ID do GraphQL endereça as mutações. O packageName declarado pelo APK não muda.
- `extension_source_variants` e `media_sources` passam a incluir repository_key; a origem da fonte não depende da FK para uma extensão instalada. repository_key NULL representa histórico sem prova, não deve ser preenchido por heurística.
- Remover repositório vira archive/soft delete, sem mover extensão para Sideloaded nem apagar a origem. Re-adicionar a mesma repository_key reativa o registro.
- O sandbox, arquivos, cache, locks e preferências serão namespaced por identidade local/composta. API por packageName fica apenas como compatibilidade quando houver correspondência única; colisões retornam erro.
- Moku Sync exige codec v2 de chaves source/chapter, mantém chaves de títulos existentes v1 e exige negociação de capacidade para não mandar operações v2 a peers antigos.
- A migration é bloqueada até passar as provas técnicas de (a) handshake/capabilities do Sync e (b) dois classloaders JVM com mesmo packageName. Depois, migration controlada com rebuilds e foreign_key_check.
- Backups .tachibk não contêm repository_key; importação ambígua permanece sem origem até associação explícita. Backfill de banco só usa relação extension→repository verificável.

### Gates de engenharia

1. Helpers puros de URL/key/codec v2 + testes determinísticos.
2. Spike isolado de handshake Sync e classloader; sem migration.
3. Migration SQLite com bancos sintéticos derivados dos schemas anteriores, comparação de contagens/referências e rollback em falha.
4. Backend/API/runtime isolados.
5. Moku UI e proveniência.
6. Sync v2, backup e testes com dois repositórios reais de teste.

A tarefa continua de porte alto e transversal. Não iniciar migration ou Setup antes dos gates 1 e 2.


## Provas iniciais — identidade e compatibilidade de runtime

- Helper puro `RepositoryIdentityKey` e testes foram adicionados em `backend/internal/repository/identity.go` e `identity_test.go`. Testam equivalência após normalização de scheme/host/porta padrão/userinfo/fragment, preservação de path/query, rejeição de URLs inválidas e formato SHA-256 versionado. A chave de Sideload é explicitamente `local:sideload:v1`.
- Prova JVM adicionada em `sandbox/src/test/kotlin/tsunagu/loader/ChildFirstURLClassLoaderTest.kt`: compila duas classes de mesmo FQCN e verifica que loaders separados retornam implementações/valores distintos. Isso valida a base de isolamento; não substitui teste do ExtensionRegistry por runtime_id.
- Auditoria confirmou que `ExtensionLoader.load` já cria um ChildFirstURLClassLoader por artefato; maps e `loadAll` do ExtensionRegistry ainda colidem por packageName.
- Moku Sync não negocia capabilities atualmente. A direção definida é hello público anunciar features, HTTPPeer fazer preflight e ExchangeRequest declarar capabilities; Engine.Serve deve bloquear resposta com v2 para chamador sem suporte. Os peers antigos continuam sincronizando dados v1 quando não existem operações v2; nenhuma operação v2 pode ser enviada/aplicada sem negociação.
- Actions Tsunagu push `51213081647` e PR `51213086101` estavam em andamento na última consulta. Não considerar helper/testes aprovados até CI de backend e sandbox concluir success.


## Atualização de estado — 23/12/2026

### Git / Actions

| Repositório | HEAD funcional observado | Comparação com main do fork | Actions no SHA observado | Estado da PR |
|---|---|---:|---|---|
| Moku | `188854b3fb381d28ec5eef2d3c22b44b96ce57c9` | 880 ahead / 0 behind | Push `51225033468`: completed/success | Nenhuma PR aberta |
| Tsunagu | `03f3e292c4a3ebda1fe28c28751a1373f80fdf51` | 749 ahead / 0 behind | Push `51297772811` e PR `51297785140`: em execução na última consulta | PR #1 open/draft, base main, head work/windows-desktop |

Esta tabela é uma fotografia da consulta de 23/12/2026; confirmar sempre o SHA exato antes de tratar o status como atual. A PR #1 não está autorizada a merge.

### Progresso verificável desde o snapshot de 22/12

| Área | Estado atualizado | Limite / gate restante |
|---|---|---|
| Proveniência de fontes .tachibk | Migration 0040 substitui os triggers inseguros que associavam package-less rows só por Source ID. Teste cobre extensão instalada depois da importação. | Não recupera proveniência já descartada nem desassocia linhas históricas já ligadas; exige procedimento de reparação explícito e baseado em evidência. |
| Importação .tachibk | Reimportação procura e reutiliza órfão pré-existente, preservando a obra e evitando duplicação; Source IDs ambíguos não elegem arbitrariamente um candidato. | Backup antigo não tem repository_key/package. Entradas sem proveniência continuam sem repositório atribuído. |
| Sync | Cliente agora valida operações recebidas antes de aplicar; teste verifica que uma resposta v2 incompatível não grava operações nem avanço do peer. | Capability continua vazia/desabilitada até codec v2 e projeções completas. Guardas não significam Sync v2 pronto. |
| Identity/runtime | Helpers RepositoryIdentityKey e prova ChildFirst classloader já existentes; registry tem testes por runtime ID. | Não equivale a coexistência multi-repositório ponta a ponta nem libera migrations. |
| Moku UI/lifecycle | Moku HEAD funcional usa IDs locais nas mutações e escopo de agrupamentos por repositório; Action no HEAD informado está verde. | Não houve nova validação manual integrada desta sessão. |

### P0 continuam abertos

- Leitor no Windows: seek 20/33, 28 e 34/46; seleção do capítulo 13/36; combinações Single/Double, RTL, offset, zoom e filtro. Requer captura local sanitizada e validação no Moku Test.
- Biblioteca: medir cache frio/quente, primeira carga e repetições no Windows, com tempo, CPU/RAM, contenção SQLite/GraphQL; benchmark unitário não substitui uso real.
- Startup/readiness do servidor e sandbox na primeira inicialização; confirmar que não exige Retry manual.
- Busca Global/Popular: progressividade, paginação, retorno à ficha/scroll e caso “No chapters in local library”.
- Managed/External FlareSolverr, fontes Cloudflare e capas no Windows.
- Backup round-trip em cópia, comparando capítulos, progresso, bookmarks, tracker, categorias, preferências e datas.
- Nenhuma instalação normal ou dado original do Suwayomi pode ser usado como laboratório. Setup só depois de um conjunto funcional substancial e CI verde.

### Próximos gates multi-repositório

1. Fechar Actions no SHA atual do Tsunagu; atualizar esta matriz e o PROJECT_CONTEXT com o resultado real.
2. Implementar codec e projeções repository-aware em todos os caminhos de Sync, com negociação bidirecional e compatibilidade explícita. Até lá, manter `supportedSyncCapabilities()` vazio.
3. Fortalecer o teste real do registry/sandbox com mesmo packageName em runtime IDs diferentes, incluindo instalação, leitura, unload/update e arquivos/cache isolados.
4. Só depois desenhar e testar migrations SQLite em bancos sintéticos derivados de schemas reais: preservar IDs/FKs, verificar `foreign_key_check`, contagens, rollback e upgrades repetidos.
5. Definir associação explícita e auditável para backups antigos sem proveniência. Nunca escolher repositório por Source ID sozinho.

Sem Setup/instalador nesta atualização. Nenhum dado do usuário ou original do Suwayomi foi alterado.


## Correção do CI e estado subsequente — 23/12/2026

- CI de PR no Tsunagu SHA `03f3e292c4a3ebda1fe28c28751a1373f80fdf51`: sandbox success; backend falhou em `go vet` por redeclaração da variável `removed` no teste `TestImportDBInBatches`. A falha era de compilação do teste, não da regra de proveniência.
- Correção commitada no Tsunagu como `d04a396ce5b9ebe94ae0e9aaa642072375258919`: o segundo valor nullable foi renomeado para `relinkedRemoved`.
- No SHA `d04a396ce5b9ebe94ae0e9aaa642072375258919`, push Action `51298546586` estava queued e PR Action `51298557341` in_progress na última consulta. A validação deste HEAD permanece **pendente** até ambos os jobs backend e sandbox concluírem; não reutilizar o CI do SHA anterior.
- PR #1 continua open/draft e sem merge; branch `work/windows-desktop` está 752 commits à frente e 0 atrás do `main` do próprio fork.
- Moku: código funcional `188854b3fb381d28ec5eef2d3c22b44b96ce57c9` passou no Action `51225033468`; as atualizações documentais subsequentes não modificaram código funcional. Action de documentação deve ser conferido no HEAD documental.
- Sem Setup/instalador e sem alterações nos dados originais do Suwayomi.


## Estado final verificado do marco — 23/12/2026

- Moku HEAD documental `c133d81bac50a3acb3e859869ea1e34027df6285`; código funcional `188854b3fb381d28ec5eef2d3c22b44b96ce57c9`. Action `51298691214` completed/success, incluindo build estático de produção. Compare: 884 ahead / 0 behind; sem PR aberta.
- Tsunagu código funcional no SHA `d04a396ce5b9ebe94ae0e9aaa642072375258919`; HEAD documental verificado `dd474b72f244982c5c858f9348d0476c1debc69e`. Compare: 754 ahead / 0 behind. PR #1 open/draft, sem merge.
- Push Action `51298546586` do SHA funcional: sandbox success; backend `build / vet / test` in_progress; cross-compile pendente. PR Action `51298557341` (SHA funcional) e PR Action `51298716089` (HEAD documental) in_progress. Resultado geral Tsunagu ainda pendente; erro de variável duplicada do SHA anterior corrigido em `d04a396c`.
- `PROJECT_CONTEXT.md` e `PROJECT_READINESS_MATRIX.md` foram verificados byte a byte idênticos entre Moku e Tsunagu. Seus próximos updates devem permanecer sincronizados.
- Próxima ação: fechar backend e cross-compile no Tsunagu; depois registrar o resultado final. Não considerar os gates multi-repositório ou a release candidata encerrados apenas com o sandbox verde.


## Atualização — sequência de correções do importador e CI atual (23/12/2026)

- `7cc45e1c`: filtro para `extension_id IS NULL`.
- `46299639`: filtro completo para `extension_id IS NULL AND package_name = ''`; entradas com pacote conhecido e removidas não são tratadas como placeholders.
- `91461a68`: aviso de fonte indisponível movido para o ramo que realmente cria um placeholder; caminho normal de extensão conhecida não emite aviso.
- `4317434c`: teste afirma explicitamente que `Title 0` mantém pacote `com.example.test` e extension ID válido.
- `d1772d9c`: corrigido typo no SQL do teste, restaurando `extension_removed_at`; mantém variável local `relinkedRemoved`.
- As falhas em SHAs anteriores foram: (1) avisos falsos de fontes conhecidas devido ao append fora do `else`; (2) nome de coluna SQL incorreto devido à substituição ampla de variável. A correção mais recente trata ambos; aguarda confirmação do CI.
- Para candidato Tsunagu `d1772d9c8553ea3e16aeafbf8044b80d06f54d1d`: push Action `51300776140` e PR Action `51300786534`. Na última consulta, backend `build / vet / test` e sandbox `gradle test` em execução; cross-compile pendente. Não marcar aprovado antes dos três gates.
- Moku HEAD `c2262817de53ff7ee7a2557ad4eb5cfd0736d21e`, 886 ahead / 0 behind; Action `51299257344` success. Sem mudanças funcionais Moku nesta sessão.
- Tsunagu HEAD `d1772d9c8553ea3e16aeafbf8044b80d06f54d1d`, 761 ahead / 0 behind; PR #1 open/draft e não mesclada.
- Nenhum instalador emitido; nenhum dado original de Suwayomi modificado.
- Próxima tarefa: terminar os Actions `51300776140` e `51300786534`; se passarem, registrar CI e continuar Sync V2 completo/isolamento JVM antes de qualquer migration estrutural. Manter recuperação de backups sem provenance explícita e auditável.

## Progresso — identidade V2 e provas arquiteturais (23/12/2026)

- Codec V2 puro criado/testado: source key = repository_key + packageName + Source ID + external ID; chapter key = source key + chapter external ID. Canonical JSON/Base64 URL-safe. Ainda não integrado aos caminhos capture/project; `supportedSyncCapabilities()` permanece vazio.
- Handshake/capabilities comprovados por testes HTTP: hello versão/capabilities, hello legado, preflight do cliente, proteção do servidor, resposta V2 incompatível. Tsunagu push `51305778566` e PR `51305787142` no SHA `c8c409f`: backend, Gradle e cross-compile success.
- Registry JVM: artefatos byte-identical com mesmo packageName em runtime IDs separados; update/uninstall de um não afeta o outro. Push `51305306371` e PR `51305316389` no SHA `1f6f61a`: backend, Gradle e cross-compile success.
- Helper preparatório `sourceIdentityForMediaSourceV2` só deriva quando extension_id→repository_id→index_url é verificável e packageName coincide. Fontes detached permanecem sem identidade; Sideloaded exige index_url local:sideload + apk_url vazio; extensão movida com apk_url legado permanece desconhecida.
- Testes de provenance incluem duas URLs distintas com mesmo Source ID/external ID e verificam repository keys diferentes. O schema ainda possui UNIQUE(package_name) global; a colisão real de packageName entre repositórios será testada depois do rebuild.
- Commits recentes Tsunagu: `1f6f61a`, `c43b5fe`, `a03d2b0`, `133fbd0`, `c8c409f`, `2d0d356`, `4ae01d4` (fixture com prioridade duplicada), `5daad09` (dois fixtures com prioridade duplicada), `7a874cd` (corrige prioridades para 1), `c9634aa` (prova repository URL distinto).
- CI verde: SHA 1f6f61a push/PR (`51305306371`, `51305316389`); SHA c8c409f push/PR (`51305778566`, `51305787142`). Base import d1772d9 também verde.
- SHA atual Tsunagu `c9634aa62ccbe26e919160f79ce600ae195b6985`: push `51306920321` e PR `51306934181`; na última consulta backend e sandbox in_progress, cross-compile pendente. PR #1 segue open/draft, sem merge; branch 773 ahead / 0 behind.
- Moku sem mudanças funcionais; HEAD documental e67b6f2, Action 51301158994 success, 888 ahead / 0 behind, sem PR aberta.
- Nenhum instalador produzido; nenhum dado do Suwayomi alterado.

### Próxima etapa
Fechar Actions do Tsunagu no SHA c9634aa. Depois, desenhar/testar rebuild SQLite em bancos sintéticos: repositories(repository_key, archived_at), extensions(runtime_id, UNIQUE(repository_id, package_name)), extension_source_variants(repository_key), media_sources(repository_key nullable + repository_name snapshot). Backfill SHA-256 via migrador Go, sem inferir provenance desconhecida. Preservar IDs/FKs/row counts; validar foreign_key_check, rollback e reexecução de startup. Só então atualizar sqlc/serviços/GraphQL/registry/cache e integrar Sync V2; capability permanece desativada. Moku UI entra após backend e migration estarem completos.

## Atualização de CI e ADR — 23/12/2026

- ADR-0001 recebeu a seção 14 no commit Tsunagu `c3b0ef9da8a3754059e0300f479323798ae3e9cf`; contém os gates já aprovados e o desenho/limites do rebuild SQLite sintético. Nenhuma migration foi criada.
- Tsunagu PR run `51306934181` tentativa 1 no código `c9634aa`: backend build/vet/test success + cross-compile success; sandbox falhou ao resolver Kotlin Gradle plugin BOM por Maven Central HTTP 429. Job sandbox `158495893702` reenviado individualmente; retry `158500607639` está em gradle test in_progress.
- Tsunagu push run `51306920321`: Gradle success; backend build/vet/test success; cross-compile in_progress. O CI do candidato atual ainda não está completo enquanto push cross-compile e PR sandbox retry não terminarem.
- SHA intermediário `7a874cd` push run `51306834019` completed/success. Moku HEAD documental `6c03726` Action `51307610163` completed/success incluindo production frontend build.
- Tsunagu HEAD documental `c3b0ef9`; PR #1 open/draft, sem merge. Nenhuma alteração em main/upstream, nenhum Setup e nenhum dado Suwayomi original modificado.
- Contexto e readiness matrix permanecem idênticos byte a byte nos dois forks.

### Próxima tarefa

Fechar o retry Gradle `158500607639` e o cross-compile push `51306920321`. Se Maven retornar novo HTTP 429, registrar infra bloqueada sem editar código. Só então avançar para migration SQLite em bancos sintéticos; capability Sync V2 permanece vazia até todas as projeções e negociação bidirecional completas.

## Atualização de marco — identidade multi-repositório e cache (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Tsunagu — codec/handshake/registry V2 | Aprovado como prova técnica, não habilitado | Testes anteriores passaram; supportedSyncCapabilities() continua vazio até capture/project/read/write e negociação completa. |
| Tsunagu — rebuild SQLite sintético | Protótipo em teste aprovado | Commit 2991354; push 51351670441 e PR 51351680963 concluíram success em backend, Gradle e cross-compile. Cobre rebuild de repositories/extensions/variants/media_sources, gatilhos repository-scoped, rollback, canonical collision, row counts e FK check. Não existe migration de produção. |
| Tsunagu — services/GraphQL/queries para identidade composta | Pendente | Wrappers legados por packageName precisam falhar em ambiguidade; UpsertExtension, source lookup/relink, AddRepository e DeleteRepository precisam ser adaptados antes de migration real. |
| Tsunagu — archive/re-add de repositório | Pendente | DeleteRepository ainda move instalados para Sideloaded e remove fisicamente o repositório; decisão arquitetural exige archived_at e preservação da proveniência. |
| Moku — cache do catálogo instalado | Implementado e CI verde | HEAD f018714; Action 51352920487 success em diagnósticos, traduções, testes e build. Cache atualiza/remove por ID local, não packageName; variantes @sourceId são tratadas como grupo da linha. |
| Moku — Atualizar tudo | Implementado e CI verde | Deduplica por ID base e executa uma atualização por linha local, mesmo quando existem várias variantes de idioma. |
| Moku — agrupamento de catálogo por repositório | Já separado | extensionGrouping usa repositoryId/contentType/baseName; o cache por packageName era o ponto corrigido neste marco. |

### Próximos gates (ordem obrigatória)

1. Converter APIs legadas do backend que aceitam packageName em resolução exatamente única, adicionando testes de ambiguidade; manter caminhos modernos por Extension ID.
2. Implementar archive/re-add, canonical repository key e conflito (repository_id, package_name) nos serviços e queries; namespacing das variantes e das fontes por repository_key.
3. Integrar runtime_id no caminho completo de registry, arquivos, cache, locks, RPC e preferências.
4. Criar migration especial apenas quando os serviços e queries já tiverem contrato compatível; testar schemas antigos, preflight de colisões, backfill verificável, row counts, rollback, foreign_key_check e startup repetido em cópias sintéticas.
5. Só então atualizar Moku para exibir/operar a proveniência completa e integrar Sync V2 de ponta a ponta.

Nenhum Setup, migration de produção, merge ou acesso/alteração a dados originais do Suwayomi foi feito neste marco. PR Tsunagu #1 permanece draft, base main, sem merge.

## Atualização — lookup legado e arquivamento (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Tsunagu — packageName legado | Implementado, CI backend/Gradle aprovado | Helper ResolveUniqueExtensionByPackageName consulta até duas IDs na mesma transação e retorna erro tipado em caso ambíguo. Sync wrappers, AttachSource e fallback GraphQL utilizam o helper. |
| Tsunagu — teste de colisão realista | Implementado, backend tests aprovado | Fixture SQLite sem UNIQUE(package_name) contém duas linhas de repositórios diferentes com mesmo package; lookup legado recusa escolher uma. Teste GraphQL com Resolver sem Syncer também é coberto pelo CI. |
| Tsunagu — archive sem mover instalações | Comportamento provado só no fixture | O rebuild sintético confirma que installed/jar_path, source link, variant e repository row permanecem após archived_at. DeleteRepository real ainda não foi alterado. |
| Tsunagu — CI do HEAD 50ec91d | Parcialmente verde | Push 51356424019 e PR 51356432221: backend build/vet/test e Gradle success; cross-compile estava in_progress na última verificação. |
| Tsunagu — migration de produção | Pendente | ON CONFLICT(package_name), AddRepository, DeleteRepository, archive listing, queries/triggers e runtime_id end-to-end ainda precisam ser adaptados. |

Próxima etapa: alterar em conjunto os serviços/queries de repositório e extensão para repository_key + archive/re-add; só depois registrar a migration de rebuild. Não ativar Sync V2 nem usar banco real como laboratório.


## Atualização de estado — identidade persistente e archive (23/12/2026)

| Área | Estado atual | Evidência / limite |
|---|---|---|
| Tsunagu 0041_repository_identity_foundation.sql | Código committed; CI do HEAD pendente | Adiciona repository_key/archived_at; migrador Go calcula hash com o helper runtime e faz preflight/rollback de colisões canônicas. Push 51362977615 e PR 51362992638 estavam queued no HEAD 06715ef. |
| AddRepository / re-add | Implementado no branch | Reutiliza a mesma linha por repository_key, inclusive após archive; URL/credenciais podem ser atualizados sem trocar identidade. |
| DeleteRepository | Implementado como archive no branch | Não move para Sideloaded, não deleta, não marca fontes removidas; Sideloaded é protegido contra archive. |
| Catálogo de repositórios/extensões | Queries ajustadas | Repositórios e catálogo ativo filtram archived_at; installed extensions continuam disponíveis para manter instalações arquivadas funcionando. |
| Legacy package lookup | Protegido | Helper retorna erro tipado em caso de múltiplas linhas; query SQLC direta não escolhe arbitrariamente. |
| Dois packageName iguais em repositórios | Ainda não habilitado no banco | UNIQUE(package_name) continua no schema atual. O próximo rebuild precisa migrar para UNIQUE(repository_id, package_name). |
| Sync V2 | Desabilitado | supportedSyncCapabilities() continua vazio; sem transmissão de chaves v2. |
| Moku cache instalado | CI verde no marco anterior | Usa ID local + agrupamento de variantes, não packageName; updateAll deduplica por linha. |

### Próximos gates

1. Obter CI verde para o HEAD 06715ef (backend, Gradle e cross-compile) e corrigir qualquer regressão.
2. Rebuild sintético de extensions/variants/media_sources para chaves compostas, runtime_id e proveniência nullable.
3. Adaptar ON CONFLICT, triggers, relink, queries, GraphQL, archive/re-add e preferências ao novo esquema sem lookup ambíguo.
4. Namespacing do runtime por runtime_id (JAR/APK, cache mutável, locks, RPC e registry).
5. Integrar a migração final, Moku e Sync V2 somente após as provas acima e negociação completa.

Nenhuma mudança foi mesclada; PR #1 permanece draft, base main. Nenhum Setup foi produzido ou dado de biblioteca do usuário/Suwayomi foi alterado.


## Atualização — proteção de sync e gates da identidade composta (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Tsunagu archive/re-add 0041 | Implementado | repository_key estável, archive idempotente, re-add preserva ID local e atualiza URL/credenciais. |
| Aplicação de índices obsoletos | Protegida | applyRepoIndexForSnapshot valida archive e index_url sob o mesmo lock que serializa DeleteRepository/ensureRepository. |
| SyncAllRepositories | Deadlock corrigido | O lock duplicado foi centralizado; teste de fetch paralelo + apply sequencial passou no backend da PR. |
| Testes de Sideloaded | Cobertos no rebuild sintético | Remote movido para Sideloaded com APK URL preserva provenance NULL; sideload explícito recebe local:sideload:v1. |
| CI Tsunagu HEAD 0d70190 | PR verde; push parcialmente verde | PR Action 51366288851 success em backend, Gradle e cross-compile. Push Action 51366282556 backend e Gradle success; cross-compile in_progress na última consulta. |
| Moku cache e Update All | Verde | HEAD Moku 58e5efa, Action 51357849315 success; cache por ID local e dedupe por extensão base. |
| Duplicidade de packageName entre repositórios | Pendente | extensions ainda possui UNIQUE(package_name); 0041 não a remove. |
| Sync V2 | Desabilitado | supportedSyncCapabilities() permanece vazio. |

### Gatilhos obrigatórios antes da migration composta

1. PersistExtensionVariants/extension_source_variants por repository_key + packageName + Source ID.
2. media_sources com repository_key nullable e repository_name snapshot; backfill somente por relações verificáveis; imports .tachibk ambíguos permanecem sem origem.
3. titles.Key/media_sync_aliases e restore_media_ext devem manter compatibilidade v1 e adicionar identidade v2 sem fundir origens por packageName isolado.
4. UpsertExtension, sideload, lookup de variantes, relink/update/removal triggers e GraphQL precisam operar com identidade composta.
5. runtime_id persistente deve substituir ext-{database ID} no caminho da JVM, arquivos, cache, locks e RPC.
6. Provar duplicatas em dois repositórios no banco sintético, com instalação/update/uninstall, archive/re-add, restore, lookup/attach, busca, leitura, capítulos, fontes e sync de peers antigos/novos.

Não criar Setup nem ativar a capability até todos os gates desta matriz passarem.


## Atualização — CI final do archive/sync e bloqueios para identidade composta (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Tsunagu 0041 repository identity/archive | Implementado e CI verde | Push 51366282556 e PR 51366288851 concluídos success em backend, Gradle e cross-compile. |
| Canonical re-add/credenciais | Implementado e CI verde | Mantém repository_key/ID local e atualiza index_url; teste de URL canônica atualizado. |
| Stale index guard | Implementado e CI verde | Archive e mudança de URL durante fetch invalidam a resposta antiga; check e writes serializados num lock único. |
| SyncAllRepositories | CI verde | HTTP fetch continua concorrente; aplica em ordem; deadlock de mutex duplicado corrigido. |
| Moku cache de extensões | CI verde no HEAD 58e5efa | Cache por ID local e Update All por linha base, independente de packageName e variantes. |
| Extensões duplicadas entre repositórios | Pendente | UNIQUE(package_name) ainda existe na tabela extensions. |
| Títulos/aliases/backup/restore | Pendente | titles.Key, media_sync_aliases, restore_media_ext e links de fontes precisam identidade composta com preservação v1. |
| runtime_id end-to-end | Pendente | ext-{database ID} ainda é usado no backend; UUID só está no protótipo sintético. |
| Sync V2 | Desabilitado | supportedSyncCapabilities() permanece vazio. |

### Sequência necessária para o rebuild composto

1. Desenhar Source identity local/v2, mantendo sync_key e aliases v1 sem conversão retroativa inferida.
2. Alterar queries/serviços de extension_source_variants e media_sources para repository_key.
3. Atualizar titles/store, titles/remote, Moku Sync e backup/restore com fallback seguro para backups antigos sem repository_key.
4. Adaptar UpsertExtension/Sideloaded, triggers, GraphQL, queries e IDs do sandbox para repository_id + packageName e runtime_id.
5. Só então implementar a migration de rebuild para extensions/variants/media_sources; validar bancos sintéticos, rollback, row counts, FK, archive/re-add, install/update/uninstall e restore.
6. Integrar Sync V2 e UI apenas depois de tudo acima e da negociação bidirecional com peers antigos/novos.

Sem Setup, sem migration adicional e sem dados reais do usuário/Suwayomi usados como laboratório.


## Atualização — restore de backup por identidade canônica (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Restore de repositories | Implementado e CI verde | Insere/recupera por repository_key, preserva credenciais/URL atuais e evita duplicação por variação textual de URL. |
| Restore de extensions/media | Implementado para schema 0041 | Mapeia backup por repository_key + packageName; extensão instalada local é preservada; fallback legado por packageName só quando único. |
| Restore de títulos | Testado | Título do backup recebe extension_id local correto; foreign_key_check limpo. |
| Integridade das repository keys | Testada | Fixtures e restauração existente exigem zero repositórios com repository_key NULL. |
| CI Tsunagu HEAD 9ca8a7d | Verde em push e PR | Actions 51372554537 e 51372567750 success em backend, Gradle e cross-compile. |
| Restore pós-0042 | Gate futuro | Ao remover UNIQUE(package_name), mudar insert para conflito composto por repository_id/packageName e manter fallback ambíguo sem atribuição. |

### Próxima unidade de trabalho

Implementar provenance repository_key em extension_source_variants e media_sources, com relink/update/remove/preferência por chave composta; depois ajustar titles.Key/aliases e Sync/restore v2 mantendo chaves v1 históricas. Não remover a constraint global nem ativar Sync V2 antes desse bloco integrado.



## Atualização — ownership das variantes e projeção de fontes (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Projeção de fontes | Protegida | Só mostra variante quando extension ID e package coincidem; fallback detached exige package único e variante do mesmo proprietário. |
| Leituras por Extension ID | Protegidas | List/Get variant e disponibilidade verificam ownership por package; variantes inconsistentes não são apresentadas nem alteradas. |
| Escrita de variantes | Protegida | Upsert valida ExtensionID/package na própria instrução SQL e retorna erro tipado sem gravar se o proprietário divergir. |
| Mutação/lookup legado | Fail-closed | Package ambíguo não escolhe uma variante nem apaga/indisponibiliza variantes de repositórios diferentes. |
| CI do HEAD a6212fd | Parcialmente verde | Push 51405398131 e PR 51405408492: backend build/vet/test e Gradle success; cross-compile in_progress na última consulta. |
| Duplicidade real de package | Pendente | UNIQUE(package_name) e PK de variants por package/source ainda estão no schema; sem suporte multi-repo habilitado. |

### Próximos gates

1. Aguardar sucesso de cross-compile no push e na PR do HEAD a6212fd.
2. Adicionar repository_key persistida às variantes e fontes, com provenance nullable quando desconhecida, e substituir triggers/queries por identidade composta.
3. Preservar chaves de título/aliases v1; implementar SourceKey v2 sem reescrever dados históricos por inferência.
4. Alinhar backup/restore, GraphQL, upserts e runtime_id antes de remover a unicidade global.
5. Só depois criar migration/rebuild composto e exercitar tudo em bancos SQLite sintéticos; manter Sync V2 desabilitado até negociação bidirecional e read/write/projection completos.

Sem Setup, sem merge, sem migration aplicada a banco real e sem alterações aos dados originais do Suwayomi.



## Atualização — CI completo da proteção de ownership (23/12/2026)

| Área | Estado final | Evidência / limite |
|---|---|---|
| Projection e fallback de variantes | Implementado, CI verde | Fallback detached só funciona com package único e variante do mesmo proprietário; mismatch ID/package não fornece metadados nem duplica fontes. |
| Variantes por Extension ID | Implementado, CI verde | List/Get/Mark verificam ID e package do proprietário. |
| Upsert de variante | Implementado, CI verde | Uma única instrução INSERT...SELECT rejeita ID/package incompatível sem gravar; erro tipado. |
| Mutação/lookup legado | Fail-closed e CI verde | Package ambíguo não é selecionado, apagado ou marcado indisponível por API package-only. |
| CI Tsunagu HEAD de código a6212fd | Verde completo em push e PR | Actions 51405398131 e 51405408492 success: backend build/vet/test, Gradle e cross-compile Windows/macOS/Linux (amd64/arm64). |
| Schema de identidade composta | Pendente | UNIQUE(package_name) e PK global de variants permanecem; não habilita duplicatas em produção. |
| Sync V2 / runtime_id end-to-end | Pendente/desabilitado | Capability vazia; runtime_id ainda não integrado em artefatos, cache, locks, RPC e ExtensionRegistry. |

### Próximo bloco

Persistir repository_key em extension_source_variants e media_sources e adaptar relink/update/remove/preferência, títulos/aliases v1+v2, restore e runtime_id. Só depois criar o rebuild 0042 em banco SQLite sintético e validar colisões, rollback, row counts, FKs, install/update/uninstall, restore e archive/re-add.

Nenhum Setup, merge ou migration aplicada a banco real; nenhum dado do usuário/Suwayomi foi alterado.


## Atualização — proveniência inicial por repositório (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Migration aditiva 0042 | Implementada no Tsunagu; CI backend pendente no snapshot atual | Persiste `repository_key` em variants/media_sources e `repository_name` nas fontes; backfill somente por owner verificável. |
| Relink e remoção | Implementado, aguardando CI completo | Triggers preservam a origem conhecida e bloqueiam associação quando a chave armazenada diverge. |
| Lookups e projeção da Biblioteca | Implementados, aguardando CI completo | Lookups e metadados de variante respeitam repository_key; fonte legada sem chave só usa fallback com package único. |
| Hot path de atualização de fonte | Implementado | Triggers de snapshot executam apenas quando a fonte ainda não tem repository_key, evitando escrita adicional em updates comuns. |
| Fixtures/teste de migration | Implementados | Teste usa SQLite sintético a partir de 0040; cobre backfill seguro, Sideload, detached, conflito de owner, restore de fonte legada e idempotência. |
| Tsunagu Actions no HEAD d0387d5 | Parcial, não declarar verde | Push 51420172078 e PR 51420188130: sandbox success em ambos; backend build/vet/test in progress; cross-compile ainda pendente. |
| Moku código | Sem alteração funcional neste marco | HEAD d07971d; Action 51407290180 success. |
| Identidade composta | Pendente | `UNIQUE(package_name)` e PK global de variants permanecem; nenhuma duplicata de package habilitada. |
| Backup portátil V1/V2/V3 | V3 implementado e validado no Tsunagu | O manifest V3 transporta repository_key, variantes e snapshots de fontes; o leitor continua aceitando V1/V2. Unicidade composta ainda pendente. |
| runtime_id / Sync V2 | Pendente/desabilitado | runtime_id não é end-to-end; `supportedSyncCapabilities()` continua vazio. |

### Próximo bloco

1. Concluir runtime_id end-to-end em artefatos/cache/locks/RPC/ExtensionRegistry e projeção da Biblioteca.
2. Preparar a migration de unicidade composta em SQLite sintético, cobrindo colisões/FKs/rollback/restart/archive/re-add/install/restore.
3. Integrar capture/serve/project V2 somente depois desses gates; manter Sync V2 desabilitado.
4. Continuar os P0 de prontidão do Moku: leitor, Biblioteca e medição de desempenho no Windows.

Nenhum Setup foi gerado, nenhuma migration foi aplicada a banco real e nenhum dado original do Suwayomi foi alterado.


## Atualização — helper V2 preserva proveniência após remoção (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Migration 0042: repository provenance | Implementada e validada | Push 51436820415 e PR 51436829881 verdes no commit d1fd702; snapshot de origem sobrevive à remoção da extensão. |
| Helper `sourceIdentityForMediaSourceV2` | Implementado como infraestrutura experimental | Prefere `media_sources.repository_key`; só usa fallback V1 com extensão ativa e package exato; recusa detached sem snapshot/ID histórico. |
| Teste de identidade após uninstall | Passou em CI | `TestSourceIdentityV2UsesPersistedRepositorySnapshotAfterExtensionRemoval`; usa SQLite sintético e `legacy_source_id` persistido antes do detach. |
| CI do Tsunagu HEAD b03a720 | Verde completo em push e PR | Actions 51439450579 e 51439459180 success: backend build/vet/test, Gradle e cross-compile Windows/macOS/Linux (amd64/arm64). |
| Moku código funcional | Sem alteração neste marco | HEAD funcional d07971d; handoff documental em 86bfff7; Action 51421023635 success. |
| Backup portátil V3 com identidade de repositório | Implementado e validado no Tsunagu | Push 51455146331 e PR 51455157681 verdes no SHA 8a619d3; export/import/restore testados com proveniência exata. |
| Backup Mihon legado | Conservador por desenho | Sem repository/package, mantém fonte órfã e não infere pela coincidência de Source ID. |
| Composite extension identity / runtime_id | Pendente | UNIQUE(package_name), PK global de variants e runtime_id end-to-end permanecem inalterados. |
| Sync V2 | Desabilitado | Helper V2 não está integrado a capture/serve/project; `supportedSyncCapabilities()` permanece vazio. |

### Próximo bloco

1. Atualizar o manifest portátil para transportar `repository_key` de repositórios e extensões, mantendo leitores V1/V2.
2. Adaptar export/import/restore sem inventar origem para backups antigos.
3. Completar identidade composta + runtime_id em todos os caminhos de runtime.
4. Só então integrar e habilitar Sync V2.

Nenhum instalador foi criado, nenhum banco real foi migrado e nenhum dado original do Suwayomi foi alterado.


## Atualização — backup portátil V3 validado no Tsunagu (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Manifesto portátil V3 | Implementado e CI verde | Push 51455146331 e PR 51455157681 success no SHA 8a619d3. |
| Leitores de backup legado | Preservados | O leitor aceita V1/V2/V3; a nova exportação usa V3. Aplicativos antigos não leem o novo V3. |
| Proveniência de repositórios/extensões | Implementada | repository_key é incluída e validada contra a URL canônica; restore resolve por chave e reativa repositórios arquivados. |
| Variantes e fontes da Biblioteca | Implementadas com conflito seguro | Snapshots viajam no backup; owner estrangeiro não é reatribuído, e snapshots históricos detached ficam sem vínculo ativo/indisponíveis. |
| Mihon sem origem demonstrável | Conservador por desenho | Source ID isolado, nome coincidente ou package de terceiro não são usados para inventar repository_key. |
| Testes REST/SQLite V3 | Passaram | Canonicalização/reativação, exportação verificável, detach de owner e conflitos de variant; todos em DB temporário. |
| Backend / sandbox / cross-compile | Verde em push e PR | go build, go vet, go test, Gradle e Windows/macOS/Linux amd64/arm64. |
| Composite package identity / runtime_id | Pendente | UNIQUE(package_name), PK global de variants e runtime_id end-to-end continuam inalterados. |
| Sync V2 | Desabilitado | Helper V2 experimental não está integrado aos fluxos capture/serve/project; supportedSyncCapabilities() permanece vazio. |

### Próximo bloco

1. Integrar runtime_id e identidade composta nos caminhos de runtime sem regressão de performance.
2. Preparar a migration composta e executar testes abrangentes em bancos SQLite sintéticos.
3. Só depois concluir integração capture/serve/project e considerar Sync V2.
4. Manter os P0 do Moku (leitor/Biblioteca/desempenho Windows) como gates separados de prontidão do aplicativo.

Nenhum Setup foi gerado, nenhum banco real foi migrado e nenhum dado do Suwayomi foi alterado.

## Atualização — runtime ID do sandbox e migração segura de plugins legados (23/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Backend/GraphQL runtime IDs | Parcial implementado | IDs locais ext-<rowID> e sufixo @sourceID; caminhos por Extension ID no Syncer e GraphQL. Não são UUIDs globais. |
| ExtensionRegistry | Runtime-ID keyed e testado | Maps de extensões/arquivos/locks/gates usam runtime ID; packageName fica como metadado do artefato. |
| Isolamento de classloader/cache | Testado | Duas instalações com packageName igual têm instâncias/classloaders independentes; storage do plugin usa o basename do artefato como namespace. |
| Colisão de sideload legado | Corrigida no Tsunagu | Commit f80ba84 preserva sideload-*.js quando o nome declarado colide com um arquivo runtime; sem apagar/substituir. |
| Reconciliação de arquivos legados | Pendente | Arquivo preservado pelo nome antigo ainda precisa de vínculo explícito com Extension ID; não inferir por packageName em conflito. |
| Preflight Sync V2 | Implementado/testado, desabilitado | Hello/capabilities, compatibilidade com Hello legado e guards antes de enviar/aplicar V2; supportedSyncCapabilities() continua vazio. |
| Identidade composta no SQLite | Pendente | UNIQUE(package_name) e PK global de variants continuam; duplicatas de package ainda não são permitidas. |

### Evidência de CI

Push Action 51467217727 e PR Action 51467228436, ambos success no commit f80ba843: backend build/vet/test, Gradle e seis cross-compiles Windows/macOS/Linux (amd64/arm64).

### Próximo bloco

1. Projetar a reconciliação segura de arquivos sideload-*.js antigos com linhas locais do banco, preservando os casos ambíguos.
2. Preparar e testar a migration composta em SQLite sintético, mantendo IDs/FKs e cobrindo duplicatas, archive/re-add, restore e rollback.
3. Integrar repository_key/identidade composta em capture/serve/project; só então considerar Sync V2.
4. Continuar os gates P0 separados do Moku: leitor, Biblioteca e medição de desempenho no Windows.

Nenhum Setup foi gerado, nenhuma migration real foi aplicada e nenhum dado original do Suwayomi foi alterado.


## Atualização — identidade de recarga no startup (24/12/2026)

| Área | Estado | Evidência / limite |
|---|---|---|
| Startup reloader | Corrigido no Tsunagu | Commit `6f6050b`: solicita `ext-<rowID>` e agrupa respostas por `Extension.id`, sem usar packageName como chave. |
| Regressão para packages iguais | Testada | `TestStartupExtensionLoadBatchUsesLocalRuntimeIDs` mantém duas linhas e seus caminhos separados; teste adicional impede mistura de resposta legada por package. |
| CI da PR #1 | Verde completo | Action `51505872955` success: backend build/vet/test, Gradle e cross-compile no commit `6f6050b`. PR permanece draft/aberta. |
| CI de push | Em andamento na última verificação | Action `51505865424`; ainda não contar como sucesso. |
| Artefatos legados sem JarPath | Pendente | O startup continua sem vínculo explícito entre arquivos antigos do sandbox e a linha de extensão. Exige mapeamento inequívoco e preservação de colisões. |
| Prontidão funcional/performance do Moku | Sem alteração demonstrada | Correção não mede nem promete reduzir tempo da Biblioteca, leitor, busca ou abertura do sandbox; os P0 continuam dependentes do perfil isolado do Windows. |

Nenhum Setup foi criado, nenhum banco real foi alterado e Sync V2 permanece desabilitado.


## 24/12/2026 — reconciliação segura de artefatos legados

| Área | Estado | Evidência / limite |
|---|---|---|
| Mapa package → runtime ID para sideload legado | Concluído de forma conservadora | Apenas `local:sideload`, instalado, habilitado, sem JarPath e package globalmente único em toda `extensions`. |
| Ambiguidade entre sideload e remoto | Fail-closed | A contagem é global; package existente em qualquer outro repo impede a associação. |
| Sidecar e permissões | Testado | Arquivo temporário no sandbox storage, conteúdo determinístico, modo 0600, removido no shutdown; variável herdada filtrada. |
| Reconciliação no sandbox | Testada | Metadata deve confirmar package; um único candidato físico; destino livre em APK/JAR/JS. Colisões/órfãos permanecem intactos. |
| SQLite sintético | Passou | Migrations reais; local sideload elegível, remoto sem JarPath, cache, disabled e not-installed excluídos. |
| CI Tsunagu | Verde completo | Push Action `51510223903` e PR Action `51510232428` success no commit `60f1871`: backend, Gradle e cross-compile Windows/macOS/Linux amd64/arm64. |
| Identidade composta no banco | Pendente | O mapa não remove `UNIQUE(package_name)` nem substitui a migration composta; protótipo existente permanece somente em teste. |

A PR #1 continua draft/aberta, sem merge. Nenhum Setup, banco real ou perfil do usuário foi usado. Sync V2 continua desabilitado.

## Baseline manual atualizado — Moku Test #28 / confiabilidade da leitura (29/12/2026)

| Área | Estado em 29/12 | Evidência / limite |
|---|---|---|
| Moku Test de referência | #28 (0.16.0 Windows x64) selecionado pelo usuário como baseline comportamental | Run 50870716123; Moku cf6d60f6fa3a2587f6b617ecace6433f65138837; Tsunagu pin 2b49df858754d14a38e9929ca5cd04e9eaa09d40. Comparar com os snapshots posteriores das auditorias antes de escolher a base de desenvolvimento. |
| Biblioteca | Funcionando rapidamente no teste manual | Resultado qualitativo do usuário; o problema de scroll continua, mas foi adiado por decisão explícita. |
| Popular Right Now | Funcionando rapidamente no teste manual | Resultado qualitativo; preservar o comportamento atual. |
| Pesquisa Global | Funcionando rapidamente no teste manual | Resultado qualitativo; preservar o comportamento atual. |
| Capas | Pequena demora inicial enquanto extensões atualizam; capas aparecem | Não é bloqueio atual; não iniciar prefetch pesado para otimizar sem medição. |
| Ficha / lista de capítulos | Pequena demora ao abrir | Registrar para análise posterior; prioridade abaixo da correção do leitor. |
| Leitor — scroll/jump inesperado | **P0 aberto / bloqueador** | O usuário relata saltos para cima/baixo durante leitura. Causa e sequência de reprodução ainda não confirmadas. |
| Leitor — seleção de página incorreta | **P0 aberto / bloqueador** | Seleção como página 7 de 10 às vezes abre outra; menos frequente que os saltos. |
| G1/F1 — refresh de capítulos | **P0 de auditoria aberto** | O fluxo com source selecionada não dispara sync remoto segundo experimento documentado. |
| G2/F4 — retomar variante não ativa | **P0 de auditoria aberto** | Rota de retomada pode carregar apenas a source ativa; confirmar e corrigir com testes. |
| G3/F3 — abrir item da Biblioteca na variante errada | **P0 de auditoria aberto** | Resolver source exata da obra; nunca aplicar fallback global PT-BR → EN. |
| G4 — capítulos locais com extensão ausente | **P0 de auditoria aberto** | Ficha/leitura deve aproveitar dados persistidos, separando-os das operações remotas. |
| G5/F2/G6/ADR-0001/Sync V2 | Planejados para fases posteriores com gates | Backup, trigger legado, identidade composta e Sync exigem testes de integridade/compatibilidade; não fazer migration insegura nem habilitar V2 parcialmente. |

**Diretriz desta rodada:** corrigir defeitos existentes e achados das auditorias, sem criar funcionalidades. Prioridade imediata é leitor; depois G1–G4. Não otimizar Biblioteca, Popular ou Pesquisa Global, pois o usuário acabou de confirmar que estão rápidos. Não solicitar logs/ZIPs ao usuário como pré-condição.

Ver também docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md (handoff detalhado) e Prompt 6 em docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md. Os três relatórios de docs/audits/ devem ser lidos integralmente antes de alterar código.


## Prioridade ativa corrigida — extensão e identidade primeiro (29/12/2026)

| Área | Estado agora | Próxima ação |
|---|---|---|
| Repositórios / catálogo | Repository key e archive existem; adição/sync e colisões ainda exigem revisão de ponta a ponta | Verificar fluxo AddRepository/SyncRepository, erros de índice e colisão de package; não ocultar falhas |
| Coexistência por repositório | Bloqueada pela UNIQUE global package_name em extensions e PK package_name/source_id em variantes | Atualizar protótipo SQLite para o schema de produção atual; depois desenhar migration composta com rollback |
| Trigger package-only | Correção commitada no Tsunagu 6c37170137ff4badb597a5098ffc2f117d329e0f | Confirmar CI exata antes de marcar como validada |
| Runtime identity | Registry usa runtime ID, mas a persistência precisa ser conferida no schema real | Não assumir runtime_id persistente sem migration/coluna aplicada |
| Preferências / cookies | Source prefs ainda usam sourceId global; cookie store/User-Agent é compartilhado | Projetar namespace seguro por runtime/source com migração conservadora |
| Idiomas / variantes | Rotas exatas por sourceId existem, mas há compatibilidade legacy/default EN a revisar | Garantir PT-BR/EN/ALL sem troca silenciosa; validar Manga Ball e Xcomic até páginas reais |
| Backup / fontes ausentes | Proveniência e formatos têm limites conhecidos | Preservar obras e metadados; nunca religar origem ambígua por heurística |
| Moku Sync V2 | Protocolo/capability plumbing existe, capability continua vazia | Não anunciar nem habilitar V2 antes de projeções/readers/writers completos |
| Leitor / scroll / seleção de página | Bugs documentados e ainda abertos | Backlog posterior à fundação de extensões; só validar página real como parte da cadeia de fonte |

**Diretriz ativa:** corrigir defeitos existentes de extensões, repositórios e fontes, sem acrescentar funcionalidades. A rapidez atual de Biblioteca, Popular Right Now e Pesquisa Global foi confirmada pelo usuário e não deve regredir. O scroll do leitor e da Biblioteca não são prioridade desta etapa. Ver Prompt 7 no documento de continuidade e a correção de precedência no CURRENT_HANDOFF.
 
## Leitor — resultado do bloco de correções de 29/12/2026

| Área | Estado | Evidência / limite |
|---|---|---|
| Long Strip — saltos por âncora concorrente | Corrigido no código; Moku CI verde | Coordenador mantém a primeira âncora até o RAF de restauração; testes determinísticos de concorrência/geometria passaram no Desktop Validation do Moku HEAD `43a6e9d7d8390b59fccf40424ce1f4c1a04ca9dc`. Falta teste manual no WebView/Windows. |
| Single/Double — transição atrasada | Corrigido no código; Moku CI verde | Commit de transição verifica capítulo e página antes do commit; callbacks temporizados são invalidados por seek. Testes de epoch/guarda passaram no mesmo CI. |
| Seleção de página 1/T | Contrato validado; mapping preservado | REST Tsunagu é 1-based; Moku usa `i + 1`. Testes cobrem 1/7/10 em Single, spreads em Double e índice local/achatado em Long Strip. Sem inversão de array ou alteração de offset. Ainda falta confirmação manual do sintoma original. |
| G1/F1 — refresh de capítulos | Implementado; Moku CI verde | Refresh/retry usam `force` por fonte selecionada; erro de sync, fonte indisponível, resposta vazia ou mídia diferente é apresentado como falha. Capítulos locais permanecem visíveis. |
| G2/F4 — retomada de variante | Implementado; Moku CI verde | Rota obtém o capítulo persistido pelo ID, confirma media ID e carrega inventário por MediaSource row ID exato. Sem preferência pela variante ativa. Teste real no Home/Recentes ainda pendente. |
| G3/F3 — abertura pela Biblioteca | Proteção existente no HEAD; Moku CI verde | `routeForSavedLibrarySource` qualifica a fonte ativa/singular antes de consultar metadados; testes cobrem variante ativa, explícita e ambiguidade sem adivinhação. Testar obras reais/legadas manualmente. |
| G4 — capítulos locais com extensão ausente | Implementado no caminho do leitor; Moku CI verde, backend Tsunagu pendente | Leitura por MediaSource persistida não exige extensão instalada. O teste de integração Tsunagu para detached source está no HEAD atual, aguardando CI exata. |
| Artefato integrado / Windows | Pendente | Não foi produzido Setup desta rodada. Exige CI exata Tsunagu aprovada, workflow de Setup único e inspeção do manifesto/artefato; aceitação manual continua posterior. |

Moku HEAD `43a6e9d7d8390b59fccf40424ce1f4c1a04ca9dc`: Desktop Validation `52526981284` e Windows Rust Validation `52526981172` success. Nenhuma alteração de Library, Popular, Pesquisa Global, database migration, ou dados do usuário.
## G3/F3 — correção da origem persistida na Biblioteca (29/12/2026)

| Item | Estado | Evidência / limite |
|---|---|---|
| Causa | Confirmada | O query compacto da Biblioteca não retorna `sources`; a lógica anterior tentava decidir a variante salva a partir desse campo ausente e podia manter uma rota base. |
| Resolução | Implementada | Para rota da Biblioteca, carrega primeiro `media(id)`/registro persistido com `sources`, então qualifica a origem exata por owner/sourceId antes de chamar resolução de extensão. |
| Ambiguidade | Fail-closed | Metadados ausentes, múltiplas fontes sem único ativo ou mais de uma fonte ativa não escolhem idioma nem variante preferida. |
| Regressão | Testes adicionados | Ausência de metadados, fontes ambíguas e fontes múltiplas marcadas ativas. |
| CI | Verde no código SHA exato | Moku `db6f02335d573ef58133f9f364532f8369cb9a88`: Desktop run `52529394217` e Windows Rust run `52529394442` success. |
| Aceite manual | Pendente | Abrir itens reais da Biblioteca no Windows e confirmar PT-BR/EN/ALL e preservação de progresso. |

Sem alteração de Library list fields/performance, Popular, Pesquisa Global, schema ou dados do usuário.

## Leitor e candidato integrado — gate atualizado (29/12/2026)

- **Moku código:** `db6f02335d573ef58133f9f364532f8369cb9a88`; Desktop `52529394217` e Windows Rust `52529394442` passaram.
- **Tsunagu código:** `432afa17a2615903c6d4fafc904d14ff0e47a5ee`; CI completo `52528577612` passou no descendente documental `363c94e04c94870520bb68a70d4d5fd1a1335f0d`.
- **G3/F3:** a lista compacta omite sources; a ficha agora carrega `media(id)` primeiro, decide a fonte salva pelo row exato e falha fechada quando o registro não identifica owner único. Testes adicionados para source metadata ausente, ambiguidade e múltiplos owners ativos.
- **CI de documentação Tsunagu:** HEAD `deab19ddbe751fb73a870a9cbf0f66d8abfc0c93`, PR run `52530760818`, pendente no momento da atualização. Installer deve exigir success no HEAD exato antes de build.
- **Setup integrado:** workflow Windows Test Installer acionado por comentário-only change no YAML; aguarda automaticamente os gates exatos de ambos os forks.
- **Manual Windows:** ainda não executado. Confirmar reader Single/Double/Long Strip, scroll/seek, page N/T, retomada por Home/Recentes e fonte PT-BR/EN/ALL.
 
## Variante legada sem identidade runtime inequívoca — 29/12/2026

- Com `SourceID` persistido, leitura/refresh usam `extensionId@SourceID`.
- Sem `SourceID`, a inferência aceita apenas um runtime variant único por package + idioma.
- Quando a variante não é única/provável, o leitor mantém o inventário local pelo `mediaSourceId`, mas não usa a rota-base para sincronização remota. Refresh explícito reporta erro em vez de trocar idioma.
- Regressões cobrem base EN com múltiplas variantes PT-BR, package ausente, package diferente e agregação ALL.
- Este commit deve passar novamente por Moku Desktop/Rust e pelo Setup integrado; a execução anterior não valida esta correção nova.

## G1/F1 — seleção exata preservada também em refresh/retry; CI fechado (29/12/2026)

| Item | Estado | Evidência |
|---|---|---|
| Refresh/retry de variante | Implementado | Os handlers repassam `ChapterSourceRequest[]` da ficha; a execução de abertura mantém sua própria cópia para evitar cross-talk. |
| PT-BR / EN / ALL | Preservado | PT-BR e EN ficam isolados; ALL inclui apenas as fontes reais selecionadas. |
| Moku Desktop Validation | Success | Run `52534993995` no código SHA `63c0eb06ee0b9584e9c1d1b914116a6fa8817c1d`: diagnostics Svelte/TypeScript, translation checks, unit tests e build frontend. |
| Moku Windows Rust Validation | Success | Run `52534994000` no mesmo SHA; testes Tauri/Rust Windows concluídos. |
| Tsunagu CI | Success | Run `52533606128` no SHA `3508e317a0bb138e153e1a67bf6a2d22c0254472`: backend, Gradle sandbox e cross-compile. |
| Setup integrado | Pendente | Documentação foi atualizada depois dos SHAs de código; o workflow precisa fixar as pontas atuais e aguardar CI exata nelas. |
| Aceite manual | Pendente | Ainda requer teste Windows em leitor e ficha com fontes reais. |

## Leitor e P0 G1–G4 — status após correções (29/12/2026)

| Item | Estado | Evidência / limite |
|---|---|---|
| Long Strip — âncora concorrente | Implementado, CI verde | Coordenador conserva primeira âncora até o RAF; testes geométricos/unitários no Desktop Validation 52538693660. |
| Long Strip — seek ultrapassado | Implementado, CI verde | Epoch/token descarta alinhamento atrasado após tick; invalidado em troca de capítulo/unmount; teste no mesmo Desktop Validation. |
| Single/Double — transição obsoleta | Implementado, CI verde | Guardas chapter/page e invalidação de callbacks temporizados; testes no Desktop Validation. |
| Seleção N/T | Contrato verificado, testes verdes | API 1-based e Moku pageUrls[page - 1]; teste first/middle/last e spreads; nenhuma reordenação/offset alterado. Aceite manual pendente. |
| G1/F1 — refresh | Implementado, CI verde | Refresh/retry force com requests da source exata; falha remota/sem retorno/mídia errada reportada sem perder capítulos locais. |
| G2/F4 — retomar variante | Implementado, CI verde | Busca capítulo persistido por ID, valida mediaId, carrega inventário por MediaSource row ID. Aceite Home/Recentes pendente. |
| G3/F3 — abrir Biblioteca | Implementado, CI verde | Busca media detail com sources antes de resolver rota; ambiguous/missing source fail-closed, sem preferência global. Aceite manual pendente. |
| G4 — source indisponível | Implementado, CI verde | Seleciona somente uma source extension-backed indisponível ativa ou uma única indisponível total; lê chapters por row ID, sem fallback de idioma. Ambiguidade falha fechada. |
| CI funcional Moku | Success | Desktop 52538693660 e Windows Rust 52538693642, ambos no código SHA a01075b4c7e9306f1ae9ad402e4b0b920ae2da49. |
| CI funcional Tsunagu | Success | PR CI 52535662728, SHA c8430c6d71618e7be49523044e8847a049344797. |
| Setup / aceite Windows | Pendente | Próximo passo: build único com SHAs documentais exatos; depois instalar/testar em perfil Moku Test. |

Não alterar Biblioteca, Popular Right Now ou Pesquisa Global nesta rodada. Sem migrations, dados reais, backup ou merge.

## Retry offline e cancelamento de fade — confirmação final (29/12/2026)

| Item | Estado | Evidência |
|---|---|---|
| Fonte com extensionRemovedAt | Implementado | Considerada indisponível para seleção local; teste cobre leitura persistida. |
| Retry de fonte offline | Implementado | Usa never se todas as requests estão offline; force somente quando ao menos uma fonte selecionada está online. Testes cobrem local-only, online e ALL misto. |
| Fade de fronteira cancelado | Implementado | Seek limpa turning e boundaryFading; teste determinístico de estado visual. |
| Moku Desktop / Rust | Success | Runs 52540849156 e 52540849173, SHA a9fde5889210b186279dd56a206ec36b8db5012d. |
| Tsunagu CI | Success | PR run 52539659427, SHA 6d83d6b1c30607ceb390db14e76b296fea3b2e07. |
| Setup / Windows manual | Pendente | Próximo gate é o Setup integrado único e depois aceite visual no perfil Moku Test. |

Sem alteração de Library, Popular, Pesquisa Global, schema/migration ou dados do usuário.


## Reader reliability — Long Strip stale restoration fix (29/12/2026)

| Item | Estado | Evidência / limite |
|---|---|---|
| Long Strip — anchor after user takeover | Corrigido no código; CI verde | Wheel/drag/pointer/teclado invalida âncora e RAF pendentes; captura de reflow é suprimida durante controle manual. |
| Long Strip — stale seek/hold | Corrigido no código; CI verde | Epoch do viewer invalida alinhamento aguardando DOM tick; epoch do PageView impede hold de seek antigo após novo seek. |
| Long Strip — stale chapter resume | Corrigido no código; CI verde | Timer de restauração é cancelado em troca de capítulo/unmount/interação; hold de offset só quando existe offset não-zero salvo. |
| Regressoes determinísticas | Passaram | Testes novos em scrollHandler.test.ts e readerTransitionGuard.test.ts; Desktop Validation inclui toda a suíte unitária. |
| Page N/T | Contrato preservado | REST Tsunagu continua 1-based; Moku pede i+1 e indexa pageUrls[pageNumber-1]. Testes first/middle/last 1/7/10 já existentes permanecem. Sem array inversion/offset change. |
| Single / Double | Preservados | Guards contra transição assíncrona obsoleta permanecem; nenhum ajuste de agrupamento ou ordenação neste bloco. |
| G1/F1, G2/F4, G3/F3, G4 | Implementados nos SHAs atuais; CI verde | Refresh source-scoped, retomada por chapter ID e MediaSource row ID, Library source-exact/fail-closed e leitura persistida offline; aceite real em Windows ainda pendente. |
| Moku Desktop | Success | Run 52564116209 no workflow-only SHA 8f9d3407ace52fa1f8876bb2cda80ae27b9eb4c1; código funcional f4a5acc087ea0e8721eb016cbd28afe82ec66124 também passou run 52563825565. |
| Windows Rust | Success | Run 52564116368 no SHA 8f9d3407...; 13 testes passaram, 0 falhas. Código funcional run 52563823631 também success. |
| Tsunagu | Success | HEAD cae1e0ca4f2d5d488892571e201fe3ca642ce997, PR CI run 52541686335 success. |
| Setup / validação manual | Pendente | Windows Test Installer #187 (52564116409) em build Tauri no último checkpoint; ainda sem manifesto/payload publicado. Após Setup, validar WebView Windows e fontes PT-BR/EN/ALL reais. |

Biblioteca, scroll da Biblioteca, Popular Right Now e Pesquisa Global foram mantidos fora do diff. Sem schema/migration/banco real/dados Suwayomi/extensões de terceiros; PR #1 não foi mesclada; Sync V2 continua desabilitado.


## Integrated Windows candidate — Moku Test #29 (29/12/2026)

| Item | Estado | Evidência / limite |
|---|---|---|
| Long Strip — stale anchor / seek / resume | Implementado, Moku CI verde | Manual takeover invalida anchor RAF e seek pendente; stale hold/timer não sobrescreve seek/capítulo novo. Testes determinísticos adicionados. |
| Page N/T | Contrato preservado, testes automatizados | REST 1-based, Moku i+1, `pageUrls[pageNumber-1]`; first/middle/last e páginas 1/7/10 existentes passaram. Manual WebView pendente. |
| G1/F1–G4 | Implementação existente nos SHAs integrados; CI verde | Refresh source-scoped, exact chapter resume, Library exact-source routing e detached-source local chapters. Manual Home/Recentes/fonte real pendente. |
| Moku Desktop / Rust | Success | Runs 52564116209 / 52564116368 no workflow SHA 8f9d3407...; código funcional f4a5acc... também passou 52563825565 / 52563823631. |
| Tsunagu CI | Success | PR run 52541686335 no SHA exato cae1e0ca... |
| Windows x64 Setup | <badge color="success">Artifact published</badge> | Installer run 52564116409 success; target x86_64-pc-windows-msvc; Artifact 18163692451. |
| Setup SHA-256 / payload | Verificado | Setup d03f788b...; ZIP 997bc6b...; exatamente Setup + BUILD-MANIFEST + sidecar. |
| Aceite manual / runtime Windows | Pendente | Não houve instalação/execução no PC do usuário. Validar Long Strip late-load/manual takeover, N/T, Single/Double/Long Strip, capítulo/fronteira e Home/Recentes com fontes PT-BR/EN/ALL/detached. |

Perfil normal, Biblioteca, Popular e Pesquisa Global não foram alterados. Instalar somente com Moku normal/Tsunagu fechados; não executar Moku e Moku Test simultaneamente. Sem migrations/schema/banco real/dados Suwayomi/extensões terceiros; PR #1 sem merge; Sync V2 desabilitado.


## Post-Test #29 regression repair — pre-installer gate (29/12/2026)

| Item | Estado | Evidência / limite |
|---|---|---|
| Home rendering | Código corrigido, CI verde | Erro \`effect_update_depth_exceeded\` correlacionado ao \`$effect\` de rotação. Componentes Home e shared state restaurados ao #28. WebView manual ainda pendente. |
| Global Search / Popular | Baseline #28 restaurado, CI verde | Search, KeywordTab, Popular pagination helper e teste restaurados; request policy/source selection permanecem intactos. Primeiro resultado útil observado ~4,8s; pool observado cancelado ~69,8s, com fontes lentas/externas. Validar no novo Setup. |
| Source variant label in Preview | Implementado, unit/CI verde | Rótulo usa MediaSource/installed variant selecionada, não idioma genérico da obra; stale async labels guardados. Manual PT-BR/EN/ALL pendente. |
| Extension Library grouping | Implementado, unit/CI verde | Agrupa usando source rows exatas; escolhe único active ou única row e recusa ambiguidade. Contagem deduplica por obra/extensão. |
| Legacy data source identity | Investigação aberta | Migration 0034 pode ter preenchido \`legacy_source_id\` nulo com source ID preferencial EN. Hipótese, não confirmada por linha de mídia; sem remapeamento automático ou migration corretiva. |
| Moku Desktop / Rust | Success | Runs 52602129452 / 52602129483 no SHA \`b152a89332ad63249bd1e595606fadedb5649982\`. |
| Integrated Windows Setup | Ainda não gerado | Próximo gate é exact-SHA Tsunagu CI e workflow integrado Windows x64. |
| Manual Windows acceptance | Pendente | Instalar somente novo Setup e validar Home, Global Search, header PT-BR/EN/ALL, Biblioteca por extensão, busca/salvo Manga Ball/XCOMIC, Long Strip e modos de página. |

Nenhuma alteração ao DB real ou migration; perfil normal, dados Suwayomi e extensões de terceiros intocados. Moku normal e Tsunagu devem estar fechados durante teste do Moku Test.

## Aceite pós-Test #29 / candidato Test #30 (29/12/2026)

| Área | Resultado atual | Evidência / próximo gate |
|---|---|---|
| Home | Regressão corrigida em código | O efeito que causava effect_update_depth_exceeded foi removido ao restaurar Home/state/components ao baseline #28; testar no Setup #30. |
| Pesquisa Global / Popular | Baseline #28 restaurado | Search, KeywordTab e paginação Popular retornados ao código conhecido; validar velocidade e primeiro resultado no novo Setup. Latência externa permanece variável. |
| Biblioteca de extensões | Correção de UI aplicada | Agrupamento usa a MediaSource ativa exata e recusa fallback ambíguo; contagem por pacote deduplica uma obra. Testar Manga Ball/XCOMIC. |
| Preview de obra | Correção de UI aplicada | Nome/idioma deriva da variante selecionada, com proteção contra resposta assíncrona obsoleta. |
| Cabeçalho do leitor | Correção de UI aplicada | Resolve pelo Chapter.sourceId; fallback só para uma source request/linha inequívoca. Testes passam. |
| Identidade histórica das obras | Em investigação | Migration 0034 pode ter atribuído preferred EN a rows antigas sem legacy_source_id; hipótese ainda sem confirmação por obra. Sem remapeamento ou DB write. |
| Moku Desktop Validation | Success | SHA 7b294e961b4744422c355df67ea9d972c1ba4751, run 52605759096. |
| Windows Rust Validation | Success | SHA 7b294e961b4744422c355df67ea9d972c1ba4751, run 52605758303. |
| Tsunagu backend / sandbox CI | Success | SHA 537310c5180ed72d0b4b633edb087c19f8ba948d, PR-event run 52603302101. |
| Integrated Windows Setup #30 | In progress | Workflow #189 / run 52605758404; backend Go, sandbox JAR, trimmed JRE e staged validation success; Tauri desktop build ainda em execução na última checagem. |
| Manual Windows acceptance | Pendente | Só depois de validar e entregar Setup #30: Home, Global Search, Manga Ball/XCOMIC PT-BR/EN/ALL, preview/header, Long Strip e Single/Double. |

O workflow integrado #188 / run 52603439271 não inclui a correção final do cabeçalho e está supersedido. Não distribuir esse artefato. Nenhum perfil/DB do usuário, dado Suwayomi, fonte third-party, main/upstream ou PR #1 foi alterado/mesclado. Moku Test deve rodar sem Moku normal/Tsunagu simultâneos.

## Atualização — leitor e retomada (29/12/2026)

| Área | Estado comprovado nesta rodada | Limite / próximo gate |
|---|---|---|
| Single/Double peel fallback | Correção implementada; testes unitários e CI Moku verdes | Falta validação visual e de interação rápida no Windows |
| Double boundary retry | Retry obsoleto impedido por identidade capítulo/página; CI verde | Validar troca de capítulo enquanto imagens do spread carregam |
| Long Strip layout/scroll | Proporção decodificada reservada antes de renderizar imagem; CI verde | Falta teste manual de rolagem contínua com imagens carregando, incluindo scroll manual |
| Página 1-based / seek | Helper integrado ao caminho de navegação; testes cobrem primeira/intermediária/última em Single/Double; Long Strip tem cobertura de índice local | Confirmar visualmente N/T no Windows em todos os modos |
| Retomada G2/F4 | ID exato do capítulo preservado quando não consta na variante atualmente listada; Home abre a rota do capítulo persistido | Validar Home e Recentes com PT-BR/EN/ALL reais |
| G1/F1 refresh | Caminho force/source-scoped e erro de cancelamento/falha inspecionados; CI verde | Confirmar sync remoto, falha verdadeira e mensagem na ficha no Windows |
| G3/F3 fonte da Biblioteca | Resolução do source salvo e request source-scoped inspecionados | Validar que a fonte/idioma do item da Biblioteca é exatamente o aberto |
| G4 capítulos persistidos/offline | Leitura por MediaSource row ID e rota de capítulo persistido inspecionadas | Validar capítulos locais/downloads quando extensão/variante está ausente |
| F2/G6 trigger legado | Não alterado nesta rodada | Migration/testes sintéticos e revisão de vínculos ambíguos ainda necessários |
| G5 backup .tachibk | Não alterado nesta rodada | Auditoria/round-trip de progresso e histórico ainda necessários |
| ADR-0001 identidade composta | Sem migration nova; identidade continua parcialmente aplicada conforme auditoria | Gate de backup, schema sintético, IDs/FKs, compatibilidade e rollback |
| Moku Sync V2 | Continua incompleto/desabilitado | Não habilitar parcialmente |

### CI por SHA
- Moku 02c6b37205137f16f8fc3e79e6faa9d857f9345c: Desktop Validation run 52618876754 e Windows Rust Validation run 52618876733, ambos sucesso; frontend 581/581 testes, build de produção e Rust Windows passaram.
- Tsunagu 1accbeaf4f958d57e091e884427ebd0afb483c2f: CI run 52608213405, backend e sandbox sucesso.
- CI não representa aceite manual do leitor. Nenhum Setup integrado foi produzido nesta rodada.


## Reader reliability readiness update — 29/12/2026

This addendum supersedes older status rows that describe the reader and G1–G4 as wholly unimplemented. It records code/test status, not manual Windows acceptance.

| Area | Current state | Evidence / remaining gate |
|---|---|---|
| Long Strip anchor jumps | Fix implemented | Moku `9e18f35623fddc31be83e721362879994a1a63a2`; shared active-slot rule and late-reflow tests passed Moku Desktop CI. Manual WebView2 test remains. |
| Page N/T mapping | Contract investigated; no speculative offset/order change | REST 1-based; Moku tests cover first/middle/last and Double spreads; test visually in all three modes. |
| Asynchronous page order | Regression test added | Tsunagu `PageResolutionTest` checks out-of-order completion and pre-existing image URL; Gradle passed on test SHA `d04c4ee97a8b09855113bb3fa9306524ecdf1b03`. |
| G1/F1 refresh | Source-scoped implementation present and preserved | Force/retry and cancel/error handling inspected; real-source Windows test remains. |
| G2/F4 resume | Exact stored chapter ID and MediaSource path present and preserved | Home/Recentes test with inactive PT-BR/EN/ALL variants remains. |
| G3/F3 Library source | Saved-source resolution and fail-closed path present and preserved | Verify opened source matches saved source on Windows. |
| G4 offline chapters | Persisted MediaSource query path present and preserved | Verify ficha/reader with extension unavailable. |
| F2/G6, G5, ADR-0001, Sync V2 | Unchanged / gated | No migration or partial Sync V2 activation. |
| Moku CI | Success | Runs `52648158485` and `52648158509` on code SHA `9e18f35623fddc31be83e721362879994a1a63a2`. |
| Tsunagu CI | Final documentation-SHA gate pending | Test SHA `d04c4ee97a8b09855113bb3fa9306524ecdf1b03`: sandbox/Gradle and Go build/vet/test passed in run `52648640903`; cross-compile was still running at note time. |

One standalone Setup may be generated only after Moku Desktop, Windows Rust and Tsunagu CI all pass on the exact SHAs used by the installer. It is for manual Windows acceptance only; it does not close the reader blocker. Library/Library scroll, Popular and Global Search remain out of scope.

## Reader reliability update — 30/12/2026

| Área | Estado comprovado | Evidência / limite |
|---|---|---|
| Double spread cache | Corrigido no Moku | A identidade do cache inclui obra/capítulo, números físicos e URLs originais; evita aceitar imagem já resolvida de outro capítulo com os mesmos números. Testes cobrem capítulo diferente, URL diferente e identidade estável. |
| Numeração N/T | Corrigido o deslocamento comprovado | O leitor não descarta mais URLs de primeira/última página por proporção extrema antes de criar spreads; todos os URLs e sua ordem original são preservados, inclusive no prefetch adjacente. REST permanece 1-based. |
| Navegação física | Cobertura automatizada ampliada | Teste integrado verifica páginas 1, 7 e 10 contra URLs físicas originais em Single, Double e Long Strip. Double seleciona o spread que contém a página física selecionada. |
| Retomada de variante G2/F4 | Apresentação do leitor alinhada à origem exata | O snapshot em memória do leitor marca como ativa a MediaSource do capítulo persistido, sem persistir/alterar a preferência ativa da Biblioteca. Teste garante isolamento. |
| Long Strip / scroll | Correção anterior preservada; aceite ainda pendente | Regra de âncora ativa e testes de reflow permanecem. Nenhuma nova causa de salto em WebView2 foi comprovada nesta revisão; não declarar scroll visual aprovado antes do teste manual. |
| G1/F1 refresh | Implementação existente preservada | A ficha usa sync forçado e verifica erro/cancelamento antes de sucesso. Testes de modo force/local-only e requests source-scoped existem. Validação manual com fontes reais ainda pendente. |
| G3/F3 origem da Biblioteca | Implementação existente preservada | Resolve a MediaSource persistida antes de escolher uma rota de extensão; falha fechada em identidade ausente/ambígua. Validar no Windows com fontes reais. |
| G4 capítulos persistidos | Implementação existente preservada | Consulta por MediaSource row ID não exige extensão online; teste sintético cobre extensão removida e rejeita vazamento entre obras. A disponibilidade do inventário não implica conteúdo online sem extensão; páginas precisam estar baixadas ou a fonte estar disponível. |
| SQL 20/18 | Causa histórica identificada; build do usuário ainda não verificada | Código atual do Tsunagu usa projeção explícita em media_sources, não SELECT *; TestChaptersByStoredMediaSourceIDWhenExtensionUnavailable cobre o caminho com DB sintético. O log compartilhado marcou Tsunagu como dev (unknown), distinto do build versionado de Setup. Revalidar com o Setup integrado; não afirmar que o erro runtime foi encerrado sem esse teste. |
| Popular / Home / Biblioteca / Pesquisa Global | Sem alterações nesta rodada | As falhas/cancelamentos de Popular no diagnóstico são uma linha separada; estes fluxos permanecem fora do escopo para preservar o comportamento já testado. Biblioteca/scroll também não foi tocada. |
| F2/G6, G5, ADR-0001, Sync V2 | Não alterados / bloqueados | Sem migration, sem alteração de backup e Sync V2 continua desabilitado até os gates próprios. |

### SHAs e validação automatizada

- Moku código: 90e82e5aebcde6819584aa02c5c4ba7c2f50ccfc.
- Moku Desktop Validation: run 52653782090, sucesso — Svelte/TypeScript, verificações de tradução, 591/591 testes unitários e build frontend de produção.
- Windows Rust Validation: run 52653782135, sucesso — testes da biblioteca Tauri para Windows.
- Tsunagu código: e80ae9a3ff5de7e422ad137809a10abeb61cfda4; nenhum código Tsunagu foi alterado neste marco. Os testes de ordenação assíncrona PageResolutionTest e de leitura por MediaSource persistida continuam na branch.
- Os SHAs de documentação posteriores a esta nota ainda precisam de CI exato antes do workflow integrado.

### Aceite manual ainda obrigatório

Nenhum teste visual/runtime no Windows foi feito nesta etapa. Confirmar no Setup integrado: Single/Double/Long Strip; páginas 1, intermediária (7/10) e última; carregamento tardio de imagens; troca rápida de capítulo; scroll contínuo; retomada Home/Recentes em variantes não ativas; G1 refresh com sucesso e falha real; G3 origem salva; G4 capítulos persistidos sem extensão. Não distribuir build anterior que ainda contenha backend dev (unknown).

Nenhum banco real, migration, backup, dado Suwayomi, extensão de terceiros, main/upstream ou PR #1 foi alterado. Nenhum fluxo de Home, Popular, Biblioteca ou Pesquisa Global foi modificado.


## Continuação de trabalho — leitor, páginas vazias e pacote separado de extensões (30/12/2026 UTC)

### Contexto confirmado pelo teste manual mais recente
- O usuário confirmou que a maioria das Sources instaladas agora retorna conteúdo corretamente e que uma consulta direta à Source seleciona resultados em PT-BR.
- Uma obra/capítulo que falha ao abrir pelo Moku funciona na mesma Source pelo Suwayomi. Isso separa a capacidade da Source de servir o conteúdo do caminho específico usado pelo Moku para resolver a obra/capítulo importado.
- A biblioteca atual pode conter identidades/URLs preservadas por uma exportação antiga, feita quando a identificação das extensões estava incorreta. Essa hipótese é plausível e deve ser testada comparando uma obra importada com a mesma obra adicionada diretamente; ainda não está provada para cada título.
- Não limpar a instalação atual, não apagar a biblioteca e não solicitar novo endereço/perfil para o usuário nesta etapa. Preservar os dados atuais até o novo fluxo de exportação/importação passar os testes.

### Correções de leitor e resolução de páginas implementadas
- Moku commit `164c91c81c9bb71b9b7cde21e0940c72541bd9a2` acrescentou histerese à seleção do slot ativo em Long Strip: oscilações pequenas perto da divisa entre páginas mantêm temporariamente a página já rastreada; movimentos deliberados de várias páginas continuam podendo saltar diretamente ao slot de destino. PageView e LongstripViewer recebem o índice ativo anterior para usar a mesma regra.
- Moku commit `2678219601de558f1d3cdd9d5b93844bb6412f53` corrigiu o caso de início de capítulo em que um retorno antecipado da primeira página ignorava a histerese.
- Testes Moku adicionados para oscilações N/N-1 e saltos intencionais. A execução Moku Desktop Validation `52665286587` concluiu success: diagnósticos Svelte/TypeScript, verificações de tradução, 593 testes unitários e build frontend de produção passaram. A execução Windows Rust Validation `52665286616` concluiu success.
- Tsunagu commit `3e2d8b177a61477f7fa08524b593570481752835` mudou o resolver GraphQL de páginas: uma lista vazia agora é tratada como falha daquela tentativa dentro de `titles.Try`, permitindo tentar alternativas de idioma já aprovadas pelo filtro da fonte. Se todas as candidatas retornarem vazio, o resolver devolve a lista vazia normal para a interface, sem expor o sentinel interno.
- Testes Tsunagu cobrem preservação da lista de URLs/ordem e classificação de uma lista vazia como tentativa repetível. O fallback continua restrito às variantes com idioma conhecido e exatamente igual; não deve trocar PT-BR por EN, nem usar ALL/unknown como autorização de fallback.
- Limite do que foi comprovado: histerese foi implementada na seleção/tracking do Long Strip; ainda não demonstra que qualquer oscilação visual no Single/Double foi resolvida. A confirmação visual em uso real no Windows continua pendente.

### Pacote de extensões sem biblioteca
- Tsunagu commit `4421782e3b1d45c17142c68f41498e796938867f` adicionou o formato independente `.mokuext` (`moku-extension-pack`, versão 1), com manifest, URLs/chaves verificadas dos repositórios remotos utilizados e binários APK/JAR/JS das extensões instaladas. Cada binário é verificado por SHA-256.
- O pacote não contém `.tachibk`, obras, capítulos, progresso, histórico, capas ou configurações do Moku. O import usa somente o fluxo existente de restauração de repositórios/extensões e não executa importação de biblioteca.
- A exportação seleciona apenas repositórios remotos cuja identidade está comprovada e que sejam usados por extensões instaladas. Extensões Sideloaded sem proveniência demonstrável são excluídas; binário instalado ausente/ilegível bloqueia a exportação para não produzir um pacote incompleto.
- O leitor do formato valida tamanho, contagem, caminhos, symlinks, metadados dos repositórios, correspondência entre URL e repository_key, arquivos declarados e SHA-256. O limite atual é 250 extensões, 100 repositórios e o limite global do arquivo portátil.
- Novos testes verificam round-trip, ausência de biblioteca/configurações/capas e rejeição de extensão sem binário.
- Rotas registradas: `POST /api/extensions/export-pack` e `POST /api/extensions/import-pack`.
- Moku commit `31125c76e63970a8bc4ab2563f03472fde8286d9` adicionou em Armazenamento os comandos Exportar extensões instaladas e Importar pacote de extensões. A importação pede confirmação explícita porque o arquivo contém código executável e recarrega a lista de extensões instaladas.
- Limitação arquitetural não resolvida por este pacote: o banco/fluxo de extensões ainda não concluiu a coexistência integral de duas linhas com o mesmo packageName em repositórios distintos. `.mokuext` não habilita essa arquitetura por si só; a origem ambígua não deve ser assumida nem movida automaticamente.

### CI observado nesta etapa
- Moku Desktop Validation no SHA `2678219601de558f1d3cdd9d5b93844bb6412f53`: run `52665286587`, success.
- Windows Rust Validation no mesmo SHA: run `52665286616`, success.
- Tsunagu CI push no SHA `4421782e3b1d45c17142c68f41498e796938867f`: run `52665058732` foi cancelado antes de iniciar jobs; isso não é aprovação.
- Tsunagu CI do evento pull_request na PR #1, mesmo SHA: run `52665065442`; sandbox/Gradle concluiu success e backend estava em execução no momento deste registro. Atualizar a conclusão final somente depois de confirmar o resultado do backend e cross-compile.
- Nenhum Setup Windows integrado novo foi gerado nesta etapa. Nenhuma instalação do usuário, biblioteca real, banco real ou dados originais do Suwayomi foram alterados.
- Nenhuma migration SQLite, mudança de schema ou ativação do Moku Sync V2 foi feita.

### Validação manual e itens ainda abertos
1. Comparar a mesma obra/capítulo da Source em três caminhos: catálogo direto do Moku, obra antiga importada e obra nova adicionada manualmente. Registrar sourceId/variant, externalId da obra/capítulo e resultado sem registrar tokens/cookies.
2. Reproduzir um capítulo vazio conhecido no Suwayomi e no Moku. Se o Moku tentou fonte própria e alternativa PT-BR e ambas retornaram vazio, investigar diferença entre URL/capítulo salvo e a URL usada no Suwayomi; não atribuir automaticamente à extensão.
3. Validar Long Strip com rolagem lenta, roda/trackpad, parada e inversão junto à fronteira; conferir se o índice/progresso ainda salta para trás. Identificar explicitamente o modo de leitura quando ocorrer.
4. Fazer exportação `.mokuext` numa cópia de teste, inspecionar manifest e arquivos, importar em um perfil de teste existente e confirmar repositórios, variantes e extensões sem alterar a biblioteca. Não pedir ao usuário para limpar/resetar até passar o round-trip em fixture e CI.
5. O engasgo do scroll da Biblioteca/capas continua pendente e separado da histerese do leitor. Demora para carregar uma capa não é falha por si só; medir jank durante scroll com muitas linhas e cache frio/quente.
6. O round-trip `.tachibk` ainda precisa comparar campo a campo `lastPageRead`, `dateFetch` e `BackupHistory`; o pacote `.mokuext` não cobre esses dados.
7. Somente depois de CI Tsunagu verde e validação automatizada do pacote, gerar um novo Setup Windows x64 integrado. Não publicar/entregar ZIP portátil, build Linux/macOS ou artefato portátil; o entregável do projeto continua sendo Setup `.exe`.

### Registro técnico dos comandos/ações desta etapa
- Consulta dos heads de `work/windows-desktop`, leitura dos fontes pelos caminhos GitHub e inspeção dos diffs antes de cada escrita.
- Commits Moku: `164c91c8`, `26782196`, `31125c76`.
- Commits Tsunagu: `3e2d8b17`, `4421782e`.
- Actions Moku: `52665063379` (primeira execução, falha somente no novo teste de histerese), `52665286587` (Desktop Validation success), `52665286616` (Windows Rust Validation success).
- Actions Tsunagu: `52665058732` (push cancelado sem jobs), `52665065442` (PR #1; sandbox success e backend pendente no snapshot).

## Continuação — desempenho da Biblioteca e identidade dos binários no restore (30/12/2026 UTC)

### Biblioteca / scroll
- Moku commit \`a4ad87cb524716d3f88676484e68f126f517a14d\` reduziu o overscan da virtualização de 4 para 2 linhas no modo Grade e de 6 para 4 no modo Lista. As linhas visíveis continuam sempre montadas; a mudança reduz apenas cartões/capas fora da tela que ficam pré-montados.
- O objetivo é reduzir DOM, componentes e imagens simultaneamente montados, especialmente em monitores ultrawide que comportam muitas colunas. A hipótese de ganho precisa ser validada em uso real; o CI não mede fluidez visual. Há instrumentação local de scroll que registra intervalos de frame, long tasks, quantidade de itens montados e timing agregado das imagens sem exportar URLs/identificadores.
- Moku Desktop Validation run \`52665996781\` e Windows Rust Validation \`52665996793\`, no SHA acima, concluíram success. O frontend validou Svelte/TypeScript, traduções, testes unitários e build de produção.
- Não aumentar nem reduzir novamente o overscan sem observar resultado de scroll rápido e normal no Windows. A Biblioteca já é virtualizada; scroll jank residual pode vir de montagem de cartões, decode de capas, layout ou tarefas longas e precisa ser diferenciado pelos diagnósticos.

### Correção adicional do restore de extensões
- Durante a auditoria do fluxo real de importação, foi confirmado que o sandbox usa IDs locais (\`ext-<rowID>\` quando não há \`runtime_id\` persistido) para nomear arquivos e descarregar/carregar extensões. O restore antigo ainda tentava descarregar e gravar arquivos pelo \`packageName\`, identidade declarada pelo APK.
- Tsunagu commit \`9c7e0ebb7d7c443ddae80647390b2e5d1358df91\` atualiza o restore para descarregar pelo runtime ID confirmado na linha da extensão e gravar APK/JAR/JS em \`<ExtensionsDir>/<runtimeID>.<ext>\`, que é o contrato do ExtensionRegistry.
- Extensões desativadas que possuem binário passam a ser guardadas no caminho local correto sem serem carregadas na JVM durante a importação. A metadata só é restaurada se o pacote ainda estiver ligado ao repositório comprovado; colisões ou owners divergentes continuam falhando de forma conservadora.
- Foi adicionado \`portableExtensionArtifactPath\` e testes que cobrem o fallback legado \`ext-42.apk\`, um runtime ID persistido e rejeição de extensão sem identidade/tipo válido.
- Esta correção afeta tanto o restore do backup portátil completo quanto o adaptador \`.mokuext\`, porque ambos compartilham \`restorePortableExtensions\`. Ela não altera migrations nem cria suporte a duplicatas globais de packageName.

### CI e limites do snapshot
- Moku Desktop Validation \`52665996781\`: success. Moku Windows Rust Validation \`52665996793\`: success.
- Tsunagu PR CI após o runtime-restore commit: run \`52666686318\` (SHA \`9c7e0ebb7d7c443ddae80647390b2e5d1358df91\`) estava pendente na fila. O push run \`52666678519\` foi cancelado antes dos jobs por concorrência. O PR CI anterior \`52665684849\` continuava em execução no último snapshot. Nenhum desses estados pendentes/cancelados pode ser declarado verde.
- Nenhum novo Setup Windows x64 integrado foi produzido. Não foi feito teste manual de restore, exportação \`.mokuext\` ou desempenho real da Biblioteca nesta etapa.
- A exportação \`.mokuext\` continua limitada a extensões instaladas de repositórios remotos com identidade comprovada; não inclui Sideloaded sem proveniência, biblioteca, capítulos, progresso, capas ou configurações. O import pede confirmação porque contém código executável.
- Próximos gates: terminar CI Tsunagu nos SHAs finais; validar round-trip de \`.mokuext\` e restore de extensões habilitadas/desabilitadas em fixture isolado, incluindo caminhos runtime; depois gerar um único Setup Windows x64. Só então solicitar ao usuário teste sobre a instalação Moku Test existente, sem outro diretório e sem apagar a biblioteca antes de preservar backups.

## Validação final e fechamento do restore de extensões — 30/12/2026 UTC

### CI final do Tsunagu
- Tsunagu branch work/windows-desktop, SHA validado: 00b7b1fc8d5cf8bf1901c71072fc43201659e752.
- PR CI run 52670019194: completed/success.
- Job backend: go build ./..., go vet ./..., go test ./... e cross-compile terminaram success.
- Job sandbox: Gradle test terminou success.
- Durante o desenvolvimento, os runs 52667788166 e 52669223762 falharam somente em fixtures dos novos testes de caminho de artefato: primeiro o UUID de runtime do fixture não era RFC 4122 v4; depois a asserção ainda esperava o nome anterior em vez do UUID. Os fixtures foram corrigidos nos commits 5f244c1b38ce4ac4e801cabb82d754f41e419a16 e 00b7b1fc8d5cf8bf1901c71072fc43201659e752; a execução final confirmou todos os jobs.
- O Magic Nix Cache reportou rate limiting transitório (HTTP 418/ResourceExhausted) e FlakeHub sem token em alguns runners; apesar dos avisos, a execução final concluiu os testes e cross-compile com sucesso. Não confundir esses avisos de cache com falha do código.

### Restore e identidade dos binários
- O restore portátil usa agora o ID local do sandbox para descarregar extensões existentes, instalar/carregar binários e nomear o arquivo em disco. O packageName declarado pelo APK não é mais usado como caminho mutável do runtime.
- Extensões desativadas com binário são restauradas no caminho do runtime ID sem serem carregadas na JVM.
- Se uma extensão desativada não aparecer mais no índice remoto, o import pode recriar metadados temporariamente na namespace Sideloaded e reassociá-los somente ao repositório cuja URL/repository_key foi verificada no pacote. Se já houver registro do mesmo packageName pertencente a outro repositório ou de origem desconhecida, o restore preserva o owner atual e não o sobrescreve.
- A rota de restauração que baixa um APK/JAR do repositório quando o pacote não está embutido também carrega pela identidade local de runtime.
- Helper portableExtensionArtifactPath e testes cobrem runtime legado ext-<rowID>, UUID persistido e rejeição de tipo/identidade inválidos.

### Migração Suwayomi + Moku
- O pacote independente .mokuext contém somente repositórios remotos usados por extensões instaladas e seus binários APK/JAR/JS verificados por SHA-256. Não contém .tachibk, mangás, capítulos, histórico, progresso, capas ou configurações.
- A importação do .tachibk consulta ListExtensionsWithSourceIDForBackup, que faz LEFT JOIN de extension_source_variants e mapeia também Source IDs específicos de variantes de idioma, não somente o Source ID preferido do pacote.
- O mapa só associa um Source ID quando há um único candidato. Se o backup antigo não permitir provar a origem ou o ID for ambíguo, a obra continua preservada como fonte não atribuída; não escolher repositório por título/nome de extensão.
- Sequência prevista para a migração limpa: exportar o .mokuext do Moku atual; preservar o .tachibk atual do Suwayomi; depois de um Setup validado, restaurar primeiro repositórios/extensões e só então importar o .tachibk recém-exportado do Suwayomi. Não limpar a instalação ou a biblioteca antes de esses artefatos e o Setup estarem disponíveis e verificados.

### Estado dos dois forks após este bloco
- Moku code baseline com Long Strip histerese e redução de overscan da Biblioteca: a4ad87cb524716d3f88676484e68f126f517a14d. UI de export/import .mokuext em Settings/Storage: 31125c76e63970a8bc4ab2563f03472fde8286d9. A cabeça documental Moku anterior à próxima sincronização é 81507985300e3d307b5c34190aa463c29548319d.
- Moku Desktop Validation run 52667125435: success. Windows Rust Validation run 52667125438: success.
- Tsunagu code baseline validado: 00b7b1fc8d5cf8bf1901c71072fc43201659e752; final CI run 52670019194: success.
- Nenhum Setup Windows x64 novo foi gerado até esta anotação. O workflow Windows Test Installer só dispara com mudança deliberada em .github/workflows/windows-test-build.yml; a próxima atualização dessa referência será usada para iniciar um build integrado que fixa os dois SHAs e exige CI success exato antes de compilar.
- Nenhuma migration SQLite, alteração de Sync V2, merge da PR #1 ou modificação de dados do usuário/Suwayomi foi feita.

### Validação manual pendente
1. Testar o capítulo que funcionava no Suwayomi e retornava lista vazia no Moku, comparando Source direta, obra importada antiga e obra adicionada novamente com a Source já restaurada.
2. Confirmar no Windows se Long Strip deixou de oscilar entre N e N-1 ao passar devagar/rápido pela fronteira das páginas. Single/Double não devem ser considerados cobertos por essa correção sem reprodução no modo correspondente.
3. Avaliar a fluidez do scroll da Biblioteca após overscan Grade 2 / Lista 4. A CI não mede jank real, e demora de capa para carregar não é por si só falha.
4. Exportar/importar .mokuext e verificar repositórios, binários, extensões habilitadas/desabilitadas e variants sem alterar a biblioteca. Só depois fazer a migração .tachibk em cópia/ambiente preservado.

## Estado adicional — leitor e Setup integrado (30/12/2026)

| Área | Estado comprovado nesta rodada | Limite / próximo gate |
|---|---|---|
| Reconciliação #28 → atual | HEADs atuais identificados; mudanças posteriores aos snapshots auditados preservadas; sem checkout/rollback | Não retroceder para #28 |
| Contrato físico de páginas | Convenção 1-based conferida Moku → Tsunagu → sandbox; testes cobrem 1/7/10 e ordem concorrente | Validar visualmente em Windows; Double mostra o spread que contém N |
| Seek / progress bar | Guardas de contexto, release slot e clique duplicado cobertos por testes | Fluxo DOM/ponteiro real ainda requer reprodução manual |
| Long Strip / anchors | Decode antecipado, âncora, histerese e proteção contra resposta obsoleta presentes; testes unitários relevantes passam | Saltos visuais reportados não reproduzidos; não marcar como resolvido |
| G1/F1 | Refresh remoto source-scoped e falha explícita cobertos por testes | Teste com fonte real |
| G2/F4 | Origem/capítulo/progresso persistidos exatos e ativação da variante cobertos por testes | Home/Recentes no Windows |
| G3/F3 | Resolução da origem salva exata e falha fechada cobertas por testes | Abrir itens da Biblioteca no Windows |
| G4 | Inventário local por MediaSource separado da disponibilidade online | Páginas não baixadas exigem fonte; testar extensão indisponível |
| F2/G6 | Migration 0046 e teste sintético removem reassociação packageName-only | Nenhum banco real migrado |
| G5 / ADR-0001 / Sync V2 | Permanecem pendentes; Sync V2 desabilitado | Exigir testes de backup, identidade, integridade e rollback antes de avançar |
| CI / Setup | Moku Desktop 593/593, Moku Rust, Tsunagu PR CI e Setup integrado exatos passaram | Nenhum teste de runtime Windows executado nesta rodada |

SHAs: Moku 0b918d71342f5569372ca172387842106f5b6d31; Tsunagu 6db13ada751152436cd2832763a579683cdc2b2c. Runs: Moku Desktop 52671527515, Rust 52671527390, Tsunagu PR 52671378332, Installer 52671527535. Artifact: 18208338092; Setup SHA-256 11911ea191ee8ded81f36ca180402006b40a90a857aeb3816d4f9759dc5a8126.
## Observabilidade de sessão — novo gate (30/12/2026)

| Área | Evidência atual | Estado / gate |
|---|---|---|
| Leitor: scroll/página/âncora | JSON v3 tem dois eventos seek, nenhum timeline de scroll, troca de página ou âncora | Instrumentação insuficiente; criar timeline frontend amostrada e teste de evento pós-Promise |
| Biblioteca: irregularidade visual durante scroll | Dois frame gaps parciais sem estado da virtualização/cartões/imagens/reflow | Instrumentação insuficiente; registrar range virtualizado, cartão âncora, geometria, decode, ResizeObserver e long tasks |
| Capítulos/páginas: identidade e resultado vazio | Chapter/Chapters sem falhas contabilizadas, mas sem detalhe suficiente para distinguir zero páginas de erro/resolução incorreta | Backend precisa de trace correlacionado MediaSource/Source/extension/runtime, resultado count e classificação explícita |
| Home: navigation route missing | Log registra rejeições e boundary 500; usuário não percebeu falha ao testar | Anomalia não reproduzida; adicionar pathname de destino/chamada e monitorar, sem declarar regressão |
| Kagane | Startup registra metadado sem JAR; usuário não localiza a extensão na UI | Origem do registro ainda desconhecida; não remover automaticamente |
| Correlação frontend/backend | Sem diagnosticSessionId/requestId comuns comprovados no JSON e Backend Log | Definir IDs compartilhados, Build SHA e relógios monotônicos |
| Privacidade/overhead | Requisitos ainda não implementados | Ring buffer/sampling; não exportar URLs, tokens, cookies ou conteúdo; medir custo |

Este gate é observabilidade primeiro: não autoriza alterar a lógica de scroll/leitor/Biblioteca nem remover extensão antes que o novo diagnóstico consiga diferenciar as causas.
### Retificação — distinguir JSON geral do relatório dedicado da Biblioteca (30/12/2026)

| Área | Estado técnico corrigido | Próximo gate |
|---|---|---|
| Biblioteca — telemetria de scroll | Coletor já existe em libraryScrollDiagnostics.ts e LibraryGrid.svelte; relatório dedicado separado exportado pelas Configurações de Desempenho. Registra virtual range, itens renderizados, scrollTop/delta/velocidade, frame gaps, long tasks e timings de imagem. O usuário ainda não forneceu esse arquivo. | Analisar moku-library-scroll-*.json antes de alterar. Só complementar cartão âncora/reflow se a evidência demonstrar a lacuna. |
| Leitor — telemetria de scroll | performanceMetrics.ts registra seek e seleção de capítulo; PageView.measureScroll e LongstripViewer anchors não alimentam uma timeline de scroll no JSON atual. | Criar timeline frontend limitada para scroll/página/âncora/decode, com testes e overhead medido. |
### Resultado vazio de páginas — semântica GraphQL confirmada (30/12/2026)

| Evidência | Consequência | Gate |
|---|---|---|
| Tsunagu converte zero URLs em ErrNoPages para tentar variantes permitidas; após esgotar candidatos vazios, chapterResolver.Pages retorna []string{}, nil | GraphQL pode registrar sucesso mesmo quando o leitor recebe zero páginas | Telemetria por candidato com identidade source-scoped, cache hit/miss, pages_count e resultado empty/error/cancelled/timeout |
| Chapter sem falha no JSON | Não prova que páginas foram obtidas | Não usar o contador agregado como critério; correlacionar request ID e tentativa de fonte |
## Portabilidade e fontes multilíngues — novo gate (30/12/2026)

| Área | Estado atual | Próximo gate |
|---|---|---|
| .mokuext | UI/API e formato standalone já existem; exporta binários instalados e repositórios remotos associados, valida SHA-256 e estado enabled/disabled | Round-trip integrado em fixture; decidir inclusão de todos os repositórios remotos configurados e preflight claro para binários ausentes |
| Variantes no .mokuext | Binário restaurado deve reidratar variantes ao carregar; o manifesto não substitui o inventário completo de source variants | Provar que todos os Source IDs/idiomas são repersistidos após restore, inclusive extensões desativadas |
| .tachibk | Importador consulta Source IDs das variantes e associa somente se o ID for único; ambiguidade é preservada não atribuída | Testes PT-BR/EN/ALL, import repetido, extensão ausente e proveniência ambígua |
| Obras multilíngues | Source selection exata já existe em partes; não comprovado end-to-end para obras antigas/importadas e cada variante | Comparar busca direta vs importada; provar MediaSource exata até páginas reais e progresso |
| Constraints ADR-0001 | repository_key parcial em variants/media_sources; global UNIQUE(package_name) e PK package/source ainda limitam duplicatas multi-repositório | Teste sintético e plano de schema completo somente se casos reais exigirem |
| Progresso/histórico .tachibk | Exportação atual não preenche lastPageRead/dateFetch nem BackupHistory | Completar round-trip antes de qualquer migração limpa que dependa desses campos |
| Migração limpa | Nenhum restore round-trip manual/aceite integrado comprovado nesta fase | CI exata, Setup único, perfil Moku Test isolado e backups preservados |

O plano detalhado está em docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md. Documentar não significa implementação concluída.



## Retificação de escopo após confirmação do usuário (30/12/2026)

| Caminho | Estado confirmado pelo usuário | Gate correto |
|---|---|---|
| Pesquisa e resultados de extensões | Funciona | Não refatorar sem nova reprodução |
| Adicionar obra à Biblioteca | Funciona | Preservar e manter teste de não regressão |
| Ficha/detalhes da obra | Abre e funciona | Não tratar como falha geral de extensão |
| Listagem/abertura do capítulo | Capítulos aparecem e podem ser abertos/selecionados | Preservar o caminho |
| Leitura real do capítulo | Algumas obras falham somente ao obter/mostrar páginas | Capturar erro exato e localizar capítulo → MediaSource → URLs → imagens; corrigir só a etapa comprovada |
| Idioma de obras antigas da Biblioteca | Usuário suspeita de vínculos incorretos de importação/exportação legada | Comparar obra antiga importada com nova adicionada; não atribuir automaticamente ao APK atual |
| Teste com biblioteca limpa | Usuário pretende executar com Manga Ball/X-Men e depois aumentar o volume | Aguardar evidência; backups preservados; nenhum reset de AppData ou alteração do Suwayomi |

**Critério de aceite adicional:** a correção das páginas só será aceita se o caso de leitura anteriormente falho passar e os fluxos funcionais de busca, adição, ficha e capítulos permanecerem aprovados. A hipótese multilíngue continua limitada a extensões/casos que provem usar múltiplas variantes; não é diagnóstico geral nem autorização para migration/refatoração.



## Estado após teste limpo — prioridades revistas (30/12/2026)

| Área | Resultado observado pelo usuário | Estado / gate |
|---|---|---|
| Leitura de páginas | `This chapter has no pages` persiste em instalação limpa; mesma extensão/caso funciona no Suwayomi | **P0:** reproduzir e rastrear Source/MediaSource → chamada de páginas → URLs → obtenção de imagens; não refatorar extensões em geral |
| Idioma das fontes | Idiomas aparecem corretamente na instalação limpa | Preservar comportamento; problema de proveniência em obras antigas importadas fica separado |
| Add pela busca da source | `The source returned a different title. Nothing was added.`; falha com pasta e Saved All | P1: comparar identidade/título entre resultado clicado e payload do comando de adição |
| Add pela ficha da obra | Adiciona em pasta, mas não oferece Saved All | P1: padronizar opções sem quebrar o caminho que já funciona |
| Popular Right Now / preview | Add to folder funciona | Regressão positiva obrigatória |
| Adição lenta (XComic) | Algumas operações levam ~10 s e bloqueiam a janela; Manga Ball foi rápido | P1/P2: liberar a UI durante operação, mostrar estado/resultado, evitar duplicação; separar latência da source |
| Scroll da Biblioteca | ~30 obras sem reprodução do bug | Inconclusivo; ainda não equivale à biblioteca anterior de ~200 obras |
| Migração Suwayomi | Ainda falta validar export/import completo e idiomas de todos os itens | Após P0: .mokuext/repositórios e depois .tachibk com comparação de obras, idiomas, capítulos e progresso |
| Polimento do preview | Texto longo de metadados não tem reticências | Backlog; não implementar agora |
| Seleção múltipla | Poderia acelerar teste de grande biblioteca | Backlog; não implementar agora |

**Sequência obrigatória:** P0 páginas do capítulo → P1 adição pela busca/consistência Saved All → P1/P2 operação lenta sem bloquear UI → validação .mokuext/repositórios → importação integral do Suwayomi → recuperar funcionalidades antigas e só então novas melhorias.


## Leitura dos logs de sessão — 30/12/2026

| Área | Evidência nova | Estado / gate |
|---|---|---|
| This chapter has no pages | JSON não registra nenhuma abertura/leitura de capítulo nem resultado Pages; Chapters, Chapter e MediaSources não têm falhas | Causa não localizada; instrumentar Pages/GetPageURLs/HTTP/decode com request ID correlacionado |
| 18 falhas agregadas | Coincidem exatamente com 18 cancelamentos de PopularManga | Não são falhas de leitura; não contar como bugs da extensão |
| Variantes PT-BR | resolve_media_variant usa Source IDs PT-BR de Manga Ball e XCOMIC | Evidência positiva do catálogo; não prova caminho até páginas |
| FlareSolverr | Chrome não inicia; processo termina exit status 1 | Investigar serviço; só atribuir ao leitor se correlacionar a fonte/capítulo |
| Add pela Search | Uma transação titles.ForSources body_error sem causa/request ID | Pista insuficiente; instrumentar comparação de identidade/título |
| Adição à pasta | 67 operações AddMediaToFolder sem falha; máximo ~11,25 s | Latência real ocasional; origem e bloqueio UI ainda precisam ser separados |
| Cobertura do backend log | Termina 08:07:28; JSON gerado 08:13:55 local | Janela final ausente; capturar log completo e teste isolado |

docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md contém o relatório detalhado. Não fazer correção ampla de extensões, migration ou refatoração do leitor a partir destas métricas agregadas.


## Navegação do leitor — novo requisito e regressão confirmada (30/12/2026)

| Área | Evidência | Estado / gate |
|---|---|---|
| Página inicial ao trocar capítulo | Usuário solicita página 1 ao avançar ou voltar; também vale para seleção e avanço automático | Requisito definido; implementar sem apagar retomada do mesmo capítulo |
| Long Strip retorna a páginas anteriores | Reproduzido perto do fim do capítulo, associado à passagem automática para o próximo | Regressão confirmada manualmente; causa não localizada; prioridade alta |
| Telemetria do novo teste | 4 UpdateReadingProgress, 1 DownloaderStatus, zero falhas; readerInteractions vazio | Não descreve a navegação visual; adicionar timeline frontend correlacionada |
| Regressão de retomada | Reabrir o mesmo capítulo com progresso existente | Deve permanecer funcionando; caso obrigatório de não regressão |

A especificação e a matriz de teste estão em docs/READER_NAVIGATION_REGRESSION_2026-12-30.md. Nenhuma alteração funcional foi feita nesta etapa.

## Reader navigation round — 30/12/2026

| Área | Estado comprovado | Limite / próximo gate |
|---|---|---|
| Reconciliar #28 / auditorias | HEADs atuais preservados; Moku 877 commits após #28 e 233 após o snapshot auditado; Tsunagu 797 e 124, respectivamente | Nenhum rollback; mudanças posteriores mantidas |
| Troca de capítulo | Corrigido o alvo inicial: capítulo diferente começa em página 1; bookmark explícito continua prevalecendo | Testar picker, botões, swipe e limites Single/Double/Long Strip no Windows |
| Retomar o mesmo capítulo | Política separa `resume` de `first`; falha/retry preserva intenção de troca até sucesso | Teste manual de progresso salvo e Home/Recentes |
| Página física N/T | Contrato 1-based e URLs source-ordered conferidos; testes cobrem 1, 7 e 10 em Single/Double/Long Strip e resolução assíncrona fora de ordem | Seleção incorreta não reproduzida visualmente; não marcar como resolvida sem teste Windows |
| Long Strip / saltos | Guards de respostas obsoletas, decode, âncora e histerese existentes preservados; sem nova causa raiz comprovada | Aceite manual continua bloqueador; registrar modo e gatilho se persistir |
| Tsunagu | Sem mudança de código nesta rodada; REST, GraphQL, sandbox e testes auditados | CI exato do pin usado no Setup passou |
| G1/F1, G2/F4, G3/F3, G4 | Implementações source-scoped existentes preservadas; caminhos inspecionados | Exigir teste Windows real para fechar |
| F2/G6 | Migration 0046 remove trigger legado packageName-only; teste sintético presente | Nenhuma migration em DB do usuário |
| G5 / ADR-0001 / Sync V2 | Não alterados; Sync V2 permanece desabilitado | Backup/progresso, identidade composta, integridade e rollback ainda exigidos |
| Moku Desktop / Windows Rust | Runs `52748760133` e `52748760000`, success no SHA `dba30c9fc3d7f62d204afa3c9b07ab84e22d6879` | CI não substitui aceite visual |
| Tsunagu CI | Run `52740898324`, success no SHA `ddd4ce57ea7a33bd4554c7c9a906f4d381586592` | Nenhuma alteração de código Tsunagu na rodada |
| Setup integrado | Run `52748760005`, success; Artifact `18241540419`; Setup SHA-256 `a6d69dfcd574248b559759fad418bdad08677eae2683f069d924ea73a0150e9f` | Pronto para validação manual, não release de produção |

Biblioteca, Popular e Pesquisa Global permanecem sem alterações nesta rodada.


## Atualização — experimento isolado com upstream Moku 0.17/Tsunagu 0.10 (30/12/2026)

**Escopo:** adaptação seletiva nas branches `experiment/upstream-0.17`; nenhuma alteração funcional foi aplicada a `work/windows-desktop` neste marco.

| Área | Estado do experimento | Evidência / limite |
|---|---|---|
| Prefetch da Biblioteca | Adaptado no Moku experimental | Pré-carrega somente metadados da fonte exata quando o card recebe intenção; não inicia sync de capítulos. |
| Capas em tamanho de exibição | Adaptado em Moku + Tsunagu experimentais | Width snapping, cache de thumbnails e proxy seguro preservado. Frontend Moku, Windows Rust e Tsunagu CI (backend/vet/test/cross-compile/sandbox) passaram; aceitação visual no Windows ainda pendente. |
| Navegação de páginas grandes Single/Double | Adaptada no Moku experimental | Pan excedente antes da troca de página, com testes upstream importados/adaptados e integração à navegação do fork. Exige validação visual Windows. Não é correção do Long Strip. |
| Backup `.tachibk` | Adaptado no Tsunagu experimental | Página lida, histórico/duração e categorias vazias/ordem entram no round-trip. Teste de round-trip acrescentado e backend/cross-compile CI passou; falta validação adicional em perfil de backup descartável. Nenhum banco real foi migrado. |
| Variantes PT-BR/EN | Pendente | Preservado o modelo existente `@sourceId`, `extension_source_variants` e identidade por repositório. O formato upstream `package#sourceId` não foi transplantado. Falta provar o comportamento de Biblioteca/status de salvo: obra salva em PT-BR não pode aparecer como salva em EN. |
| UI para habilitar/desabilitar idiomas de uma extensão | Pendente | A interface/API upstream foi estudada, mas ainda não foi portada/adaptada ao modelo de IDs e armazenamento do fork. |
| Long Strip / retorno para páginas anteriores | Pendente / regressão aberta | A melhoria de pan Single/Double não resolve nem substitui a instrumentação/correção do retorno no Long Strip. |
| Setup integrado Windows | Não criado | CI automático completo; completar os testes de regressão, a validação de backup em perfil descartável e a aceitação visual antes de aprovar um artefato. Próxima versão, se a base 0.17 for adotada: `0.17.1`. |

### Heads e CI do experimento

- Moku experimental HEAD: `62e0b5be7abecc09555fc933af5e8542aca7cb87`.
- Tsunagu experimental HEAD: `b3baa5d95996b92f38440af04d0dc1c1ba7f6ab7`.
- Moku Desktop Validation: run [52845785357](https://github.com/mYagoSec/Moku/actions/runs/52845785357) — success.
- Moku Windows Rust Validation: run [52845785347](https://github.com/mYagoSec/Moku/actions/runs/52845785347) — success.
- Tsunagu CI: run [52845193171](https://github.com/mYagoSec/Tsunagu/actions/runs/52845193171) — success em sandbox, backend build/vet/test e cross-compile.

**Critério de saída:** não promover, mesclar ou gerar Setup do experimento até todos os checks terminarem, os testes de backup/identidade passarem e a validação visual de Single, Double e Long Strip confirmar que a experiência original não regrediu. A semântica PT-BR/EN na Biblioteca e o retorno de páginas no Long Strip permanecem gates separados.
### PT-BR/EN — bloqueio arquitetural confirmado (30/12/2026)

A distinção de `SourceID` e a tabela `extension_source_variants` não garantem salvamento independente. Em `titles.create()`, o Tsunagu procura qualquer variante por pacote + external ID (`LegacySourceID: 0`) e anexa o idioma adicional como nova `MediaSource` do mesmo `Media`. Como `Media.inLibrary` é title-level e `MediaSource` não possui flag de Biblioteca por variante, o resultado da outra língua pode herdar `inLibrary=true`. Isso explica o sintoma reportado e é incompatível com a semântica exigida do Suwayomi. Correção bloqueada até desenhar a identidade/estado de Biblioteca por variante e uma migração que preserve dados dependentes; não basta alterar o rótulo de idioma ou o indicador visual.

## Feedback manual do usuário sobre o Moku upstream 0.17 (30/12/2026)

| Área | Resultado no upstream observado pelo usuário | Direção para o fork |
|---|---|---|
| Biblioteca por idioma | Mesma obra salva por outra variante da mesma extensão aparece como entrada independente | Estudar e portar identidade/estado por variante; criar testes PT-BR x EN em salvar, lista, reabrir e progresso |
| Language / fontes | Filtro Language permite ALL e variantes; botão direito tem ações úteis | Portar filtro/context menu; explicitar EN como idioma próprio; ALL deve agregar, não substituir EN |
| Preferências globais | Usuário quer lista ordenada de idiomas no nível do aplicativo | Implementar somente depois de mapear API, persistência e precedência com o filtro por Source |
| Capítulos alternativos | Versões do mesmo capítulo aparecem agrupadas com contagem e expansor | Portar agrupamento e seleção da versão exata, exibindo idioma e origem |
| Biblioteca / capas | Capas rapidamente disponíveis, scroll preparado, melhor ambiência e descrição | Estudar cache/prefetch e preservar a apresentação aprovada |
| Ficha da obra | Capa já carregada na Biblioteca deveria aparecer imediatamente ao abrir detalhes | Reutilizar capa cacheada antes de aguardar outros metadados |
| Popular Right Now | Conteúdo/capas carregaram muito mais rápido no teste | Estudar as mudanças upstream relevantes sem perder cancelamento/concorrência |
| Progresso | Indicadores de progresso de obra e capítulo foram aprovados | Portar com identidade/progresso coerentes por variante |
| Pesquisa Global | Usuário continua considerando qualidade ruim e lentidão | Não portar como melhoria |
| Reader / Long Strip | Seleção/navegação ainda incerta no teste | Continuar como gate separado; sem aprovação geral do leitor |

O detalhamento e os critérios estão em docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md. Nenhum destes itens está marcado como implementado no fork apenas porque foi observado no upstream. A integração permanece seletiva e exige inspeção do código, testes e aceite visual no Windows.


## Leitor upstream Moku 0.17 — port em andamento (30/12/2026)

| Frente | Estado atual | Gate de saída |
|---|---|---|
| Long Strip renderer | Port parcial do upstream 0.17; estado por `chapterId + localIndex`, sem restauração automática de âncora por imagem | CI no HEAD final e teste Windows com scroll para frente/trás, late image load, auto-append e transição de capítulo |
| Identificação da página ativa | Busca binária/centro mais próximo alinhada ao upstream, sem histerese customizada anterior | Teste real garantindo progress/page/chapter corretos nas fronteiras e durante scroll contínuo |
| Single/Double page panner | `pagePan`, `pagePanner` e geometria `inspectPanRange` integrados parcialmente ao PageView/MangaReader | Teste Windows em página maior que viewport, wheel, pan, zoom, RTL/LTR e corner-entry/retomada |
| CI Moku | Runs iniciados em heads anteriores tiveram falhas de integração corrigidas; novo run deve ser conferido no HEAD atual | Moku Desktop Validation e Windows Rust Validation verdes no SHA exato final |
| Aceite manual / Setup | Ainda não executado; Setup não gerado | Não gerar/entregar Setup antes de CI verde e candidato coerente; pedir aceite Windows somente após port estável |

O usuário esclareceu que testou o leitor do upstream 0.17 sem perceber rollback; no fork, o retorno de páginas apareceu depois do rollback amplo feito para recuperar a Home. Essa evidência orienta priorizar o port do leitor upstream, mas não comprova ainda a causa. O usuário autorizou a integração; PR Moku #2 permanece draft e não mesclada. Moku branch: `integration/upstream-017-reader-port-20261230` (base `986db9536f0320a7607a74112d44a56511a82cec`); upstream: `6f758488e7a35f3d4c73833fbff3936e0e3f180b`. Tsunagu não recebeu mudanças funcionais nesta etapa.


### Atualização do gate de CI — panner 0.17 (30/12/2026)

A primeira verificação de Svelte/TypeScript após integrar `inspectPanRange` apontou uma declaração duplicada de `clampInspectPan`. Foi corrigida no Moku SHA `c0a071900719ad824cf088d122b15ffcf4f3581c`. **Status do CI no HEAD corrigido: pendente de confirmação.** Não avançar para Setup ou aceite manual até Moku Desktop Validation e Windows Rust Validation concluírem no HEAD exato. Port do leitor permanece parcial.


### CI atualizado — port do leitor upstream 0.17 (30/12/2026)

- Moku Desktop Validation run `52882624970`: **success** no Moku SHA `147748ad7cc90fa05aed3fb130cac4aec478a6e2` (Svelte/TS, traduções, unit tests e production build).
- Windows Rust Validation run `52882624926`: o passo de testes Rust nativos concluiu **success**, mas o workflow ainda constava em cleanup/in_progress na última consulta.
- Próximo gate: confirmar encerramento do Windows workflow; depois completar revisão funcional e preparar um candidato Setup somente quando o port estiver coeso. Ainda não há teste visual/aceite do usuário nem declaração de correção do rollback.


### Atualização — retenção Long Strip e ProgressSaver (30/12/2026)

| Item | Estado | Gate |
|---|---|---|
| Retenção Long Strip | Portado o limite de dois capítulos anteriores, com âncora visual e restauração do índice de progresso após o DOM trim | CI no HEAD atual e leitura de sessão longa atravessando 4+ capítulos, sem salto e com progresso correto |
| ProgressSaver | Módulo isolado + testes; flush em troca de capítulo/obra, coalescência por capítulo, estado `completed` do fork preservado | Unit tests e integração verificando progresso/retomada nas transições e ao fechar o leitor |
| CI pós-ProgressSaver | Pendente no HEAD `aaacf803519367fa94edd4881292f799abea93e2` | Desktop Validation e Windows Rust Validation verdes neste SHA exato ou mais recente |
| Aceite visual / Setup | Não executado | Não gerar Setup até CI final e port coerente; testar Long Strip em sessões longas e transição automática, Single/Double e retomada |

A regra de negócio do usuário — cada capítulo diferente começa na página 1, enquanto reabrir o mesmo capítulo mantém o progresso — continua sendo prioritária sobre a navegação default do upstream.


### Gate adicional do leitor — trim, ProgressSaver e zoom/pan (30/12/2026)

| Frente | Implementação | Gate atual |
|---|---|---|
| Trim Long Strip | Mantém capítulo atual + dois anteriores; compensa remoção via âncora e atualiza índice ativo | CI atual + teste de sessão 4+ capítulos e progresso sem salto |
| ProgressSaver | Módulo testável; flush na troca de capítulo/obra; coalesce no mesmo capítulo; completed preservado | CI atual + teste de transições/retomada no Windows |
| Pan sob CSS zoom | Composição entre transform e CSS zoom adicionada a includeCssZoom; testes puros novos | CI atual + validação visual em Single/Double com zoom, pan e RTL/LTR |
| CI intermediário | Desktop 52883405741 success antes do ProgressSaver; Desktop 52883718957 falhou só no mock e foi corrigido; Windows runs intermediários cancelados | Revalidar SHA atual 760da68fcb9f949cce0260034e95dc3fdd42d42f |

Não houve Setup nem aceite manual. A regra de iniciar capítulo novo na página 1 continua obrigatória.


### Gate de validação consolidada — leitor upstream 0.17 (30/12/2026)

| Check | Resultado no código SHA 690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d | Estado |
|---|---|---|
| Svelte / TypeScript | Success | <badge color="success">Passou</badge> |
| Interface translations | Success | <badge color="success">Passou</badge> |
| Unit tests | 618 pass / 0 fail | <badge color="success">Passou</badge> |
| Production frontend build | Success | <badge color="success">Passou</badge> |
| Windows Rust unit tests | Step success; workflow cleanup ainda pendente na última consulta | Confirmar fechamento do run |
| Manual reader acceptance | Não realizado | Pendente |
| Setup Windows | Não gerado | Bloqueado até aceite manual |

A revisão preserva o índice de Long Strip ao anexar capítulos e faz reset somente ao trocar o capítulo-base; ProgressSaver faz flush por identidade obra/capítulo. A integração permanece parcial e não declara rollback corrigido.


### Snapshot — candidato Moku Test 0.17.1 (31/12/2026)

| Frente | Resultado | Estado |
|---|---|---|
| Desktop Validation no Moku SHA 0aea6bb254629ce4c2cdee75e861f5921fa2deaa | Run 52897316109, 618/618 testes, diagnostics, traduções e build | Passou |
| Windows Rust Validation no mesmo SHA | Run 52897316069, workflow success | Passou |
| Tsunagu CI no SHA 296015172b9d55404c51c20244ed03c43e743aa2 | Run 52856369118, success | Passou |
| Backend Tsunagu Windows + sandbox JAR + runtime Java reduzido | Construídos do fork e validados no workflow de instalador | Passou |
| Moku Test Windows Setup | Run 52897308471, artifact 18303002278; Setup, sidecar e manifesto; SHA-256 conferido | Gerado |
| Arquitetura interna instalada | Target de build x64; envelope NSIS observado como PE32/i386; executável interno não extraído isoladamente | Confirmar no Windows |
| Aceite manual do leitor | Não executado | Pendente |
| Correção definitiva do rollback | Não comprovada por CI/build; depende de teste manual | Não declarar resolvido |
| PR #2 | Draft, aberta, não mesclada | Aguardar aceite |

Setup: Moku-Test_0.17.1_x64-setup.exe, 125.082.370 bytes, SHA-256 9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831. Artefato com exatamente três arquivos: Setup, checksum e manifesto. O build usa identificador de aplicação separado io.github.MokuProject.Moku.Test e hooks de instalador de teste vazios.

Próximo gate: teste no Windows de Long Strip atravessando 4+ capítulos, append/transições, scroll para trás, trim, progresso/retomada e Single/Double com pan/zoom/wheel/RTL/LTR. Preservar a regra aprovada: capítulo diferente inicia na página 1; reabrir o mesmo capítulo retoma o progresso.


## Retificação de prioridade e prontidão — teste real Moku Test 0.17.1 (31/12/2026)

A aceitação manual do Setup 0.17.1 foi **reprovada pelo usuário**: o Long Strip ainda apresenta rollback/repetição de páginas (relatado como mais frequente), os problemas anteriores do leitor persistem e a barra inferior de progresso/página fica cortada em janela não maximizada. CI verde e artefato válido não substituem o aceite funcional.

| Área | Estado após o relato de 31/12 | Próximo gate / critério objetivo |
|---|---|---|
| Leitor Long Strip / rollback | **P0 — aberto.** Correção experimental commitada em Moku `7932af56fbad07a370e79477aaa4c6a40bc74ce7`: pré-decode das imagens, âncora da página sob a read-line, seleção de página compartilhada entre PageView/âncora, cancelamento em navegação manual. Causa raiz ainda não provada. | CI no SHA exato; depois teste Windows com 4+ capítulos, late image loads, auto-append, scroll para trás, trim, transição e retomada, sem retrocesso/repetição. |
| Barra inferior de progresso/página | **P1 — aberto até validação.** CSS alterado para respeitar os limites do contêiner do leitor, não `100vw`. | CI; redimensionar janela normalizada/maximizada e verificar todos os controles/indicador sem clipping horizontal ou vertical. |
| Reader Single/Double, pan/zoom e navegação | Port parcial permanece; sem aceite visual do usuário nesta branch. | Validar navegação, capítulo inicia na página 1, retomada do mesmo capítulo, pan/zoom/wheel/RTL/LTR e atalhos. |
| Extensões conforme aceite upstream 0.17 | Não iniciada nesta etapa; requisitos preservados em `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`. | Só iniciar após todos os gates do leitor passarem e aceite funcional Windows. Implementar por requisito, sem merge amplo; Global Search fora do escopo. |
| Setup 0.17.1 | Gerado e testado pelo usuário, mas **não aceito funcionalmente**. | Não gerar outro Setup até novo CI completo e validação do candidato. Versão nova exclusiva conforme `docs/BUILD_VERSIONING_POLICY.md`. |

### Ordem aprovada em 31/12/2026

1. Leitor upstream Moku 0.17: corrigir rollback/repetição e responsividade da barra; concluir testes/aceite Windows.
2. Depois, trabalhar o conjunto de extensões aprovado pelo usuário no teste original Moku 0.17.
3. Não promover nem mesclar PR #2 sem autorização explícita.

Esta ordem supersede a prioridade extension-first registrada em 29/12/2026.

### CI inicial da correção de leitor

- Moku Desktop Validation run `52920742286`: queued no SHA `7932af56fbad07a370e79477aaa4c6a40bc74ce7`.
- Moku Windows Rust Validation run `52920742289`: queued no mesmo SHA.
- Nenhum teste local, validação visual, novo Setup ou aceite funcional ocorreu nesta etapa documental.


### Resultado final dos workflows — correção inicial do leitor (31/12/2026)

- [Moku Desktop Validation run 52920742286](https://github.com/mYagoSec/Moku/actions/runs/52920742286), commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7`: success — Svelte/TypeScript diagnostics, translations, 618/618 unit tests, production frontend build.
- [Windows Rust Validation run 52920742289](https://github.com/mYagoSec/Moku/actions/runs/52920742289), mesmo SHA: success — 13 Windows Tauri library tests passed, 0 failed.
- CI automatizado passou. **Aceite visual/funcional do leitor continua pendente**; não marcar rollback ou barra como corrigidos em produção até teste manual no Windows.
- Setup novo não gerado. O usuário ainda precisa verificar o candidato final depois dos gates de reader.


### Regressão do índice durante o trim — correção experimental em 31/12/2026

O diff upstream 0.17.0 vs fork identificou diferença no momento da reindexação durante `trimStrip`: upstream remove chunks e chama `notifyScrollCenter` no callback síncrono de `holdInPlace`; o fork aguardava `.then()` pós-`tick()` para reindexar e notificar. Isso poderia fazer o índice antigo ser reaplicado após atualização visual. Hipótese, ainda não causa raiz confirmada.

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51` alinha a ordem ao upstream e preserva a raiz e identidade do fork. CI pendente no momento deste registro; não existe Setup novo. Gate funcional: auto-append com 4+ capítulos, trim depois de mais dois capítulos, scroll manual antes/durante/após o trim, reversão, página/progresso corretos e barra inferior em janela não maximizada.


### Resultado CI da correção de ordem do trim — 31/12/2026

Moku SHA `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`:
- Desktop Validation run `52922514808`: success — Svelte/TypeScript sem erros (41 warnings), traduções, 618/618 unit tests e build de produção.
- Windows Rust Validation run `52922514773`: success — 13/13 testes, 0 falhas.
Aceite funcional/visual continua pendente; nenhum Setup novo gerado. Não marcar rollback corrigido até teste real no Windows.


### Candidato 0.17.2: CI e artefato concluídos, aceite funcional pendente (31/12/2026)

Moku Test `0.17.2` foi gerado e teve a integridade do artefato verificada. Isso não fecha o gate funcional do leitor.

| Área | Estado | Evidência / próximo gate |
|---|---|---|
| Rollback/trim Long Strip | **P0 — aceite funcional pendente.** | Pré-decode/âncora, rebase síncrono no trim e helper com quatro testes puros. CI passou. Exigir sessão real com 4+ capítulos, auto-append, trim repetido e scroll reverso sem páginas antigas. |
| Barra inferior em janela restaurada/containerizada | **P1 — aceite visual pendente.** | Barra `position:absolute` ancorada à raiz do leitor. Testar redimensionamento/restauração e `readerContainerized`. |
| Frontend Desktop | **CI aprovada.** | [Run 52924748717](https://github.com/mYagoSec/Moku/actions/runs/52924748717): 622/622 testes; 0 erros Svelte/TypeScript (41 warnings); traduções e build de produção passaram. |
| Rust Windows | **CI aprovada.** | [Run 52924748716](https://github.com/mYagoSec/Moku/actions/runs/52924748716): 13/13 testes passaram. |
| Setup | **Gerado; aguarda teste do usuário.** | [Installer run 52924743080](https://github.com/mYagoSec/Moku/actions/runs/52924743080); `Moku-Test_0.17.2_x64-setup.exe`, SHA-256 `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3`. |
| Extensões upstream 0.17 | **Ainda não iniciadas.** | Só iniciar após aceite funcional do leitor conforme `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`. Pesquisa Global fora do escopo. |

Não houve merge para branch estável. PR #2 continua draft. Próximo gate: validação manual do Setup 0.17.2 no Windows.
