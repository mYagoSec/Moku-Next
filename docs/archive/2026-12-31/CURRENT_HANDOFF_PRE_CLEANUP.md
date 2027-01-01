# Moku + Tsunagu — estado atual e próxima etapa

**Atualizado:** 28/12/2026  
**Finalidade:** este é o resumo de retomada rápida para uma nova conversa. Leia este arquivo antes dos READMEs e do `PROJECT_CONTEXT.md`. O histórico técnico detalhado continua no `PROJECT_CONTEXT.md`, nos arquivos de arquivo histórico e no plano de feedback do Moku.

## Em uma frase

Não estamos recomeçando. A instrumentação de escala nativa do Windows, DPR, zoom interno e viewport já passou nos gates exatos do Moku e do Tsunagu. O novo Setup Moku Test 0.16.0 foi compilado, teve manifesto, conteúdo e SHA-256 verificados e está pronto para validação manual no perfil isolado. Seek e Chapter Picker não são pendências.

## Repositórios e limites

| Repositório | Branch | Código funcional incluído no Setup atual |
|---|---|---|
| [mYagoSec/Moku](https://github.com/mYagoSec/Moku) | `work/windows-desktop` | `bd2415e939e3d2d79940b1c1403158f703f13607` |
| [mYagoSec/Tsunagu](https://github.com/mYagoSec/Tsunagu) | `work/windows-desktop` | `1221c4ecd3419a9b5e22b29a2fa5c9a6e38f891d` |

**Regras:** não tocar em `main`, upstreams ou nos dados originais do Suwayomi. Tsunagu PR #1 continua aberta como draft e não pode ser mesclada. Moku Test é separado da instalação normal; builds Windows são Setup x64 isolados, sem Portable ZIP, tags ou releases.

## O que esta conversa decidiu

O usuário leu e compartilhou a auditoria do Claude de 25/12/2026. A conclusão foi aproveitada, mas com ressalvas: o relatório não executou testes, não validou o Windows e usa benchmarks SQLite sintéticos. Ele serve como mapa técnico, não como prova de velocidade.

A estratégia aprovada é **limpar primeiro, consolidar depois, expandir por último**. Isso não significa apagar código antigo em massa. Preservar testes, caches, proteções contra respostas stale, controle de concorrência, lazy-loading e instrumentação que ainda ajuda a diagnosticar.

### Achados de maior prioridade

1. **`downloadFolderPath` calculado na listagem:** remover o campo da query da lista e buscá-lo só quando o usuário clicar para abrir a pasta. Manter compatibilidade de manga/novel e casos sem download; a consulta de detalhe da obra é distinta.
2. **Leitura SQLite que abria transação `immediate`:** correção já implementada no Tsunagu. O lookup legado por packageName agora faz uma query limitada a dois registros, preserva erro para ambiguidades e hidrata `runtime_id`.
3. **Scanner local/prune:** hoje lê paths de múltiplas tabelas e depois verifica o root local. Medir contagem e `prune_db_read_ms` primeiro; então filtrar com cuidado e preservar downloads comuns.
4. **FlareSolverr always-ready:** Moku força `MOKU_AUTO_FLARESOLVERR=1`; Tsunagu já possui gestão demand-driven e timeout ocioso. Não alterar padrão até validar a primeira resolução Cloudflare. A configuração sempre pronta foi uma preferência operacional anterior para evitar desafios falhos.
5. **Leitor:** o posicionamento de capítulo, seek e Chapter Picker já estão corrigidos; não são tarefas nem gates pendentes deste ciclo.
6. **Identidade de extensões:** ADR está parcialmente implementada, mas banco/API/sandbox/prefs/cookies/backup ainda não fecham o isolamento. Não fazer migration de produção nem ativar Sync V2 ainda.

### O que não remover

Não apagar testes existentes, cache do leitor, carga preguiçosa, proteções contra resultados obsoletos, controle de concorrência, ou métricas úteis por parecerem complexos. A limpeza deve remover trabalho duplicado/adiantado ou simplificar caminho provadamente desnecessário, com testes.

## Estado atual do ciclo — 28/12/2026

### Moku
- Código funcional mais recente incluído no candidato: `00dc4027b0b75fac5c50a34d738aa9da26feaf1d`. A cadeia imediatamente anterior contém a recuperação instrumentada da Home, persistência e deduplicação dos diagnósticos, espera pelo READY do backend e pré-carga do snapshot completo da Biblioteca no connect.
- Commit `d42e405d1bdd4695bde9b11b6cb15256d16ea286` muda somente o comentário de `.github/workflows/windows-test-build.yml` para disparar uma build integrada intencional; não altera código de runtime.
- Moku Desktop Validation `52204509235` e Windows Rust Validation `52204509222` passaram no SHA exato `d42e405d1bdd4695bde9b11b6cb15256d16ea286`.

### Tsunagu
- Branch fixada no candidato: `f999e0794b718ef658f280c821ab802b1fc1583b`. A pré-carga de capas faz a varredura e tenta drenar a fila por até três minutos; ao atingir o prazo, o servidor publica READY com estado parcial e mantém os workers ativos sob o contexto de vida do servidor.
- Metadata backfill saiu do caminho crítico e passou a executar em background. A varredura inicial contabiliza títulos sem candidato conhecido, além de enfileiradas, guardadas, falhadas e pendentes.
- A obtenção protegida da capa respeita o SourceID da fonte ativa; metadados de idioma das extensões são hidratados antes do READY, e falhas de verificação invalidam variantes antigas em vez de mostrá-las como confiáveis.
- CI exata PR `52200775978` passou (backend build/vet/test, cross-compile e Gradle sandbox). A PR #1 continua draft/open contra `main`; não fazer merge.

### Próximos passos exatos
1. Instalar somente o Setup descrito no bloco final deste handoff, no perfil isolado **Moku Test**.
2. Confirmar READY e Home. Se surgir HTTP 500 ou tela preta, copiar Backend Log e Performance JSON da mesma sessão; procurar `display_context` com escala nativa 1,25/125%, DPR, `uiZoom` e viewport separados.
3. Conferir `cover_warmup_startup`, contagens guardadas/falhadas/sem candidato/pendentes e os arquivos de capa realmente presentes no cache. Falhas 403/DNS/404/timeout da origem continuam falhas reais.
4. Medir Biblioteca fria/quente, A–Z versus `latestUploaded` e scroll longo; salvar Performance JSON e Backend Log sincronizados. O relatório de scroll agora usa schemaVersion 3 e contém `platformScaleFactor`.
5. Validar Manga Ball PT-BR e X Comic PT-BR até as imagens reais: rota `extensionId@SourceID`, idioma/linha `MediaSource`, capítulos e conteúdo efetivamente entregue.
6. Só abrir outra correção depois de analisar essas evidências e identificar a camada responsável.


O posicionamento do capítulo, seek e Chapter Picker estão encerrados e fora da lista de validação pendente; só reabrir com nova solicitação explícita ou regressão comprovada.

## Contexto técnico essencial

- Moku: Svelte 5/WebView2 + Tauri/Rust. Tsunagu: Go + GraphQL + SQLite WAL. Sandbox: JVM/Kotlin com classloader por extensão.
- Prioridade máxima permanente: responsividade e reprodução estável; RAM baixa não é objetivo isolado. Evitar carga/polling/trabalho de fundo que disputa SQLite, CPU ou disco com leitura e navegação.
- Usuário usa Windows 10, Ryzen 5 2400G, RTX 2060, 16 GB RAM 2400 MHz e sistema em HDD externo; não sugerir compras de hardware.
- Upscale e tradução: avaliar motores externos no PC primeiro (Upscayl/Koharu etc.), sem embutir modelos e sem executar processamento no caminho crítico do leitor. Prepare Chapters fica para depois.

## Sobre o histórico

Este resumo preserva decisões, estado técnico, commits, CI, riscos e próximos passos desta conversa. **Não é a transcrição literal de cada mensagem.** A história mais antiga e os detalhes de implementações/testes continuam no `PROJECT_CONTEXT.md`, `PROJECT_CONTEXT_ARCHIVE_2026-12-20.md` e `USER_FEEDBACK_AND_REMEDIATION_ARCHIVE_2026-12-20.md`. Não pedir ao usuário para recontar o que já está registrado.

## Atualização do bloco de trabalho — 25/12/2026

### Verificações mais recentes

- Moku Windows Test Installer #31 (`51748820870`): Gradle sandbox JAR, jlink runtime e validação dos componentes staged passaram. A compilação Tauri/Windows ainda estava rodando no último snapshot; nenhum instalador foi liberado.
- Moku Desktop Validation #817 (`51748820871`): passou.
- Moku Docs/Validation #818 (`51749243934`): verificações Svelte/TypeScript, traduções, testes unitários e build de produção passaram.
- Tsunagu CI #1284 (`51748991497`): testes do sandbox passaram, build/vet/test do backend passaram, cross-compile estava em andamento.
- PR #1 Tsunagu continua aberta como draft, base `main`, sem merge.

### Cuidados técnicos confirmados

- Não filtrar prune somente por prefixo simples: caminhos CBZ/ZIP e DOCX são encapsulados e precisam ser desempacotados conforme `ZipPagePath`/`DocxBookPath` antes de aplicar `inRoot`. Manter dados fora da biblioteca intactos.
- Não usar a query GraphQL `media(id)` para obter a pasta sob demanda: ela chama `EnsureHydrated`, agenda `EnsureChapters` e marca `TouchMediaViewed`. A busca lazy deve ser dedicada e sem esses efeitos.
- A primeira otimização SQLite não altera `_txlock=immediate` global; remove somente a transação desnecessária do lookup de compatibilidade.

### Estado

A correção de Gradle superou a etapa em que falhava antes, mas ainda aguardamos o resultado final do instalador. O backend test/vet passou, mas o cross-compile precisa concluir. Não iniciar baseline manual até o Setup Moku Test passar pelas verificações finais de integridade.

## Próximo marco — pasta de downloads sob demanda (25/12/2026)

### Implementação commitada

- Moku `72616b4a46036a4def17232c354f3eb0b718ce3a`: remove `downloadFolderPath` da query paginada da biblioteca e do OrphanedDownloads; mantém o campo na consulta de detalhe. A ação Abrir pasta busca o caminho só no clique.
- Tsunagu `04c14b1db4ded4c476e48aab93134d7f088eac0b`: novo GET autenticado `/api/library/download-folder-path/{mediaID}`; SELECT read-only, sem histórico de visualização ou sincronização de capítulos.
- Regra de pasta compartilhada entre REST e o resolver GraphQL existente; testes para manga, CBZ, novel, anime, sem download e HTTP inválido.

### CI atualizado

- Moku Desktop Validation #820 (`51751070534`): passou.
- Moku Windows Installer #32 (`51751070475`): em andamento no último snapshot. Não usar o artefato antigo.
- Moku Windows Installer #31 (`51748820870`): terminou success e gerou artefato, mas usa head anterior à mudança de pasta sob demanda.
- Tsunagu CI #1288 (`51751015825`): sandbox success; backend build/vet/test ainda em execução no último snapshot.

### Observação de compatibilidade

O novo endpoint precisa existir no Tsunagu conectado. Em servidores antigos, o clique falha com o aviso de localização; **não fazer fallback automático para `media(id)`**, porque essa consulta marca a obra como vista e inicia o fluxo de capítulos. O campo de detalhe continua no GraphQL para clientes compatíveis; a listagem agora é leve.


## Atualização de retomada — 25/12/2026 — CI e Setup Moku Test

### Resultado mais recente

- **Tsunagu push #1288: success integral** no commit `04c14b1db4ded4c476e48aab93134d7f088eac0b`: backend build/vet/test, cross-compile e sandbox.
- **Tsunagu PR atual #1:** run `51751420586` no head `c5ea09750183e81b3cd20b875f8a097ba1652c5d`; sandbox e backend build/vet/test passaram, cross-compile estava em andamento no último snapshot.
- **Moku Desktop Validation #820** e **Docs/Validation #819** passaram.
- **Moku Windows Test Installer #32** (`51751070475`) passou por Go backend, Gradle sandbox JAR, jlink Java runtime e validação dos componentes. Tauri Windows ainda estava compilando; nenhum artefato estava disponível no último snapshot.
- Moku branch head `984cd358c1fe0785d29dd79e7daee91de1420847`; o código funcional desta build é `72616b4a46036a4def17232c354f3eb0b718ce3a`. Tsunagu branch head `c5ea09750183e81b3cd20b875f8a097ba1652c5d`; alteração funcional `04c14b1db4ded4c476e48aab93134d7f088eac0b`.

### O que falta antes do teste no PC

1. Aguardar a conclusão do run Moku #32 e o upload do artefato.
2. Baixar o artefato do próprio run; conferir `BUILD-MANIFEST.txt`, SHA-256 e os dois SHAs compilados. Confirmar que há exatamente um Setup x64 e que o arquivo corresponde ao checksum.
3. Só depois instalar Moku Test, mantendo a instalação normal e os dados do Suwayomi intactos.
4. Fazer uma rodada integrada de baseline fria/quente (biblioteca, capas, abertura/primeira página, seek, CPU/RAM/disco e repouso).
5. Usar os dados para decidir sobre scanner/prune e demais otimizações. Não alterar esses caminhos antes da baseline.

**Nenhum artefato foi entregue neste snapshot.** PR #1 permanece draft, base `main`, sem merge. Sem tags/releases, migration ou alteração em dados reais.


## Atualização de retomada — Setup Moku Test validado estaticamente

### Build e arquivo

- Moku Windows Test Installer #32 (`51751070475`): **success integral**, incluindo Tauri, verificação NSIS e upload.
- Artefato Actions ID `17835212346`, expira em 08/01/2027. ZIP inspecionado, três arquivos exatos, sem ZIP aninhado.
- Setup extraído: `Moku-Test_0.16.0_x64-setup.exe` (125013257 bytes).
- SHA-256: `573806ac411d3a35dcf2ed78540f6a8ce9baa5adea45a27949a4fe7028131489`, confirmado contra o checksum do pacote.
- Manifesto vincula Moku `72616b4a46036a4def17232c354f3eb0b718ce3a` e Tsunagu `04c14b1db4ded4c476e48aab93134d7f088eac0b`.
- Target do app: x64 Windows. O executável de instalação tem stub NSIS PE32 x86; não é a arquitetura do aplicativo instalado.

### CI Tsunagu e limites

- Push #1288: success integral. PR #1 permanece draft e aberta, base `main`; run atual do head documental `9ff9b2d` tinha sandbox e backend build/vet/test verdes, cross-compile ainda ativo no último snapshot.
- A build ainda não foi instalada nem testada em runtime. Baseline e qualquer reivindicação de melhora continuam pendentes.

### Próximo passo

Instalar apenas Moku Test e executar uma única rodada integrada de validação/baseline. Não modificar o Moku normal nem dados Suwayomi; não alterar scanner/prune/FlareSolverr antes dos dados reais. PR #1 sem merge, sem tags/releases e sem migrations.


## Retomada verificada — 25/12/2026

### Estado atual confirmado no GitHub

- Moku branch HEAD: `e47e4f7e9b05908edb65c47897556efa766df380`; **987 ahead / 0 behind** de `main`.
- Tsunagu branch HEAD: `a7e952c720e3f66d93d4ed6f75b24384e28bbdcf`; **1016 ahead / 0 behind** de `main`.
- Moku Desktop Validation no HEAD atual: run `51753706289` — **success**.
- Moku Windows Test Installer #32: run `51751070475` — **success**; o artefato `17835212346` está disponível até 08/01/2027. Setup `Moku-Test_0.16.0_x64-setup.exe`, SHA-256 `573806ac411d3a35dcf2ed78540f6a8ce9baa5adea45a27949a4fe7028131489`. Manifesto: Moku `72616b4a46036a4def17232c354f3eb0b718ce3a`, Tsunagu `04c14b1db4ded4c476e48aab93134d7f088eac0b`.
- Tsunagu PR CI no HEAD atual: run `51753736190` — **success integral**. PR #1 continua aberta, draft, base `main`, sem merge.

### Revisão e decisão sobre o leitor

O caminho de seek foi revisto estaticamente (progress bar, gesture guard, conversão dos slots, Double/Long Strip e navegação). Há proteções para pointer-up/click duplicado e gestos stale; não foi encontrada causa comprovada que justifique alterar o mapeamento sem reproduzir o bug. O seek/Chapter Picker continua P0 e não será “corrigido” por tentativa.

### Próxima tarefa concreta

O Setup #32 ainda requer validação runtime no Windows. Instalar/abrir apenas Moku Test e fazer uma única rodada agregada: Library/capas; abrir ficha e primeira página; voltar a Search/Popular; seek 20/33, 28 e 34/46 (clique/arraste, Single/Double, RTL/LTR); Chapter Picker e Long Strip; CPU/RAM/disco e repouso. Exportar JSON de Session Performance Measurements e Backend Log integral da mesma sessão. O JSON baseline anterior já consta no contexto; não pedir novamente.

Até essa baseline, não alterar scanner/prune (incluindo caminhos ZIP/CBZ/DOCX), default/ownership do FlareSolverr ou identidade composta, e não declarar ganho de desempenho. Nenhum novo Setup será produzido para ajustes pequenos; não houve alteração em `main`, upstream, dados do Suwayomi, migration ou merge do PR #1.


## Registro dos commits documentais desta retomada

- Moku: `8212d123bd3f4f778b1cff8b59c569b19ee38457` (contexto/handoff/plano) e `098c199d05ef0884961205b4b225632555a43851` (reconciliação final do cabeçalho do plano).
- Tsunagu: `670ef003306b6e8f248fb94a8505d36ce8865ef8` (contexto e handoff).
- São commits documentais na branch `work/windows-desktop`; nenhum código funcional, dado do Suwayomi, `main` ou upstream foi alterado.


## Feedback real do Moku Test #32 — 25/12/2026

### Avaliação e resultado

O usuário gostou muito desta build, destacou Search e migração como grandes melhorias e pretende começar a usar Moku. Não reverter nem degradar esses fluxos. Ainda não recebemos os arquivos diagnósticos desta sessão.

### Problemas/ajustes imediatos relatados

- Primeira abertura da Biblioteca demorou muito e aparentou vazia até concluir. Depois de carregada, ficou razoavelmente rápida.
- Algumas capas demoram; na ficha deve aparecer imediatamente a capa já disponível/cacheada, em vez de placeholder/ícone quebrado. Permitir visualizar a capa ampliada (somente visualização; edição continua em Manage).
- Carga de ficha/capítulos é variável por obra/fonte; exibir progressivamente os dados já conhecidos e não esperar pela resposta remota para desenhar capa/detalhes persistidos.
- Search teve lentidão intermitente e depois se recuperou. Houve travada do próprio PC e pico observado perto de 20% de CPU do Moku; causa ainda não estabelecida. Correlacionar JSON e backend log.
- O usuário quer fluidez geral, soft scrolling e menos microtravadas na biblioteca longa.
- Troca de pasta na Biblioteca deve começar no topo; retorno de ficha a Search deve preservar o scroll/estado da pesquisa.
- Directory Library deve fechar ao clicar fora.
- Contadores de biblioteca das extensões devem carregar assim que a tela abrir, não só depois de clicar numa extensão.
- ActivityHeatmap deve preencher o espaço completo do painel (ajustar com base no screenshot).
- Home stats deve apresentar apenas `Chapters`, sem `/ Episodes`; manter o contador.

### Roadmap futuro, não para o bloco imediato

Hero da Home com sinopse + cor dominante/blur da capa; destaques configuráveis até 10, pins, rotação automática com intervalo configurável e transições suaves; estatísticas AniList/MAL na região Hero/Up Next e auditoria/correção da integração MyAnimeList; janela WebView isolada para login de fontes; catálogo confiável para mostrar total oficial de capítulos na busca e confirmar se Missing Chapters está presente.

### Downloads

Não remover funcionalidades de download. O usuário não baixa normalmente para leitura, mas pretende usar downloads na futura preparação de capítulos, upscale e tradução pré-processada. Apenas impedir que trabalhos de background degradem UI/leitor quando houver evidência.

### Arquivos necessários da sessão #32

Solicitar o screenshot da Home/ActivityHeatmap, o arquivo completo Session Performance Measurements JSON e o Backend Log integral (Copy all), idealmente todos da mesma sessão. O JSON baseline anterior já está registrado; não pedir novamente. Diagnosticar antes de mexer em Library/Search/SQLite/scroll/perf. Não gerar Setup novo para pequenos ajustes; acumular correções e validar em CI.


## Atualização — evidências da sessão #32 e primeiro bloco de correções (25/12/2026)

### Diagnóstico dos artefatos recebidos

- Recebidos: screenshot da Home, Session Performance Measurements JSON e trecho de Backend Log colado na conversa. A imagem confirma o heatmap muito pequeno no canto inferior esquerdo do painel. O trecho de log termina durante atividade de sincronização; tratá-lo como o material disponibilizado, sem presumir que contém todo o Copy All.
- JSON: **1.648 requests / 164 falhas**. `Search` teve 320 chamadas, 95 falhas, média 4,36 s e máximo 79,65 s (última 48,53 s). `PopularManga` teve 336 chamadas, 68 falhas, média 2,52 s e máximo 36,86 s. Não misturar falhas de `PopularManga` com falhas da busca global nem inferir uma causa única.
- `Library`: 32 chamadas, sem falhas registradas, média 10,37 s, máximo **176,85 s**, última 2,12 s. No log, o SQL da listagem foi aproximadamente 1,40 s (421 ms de count, 1 ms de página de IDs, 976 ms de hidratação). O GraphQL total foi 176,83 s. Isso aponta para resolvers/DataLoaders auxiliares, não para a query raiz de IDs.
- Na mesma operação, `LibraryChapterMetricsByMedia` teve lotes de 165,68 s e 175,39 s; `LatestChapterByMedia` teve dois lotes perto de 61,5 s. O pool de SQLite reportou somente 252 ms de espera acumulada no primeiro `Library`; isso não explica sozinho a duração. As somas de `graphql_field_perf` são tempos agregados entre chamadas e podem se sobrepor, não devem ser somadas como tempo de parede.
- Os loads posteriores foram muito menores: o `Library` no log chegou a cerca de 7,17 s e o frontend registrou amostras de `library.load` entre 1,87–2,72 s; a última amostra foi 2,14 s. Há uma diferença marcante entre carga fria e quente.
- Startup: schema pronto em 34,49 s; a migration `0042_source_repository_provenance` levou 29,28 s. É custo de migração inicial/upgrade, não evidência de que cada abertura repetirá esse tempo.
- Concorrência observada no trecho: sincronização de repositórios por ~75,95 s (incluindo ~61,72 s de upserts para 1.767 extensões num repositório), várias operações `syncSourceChapters` e pedidos de capas locais que chegaram a ~18,5 s apesar de `cache_hit`. É plausível que trabalho simultâneo e armazenamento contribuam para a latência fria, mas o trecho ainda não estabelece causalidade por operação.
- `ExtensionLibrary` no JSON: média 6,66 s, máximo 42,23 s. A tela já inicia `loadExtensionLibrarySnapshot()` no carregamento e preenche os contadores de forma assíncrona; o estado inicial com zero é enquanto o snapshot ainda não chegou. Não duplicar a consulta nem prender toda a tela nessa espera. Investigar depois uma agregação leve de contagens/cache.
- O JSON registrou cinco interações de seek: quatro `applied` e uma `same_slot`, sem divergência de slot. Não há evidência nesta sessão para mudar o mapeamento do leitor.

### Implementações commitadas — ainda sem build integrada para uso

**Moku** — commit `312629def621b242e8c053429785a621ce9b1441` na branch `work/windows-desktop`:
- Heatmap: remove o teto artificial de 10 px e permite células até 16 px, respeitando a área calculada; testes ajustados e ampliados.
- Estatística renomeada para `Chapters` em inglês e chinês, preservando o valor.
- Biblioteca: mudar de pasta zera o scroll da lista virtualizada.
- Source: clicar no backdrop fecha o diálogo de pasta, exceto enquanto a gravação está em andamento.
- Desktop Validation #828 (`51763544794`): **success**. O Windows Test Installer #33 (`51763544767`) foi iniciado automaticamente pelo workflow do branch; não entregar esse artefato nem tratar como build de teste concluída.

**Tsunagu** — commit `84fe2fbe8f8b6fcd2d4f0cee8099a8b4523ab946` na branch `work/windows-desktop`:
- `LatestChapterByMediaIDs` passou de uma subconsulta correlacionada ao capítulo candidato para um lookup dirigido pela linha de fonte ativa de cada obra.
- Migration `0043_latest_chapter_lookup_index.sql` cria `idx_chapters_source_number_order` para apoiar o lookup ordenado.
- Teste novo verifica fonte ativa, desempate por `source_order` e uso do índice pelo plano de consulta; benchmark novo cobre 12/48/100 obras em fixture descartável.
- Em experimento SQLite sintético local (456 obras × 300 capítulos), o SQL antigo ficou aproximadamente em 0,19–0,27 s; a consulta reescrita sem índice ficou em 0,087–0,114 s e com o índice em ~0,0025–0,008 s. É um diagnóstico de fixture sintética, não promessa nem medição do banco do usuário.
- A query `LibraryChapterMetricsByMediaIDs` continua sem alteração: uma reescrita simples do filtro de fonte para JOIN não melhorou a fixture. O pico de 165–175 s exige investigação mais profunda, perfil com banco real e validação da nova CI antes de uma mudança ampla.

### CI e limites

- Moku Desktop Validation #828: **success**. Windows Installer #33: em andamento no último estado consultado.
- Tsunagu push CI #1296 (`51764010759`) e PR CI #1297 (`51764015909`): ambos em andamento no último estado consultado. PR #1 permanece aberta, draft, base `main`, sem merge.
- Preservar Search e migração; não mexer nos seus fluxos neste bloco.
- Nenhum Setup novo está aprovado para distribuição. Não alterar `main`, upstreams nem dados originais do Suwayomi.


## CI correction after backend test — 25/12/2026

- First Tsunagu push/PR validations for backend commit `84fe2fbe8f8b6fcd2d4f0cee8099a8b4523ab946` failed at the new test `TestLatestChapterByMediaIDsUsesActiveSourceAndNewestOrder`. The migration applied successfully; the generated SQL string had omitted the trailing `?` marker used by the sqlc slice-expansion helper, so the media ID placeholder was not expanded and the test returned zero rows.
- Corrected only the generated query marker in commit `acfe33c7098671b92c1636573c8f0d717454268b` (branch `work/windows-desktop`): `IN (/*SLICE:media_ids*/?)`. The source SQL already uses `sqlc.slice('media_ids')`; the test also checks active-source selection, ordering and the new index.
- New Tsunagu push CI #1299 (`51764703017`) and PR CI #1300 (`51764707739`) are running against `acfe33c`. The previous failure is a fixed test-fixture/generated-code integration error, not a migration failure; final status remains pending.
- A disposable SQLite simulation with 456 media and ~76k chapters ran the LibraryChapterMetrics query in ~0.33s under an in-memory fixture, with the expected indexes in the query plan. This does **not** reproduce the user's real file-backed database, storage latency, WAL/checkpoint behavior, or concurrent writers; it is not evidence that the production query is fast. Keep `LibraryChapterMetricsByMediaIDs` unchanged until we can isolate the real lock/storage/query-plan cause.


## Installer automático #33 e estado de CI — 25/12/2026

- Moku Desktop Validation #830 (`51765026226`), sobre a atualização documental, terminou **success**.
- Moku Windows Test Installer #33 (`51763544767`, artifact ID `17840735872`) também terminou **success**, mas o próprio build manifest confirma Moku `312629def621b242e8c053429785a621ce9b1441` + Tsunagu `c53506458675899ffc863a6946bc599c850c65cb`. O Tsunagu pin é anterior ao backend optimization `84fe2fb` e à correção de placeholder `acfe33c`; portanto, esta build não representa o conjunto de mudanças desta rodada e deve permanecer retida, sem compartilhamento ou instalação como validação do backend.
- Tsunagu push CI #1299 (`51764703017`) e PR CI #1300 (`51764707739`) continuam **in_progress** no último estado consultado, ambos para `acfe33c7098671b92c1636573c8f0d717454268b`. Não declarar backend validado até os jobs backend/sandbox e cross-compile concluírem.
- Nenhum novo Setup integrado deve ser entregue antes de Tsunagu CI verde e de um workflow de instalador que fixe exatamente o commit Tsunagu corrigido.


## Home heatmap e Discord Rich Presence — 25/12/2026

### ActivityHeatmap: rótulos dos meses

- O problema visual foi identificado: o componente colocava um item de texto por semana, mas cada nome de mês ocupava apenas uma coluna de semana. O restante do nome era cortado pelo overflow, por isso apareciam letras soltas como `D F M A M...`.
- Commit Moku `59d8ee2e3965eedfc6321f54da82fae207abe693`: novo helper `heatmapMonthLabels.ts` agrupa as colunas de semanas por mês e atribui um `colSpan` ao rótulo; abreviações localizadas ficam com até três caracteres (`Dec`, `Jan`, `Mar`; em pt-BR, `Dez`, `Jan`, `Mar`). Foram adicionados testes para transições de ano, spans e pt-BR.
- O label agora fica sobre a largura real das semanas daquele mês, sem aumentar a largura do heatmap ou comprimir as células.

### Discord Rich Presence: investigação

- A revisão do caminho completo confirmou que `MangaReader` chama `setReading(manga, chapter)` ao mudar o capítulo e `NovelReader` também atualiza a presença; as rotinas `setReading` e `buildReadingPresence` seguem a estrutura do repositório upstream. Portanto, a integração de leitura não estava simplesmente ausente.
- A fragilidade encontrada está no adaptador Tauri: ele chamava `setActivity`/ `clearActivity` com `catch(() => {})`, descartando qualquer erro. O plugin Discord RPC usado pelo Moku expõe `discord-rpc://error` quando o Discord rejeita uma atividade, mas o Moku não escutava esse evento. Assim, uma atividade Browsing já aceita podia permanecer visível enquanto a atualização de leitura falhava silenciosamente.
- A presença de leitura usava também uma imagem pequena hospedada fora do aplicativo, além da capa remota. Removi essa dependência adicional. A capa principal agora só é enviada quando é uma URL HTTPS pública válida: primeiro a capa de metadados, depois a capa da fonte ativa; caso contrário, usa a arte interna `moku_logo`.
- Commit Moku `59d8ee2e3965eedfc6321f54da82fae207abe693`: o adaptador passa a escutar os eventos `connected`, `ready` e `error`, registrar mensagens úteis e, se uma presença de leitura for rejeitada, tentar uma única vez a mesma presença sem imagens remotas. O retry preserva título, capítulo, timestamp e botões, trocando apenas a arte pela logo interna; o limite evita loop de tentativas.
- Foram adicionados testes unitários para seleção/validação da capa, fallback e preservação dos campos de leitura.

### Discord Rich Presence: ciclo de vida do leitor

- Commit Moku `f2b41912f47acd9e371dd4776b9ac47252bd0bd0`: o callback de inicialização só aplica Browsing se a rota atual não for `/media`; uma conexão RPC que termine depois da abertura do leitor não deve substituir a presença de leitura.
- Os efeitos de mangá e novel agora também observam a configuração `discordRpc`. Ativar a opção com um capítulo já aberto volta a enviar a presença do capítulo atual, sem exigir fechar e reabrir o leitor.

### Validação e distribuição

- Moku Desktop Validation #832 (`51767062939`) para `59d8ee2`: **success**, incluindo Svelte/TypeScript diagnostics, testes unitários, checagem de traduções e build estática.
- Moku Desktop Validation #833 (`51767431878`) para `f2b4191`: build frontend e testes concluídos com sucesso no último estado consultado; o workflow ainda estava finalizando a etapa.
- O instalador #34 (`51767062864`), criado para `59d8ee2`, foi cancelado automaticamente quando a correção de ciclo de vida gerou o commit `f2b4191`.
- O instalador #35 (`51767431977`) está em andamento para `f2b4191). Seu manifesto ainda precisa confirmar o SHA exato de Tsunagu e o sucesso da compilação; não compartilhar nem instalar antes dessa conferência.
- Tsunagu push CI #1299 (`51764703017`) e PR CI #1300 (`51764707739`) para `acfe33c7098671b92c1636573c8f0d717454268b`: **success** nos jobs sandbox, backend e cross-compile. PR #1 continua open + draft, base `main`, sem merge.
- Nenhuma mudança foi feita em `main`, upstream, Search ou nos dados originais do Suwayomi.


## 16. Consolidação, build #35 e gates antes do upscale/tradução — 25/12/2026

### Build integrada mais recente

- Moku Windows Test Installer #35 — run `51767431977`: **success**. Moku Desktop Validation #833 (`51767431878`) e #834 (`51767672532`): **success**.
- Artefato Actions ID `17841297710`, nome `Moku-Test-Windows-x64-f2b41912f47acd9e371dd4776b9ac47252bd0bd0`, tamanho 124.745.440 bytes, expira em 08/01/2027.
- Conteúdo do ZIP inspecionado após download: exatamente `Moku-Test_0.16.0_x64-setup.exe`, o sidecar `.sha256` e `BUILD-MANIFEST.txt`; nenhum ZIP aninhado ou outra entrada. Manifesto: Moku `f2b41912f47acd9e371dd4776b9ac47252bd0bd0`, Tsunagu `06ba84901d3f42dbd79746e7759b8861eeb85400`, `MOKU_TEST_BUILD: 1`, hooks `installer-hooks-test.nsh` sem ações globais. SHA-256 do Setup conferido contra o sidecar: `b8778bd72754099826e75c72f31fdc56bfc67ec8953088039042ff37e3b6b790`.
- Tsunagu CI #1302 (`51765401848`) no commit `06ba849` e #1303 (`51767684248`) no head documental `052854e`: **success**. O primeiro contém a correção de backend `acfe33c` e está no histórico do commit compilado.
- Tsunagu PR #1 permanece open + draft, base `main`, sem merge. Sync V2 e migration composta de produção continuam bloqueados.

### Estado dos itens encontrados pela auditoria Claude

**Implementado no código e incluído no histórico da build:**
- Busca lazy de `downloadFolderPath`: a listagem não carrega caminhos de todas as obras; endpoint REST separado consulta só ao clicar, sem EnsureChapters/TouchMediaViewed.
- Lookup de compatibilidade SQLite `ResolveUniqueExtensionByPackageName`: query read-only limitada a dois matches, sem abrir transação `immediate` para leitura; mantém detecção de ambiguidade e teste com writer concorrente.
- Busca automática/preload em lote das extensões foi retirada do caminho de boot; o sandbox carrega sob demanda. A CI valida a implementação, mas o impacto no boot ainda precisa de medição Windows.
- Instrumentação da revarredura local e do prune foi adicionada (tempos/contagens agregados), sem mudar a semântica de preservação.
- Correção da invalidação global de URLs/blob cache do leitor: a navegação normal deixa de limpar recursos válidos de outros capítulos, mantendo os limites LRU e a invalidação por capítulo.
- ActivityHeatmap recebe células maiores, rótulos completos de mês (Dez/Jan/Fev etc.) e span por semanas; o rótulo de estatística é `Chapters`.
- Mudar de pasta na Biblioteca retorna ao topo; diálogo de escolha de pasta em Source fecha pelo backdrop.
- `LatestChapterByMediaIDs` usa lookup pela fonte ativa e índice da migration 0043; testes de semântica/plano passaram no backend/sandbox CI.
- Discord Rich Presence passa a expor rejeições, tentar fallback de imagem, proteger a presença de leitura contra corrida no handshake e atualizar ao ligar a opção com leitor aberto.

**Ainda exige validação manual ou correção:**
- Seek e Chapter Picker seguem P0 aberto: o exame estático não reproduziu o salto; precisa matriz integrada Windows (Single/Double, Long Strip, RTL/LTR, clique/arraste, limites e mudança de capítulo durante o gesto).
- Biblioteca fria/quente: a sessão #32 chegou a 176,85 s em Library; os DataLoaders `LibraryChapterMetricsByMedia` foram os grandes suspeitos (~165–175 s), e `LatestChapterByMedia` teve lotes perto de 61,5 s. O segundo caminho recebeu otimização; `LibraryChapterMetricsByMedia` continua sem reescrita validada. Repetir com perfil real e log completo antes de alterar.
- Busca/Popular: preservar o comportamento atual, que recebeu elogio. A sessão #32 mostrou picos/falhas intermitentes, mas não prova uma causa única nem justifica reescrita especulativa.
- Startup, sync de repositórios, prune/scanner local, CPU/disco e FlareSolverr ainda exigem comparação fria/quente e teste real da primeira resolução Cloudflare. Não trocar o padrão always-ready sem testar a fonte protegida.
- Home heatmap: meses foram corrigidos e células aumentadas no código; conferir no painel em escala normal se tamanho, alinhamento e preenchimento ficaram visualmente bons.
- Discord: teste no Windows ainda precisa confirmar estado Reading + título + capítulo + capa + timer, troca de capítulo, retorno a Browsing e reconexão com Discord fechado/aberto.
- Capas da ficha: reusar imediatamente a imagem já conhecida/cacheada da Biblioteca/Search; preview ampliado somente leitura; propagar troca de capa à Home/Recent Activity. Ainda pendente.
- Biblioteca/Search: Search deve preservar resultados e scroll ao abrir/voltar de ficha; mudar pasta da Biblioteca deve resetar ao topo (já implementado). Soft scrolling/virtualização longa ainda requer teste e possível ajuste.
- Extension Library: o snapshot de contagens já inicia no mount, mas a UI fica com zeros enquanto o snapshot assíncrono chega (até 42 s no JSON #32). Corrigir estado de carregamento/consulta leve/cache sem duplicar requests nem bloquear a tela.
- Confirmar visualmente e por teste as mudanças pequenas de Chapters e backdrop do diálogo Source.

### Próximo gate manual recomendado — uma única rodada no Moku Test #35

1. Instalar/abrir somente Moku Test, mantendo Moku normal e dados do Suwayomi intactos; não apagar perfil nem reinstalar do zero.
2. Boot frio e quente: primeira Biblioteca, tempo até primeiro conteúdo útil, carga completa, capas e contador de extensão. Observar CPU, RAM e disco, incluindo repouso.
3. Navegar Library → Search/Popular → ficha → voltar: validar capa imediata, estado/scroll da Search, pasta resetando ao topo e abertura progressiva da ficha.
4. Testar seek/Chapter Picker no conjunto Single/Double/Long Strip, RTL/LTR e clique/arraste, incluindo os alvos históricos 20/33, 28 e 34/46; conferir capítulo/página realmente aberto.
5. Testar Discord Rich Presence com capítulo aberto, mudança de capítulo, fechar leitor, toggle da configuração e reconexão do Discord.
6. Testar uma fonte Cloudflare na primeira resolução; testar extensão fria e um ciclo de instalar/atualizar/remover somente se isso couber naturalmente na sessão.
7. Exportar Session Performance Measurements JSON e Backend Log integral (Copy All) da mesma sessão; anexar screenshot da Home se o heatmap ainda parecer desproporcional.

### Critérios para abrir upscale, tradução e Prepare Chapters

- Não precisamos esperar que cada ajuste visual futuro esteja perfeito, mas antes da implementação integrada devemos fechar o P0 do leitor/seek, verificar que a Biblioteca fria/quente não tem mais um gargalo impeditivo, preservar Search/migração e comprovar que trabalho em background não degrada leitura/scroll.
- Fazer primeiro uma prova de conceito de upscale de uma página/capítulo curto com o Upscayl instalado via CLI, modelo Anime detectado e Vulkan verificado; medir qualidade, tempo, VRAM/RAM, CPU e I/O no hardware atual. Não embutir modelos grandes nem automatizar GUI.
- Antes de escalar, corrigir/entender a perda de nitidez reportada ao mudar zoom. Implementar comparação original/derivado, cache por hash + engine/modelo/versão/parâmetros e modo Tamanho visual original sem substituir o original.
- `Prepare Chapters` é o guarda-chuva de Downloads/Preparação: download original, upscale, tradução ou cadeia combinada, com estados por capítulo/etapa, pause/cancel/retry, concorrência conservadora, retomada e limites de CPU/GPU/RAM/disco. Começar manual por intervalos pequenos; prefetch automático é posterior.
- Tradução integrada vem depois do upscale: detectar/segmentar texto, OCR, tradução contextual/glossário, inpainting e lettering PT-BR na resolução final. Processar offline/background; nunca no caminho crítico de virar página; preservar sempre original e derivados separadamente.
- Identidade composta de extensões/backup V3/Sync V2 é uma trilha arquitetural separada. A PR #1 do Tsunagu continua draft; não fazer migration de produção nem ativar Sync V2 antes da matriz sintética e do round-trip estarem fechados. Isso não precisa impedir a prova de conceito local de upscale, mas impede prometer coexistência de pacotes duplicados/sync robusto.



## 17. Feedback manual do Moku Test #35 e correções no próximo candidato — 25/12/2026

### Resultado do teste integrado #35
O usuário validou os principais fluxos no Moku Test #35 e aprovou o desempenho geral:
- Leitura e abertura de obras, Biblioteca inicial, Search, Popular Right Now, informações de obras e listagem de extensões estão rápidas e funcionando bem.
- Bibliotecas muito grandes ainda apresentam travadinhas durante a rolagem.
- Na Search Global, primeiras respostas chegam rápido; capas de itens distantes demoram mais em listas grandes. O usuário sugeriu arrastar horizontalmente a faixa de resultados com mouse, como gesto touch, e pediu revisão do carregamento/paginação.
- ActivityHeatmap ainda parece visualmente não corrigido no painel do usuário. Não presumir que as mudanças anteriores resolveram a aparência.
- Cover Picker retorna títulos sem relação com a consulta; após trocar a capa, o Hero da Home continuava mostrando a imagem anterior.
- Cloudflare/FlareSolverr segue inconclusivo: JSON registrou 23 operações CloudflareSolver sem falhas, média aproximada 10,5 ms, mas também classificou erros SOURCE_CLOUDFLARE em Kagane PT-BR/EN e OniSaga PT-BR. Isso não prova que o desafio foi superado.

### Diagnóstico de código e correções feitas após #35
Moku, branch work/windows-desktop, avançou do baseline 7424f3d63c1de377a828820d4ed21f95f1994ca7 para 066857601adc7b49229778418e811b1cf1710618 em cinco commits, somente na branch de trabalho:
- cbd737db42b16fd2c651842bbfa0377f18782f26: filtro/ordenação da busca de capas por relevância; Home Hero passa a usar o helper de capa atual; telemetria de frame gap na Biblioteca e virtualização por mudança de linha.
- bd4d556fc84f7f611ac0b832a529367f29d09c19, e76cd00f846aeaeac2554ee800b1482756f62a80, b9d0c3e2f32cbec2a1e077c74aa5c384a8959be4, 066857601adc7b49229778418e811b1cf1710618: correções na normalização Unicode/pontuação e alinhamento de testes.

**Cover Picker**
- Causa confirmada: a busca global consultava as extensões e incluía qualquer resultado com thumbnail, sem conferir correspondência entre título e consulta.
- Novo helper coverSearchRelevance.ts normaliza Unicode, diacríticos e pontuação; pontua título exato, prefixo, frase e tokens significativos; títulos sem correspondência são excluídos. Resultados aceitos são ordenados por relevância e acrescentados progressivamente, preservando a seleção atual.
- Testes cobrem título exato/prefixo, subtítulo, ordem de palavras, exclusão de resultados irrelevantes e parciais, acentos, caracteres não latinos e consultas vazias.
- A regra é conservadora para impedir resultados aleatórios. Títulos alternativos/traduzidos sem termos em comum ainda podem exigir uma segunda consulta por alias.

**Home**
- Causa confirmada: o Hero usava a capa da Biblioteca ou a URL histórica da sessão, mas não consultava a preferência explícita de capa personalizada.
- Hero agora reutiliza resolveActivityFeedCover e dá precedência ao override explícito; ActivityFeed já utilizava o mesmo helper. A preferência é reativa, então a capa deve propagar sem reiniciar.
- Correção revisada no código, ainda requer confirmação visual/runtime na próxima build.

**Biblioteca / telemetria**
- Antes, LibraryGrid atualizava scrollTop reativo em cada callback de animation frame, recalculando janela virtual e slice repetidamente mesmo sem atravessar uma linha.
- Agora scrollTop só muda quando a rolagem atravessa uma linha virtual; testes cobrem avanço/retorno entre linhas e medidas inválidas.
- Nova amostra library.scroll.frame_gap registra o maior intervalo entre callbacks RAF durante uma sessão de rolagem e marca amostra parcial quando algum intervalo é >=32 ms.
- Isso reduz atualizações reativas desnecessárias e coleta evidência; não prova que toda a causa do jank foi corrigida. Thumbnail decode/cache, layout e pressão de recursos ainda precisam ser distinguidos.

### CI e build candidata
- Moku Desktop Validation #841, run 51821856254, commit 066857601adc7b49229778418e811b1cf1710618: success. Svelte/TypeScript, traduções, testes unitários e build de produção passaram.
- Windows Test Installer #40, run 51821856282: em andamento no momento do registro. Backend Go, setup Go/Rust/Node/pnpm, dependências e Gradle já passaram; sandbox JAR ainda em execução. Não declarar instalador pronto antes de confirmar conclusão, artefato, manifesto e SHA.
- Tsunagu não recebeu mudança funcional neste bloco. PR #1 continua open + draft, base main, sem merge.
- Setup #35 permanece a última build entregue/testada manualmente. 0668576 é candidato, ainda sem validação runtime no PC do usuário.

### Próxima validação manual focada
Depois que uma build candidata for concluída e verificada, pedir apenas:
1. Cover Picker: buscar Naruto, One Piece e JoJo; confirmar resultados correspondentes e ausência de títulos alheios.
2. Escolher uma nova capa e conferir atualização imediata no Hero da Home e na Recent Activity, sem reiniciar.
3. Abrir pasta grande da Biblioteca, rolar para cima/baixo e exportar Performance Measurements JSON; procurar library.scroll.frame_gap.
4. Informar se o scroll melhorou, pois CI não substitui validação visual no hardware Windows do usuário.

### Pendências fora deste bloco
- Search Global: arraste horizontal com mouse, paginação/carregamento progressivo e prioridade para capas visíveis, preservando primeira resposta rápida.
- ActivityHeatmap: rever visual no painel real, pois a correção anterior não foi aprovada visualmente.
- Cloudflare: teste ponta a ponta com fonte confiável; não alterar padrão always-ready somente com as métricas atuais.
- Validar busca de capas e scroll antes de marcar consolidação concluída. Não iniciar upscale, tradução ou Prepare Chapters antes do gate de confiabilidade.


## 18. Correção estrutural do ActivityHeatmap — 25/12/2026

### Relato confirmado pelo usuário
- ActivityHeatmap continua visualmente bugado desde a mudança do zoom da Home; o problema persiste inclusive com zoom em 100%.
- O pedido não é apenas corrigir nomes de meses ou aumentar células: o gráfico inteiro precisa preencher o quadrante/área reservado no layout, sem ficar concentrado num canto e sem sobrar grande faixa vazia.
- Não considerar a tarefa encerrada por ajuste de labels; exigir confirmação visual do usuário.

### Causa confirmada no código
- `Home.svelte` limitava o `.activity-panel` a exatamente 152 CSS px, via `height`, `min-height` e `max-height`, todos compensados pelo zoom. O conteúdo não podia crescer para acompanhar um quadrante largo.
- `homeZoom.ts` fixava 52 colunas, calculava célula usando a altura disponível e impunha teto de 16 px. Em janelas largas, as 52 semanas ficavam num subconjunto da largura, deixando espaço vazio.
- `ActivityHeatmap.svelte` ainda permitia overflow horizontal; portanto o grid podia permanecer menor que a área do contêiner em vez de preencher seu espaço.

### Correção na branch Moku work/windows-desktop
- Commits funcionais `1c43acdb08b28872ff924675bedf11b8d2302e70` e `e3baf6f4be92f4eaa777e66c71b726259cc1276e`.
- O painel de atividade deixou de ter altura fixa de 152 px; a altura passa a ser natural e derivada da geometria do Heatmap.
- `calculateHomeHeatmapLayout` agora calcula tamanho de célula quadrada a partir da largura real do contêiner, mantém as 52 semanas, calcula a altura necessária para 7 linhas + nomes de meses + legenda e converte dimensões para CSS pixels usando a compensação de zoom.
- `ActivityHeatmap` aplica a altura calculada e remove o scroll horizontal interno. O `ResizeObserver` recalcula quando a largura do quadrante ou zoom muda.
- Os testes foram reescritos para verificar a ocupação da largura, crescimento de células/altura em área ampla, altura derivada das sete linhas, uso compacto e compensação de zoom.
- Exemplos cobertos pelos testes: 720 px → células 12 px; 900 px → 15 px; 1.400 px → 25 px. A altura correspondente cresce de 118 para 139 e 209 px, respectivamente, antes do padding/label do painel. Os números são do helper isolado, não uma medição de runtime no PC do usuário.

### CI e estado
- Moku Desktop Validation #844 (run `51824136671`) foi cancelado automaticamente quando o commit documental sincronizado disparou a validação mais recente. Moku Desktop Validation #845 (run `51824225343`), no head documental `d6afd59f84a493d31a9be89cf39c0ccfe29bc7f6` com o código funcional `e3baf6f4be92f4eaa777e66c71b726259cc1276e`, concluiu **success**: Svelte/TypeScript, i18n, testes unitários e build de produção. Windows Test Installer #42 (run `51824136604`) também concluiu **success**: backend Tsunagu, sandbox JAR, runtime Java, componentes fork e instalador NSIS. Artefato `17864341964` (`Moku-Test-Windows-x64-e3baf6f4be92f4eaa777e66c71b726259cc1276e.zip`, 124.748.035 bytes; digest SHA-256 do ZIP `f60fd814fe85b36c6ee7dd91df039a35eb82d350b71e3e3aa5c78596ce25a03f`; expira em 08/01/2027 18:00:27 UTC) contém somente Setup, `.sha256` e `BUILD-MANIFEST.txt`. Manifesto confirma Moku `e3baf6f4be92f4eaa777e66c71b726259cc1276e`, Tsunagu `7ae37dc8c29e32a58ee5033458fa3d9f4eae769d`, `MOKU_TEST_BUILD: 1` e `installer-hooks-test.nsh` sem ações globais de processo/firewall. Setup extraído `Moku-Test_0.16.0_x64-setup.exe` (125.011.447 bytes) confere com o SHA-256 publicado: `7d2f4d9b9b4aa20da370361d7a8024182522e73dc11c75a1cdec235507317728`. Log NSIS confirma `Target: x64` e app compilado para `x86_64-pc-windows-msvc`; o launcher externo do instalador usa stub NSIS x86-unicode. A compilação emitiu warning NSIS 6040 para `choowHowToInstall` ausente no idioma English, mas finalizou com sucesso. O Setup #42 está verificado e pronto para validação manual; a aparência do Heatmap ainda depende de conferência no Windows do usuário.
- A candidata anterior #40/commit `0668576` não deve ser usada para validar este ajuste; a #35 continua a última build testada manualmente, e a #42 será a candidata com o Heatmap corrigido.
- Nenhum código funcional foi alterado no Tsunagu neste bloco. PR #1 continua open + draft, base `main`, sem merge.

### Validação visual pendente
Depois de build/artefato verificado, o usuário deve olhar Home em zoom 100% e, se usar outros níveis, também num zoom diferente:
1. O Heatmap ocupa quase toda a largura do quadrante, sem grande espaço vazio à direita.
2. As 52 semanas aparecem juntas, sem scrollbar horizontal.
3. As células continuam quadradas e alinhadas nas 7 linhas.
4. A altura do painel acompanha o conteúdo sem cortar meses ou legenda.
5. Ao redimensionar a janela, o gráfico recalcula sem sobrepor painel vizinho, estatísticas ou Activity Feed.

Se a aparência ainda não corresponder ao quadrante real, pedir somente screenshot dessa área para medir e ajustar; não marcar como concluído com base apenas na CI.


## 19. Feedback do usuário após testar Moku Test #42 — 25/12/2026

### Confirmações positivas
- O usuário relatou que o programa está respondendo mais rápido: abrir obras e carregar a área de leitura melhorou perceptivelmente.
- Cover Picker agora retorna títulos mais relevantes; ao trocar a capa, a Home atualiza corretamente. Preservar esses comportamentos e não regredir a rapidez de navegação/leitura.

### Problemas que continuam abertos
- O screenshot fornecido em zoom 125% mostra todas as 52 colunas semanais, mas a apresentação ainda está densa: quadrados próximos demais, tipografia dos rótulos muito pequena e legenda inferior cortada. O usuário não conseguiu enviar uma segunda imagem; a correção deve ser dimensionada por fórmula, para todos os níveis de zoom, e não por ajuste exclusivo de 100%/125%.
- Explicação de UX: “52 semanas” são 52 colunas verticais, cada uma com sete células diárias, representando aproximadamente um ano; o requisito visual é manter as 52 colunas visíveis sem scroll horizontal e preencher o quadrante com proporção/alinhamento polidos.
- O scroll da Biblioteca continua oscilando perto do final em bibliotecas grandes: a posição dá pequenos saltos para cima/baixo e só estabiliza quando se volta à região inicial. A causa ainda não foi confirmada. Solicitar o Performance Measurements JSON do build #42, coletado durante a reprodução; o Backend Log não é necessário inicialmente.
- Ao abrir pela Biblioteca, a ficha da obra ainda não priorizava a capa já conhecida/cacheada no row snapshot. O detalhe deve pintar imediatamente o registro local e usar a mesma capa de metadados alternativa que a grade já oferece.
- O total de capítulos não aparecia ao lado do seletor de ordenação. O requisito é só o número + “chapter(s)” (ex.: “700 chapters”), sem mensagem descritiva adicional.
- O usuário reconsiderou o pedido anterior de esconder a mensagem de missing chapters quando não há lacunas e pediu para deixar como está. Não modificar esse texto/comportamento.

### Código alterado em Moku
- Commit 0681bbc70d181bfc8aea4aac2d6d3f21a801437c: redesenhou o cálculo do Heatmap com dimensões explícitas para rótulos/legenda, compensação responsiva, sem clipping/overflow interno; desabilitou scroll anchoring nativo no contêiner da Biblioteca virtualizada; usa o snapshot local da Biblioteca ao entrar no detalhe; introduz o contador simples ao lado do seletor de ordenação.
- Commit d7a4a28fc7ba95054cad3c514cb31d36f1193f19: compensa CSS zoom em ambas as direções, mantendo o grid no espaço real medido em todos os níveis.
- Commit f5a4bb7e3cc5310da5a62f9942b9bc054e251971: detalhe e prévia usam fallback da capa de metadados, loading eager, prioridade alta e ID para reaproveitar o cache da miniatura.
- Commit 1ba8836c5fe252649476e806fc92bb6f8bedb604: estabelece gap adaptativo; em larguras comuns mantém cada célula aproximadamente quatro vezes mais larga que o intervalo, limitado em quadrantes largos, preservando todas as 52 semanas.
- O contador reutiliza a pluralização existente series.sources.chapters e só aparece quando já há capítulos carregados.
- O ajuste de scroll neste marco é uma mitigação candidata (overflow-anchor: none); não declarar a oscilação resolvida até medir o comportamento no Windows e examinar o JSON.
- Não foi feita alteração funcional no Tsunagu.

### CI e estado
- Moku Desktop Validation #51863726629 no commit 1ba8836c5fe252649476e806fc92bb6f8bedb604 concluiu success: diagnósticos Svelte/TypeScript, traduções, testes unitários e build de produção.
- Windows Test Installer #51863726651 concluiu **success**. Artefato `17878044800`, nome `Moku-Test-Windows-x64-1ba8836c5fe252649476e806fc92bb6f8bedb604`, tamanho do ZIP 124.741.822 bytes, retenção até 08/01/2027 23:35:51 UTC. O digest SHA-256 do ZIP `567c33ee0f017e5b66dc3c9f1d8c18ab6013021ac8696e73d9212001b188cc02` foi verificado. O ZIP contém somente `Moku-Test_0.16.0_x64-setup.exe`, o `.sha256` e `BUILD-MANIFEST.txt`, sem ZIP aninhado/caminhos extras. Manifesto confirma Moku `1ba8836c5fe252649476e806fc92bb6f8bedb604`, Tsunagu `103cf9539cfd50dfaecc8b8366340fa5accbbd4d`, branch `work/windows-desktop`, `MOKU_TEST_BUILD: 1` e hooks NSIS de teste sem ações globais de processos/firewall. Setup extraído tem 125.005.238 bytes e SHA-256 `cca44067fe305724416ef12faae7f00efb69f4b78156ab7707a8fbf9db63c895`, conferido contra o `.sha256`. Log NSIS confirma Target x64 e compilação `x86_64-pc-windows-msvc`. Setup #43 está verificado e pronto para a validação manual focalizada.
- A confirmação visual do Heatmap ainda está pendente; o JSON de medições de scroll ainda não foi recebido.
- Tsunagu PR #1 permanece open + draft, base main, sem merge.

### Validação manual focalizada após Setup verificado
1. Instalar o Setup #43 verificado somente por cima do Moku Test isolado; não desinstalar o Moku principal, não limpar dados e não apagar perfil.
2. Verificar o Heatmap em 125% (zoom habitual) e em outro nível: quadrados separados e alinhados, rótulos/legenda inteiros, 52 colunas visíveis, sem barra horizontal, sem invadir outros painéis.
3. Abrir uma obra salva pela Biblioteca e verificar se a capa já conhecida aparece imediatamente; confirmar também a capa alternativa de metadados quando necessária.
4. Confirmar o total junto ao seletor de ordenação em formato simples (N chapters).
5. Reproduzir a oscilação da Biblioteca se persistir e colar o Performance Measurements JSON gerado em Configurações → Performance → Recent Measurements → Copy Measurements. Não solicitar Backend Log, salvo indício de erro/operação lenta de backend.

## 18. Marco técnico — manutenção ociosa, histórico anual e Discord — 26/12/2026

- Moku head `a9ca71e0abd47e54ce55d3dd4c7b38b2740acc74` em `work/windows-desktop` inclui adiamento da varredura local e do update APP_OPEN até 20 s de inatividade, Home visível, Biblioteca pronta e app desbloqueado. Não há deadline que force execução enquanto o usuário está ativo. As tarefas são serializadas.
- Biblioteca: pitch de linha medido entre linhas, seis linhas de overscan, decode assíncrono para capas fora da primeira tela. Scroll no fim de bibliotecas grandes ainda depende de validação manual e medições.
- Heatmap tem navegação anual, meses clicáveis e detalhe mensal baseado nas sessões já persistidas no Tsunagu; detalhes diários acrescentam horário e página final sem remover dados legados.
- Discord respeita a capa customizada pública, reaplica presença no READY/reconexão e persiste o fallback aceito para replays futuros.
- Desktop Validation #906 / run `51884841060`: **success** completo (Svelte/TypeScript, i18n, testes, build de produção).
- Windows Test Installer #93 / run `51884841073`: em execução no momento deste handoff; não compartilhar artefato até concluir e inspecionar ZIP, manifesto e SHA-256.
- Tsunagu sem mudanças funcionais; PROJECT_CONTEXT duplicado permanece idêntico. Nenhum merge em main.

### Próximo gate manual
Depois do Setup #93 verificado: testar navegação anual/mensal e detalhe do histórico; scroll até o fim da Biblioteca; confirmar manutenção sem competir com uso ativo e bloqueio por PIN; confirmar Discord READY/reconexão e capa customizada. Se o scroll oscilar, recolher Performance Measurements JSON da mesma sessão.


## 19. Novo bloco — variantes de source, saúde por idioma e Popular fixo — 26/12/2026

### Estado implementado
- Moku head funcional 59bd04db6cfe482fd12f91480fa7540c71ab8c5d; Tsunagu head funcional f73f4cc10c21861b73e01326cc4ba5b68245b81e; ambos em work/windows-desktop.
- Abrir source usa variante clicada; consulta source-scoped de capítulos e cache por assinatura evitam misturar idioma ativo. PT-BR/EN diretos ficam isolados. ALL combina fontes da obra já associadas em ALL/EN/PT-BR e habilitadas, com etiqueta de idioma por capítulo.
- Saúde das extensões filtra estritamente variantes instaladas ALL/EN/PT-BR, em resumo, painel, scan e check individual.
- Popular cria amostra aleatória de uma página por source elegível, com variedade entre fontes; o conjunto fica fixo pela sessão e é preservado na busca/navegação. Shuffle troca a ordem; restart produz nova amostra.

### Limite a validar
ALL não procura automaticamente equivalentes não associados ao registro da obra: agrega somente variantes já vinculadas em MediaSource. O usuário deve validar com obra que tenha EN e PT-BR anexados; idioma sem metadado não é presumido. Scroll e Biblioteca continuam com os gates manuais antigos, sem declarar resolvidos.

### CI
- Moku Desktop Validation 51889345602: success no head funcional 59bd04db6cfe482fd12f91480fa7540c71ab8c5d.
- Tsunagu CI 51887377535: success em backend e sandbox no head f73f4cc10c21861b73e01326cc4ba5b68245b81e.
- Windows Test Installer 51889345612: aguardando execução/conclusão; não distribuir builds anteriores como se contivessem este bloco. ZIP/manifesto/SHA ainda não verificados.
- Nenhuma alteração em main/merge; Moku normal e seus dados preservados.

### Rodada de teste depois do instalador
Instalar somente no Moku Test isolado. Testar PT-BR exato, EN exato, ALL com variantes anexadas, idiomas do painel Saúde, estabilidade do Popular ao navegar/buscar, botão Shuffle e nova amostra após reiniciar o app. Informar título/source quando a variante não estiver anexada ao registro.


## 20. Complemento — saúde também nos cartões — 26/12/2026

- Commit Moku `d2e846bd42854d171185a6fac8da9739a489ef5b`: ExtensionCard aplica `isHealthCheckLanguage` tanto ao estado/badge quanto aos botões de check da source primária e de cada variante. Idiomas não suportados deixam de aparecer como objetos da verificação mesmo dentro do cartão expandido.
- Desktop Validation `51892373103`: **success**.
- Windows Test Installer `51892373076`: **success** para o mesmo head. Artefato `17890357213` verificado; ZIP `Moku-Test-Windows-x64-d2e846bd42854d171185a6fac8da9739a489ef5b.zip` (124.753.139 bytes; SHA-256 `4eff844a176227c7eed82583f29b57d072187ab607a40d1d544c50a08f6fe85c`; expira 09/01/2027 03:56:52 UTC). Contém somente Setup + sidecar + manifesto e passou `unzip -t`. Setup `Moku-Test_0.16.0_x64-setup.exe` (125.016.548 bytes; SHA-256 `259014907933c4e83c09c9708b8a4a0a8db39d0aa7f313668f85b242b3686e95`) confere com sidecar/manifesto; log comprova alvo x64 (`x86_64-pc-windows-msvc`, NSIS Target x64).


## 21. Setup verificado — código funcional d2e846bd — 26/12/2026

- Moku Validation `51892373103`: **success**. Windows Test Installer `51892373076`: **success**, job `160436573442`.
- Artefato `17890357213`: `Moku-Test-Windows-x64-d2e846bd42854d171185a6fac8da9739a489ef5b.zip`, 124.753.139 bytes, SHA-256 `4eff844a176227c7eed82583f29b57d072187ab607a40d1d544c50a08f6fe85c`, expira 09/01/2027 03:56:52 UTC. ZIP com exatamente Setup + sidecar + manifesto; teste ZIP passou.
- Setup `Moku-Test_0.16.0_x64-setup.exe`, 125.016.548 bytes, SHA-256 `259014907933c4e83c09c9708b8a4a0a8db39d0aa7f313668f85b242b3686e95`; sidecar e manifesto conferem; log confirma Windows x64 e NSIS Target x64.
- Manifesto aponta Moku `d2e846bd42854d171185a6fac8da9739a489ef5b` e Tsunagu `fd16d8eb06de6bcb8946532690cd9985a12e0498` (commit documental; pai funcional `f73f4cc10c21861b73e01326cc4ba5b68245b81e`).
- Instalar somente por cima do Moku Test isolado; não tocar no Moku normal/perfil principal. Rodada: testar source PT-BR e EN diretamente; ALL com variantes associadas, capítulos rotulados; Saúde só ALL/EN/PT-BR também nos cartões de variantes; Popular mantém mesma lista/ordem após busca/Biblioteca, Shuffle muda a ordem e reiniciar cria outra amostra.


## Atualização de retomada — 26/12/2026, 02:55 BRT

### Estado que o próximo chat deve considerar
- Branch de trabalho: `work/windows-desktop` nos dois forks; nenhum merge ou alteração de `main`/upstream.
- Moku: código funcional no commit `437476bb7c7944d0222836bd7ffa049e727c27e2`; validação Desktop run `51904469502` verde.
- Tsunagu: código funcional no commit `bce21f725bbab6c37ee39c21bb9ecb5885abf689`; no último polling, backend build/vet/test e sandbox passaram, mas cross-compile ainda estava em execução. Runs push/PR `51905760001` e `51905765007`.
- PR #1 Tsunagu segue open + draft, base `main`, head `work/windows-desktop`.
- Comparação: Moku 1096 commits ahead / 0 behind; Tsunagu 1047 ahead / 0 behind.
- Os contextos e handoffs dos dois repositórios estavam idênticos antes desta sincronização; continuar mantendo essa igualdade byte a byte.

### Bloco de código concluído nesta retomada
Moku agora expõe obras com sources indisponíveis para migração e mantém a identidade exata da variante; a prévia preserva a source selecionada; a publicação do Popular é estável e o Shuffle mantém diversidade entre fontes. Tsunagu agora valida disponibilidade e pertencimento da variante à extensão local antes de resolver ou atualizar mídia, restaura o vínculo da variante exata quando necessário e preserva a proveniência do repositório.

Commits Moku relevantes: `744cad0`, `e536a85`, `fb6aeea`, `1786e6c`, `437476b`.
Commits Tsunagu relevantes: `2d29aea`, `06eabcd`, `5bd1b3b`, `624b726`, `801df7a`, `bce21f7`.

### Atenção: o último instalador verde não é candidato integrado
Windows Test Installer run `51904469491` terminou `success`, mas seu log prova que fixou Tsunagu `624b726`; esse commit teve falha de CI por fixture de migração sem a coluna `available`. O installer workflow não roda os testes Go do Tsunagu, apenas compila o backend. Não entregar esse artefato nem chamá-lo de build atual. O commit `801df7a` corrigiu o fixture e `bce21f7` contém a validação atual; a CI deste último ainda precisava concluir cross-compile na última consulta.

### Próxima tarefa técnica
1. Confirmar conclusão dos runs push e PR do Tsunagu no SHA `bce21f7`.
2. Corrigir `.github/workflows/windows-test-build.yml` para esperar o run push de CI do SHA exato do Tsunagu fixado pelo instalador, falhando claramente se o CI falhar ou expirar. Adicionar SHA e run ID da CI ao manifesto.
3. Quando o workflow for acionado por um avanço funcional relevante, conferir que o manifest pinou o Tsunagu já testado. Não gerar build por mera documentação/no-op.
4. Depois do candidato integrado verificado, agrupar em uma rodada manual os testes de variantes PT-BR/EN/ALL, Saúde, Popular, fontes indisponíveis/migração e os gates antigos de Heatmap/scroll/idle/Discord. Para scroll, pedir Performance Measurements JSON apenas se a oscilação persistir.

### Regras que não podem ser esquecidas
- Nunca alterar dados originais do Suwayomi.
- Nunca alterar main ou repos originais.
- Não tocar no Moku normal/perfil principal.
- Não considerar a validação CI como substituta dos testes visuais/performance no Windows.
- Não gerar instaladores para correções pequenas; preferir um bloco coerente e significativo.


## Atualização de retomada — 26/12/2026, 03:08 BRT

### Estado atual confirmado
- Moku branch `work/windows-desktop`, HEAD `70c9cd62e607236a01718a2e8f338167d9c593ed`.
- Tsunagu branch `work/windows-desktop`, HEAD `96680eea8d94426f49a211d4f31e83cbbbf402c2`.
- Moku Desktop Validation run `51907059118`: **success** no HEAD atual.
- Moku Windows Test Installer run `51907059112`: em execução; está parado no gate aguardando CI verde para o SHA de Tsunagu que fixou.
- Tsunagu PR CI run `51906556967`, head `96680ee`: sandbox verde, backend build/vet/test verde, cross-compile ainda em execução no último polling. Push CI `51905760001` do commit de código `bce21f7` já concluiu success.
- Nenhum instalador foi liberado ou marcado como build candidata nesta atualização.

### Proteção nova do instalador
- Commit `70c9cd6` reconstruiu `.github/workflows/windows-test-build.yml` a partir da última versão íntegra e adicionou um único gate `tsunagu_ci` antes do checkout/compilação do backend e sandbox.
- O gate espera um run push/PR concluído com success no SHA exato pinado, falha em caso de CI falha e tem limite de 45 minutos. O manifesto registra Tsunagu SHA, run ID, evento e SHA testado.
- O job do instalador iniciou o passo de gate, então o workflow já passou da validação estrutural. A etapa aguarda o cross-compile do Tsunagu; não presumir sucesso ainda.
- Não confundir o artefato antigo de run `51904469491` com um Setup candidato: ele foi compilado usando Tsunagu `624b726`, antes das correções/CI verde e sem executar os testes Go.

### Próxima tarefa exata
1. Verificar se Tsunagu PR run `51906556967` concluiu success no SHA `96680ee`; investigar o cross-compile caso falhe.
2. Confirmar que Moku Installer run `51907059112` saiu do gate usando o run ID/evento corretos.
3. Quando o instalador terminar, conferir artefato e manifesto; verificar SHA-256 do Setup e estrutura do ZIP antes de compartilhar.
4. Só então preparar uma única rodada de aceitação manual no perfil Moku Test isolado; preservar Moku normal e seus dados.

### Aceitação manual ainda pendente
- Source PT-BR e EN diretas, ALL combinado e etiqueta de idioma/deduplicação.
- Saúde somente ALL/EN/PT-BR também nos cartões e checks individuais.
- Popular estável em busca/navegação, Shuffle diversificado e amostra nova ao reiniciar.
- Biblioteca de Extensões: obras com source indisponível agrupadas e migráveis pela variante exata.
- Heatmap em zoom habitual e alternativo; scroll de Biblioteca grande (Performance Measurements JSON apenas se continuar oscilando).
- Manutenção só em inatividade/rota elegível/app desbloqueado; Rich Presence Discord incluindo READY/reconexão e capa customizada.

### Limites
- Nenhuma mudança em `main`, upstream, dados Suwayomi, Moku normal ou perfil principal.
- Os dois `PROJECT_CONTEXT.md` e os dois `CURRENT_HANDOFF.md` permanecem byte a byte idênticos.

## Checkpoint de retomada — 26/12/2026 — build integrado em andamento

### Estado atual
- Moku branch work/windows-desktop, HEAD documental b498991a2ddf1b1ce2d90a9cc43d7c80804e445f; Moku Desktop Validation run 51907240017: success.
- Tsunagu branch work/windows-desktop, HEAD documental fb8c490d6f887f8dd03c6c3ec1778e9a57006dca.
- Tsunagu CI PR run 51906556967: success no SHA exato 96680eea8d94426f49a211d4f31e83cbbbf402c2; sandbox tests, backend build/vet/test e cross-compile concluíram success.
- Moku Windows Test Installer run 51907059112 (Moku commit 70c9cd6): passou pelo gate, fez checkout do Tsunagu validado; Go, Rust, pnpm, Node, deps frontend, backend Go Windows, Java 21 e Gradle passaram. Último estado: Build sandbox JAR from the same Tsunagu revision in_progress. Ainda sem artifact.

### Próxima ação exata
1. Consultar jobs/steps do run 51907059112 a partir de Build sandbox JAR from the same Tsunagu revision.
2. Validar runtime Java reduzido, componentes staged, build Tauri/NSIS, manifesto e upload.
3. Baixar o ZIP e verificar estrutura, Setup, sidecar SHA-256 e BUILD-MANIFEST.txt. Manifesto precisa registrar Tsunagu SHA 96680ee e CI run 51906556967 com success.
4. Só então oferecer o Setup para a rodada manual única no perfil isolado Moku Test; nunca modificar o Moku normal.

### Ainda pendente para aceitação manual
- Source PT-BR e EN diretas, ALL combinado e capítulos rotulados/deduplicados por idioma.
- Saúde somente ALL/EN/PT-BR, inclusive cartões e checks individuais.
- Popular estável em busca/navegação; Shuffle diversificado; nova amostra ao reiniciar.
- Obras com source indisponível visíveis e migráveis pela variante exata.
- Heatmap em zoom habitual e alternativo; scroll de Biblioteca grande (pedir Performance Measurements JSON apenas se persistir a oscilação).
- Manutenção somente em inatividade/rota elegível/app desbloqueado; Discord READY/reconexão e capa customizada.

### Limites
- Nenhuma mudança em main/upstream, dados originais do Suwayomi, Moku normal ou perfil principal.
- PROJECT_CONTEXT.md e CURRENT_HANDOFF.md permanecem idênticos entre os forks.
## Estado mais recente — Tauri/NSIS em andamento

- Installer run: 51907059112 (Moku 70c9cd62e607236a01718a2e8f338167d9c593ed), status in_progress, sem falhas e sem artifacts. O job concluiu 16/26 etapas; etapa ativa Build isolated Windows desktop app, iniciada 2026-12-26T06:13:58Z.
- Passaram: gate de CI do Tsunagu, checkout do SHA pinado, instalação Go/Rust/pnpm/Node/dependências, backend Go Windows, Java 21, Gradle, sandbox JAR, runtime Java reduzido e validação staged.
- CI do Tsunagu run 51906556967 no SHA 96680eea8d94426f49a211d4f31e83cbbbf402c2: success (sandbox tests, backend build/vet/test e cross-compile).
- Moku Desktop Validation run 51907607288 no SHA documental 62f2677: success.

### Retomada obrigatória
1. Conferir run 51907059112 até concluir Tauri/NSIS, manifesto e upload.
2. Baixar e inspecionar o ZIP, sidecar SHA-256, BUILD-MANIFEST.txt e Setup x64. O manifesto precisa comprovar Tsunagu SHA 96680ee e CI run 51906556967.
3. Não entregar nem testar antes dessa conferência. Depois, atualizar somente o Moku Test isolado e executar a rodada manual integrada pendente.

### Nenhuma alteração destrutiva
- main/upstream e PR #1 não foram mesclados; dados do Suwayomi, Moku normal e perfil principal permanecem intocados.
- PROJECT_CONTEXT.md e CURRENT_HANDOFF.md dos dois forks permanecem byte a byte idênticos.
- O artifact antigo de 51904469491 não é candidato, pois pinou o Tsunagu 624b726 com CI falha.

## Checkpoint final — Cover Picker/Home corrigidos; Setup verificado (26/12/2026)

### Código e CI
- Moku branch `work/windows-desktop`, commit `747e88adb84e24f9da2bff54b9eddce1b0615205`: `fix: tighten cover search and propagate refreshed covers`.
- Moku Desktop Validation run `51909088809`: **success** (Svelte/TypeScript, i18n, unit tests e production build).
- Tsunagu fixado pelo instalador no SHA `e549a5d0d41144aa180496407fcac3c1ae1a3891`; CI run `51907920614`: **success**. O gate do Moku aceitou esse SHA exato.
- Moku Windows Test Installer run `51909088781`: **success**, todas as etapas concluídas. NSIS confirmou `Target: x64` e gerou versão 0.16.0.

### Artefato conferido
- GitHub artifact ID: `17896273835` — `Moku-Test-Windows-x64-747e88adb84e24f9da2bff54b9eddce1b0615205`, 124.753.155 bytes, validade até 09/01/2027 06:35:41Z.
- ZIP baixado e testado: contém exatamente `BUILD-MANIFEST.txt`, `Moku-Test_0.16.0_x64-setup.exe` e `Moku-Test_0.16.0_x64-setup.exe.sha256`; `unzip -t` sem erros.
- Setup SHA-256: `259413b51340a147e4b2e0271edd397a294203fccf1e42d75a270f7ce21ec1fb` — bate com manifesto e sidecar. ZIP SHA-256: `bccb5f00640679c910492644e175e34ac4edfea52bfa00e905ebe6744d628968`.
- Manifesto registra Moku SHA `747e88a`, Tsunagu SHA `e549a5d`, CI run `51907920614` e conclusão `success`, branch correta e `MOKU_TEST_BUILD=1`.

### Mudanças a validar em runtime
- Cover Picker: resultado agora exige ordem dos termos e pequena lacuna; testes novos rejeitam `Blue Lock` → `Lock Blue Academy` e resultados excessivamente distantes.
- Ao aplicar capa, a ficha usa o `thumbnailUrl` real do backend e atualiza a row da Biblioteca. Hero/backdrop da Home e `Thumbnail` compartilham cache-busting por media ID.
- `Refetch source` limpa override do backend e preferência local antes de buscar a capa original da source.

### Próxima ação no Windows
1. Instalar somente no perfil isolado **Moku Test**. Antes, fechar Moku normal e confirmar que `Moku.exe`/`tsunagu.exe` terminaram. Não apagar perfil, não reinstalar do zero e não tocar no Moku normal.
2. Testar Cover Picker com `Naruto`, `One Piece`, `JoJo` e uma consulta sem relação; confirmar que os resultados são pertinentes e na ordem correta.
3. Trocar a capa: validar detalhe, Biblioteca, Recent Activity, Hero e backdrop sem reiniciar. Depois acionar `refetch source` e confirmar que o override local/servidor foi removido e a capa da extensão voltou.
4. Agrupar com a aceitação pendente: PT-BR/EN/ALL; Saúde ALL/EN/PT-BR; Popular/Shuffle; migração de sources indisponíveis; Heatmap; scroll; manutenção ociosa; Discord READY/reconexão e capa customizada; seek/Chapter Picker.
5. Se algo falhar, coletar screenshot/reprodução e Performance Measurements JSON quando for sintoma de scroll/performance. Não coletar Backend Log sem indicação de problema backend.

### Integridade
- Nenhuma alteração a `main`, upstream ou dados Suwayomi; nenhuma alteração no Moku normal/perfil principal. Nenhum merge do PR #1 Tsunagu.
- `PROJECT_CONTEXT.md` e `CURRENT_HANDOFF.md` dos dois forks permanecem byte a byte idênticos.
- Não declarar o comportamento visual corrigido antes da confirmação manual.


## Continuidade — review importado da build anterior (26/12/2026)

### O que foi conferido
- Performance JSON gerado às 01:45:57 BRT e backend log foram ligados à cronologia do branch. Os logs não contêm o SHA exato da build testada; não afirmar que era um SHA específico sem manifesto.
- A revisão aconteceu antes dos commits Moku `1786e6c`, `744cad0`, `e536a85`, `fb6aeea`, `437476b` e Tsunagu `06eabcd`, `2d29aea`, `5bd1b3b`, `bce21f7`. Essas mudanças posteriores fazem parte da base do Setup Moku Test `747e88a` (Tsunagu `e549a5d`), que o usuário ainda não testou.
- O commit Moku `747e88a` é somente Cover Picker/Home cover propagation e não contém reversão dos fixes de variante, Popular, migração ou backend.

### Próxima linha de trabalho
1. Não tratar o review como feedback da build `747e88a`; ele pertence a uma build anterior. Não pedir repetição dos problemas na build antiga.
2. Auditar e preparar correções apenas para pendências ainda abertas no código: diagnóstico por source das falhas Popular/Latest, latência dos loaders de métricas da Biblioteca, scroll no fim da lista e timeout/caching de capas. Preservar as correções de variante exata, Preview, migração e Heatmap já presentes.
3. Fazer uma rodada de CI após o bloco coerente. Não gerar Setup para pequenas alterações. O Setup `747e88a` já está verificado, mas ainda não tem aceitação manual do usuário.
4. Quando a rodada integrada for feita, incluir o caso Berserk/MangaBall e variantes PT-BR/EN/ALL, Popular Preview/Shuffle, migração de unavailable sources, Heatmap com zoom, scroll até o fim e imagens Discord/capa numa validação única.

### Sinais quantitativos a preservar como baseline
- 1.163 requests / 62 falhas; PopularManga 39/323, ResolveMediaEntry 12/100, LatestUpdates 11/91.
- Library load 3.455 ms; GraphQL Library 1.765–2.249 ms; loaders de métricas 1.407–2.204 ms; frame gap do scroll 323,7 ms.
- MangaDex PT-BR 4.673 ms; StorageInfo 12.023 ms; dois fetches de capa em `static.mfcdn.cc` expiraram em 15 s.
- Backend resolve Berserk: media 13188, MangaBall `all`, source ID `1448906013733277368`, `sql: no rows in result set`.

### Proteções
- Perfil Moku Test isolado apenas; não apagar/resetar/importar dados e não tocar no Moku normal ou Suwayomi original.
- Sem merge do PR #1 do Tsunagu; sem alterações em main/upstream.
- `PROJECT_CONTEXT.md` e `CURRENT_HANDOFF.md` dos dois forks devem continuar byte a byte idênticos.


## Checkpoint de continuidade — diagnóstico por source e otimização da Biblioteca (26/12/2026)

### Código no branch
- Moku HEAD `6d6c7701757bc570ca8f5cf49bf03c44872a86ca`: Popular global interleave com concorrência 4 e teste; scroll frame sampler contínuo; Performance JSON schema v3 com resumo por source e operação.
- Tsunagu HEAD `e7b7774d1cdb6f6f7faf3a3f4a89f9f32cd4e7ed`: migration 0044 para índice composto de capítulos por media/source/number; teste de migration; benchmark diagnóstico.
- As correções anteriores de Heatmap, variante do Preview, fontes indisponíveis/migração e recuperação de source variante do Berserk continuam incluídas. Não regredir esses commits.

### Validação automática
- Moku Desktop Validation run `51916134413`: success no SHA Moku `6d6c770`.
- Tsunagu CI push run `51915419149` e PR run `51915424039`: success no SHA exato `e7b7774`, incluindo benchmark e cross-compile.
- Moku Windows Installer run `51916134419`: gate de CI Tsunagu e componentes Go/Rust/frontend/sandbox/runtime passaram. No último checkpoint, Tauri Windows ainda estava compilando; nenhum Setup foi aprovado/entregue neste ponto. Retomar pelo passo Tauri, depois manifesto, upload e inspeção de artefato.

### Baseline e ressalvas
- Review anterior: 1.163 requests / 62 falhas; PopularManga 39/323, ResolveMediaEntry 12/100, LatestUpdates 11/91; Library 3.455 ms; DataLoader metrics 1,4–2,2 s; frame-gap 323,7 ms (métrica anterior baseada em eventos, não RAF); Berserk/MangaBall falhou com SQL no rows.
- Benchmark sintético: loader agregado mediana ~56,38 ms/48 mídias e ~116,53 ms/100, vs quatro queries ~1.083,37 ms e ~2.282,12 ms. Fixture de uma source por mídia; não é medida do banco real nem isolamento do índice.
- Popular espera o source pool completo para intercalar; verificar time-to-first-card. Scroll instrumentation nova não é correção do scroll. O índice é aditivo e precisa ser validado no perfil real, sem atribuir a ele toda a melhoria do benchmark.

### Próximos passos
1. Fechar/validar o Setup do run `51916134419` e conferir que seu manifesto fixa Moku `6d6c770`, Tsunagu `e7b7774` e CI Tsunagu `51915419149` ou `51915424039` no SHA exato.
2. Inspecionar ZIP, conteúdo, manifest, sidecar SHA-256 e binário x64 antes de compartilhar.
3. Executar uma única rodada manual no perfil Moku Test isolado: PT-BR/EN/ALL + Berserk/MangaBall; Popular Preview/ordenação/Shuffle; migração de sources indisponíveis; Heatmap/zoom; scroll até o fim e volta; primeira carga de extensões; Discord e latência de capas.
4. Exportar Performance JSON v3 e Backend Log após a rodada se os problemas persistirem. O JSON agora identifica Popular/Latest/Search por source; não inclui erros brutos.

### Proteções
- Não mexer no perfil Moku principal, no Suwayomi original ou em dados de biblioteca; nada de reinstalação destrutiva/import/export.
- Sem alterações em main/upstream e sem merge de PR #1.
- PROJECT_CONTEXT.md e CURRENT_HANDOFF.md devem continuar byte a byte idênticos nos dois forks.



## Checkpoint final — Setup integrado pronto para aceitação manual (26/12/2026)

### Fonte da verdade
- Moku code SHA: `6d6c7701757bc570ca8f5cf49bf03c44872a86ca`.
- Tsunagu SHA: `e7b7774d1cdb6f6f7faf3a3f4a89f9f32cd4e7ed`.
- Moku Desktop Validation run `51916134413`: success.
- Tsunagu CI push `51915419149` e PR `51915424039`: success no SHA exato; o manifesto fixa run PR `51915424039`.
- Moku Installer run `51916134419`: success, todas as etapas completas.

### Setup e integridade
- Artifact ID `17899828137`, nome `Moku-Test-Windows-x64-6d6c7701757bc570ca8f5cf49bf03c44872a86ca`; expiração `2027-01-09T07:45:27Z`.
- ZIP SHA-256 `c8679eca27fcf3345e42c049a20e3cb21f4ad5f73a36e7dc5570a44d449a5ff2`; três arquivos somente (manifest, Setup, checksum), teste ZIP sem erro.
- Setup `Moku-Test_0.16.0_x64-setup.exe`, 125,016,365 bytes, SHA-256 `731e98dd6f4068d5a6167ec7b48889d05510e142a9804c18af41ab8a51b0439f`; manifesto, sidecar e binário extraído conferem.
- Manifesto fixa Moku `6d6c770`, Tsunagu `e7b7774`, Tsunagu CI `51915424039`, tested commit exato e `MOKU_TEST_BUILD=1`. Build x64 NSIS com hooks Test sem ações globais de processo/firewall.

### Código incluído e cautelas
- Inclui correções de variantes PT-BR/EN/ALL, Preview, source recovery, unavailable sources/migration, ActivityHeatmap e Shuffle já implementadas após o review anterior.
- Inclui Popular global interleave com pool concorrente 4, scroll RAF instrumentation, Performance JSON v3 agregado por source e migration 0044 de métricas de capítulos por media/source/number.
- Benchmark é sintético e não isola a contribuição do índice 0044. Scroll instrumentation não garante scroll corrigido; Popular global pode elevar time-to-first-card. Ambos são pontos de aceitação.

### Próxima ação
- Uma única rodada no perfil Moku Test isolado, cobrindo Berserk/MangaBall + PT-BR/EN/ALL; Preview/chapters, Popular order/Shuffle/time-to-first-card; migração; Heatmap/zoom; scroll fim/retorno; lazy extension errors; Discord artwork/capas.
- Se persistir, exportar Performance JSON schema v3 e Backend Log. Não repetir o review na build antiga e não tratar o pacote como funcionalmente aprovado antes do teste Windows.
- Proteções: não tocar Moku normal, Suwayomi original ou dados da biblioteca; não resetar/importar/exportar/apagar; sem main/upstream/merge de PR #1. Manter estes handoffs byte a byte idênticos.

## Checkpoint de continuidade — correções PT-BR/EN, foldering e Home (26/12/2026)

### HEADs dos forks
- Moku work/windows-desktop: ed4ffcb86e667a3333808ce3997b793a1aa62885.
- Tsunagu work/windows-desktop: fdcede825c1f2b32acd29614c472ab6809c40637.
- Build que o usuário está testando: Moku Test 0.16.0; Moku 6d6c7701757bc570ca8f5cf49bf03c44872a86ca + Tsunagu e7b7774d1cdb6f6f7faf3a3f4a89f9f32cd4e7ed.

### Commits desta rodada
Moku:
- 6ae869f: propaga ID exato @sourceId em rota base; teste PT-BR/EN.
- 9364e25: Installed language filter passa só variantes correspondentes; Shuffle/Revert em Popular e Recent/Latest com paginação e restauração da ordem original.
- ed4ffcb: helper compartilhado de variante usado por SeriesDetail e MediaPreview; labels coerentes; ajuste pequeno nos controles/label do Heatmap no zoom sem alterar grid.

Tsunagu:
- 5df0bcc: evita SetInLibrary redundante ao atribuir pasta a obra já salva e evita iniciar sandbox desnecessariamente.
- fdcede8: corrige o teste do fix (import database/sql e setup SQLite em Execs separados).

### CI
- Moku Desktop Validation 51924658874 em ed4ffcb: success.
- Moku Windows Test Installer 51924658505 em ed4ffcb: disparado automaticamente por push; estava em andamento no último checkpoint. Não baixar/distribuir sem inspeção completa de manifesto, ZIP, Setup e hash. Run intermediário 51924280639 foi cancelado.
- Tsunagu push 51924362055 e PR 51924366887 em fdcede8: em andamento; push sandbox success, backend build/vet/test em execução.
- Tsunagu PR run 51924341414 em 5df0bcc falhou por undefined: sql no teste novo; corrigido em fdcede8. Baseline e7b7774: push 51915419149 e PR 51915424039 success.

### Estado funcional e pendências
- Source ID mismatch: Moku preserva o ID exato da variante e mantém a proteção contra resolução que retorne outro media ID. Testar Source 97/Berserk antes de qualquer relaxamento.
- Idioma: SeriesDetail e MediaPreview compartilham seletor; labels acompanham a fonte consultada; Installed filter deixa de mostrar irmãos de outros idiomas. Testar Mangabal/X-Comic PT-BR e EN.
- Foldering: obra salva não recebe UPDATE redundante em added_at ao ganhar pasta; sandbox não inicia para título local/enriquecido. CI corrigido ainda pendente no checkpoint.
- Shuffle/Revert: preserva ordem canônica, incorpora novas páginas e permite retorno à ordem original. Teste manual pendente.
- Home 125%: somente cabeçalho do heatmap dimensionado conforme zoom; grid/calendário preservados. Scroll da Biblioteca não confirmado: usuário estava com carga em background.
- Ambiência extra em preview/detail e Highlights ainda são próximos itens de design/implementação.
- Não criar build/installer nesta rodada para estes ajustes. Workflow Windows foi disparado automaticamente por push; nenhum artefato inspecionado ou entregue.

### Próxima tarefa
1. Confirmar CI atualizado do Tsunagu fdcede8 e corrigir qualquer falha real antes de considerar o fix concluído.
2. Confirmar resultado de Moku Desktop Validation/installer automático. Não distribuir Setup sem inspeção do artefato.
3. Depois do CI verde, preparar rodada manual única no Moku Test isolado: Source 97, variantes PT-BR/EN, Installed filter, Shuffle/Revert, foldering e Home zoom. Não tocar perfil principal nem dados Suwayomi.
4. Só depois da aceitação dos fixes fechar marco e decidir o agrupamento seguinte para Highlights e ambiência.

## Checkpoint aprovado — escopo Home, separação por repositório e Chapters (26/12/2026)

### Ordem acordada
1. Fechar regressões atuais e concluir Home Highlights + sinopse/descrição + ambiência.
2. Fazer a separação real por repositório em Moku/Tsunagu como última etapa da arquitetura de extensões.
3. Só então iniciar Chapters com tradução e upscale.

### Home — requisitos registrados
- Highlights com engrenagem/configurações, até 10 itens e no máximo 5 pins.
- Fontes: últimas lidas, últimas adicionadas, Popular Now com seleção de sources, aleatório, mais lidas e biblioteca/pasta escolhida.
- Mostrar a descrição/sinopse do item em destaque. O HeroStage atual já apresenta heroManga.description em Markdown; preservar e integrar esse conteúdo ao sistema de Highlights, sem fetch bloqueante.
- Ambiência configurável Off/Home/Home + Preview/All title pages, padrão Home. Reutilizar o backdrop já em cache, blur + scrim e cor dominante extraída/cacheada uma vez. Nada de wallpaper global ou processamento de imagem em cada render.
- Cache/TTL, deduplicação por media ID, refresh background e sem fan-out de todas as fontes ao abrir Home.

### Separação de repositórios — requisito futuro
- O usuário quer, por exemplo, MangaDex Repo A e MangaDex Repo B como extensões separadas e simultaneamente instaláveis. Obras salvas no A continuam no A; novas obras do B não podem sobrescrever identidade, chapters ou estado instalado de A.
- Diagnóstico confirmado: em produção ainda existe UNIQUE(package_name) na tabela extensions, ON CONFLICT(package_name) nos upserts e PRIMARY KEY(package_name, source_id) em extension_source_variants. O index sync ignora uma cópia de package_name que pertence a outro repo. Campos repository_key/provenance já existem em migrations 0041/0042; teste repository_archive_composite_test.go simula chaves compostas desejadas, mas não é migração de produção.
- Solução precisa usar repository_key + package_name + source_id para variant identity e repository_id + package_name para extensão, com migration real e atualização de todos os triggers/queries/API/UI. Passar extensão/repositório exatos em Search/Preview/chapters/install/update/uninstall/attach; não usar lookup ambíguo por package name.
- Preservar extension IDs/runtime IDs/instalação existente, media IDs e toda a biblioteca (media_sources, chapters, leitura/progresso/bookmarks/downloads, folders/tags/genres, capas, links e trackers). Nova cópia de outro repo ganha linha/ID/runtime independente. Backfill só quando o repo for comprovável; fontes ambíguas ficam unknown, não adivinhar nem auto-merge por título.
- Fazer teste descartável + backup/rollback antes de aplicar. Aceitação precisa cobrir duplicatas iguais, IDs de source iguais em repos diferentes, ciclo independente de instalação, archive/re-add, import/export e preservação de mídia antiga.

### Chapters — após repository isolation
- Tradução e upscale serão a etapa seguinte, não começar antes da separação estar CI-verde e aceita.
- Tradução opcional, preservar original, permitir retorno/comparação e cache por capítulo/página/idioma/versão.
- Upscale opcional, preservar original, cache por página/configuração e processamento fora do caminho crítico; app/reader funciona rápido com os recursos desligados.
- Pesquisar provedor/método, custo computacional e UI quando a etapa for iniciada; sem adicionar dependência pesada antecipadamente.

### Estado de CI conhecido
- Moku Desktop Validation 51924925669, SHA 0e750a7: success.
- Tsunagu push 51924362055 e PR 51924366887, SHA fdcede8: success; Tsunagu PR 51924946574, SHA documental ed85432: success.
- Moku Windows Test Installer 51924658505 no Moku ed4ffcb: gate Tsunagu, checkout, Go/Rust/Node/pnpm, backend, sandbox JAR, runtime Java e staged validation passaram; Tauri/Windows ainda compilando no último check. Nenhum pacote verificado/entregue.
- Moku/Tsunagu PROJECT_CONTEXT.md e CURRENT_HANDOFF.md devem permanecer byte a byte idênticos. PR #1 permanece draft; sem merge, sem main/upstream.

### Próxima execução
- Continuar validando Source 97, idiomas, foldering, Shuffle/Revert e Home zoom/scroll no Moku Test isolado.
- Então implementar Highlights + integração da descrição/sinopse + ambiência, com testes/cache e sem afetar first paint.
- Só depois de teste manual satisfatório da Home iniciar migration e UI de separação por repositório, com backup/rollback e fixtures reais de duplicatas.

## Correção de escopo — Missing Chapters e apresentação do upscale (26/12/2026)

- **Contagem de páginas/imagens por capítulo:** descartada; o usuário não tem interesse nesse recurso. Não incluir em roadmap ou UI.
- **Missing Chapters:** já existe. A pendência é acelerar cálculo/consulta e exibição, sem recriar a função ou acrescentar chamadas externas que atrasem a ficha.
- **Nitidez/tamanho do upscale:** o requisito é específico para derivados 2x/4x. Um derivado de maior resolução deve ser apresentado aproximadamente nas mesmas dimensões físicas/visuais que a página original teria, evitando que fique enorme no leitor.
- Manter o original e o master upscaled integralmente intactos. Aplicar o fator inverso apenas na renderização, em uma etapa de alta qualidade; não gerar nem salvar uma cópia reduzida/reencodada do derivado. Ao ampliar, continuar usando o master completo.
- Downsampling para caber na mesma quantidade de pixels de tela combina amostras e não preserva matematicamente cada pixel individual; o requisito é zero perda destrutiva dos arquivos e nenhuma degradação visual perceptível evitável.
- Não transformar isso numa tarefa genérica de nitidez de zoom de imagens originais. É parte do fluxo de upscale e do modo **Tamanho visual original**.


## Atualização de retomada — Home Highlights e ambiência (26/12/2026)

### Estado de código e validação

- **Moku HEAD:** 6c635e3b3f69bfdb749443006d03a4c99fc59d9d, branch work/windows-desktop.
- **Moku Desktop Validation:** run 51931907403 completed/success. Svelte/TypeScript, i18n, unit tests e production build passaram no SHA exato.
- **Windows Test Installer:** run 51931907390 ainda em execução no último checkpoint. Gate do Tsunagu e checkout dos SHAs exatos passaram; nenhuma build ou artefato foi entregue/inspecionada ainda. Não usar pacotes de SHAs intermediários.
- **Tsunagu HEAD:** c7cd05bb64cd6e815028b0ad10cfabab22456e5a; nenhum código funcional alterado neste marco.

### O que está implementado

- Home Highlights pela engrenagem no Hero; até dez itens e cinco pins de obras da biblioteca; settings persistentes via Settings atual, sem migration.
- Feeds: Recently read, Recently added, Popular Now com seleção de sources e Select all/none, Random, Most read by you, biblioteca/pasta.
- Pins sempre primeiro; ordem fixa dos feeds; dedupe por media ID e chave de título normalizada.
- Popular só consulta sources escolhidas, concorre no máximo três, respeita filtros/ordem de idioma global, snapshot in-memory TTL 10 min e stale-while-revalidate.
- Rotação default 8s configurável; pause por hover/foco/modal. Auto-rotation não consulta capítulos; capítulos são carregados só no item inicial e navegação manual.
- Sinopse continua Markdown. Se ausente no item ativo, metadados são buscados em background apenas para esse item, sem fan-out e sem bloquear first paint. Sem sinopse, sem espaço vazio.
- Ambiência Off/Home/Home+Preview/All title pages, default Home; componente compartilhado com blur/scrim e cor dominante extraída de amostra 16×16 durante idle, cache LRU 128 em memória e fallback accent.
- CI cobre model/settings, feeds, dedupe, cache TTL e dominant color.

### Limitações a respeitar

- Most read usa as sessões de leitura disponíveis no cliente (máximo atual 1.000), não uma agregação vitalícia por mídia.
- Cache Popular/cor é em memória, não persistente em disco.
- Dedupe por título é heurístico; observar falsos positivos em edições diferentes com mesmo título.
- A ambiência é controlada pela engrenagem da Home, não por um painel geral separado.
- Nenhuma validação visual/manual no Windows ainda; não declarar a Home aceita.

### Próxima tarefa

1. Acompanhar o run 51931907390; só disponibilizar Setup depois de confirmar sucesso, manifesto, SHA-256, Setup x64 e SHAs Moku/Tsunagu.
2. Instalar apenas no Moku Test isolado e executar a rodada manual descrita no fim da seção 32 de PROJECT_CONTEXT.md.
3. Corrigir regressões que surgirem e manter CI verde.
4. Somente após aceite manual da Home, iniciar migração de identidade composta e UI de extensões/repositórios. Chapters (tradução/upscale/Prepare Chapters) permanece depois desse marco.


## Atualização final do bloco — cache stale e SHAs definitivos (26/12/2026)

- Moku código: 26a6740f9fe0a7831e1b4dcb6989f0053ecd63ec. CI run 51932415694: **completed/success integral**, com Svelte/TypeScript, traduções, unit tests e production frontend build.
- Correção incluída: falha de todas as fontes selecionadas em Popular Now não apaga snapshot stale válido. Só uma resposta bem-sucedida (inclusive resposta vazia legítima) substitui o cache. Teste próprio passou.
- Tsunagu branch HEAD: fe2064673d318224e384143169a84d476c7846b0, documentação sincronizada, sem código funcional novo. A CI desse SHA está no run 51932269953: sandbox success; backend build/vet/test e cross-compile ainda em andamento no último checkpoint.
- Windows Test Installer run 51932415662, exato Moku SHA 26a6740: **in_progress**, aguardando o gate de CI do Tsunagu. Nenhum artefato foi inspecionado ou liberado.
- Moku/Tsunagu PROJECT_CONTEXT.md e CURRENT_HANDOFF.md permanecem byte a byte idênticos pelos mesmos Git blob SHAs nos dois forks. O próximo trabalho imediato é acompanhar o gate do Tsunagu e o Setup; depois, validação manual no Moku Test isolado.


## Setup Moku Test — concluído e artefato verificado (26/12/2026)

- **Workflow:** [Moku Windows Test Installer #51932415662](https://github.com/mYagoSec/Moku/actions/runs/51932415662), completed/success.
- **Artefato:** ID `17907335218`, nome `Moku-Test-Windows-x64-26a6740f9fe0a7831e1b4dcb6989f0053ecd63ec`.
- **EXE:** `Moku-Test_0.16.0_x64-setup.exe`, 125,030,017 bytes.
- **SHA-256:** `2c7f853578a3bee24ce72b7cf03c1ed2b659d195728226f0196105adf9b39235`. Conferido contra o manifesto, sidecar e cálculo do arquivo após download.
- **Layout ZIP:** somente EXE, .sha256 e BUILD-MANIFEST.txt na raiz. Sem ZIP aninhado/wrapper adicional.
- **Moku code SHA:** `26a6740f9fe0a7831e1b4dcb6989f0053ecd63ec`.
- **Tsunagu tested SHA:** `fe2064673d318224e384143169a84d476c7846b0`, CI run `51932269953` success completo.
- **Target x64 comprovado pelo log:** Tauri build/Cargo target `x86_64-pc-windows-msvc`, NSIS `Target: x64`. O bootstrapper NSIS tem PE32 x86-unicode, mas contém build x64; isso é normal para o stub NSIS.
- `MOKU_TEST_BUILD=1`; hooks NSIS de teste não executam ações globais em processos/firewall.
- Artifact SHA-256 ZIP: `fde8585bde19dc2c23c3a6a8ba861feb4b0f29b517ce067b4e69e1e663e3148e`.

### Próxima rodada

Instalar no ambiente isolado Moku Test e validar: persistência após reinício; 1/10 destaques; cinco pins; seis feeds e ordem/dedupe; Popular com uma/várias fontes, Select all/none e falha de fonte; pasta; rotação/pausa; sinopse com e sem metadata; quatro modos de ambiência em Home, Preview e ficha; zoom 125/150%, scroll, contraste e CPU/RAM. Confirmar ausência de carregamento de capítulos em lote na rotação automática. Não resetar nem modificar o perfil principal ou dados do Suwayomi. Só após aceite manual avançar para separação de repositórios.


## Retomada — correções após review de uso (26/12/2026)

- SHAs finais de código: Moku `a7ffffa97503ef8ceac4c69eba10771b3a2cd496`; Tsunagu `54b613afd2150ff9884a100f6570b64e03a65ff8`.
- Moku Desktop Validation `51945443445`: success integral. Tsunagu CI `51944639835`: success integral (backend, cross-compile e sandbox).
- Moku Installer `51945443433`: ainda construindo o sandbox JAR no último checkpoint; aguardar finalização e só então baixar/conferir manifesto, SHAs, layout ZIP e checksum. O Setup #36 é anterior e não deve ser apresentado como versão com estas correções.
- Corrigido o caminho de migração/attach que reutilizava fonte legacy sem persistir o `SourceID` PT-BR; agora `Attach` atualiza a identidade se o ID da variante estiver ausente/diferente, mesmo quando o extension row é o mesmo. Teste cobre attach na mesma obra e merge entre obras.
- Moku infere uma única variante instalada do mesmo pacote/idioma para registros legacy sem `sourceId` e força refresh exato do inventário; ambiguidades e pacote-less continuam sem inferência. Variante única não dispara refresh repetido.
- Novels: `sourceId=0` legítimo aceito só em `NOVEL`, idioma/nome recuperados do `NovelPlugin`.
- Home: ambiência Off/On apenas na Home; barra de progresso da rotação, ícones Popular com fallback e modal de altura fixa/scroll interno.
- Leitor: fit ao tamanho da janela e normalização conservadora de páginas; preservação de posição durante reflow do longstrip.
- Próxima etapa é validar no Moku Test isolado os casos reais de Xcomic/MangaBowl/novels e o scroll/leitor. Ainda não existe aceite manual. Perfil normal/Suwayomi intocados; repository isolation continua bloqueado até o usuário aceitar a Home e as correções atuais.


## Ponto de continuidade atual — auditoria e correções de 26/12/2026

### Estado real dos forks
- Branches corretas: `work/windows-desktop` nos dois forks.
- Moku: SHA `e7d96494d480834ee6cd74e3433859ab1f28e9cd`; Moku Desktop Validation run `52014654403` passou integralmente.
- Tsunagu: SHA `d6f15be958f73fc29513044b97dd9f42dd318ebc`; CI run `52014641406` estava em execução quando este handoff foi escrito. Conferir o resultado e jobs antes de declarar a correção SVG concluída.
- Não houve alterações em main nem nos repositórios originais. Nenhum Setup/instalador foi gerado nesta rodada.

### Alterações concluídas nesta rodada
- Moku: restaurado o ano no ActivityHeatmap para `--text-xs`, mantendo compensação de zoom; commit `227374cff95757e4788c993d1efcd5f6344697e9`.
- Moku: modal Home Highlights reduzido para no máximo `80vh/760px`; scroll permanece no corpo do modal e Save fica no rodapé fixo; commit `e7d96494d480834ee6cd74e3433859ab1f28e9cd`.
- Tsunagu: SVG agora é armazenado como `.svg`, mantido no catálogo de extensões do cache e servido como `image/svg+xml`. Cache antigo SVG com nome `.jpg` também é identificado pelo elemento XML raiz, sem apagar cache ou modificar dados; testes em `backend/internal/image/cache_test.go` e `backend/internal/api/rest/covers_test.go`.
- Ambiência conferida no código: somente Off/On e aplicada somente na Home.

### Não reabrir
- Seek bar e Cover Picker: usuário confirmou que estão resolvidos.
- Não inventar fluxo/controle de navegação de capítulos.
- Contagem de páginas/imagens por capítulo foi descartada.
- Não antecipar repository isolation ou Chapters antes da aceitação das pendências atuais.

### Próximas tarefas, em ordem
1. Confirmar resultado final do CI Tsunagu do SHA `d6f15be`; corrigir qualquer falha de compilação/teste antes de prosseguir.
2. No Moku Test: verificar se os ícones de fontes em Home Highlights agora aparecem; o MIME SVG é uma causa concreta corrigida, mas o sintoma real precisa ser revalidado.
3. Verificar o modal de Highlights em tela real: tamanho externo reduzido, listas roláveis e Cancel/Save sempre acessíveis.
4. Verificar o Heatmap: tamanho do ano restaurado e Home sem scroll externo no monitor QHD com escala do Windows em 125%; distinguir escala do Windows do uiZoom interno do Moku.
5. Validar Xcomic/Manga Ball PT-BR e primeira carga de plugins de novel com `sourceId=0`.
6. Validar opções existentes do leitor e longstrip.
7. Biblioteca: não modificar virtualização ainda. Reproduzir em sistema ocioso e coletar Performance JSON schemaVersion 3 + backend log sincronizados; correlacionar frame gaps e operações de dados antes de escolher uma correção.
8. Só após a aceitação das correções atuais da Home e extensões, retomar o desenho/implementação da separação independente de extensões por repositório. Chapters permanece depois dessa etapa.

### Restrições importantes para a próxima sessão
- Não alterar perfil principal ou dados originais do Suwayomi.
- Não fazer reset/import/export de perfil para testar.
- Não gerar Setup para pequenas alterações; esta rodada foi validada por CI, sem instalador.
- Distinguir implementação, testes automáticos, CI, teste real e aprovação do usuário.


## Continuidade real — auditoria aprofundada (26/12/2026)

### Ambiente
- Monitor do usuário: QHD com escala do Windows em 125%. A referência a Home em zoom 75% no handoff anterior era incorreta. Não confundir Windows scaling/devicePixelRatio com uiZoom interno do Moku.

### Biblioteca — captura exportável já existe
- Moku HEAD 095275d84d1ac4f0b0e759064c6e9ebdca5bdc37; Desktop Validation run 52017379011 success.
- Reproduzir o engasgo na Biblioteca, parar e aguardar 450 ms. Abrir Configurações → Performance → Biblioteca scroll → Atualizar → Baixar. O arquivo moku-library-scroll-*.json inclui amostras RAF/gaps, velocidade/scrollTop, janela virtual/rendered count, contexto de viewport/zoom/DPR e operações GraphQL appPerformance schema v3.
- No mesmo teste, abrir Backend Log com Ctrl+Shift+I; usar Copy performance diagnostics e Copy all. Não limpar antes de copiar. Enviar o JSON e as duas cópias do mesmo intervalo. O relatório estruturado é limitado/sanitizado; o log integral é mais detalhado.
- Não alterar virtualização antes de correlacionar gaps de frame/long tasks com GraphQL e backend. Reproduzir em sistema ocioso e manter escala Windows 125%.

### Leitor
- fitWithinWindow: CSS presentation-only; mantém aspecto e cabe dentro da janela do leitor, sem reprocessar bytes originais.
- normalizePageSize: Long Strip only; mediana de portrait ratios, mínimo três amostras e tolerância relativa 12%; landscape/spreads/outliers permanecem sem ajuste. Helpers testados em pageNormalization.test.ts. Long Strip restaura âncora durante reflow.
- Ambos implementados e persistidos. Falta validação visual no Moku Test em QHD/Windows 125%.

### Idiomas
- Fonte legacy já anexada à mesma extensão, mas sem legacy_source_id específico, podia manter identidade incompleta. Ao selecionar PT-BR, backend podia usar ext.SourceID preferido/default; fast path de metadata também podia devolver ficha inglesa em cache.
- Correção de persistência no Attach/Merge Tsunagu 54b613afd2150ff9884a100f6570b64e03a65ff8; inferência conservadora Moku a7ffffa97503ef8ceac4c69eba10771b3a2cd496 e follow-ups finais Moku c0af4854656e5b4e7a53ef34e8bcffc365fa6b6b / Tsunagu 8c67c572408c0d67c6c5b57cf79ba740082d83af.
- Não reverter todo o sistema de variantes: perderia seleção exata PT-BR/EN e proteção de proveniência. Validar Xcomic/Manga Ball com metadata, capítulos, conteúdo real e reabertura/cache.

### Repositórios — identidade composta
- Já presentes: migrations 0041/0042 para repository_key/proveniência; registry sandbox indexado por runtimeId; framework de capabilities e codec V2 com testes.
- Ainda não presente em produção: remoção de UNIQUE(package_name) das extensions; upsert com chave composta; PK composta em extension_source_variants; projeção V2 completa do Moku Sync (supportedSyncCapabilities permanece vazio); migration real integrada no schema 0044.
- A migration V2 atual é protótipo sintético/test-only e parte do schema 0040. Nenhuma coexistência real entre dois repositórios com o mesmo packageName foi validada.
- Próximo bloco: terminar dual-read/projection V2 e capability Sync; preparar fixture de migração schema 0044; então migration/rebuild transacional com contagens/foreign_key_check/rollback, APIs e frontend por IDs; preservar obras, proveniência, capítulos, downloads, progresso, bookmarks, histórico, pastas, tags, trackers, capas, cache e sync. Proveniência ambígua permanece desconhecida.

### CI deste checkpoint
- Moku run 52017379011 success no HEAD 095275d84d1ac4f0b0e759064c6e9ebdca5bdc37.
- Tsunagu run 52015014100 success no HEAD 82b70b9cd309beb5db41d71971f7decbd242fae5 (backend e sandbox).

## Retomada confirmada após auditoria dos HEADs — 26/12/2026 (19:46 BRT)

### Estado exato do GitHub
- Moku branch `work/windows-desktop`: HEAD `fb94e6d61bca0e4d527126633f88efb04d44e051` (documentação/ADR); último commit de código/teste `095275d84d1ac4f0b0e759064c6e9ebdca5bdc37`.
- Tsunagu branch `work/windows-desktop`: HEAD `abadd33ab1e250ea97fbd1d7cf2273c2f115e0c5` (documentação); último commit funcional `d6f15be958f73fc29513044b97dd9f42dd318ebc`.
- Moku está 1.249 commits ahead / 0 behind de `main`; Tsunagu está 1.098 ahead / 0 behind.
- Tsunagu PR #1 permanece open + draft, base `main`, head `work/windows-desktop`; não mesclar.

### Actions
- Moku Desktop Validation `52019353986`: `completed/success`, job Frontend check, tests and static build.
- Tsunagu CI `52019348279`: sandbox `success`; backend build/vet/test `success`; cross-compile ainda `in_progress` na última consulta às 19:46 BRT. Próxima ação administrativa é verificar o resultado final desse job; não declarar CI completa antes disso.

### O que o código atual já contém
- Home Highlights modal: máximo `80vh/760px`, scroll no corpo, cabeçalho e rodapé preservados. A cadeia de ícones é `HomeHighlightsSettings.svelte` → `ExtensionIcon.svelte` → `Thumbnail.svelte` → proxy de imagem.
- Heatmap: ano usa `--text-xs`; falta validação visual com Windows 125% no monitor QHD. Distinguir escala do Windows/DPR do `uiZoom` do Moku.
- SVG de extensões: Tsunagu salva `.svg`, devolve MIME correto e recupera cache legado `.jpg` se o XML tiver raiz SVG; testes novos cobrem download/save e leitura das duas extensões.
- Leitor: normalização do Long Strip está implementada e unit-tested; `fitWithinWindow` e comportamento de reflow continuam precisando de aceite visual no Moku Test.
- Biblioteca: o coletor automático já está no `LibraryGrid`; exportar em Configurações → Performance → Biblioteca scroll → Atualizar → Baixar. O arquivo wrapper `moku-library-scroll-*.json` tem schema 1; dentro dele `appPerformance` tem schema 3. Reproduzir em sistema ocioso, parar e aguardar 450 ms. No mesmo intervalo, abrir Backend Log com Ctrl+Shift+I e copiar `Copy performance diagnostics` e `Copy all`. Não limpar antes de copiar. Não alterar overscan/virtualização antes de correlacionar frame gaps, long tasks, GraphQL e backend.

### Bloqueio real e próxima sequência
1. Aguardar/confirmar o fim do cross-compile do Tsunagu run `52019348279`.
2. O último Setup verificado (`51932415662`) foi construído para Moku `26a6740f9fe0a7831e1b4dcb6989f0053ecd63ec`, anterior ao conjunto de código atual (`095275d` / Tsunagu `d6f15be`). Não usar esse artefato como prova das correções atuais. Após CI completa, gerar um único Setup Moku Test que agrupe este conjunto de alterações, em vez de instaladores para cada ajuste pequeno.
3. No perfil isolado Moku Test, validar: ícones de fontes em Home Highlights; altura/scroll/Cancel/Save do modal; Heatmap no QHD/Windows 125%; Xcomic PT-BR e Manga Ball PT-BR (não MangaBowl), conferindo metadata, capítulos e conteúdo real após reabrir/cache; primeira carga de fontes de novel com `sourceId=0`; opções existentes do leitor e Long Strip.
4. Para a Biblioteca, coletar o JSON `moku-library-scroll-*.json` e os dois trechos do Backend Log no mesmo intervalo. A captura existe; a causa do stutter ainda não está comprovada. Não mexer na virtualização antes dessa correlação.
5. Só depois do aceite manual das pendências de Home e idiomas retomar a identidade composta por repositório. Manter Sync V2 desabilitado até projeções V2, dual-read e migration real estarem validados. Chapters permanece depois desse marco.

### Resultado desta auditoria
- Nenhum código funcional foi alterado nesta retomada. A decisão de não abrir outro bloco de implementação é intencional: os próximos gates dependem de CI final e validação real no Windows; iniciar repository isolation agora contrariaria a ordem registrada.
- `PROJECT_CONTEXT.md` e `CURRENT_HANDOFF.md` continuam destinados a permanecer idênticos nos dois forks.
- Nenhum Setup novo foi produzido nesta etapa; não houve merge, reset, force push, migration real ou acesso aos dados originais do Suwayomi.


## Continuidade real — checagem do Setup Moku Test (26/12/2026)

### Estado remoto confirmado
- Moku, branch `work/windows-desktop`: HEAD `b73c4d0f74f9835ac1cbe8362c89559372bc1466`. A última alteração funcional auditada é `095275d84d1ac4f0b0e759064c6e9ebdca5bdc37`; os commits seguintes são documentação e sincronização do handoff.
- Moku Desktop Validation: run `52020354401`, evento `push`, `completed/success`, no HEAD exato `b73c4d0f74f9835ac1cbe8362c89559372bc1466`.
- Tsunagu, branch `work/windows-desktop`: HEAD `39db8d8d75c6064263e7fbfc51d6b64beb073682`. A última alteração funcional auditada é `d6f15be958f73fc29513044b97dd9f42dd318ebc`; os commits seguintes são documentação/sincronização do handoff.
- Tsunagu CI: run `52020365782`, evento `pull_request`, `completed/success`, no HEAD exato `39db8d8d75c6064263e7fbfc51d6b64beb073682`.
- Tsunagu PR #1 permanece aberta, em draft, base `main`, head `work/windows-desktop`. Não mesclar.

### Situação do instalador
- `.github/workflows/windows-test-build.yml` é intencionalmente manual: gatilho `workflow_dispatch`. Não alterar para disparo automático por push.
- Na verificação de 26/12/2026, não havia nenhuma execução `workflow_dispatch` desse workflow na branch `work/windows-desktop`.
- O artefato mais recente listado era `Moku-Test-Windows-x64-4bdcb0630bb96a427686d235f08c8a5eeeffe758`, Actions artifact `17925327179`, run `51980748268`, criado em 26/12/2026 17:32 UTC, para o Moku SHA `4bdcb0630bb96a427686d235f08c8a5eeeffe758`. A comparação com o HEAD atual indicou 66 commits de diferença. Não usar esse artefato como build das correções atuais.
- O workflow resolve e fixa o HEAD atual de `mYagoSec/Tsunagu` em `work/windows-desktop` e espera CI concluída com sucesso para esse SHA exato. Portanto, após qualquer commit documental no Tsunagu, confirmar a CI do novo SHA antes do dispatch e evitar novos commits nessa branch entre a confirmação e o início da build.
- O workflow publica o Setup x64, checksum SHA-256 e `BUILD-MANIFEST.txt` no artefato Actions; a inspeção deve confirmar os SHAs compilados e o layout do ZIP antes de instalar.

### Próxima sequência
1. Confirmar os HEADs e as CIs dos commits documentais sincronizados nos dois forks.
2. Na página [Windows Test Installer](https://github.com/mYagoSec/Moku/actions/workflows/windows-test-build.yml), selecionar `work/windows-desktop` em **Run workflow** e confirmar o disparo manual.
3. Verificar o resultado integral do run, o único Setup x64, o manifesto, os SHAs Moku/Tsunagu, o SHA-256 e os três arquivos na raiz do artefato, sem ZIP aninhado.
4. Só após a inspeção estática do artefato, preparar a validação no Moku Test com perfil isolado.

### Limites preservados
- Esta atualização é documental; não altera código funcional nem configurações de build.
- Não instalar artefato antigo, não tocar no perfil principal, não resetar/importar/exportar perfil e não modificar dados do Suwayomi.
- Não fazer merge do Tsunagu PR #1, não criar tags/releases e não iniciar migration real, Sync V2 ou repository isolation.
- Os próximos testes manuais continuam sendo os gates de Home Highlights, Heatmap em QHD/Windows 125%, Xcomic PT-BR, Manga Ball PT-BR, novel `sourceId=0`, leitor/Long Strip e coleta sincronizada dos diagnósticos de scroll da Biblioteca.


## Marco concluído — CIs integrais dos HEADs sincronizados (26/12/2026, 20:27 BRT)

Esta seção atualiza o estado operacional após a conclusão das verificações iniciadas pela sincronização documental anterior. Os registros históricos acima permanecem como histórico.

### Resultado exato
- Moku, branch `work/windows-desktop`, HEAD `90532d3e4662ec5de21c9065be2154f261ba3430`: Desktop Validation run `52023859479` — `completed/success`. Diagnósticos Svelte/TypeScript, verificações de tradução, testes unitários e build frontend de produção passaram.
- Tsunagu, branch `work/windows-desktop`, HEAD `4d52d467335bb9df1c2f1eca114e27ec8ba9de6e`: CI PR run `52023869170` — `completed/success`. Sandbox `gradle test` passou; backend `go build ./...`, `go vet ./...` e `go test ./...` passaram; cross-compile passou para windows/amd64, windows/arm64, darwin/amd64, darwin/arm64, linux/amd64 e linux/arm64.
- Tsunagu PR #1 continua aberta e em draft, base `main`, head `work/windows-desktop`. Não mesclar.
- Os dois commits funcionais auditados continuam sendo Moku `095275d84d1ac4f0b0e759064c6e9ebdca5bdc37` e Tsunagu `d6f15be958f73fc29513044b97dd9f42dd318ebc`; os commits desde eles são documentação. Nenhuma alteração funcional foi adicionada neste checkpoint.

### Instalador — estado ainda pendente
- A busca de 26/12/2026 não encontrou execução `workflow_dispatch` do Windows Test Installer para a branch `work/windows-desktop`.
- O artefato mais recente continua sendo Actions artifact `17925327179`, run `51980748268`, Moku SHA `4bdcb0630bb96a427686d235f08c8a5eeeffe758`; ele antecede o HEAD atual em 66 commits e não deve ser instalado como build atual.
- O workflow `.github/workflows/windows-test-build.yml` continua manual por decisão explícita. No disparo, ele fixa o SHA do Moku iniciado e resolve/pina o HEAD atual do Tsunagu, exigindo CI verde para esse SHA exato antes de compilar.
- Esta atualização documental sincronizada cria um novo HEAD de Tsunagu e, por estar dentro do PR que contém alterações backend/sandbox, aciona nova verificação PR. É obrigatório confirmar a CI do novo SHA antes do disparo manual; depois disso, não fazer novos commits no Tsunagu até o workflow fixar o SHA.

### Próxima sequência
1. Aguardar/confirmar CI verde no novo HEAD documental do Tsunagu e Desktop Validation verde no novo HEAD do Moku.
2. Disparar manualmente o [Windows Test Installer](https://github.com/mYagoSec/Moku/actions/workflows/windows-test-build.yml), branch `work/windows-desktop`.
3. Inspecionar o run e o artefato: exatamente um Setup x64, `BUILD-MANIFEST.txt`, checksum SHA-256 e os dois SHAs compilados; confirmar os três arquivos na raiz do ZIP, sem ZIP aninhado.
4. Somente depois da verificação estática do pacote, preparar a validação no Moku Test com perfil isolado.

### Limites
- Não instalar artefato antigo; não mexer no perfil principal ou nos dados originais do Suwayomi; não resetar/importar/exportar perfil.
- Sem alterações em `main` ou upstreams, sem merge do PR #1, sem tags/releases e sem migrations reais/Sync V2/repository isolation.
- Os testes visuais/funcionais de Home Highlights, Heatmap em QHD/Windows 125%, Xcomic PT-BR, Manga Ball PT-BR, novel `sourceId=0`, leitor/Long Strip e coleta dos diagnósticos de scroll da Biblioteca continuam pendentes no Moku Test.


## Marco de isolamento Moku Test — hardening + teste Rust nativo Windows (26/12/2026, 20:48 BRT)

### Resultado validado no Windows
- Moku HEAD funcional/documental deste marco: `08b1b6f39da58c35e89537f7c0a4d6c33d6a696d`.
- Desktop Validation run `52026670983`: `completed/success` no SHA exato.
- Nova CI `Windows Rust Validation`, run `52026671026`: `completed/success` no mesmo SHA, em `windows-latest`, executando `cargo test --manifest-path src-tauri/Cargo.toml --lib --locked`.
- Resultado do Rust: **10 testes aprovados, 0 falhas**. Inclui os nove cenários de resolução segura do diretório de dados, além do teste existente de diretórios de biblioteca.
- A CI Rust nova roda quando `src-tauri/**` ou o próprio workflow `.github/workflows/windows-rust-validation.yml` mudam. Ela compila o crate Tauri nativamente no Windows e não publica artefatos.

### Política de isolamento do backend
- Builds Moku Test (`MOKU_TEST_BUILD=1`) não usam `TSUNAGU_BIN` global: carregam exclusivamente o backend incluído no bundle de teste.
- O Moku normal continua usando `TSUNAGU_DATA_DIR` quando definido; essa configuração não é removida nem alterada para o usuário.
- Moku Test não consome `TSUNAGU_DATA_DIR` como seu próprio caminho. Essa variável é tratada como um caminho protegido, para impedir que o diretório de teste seja igual, pai ou descendente do diretório de dados normal.
- Para um perfil Moku Test explícito, a variável dedicada é `MOKU_TEST_TSUNAGU_DATA_DIR`. Ela é aceita somente se absoluta, sem traversal `..`, e comprovadamente separada do diretório normal padrão e do override normal. Em Windows a comparação é case-insensitive.
- Sem override dedicado, Moku Test usa `app_config_dir()/Tsunagu`, que depende do identificador do bundle de teste. O identificador normal é `io.github.MokuProject.Moku`; o de teste é `io.github.MokuProject.Moku.Test`. A documentação Tauri descreve `app_config_dir` como a pasta de configuração específica do bundle identifier.
- Se o caminho seguro não puder ser resolvido/criado, o backend falha fechado e emite o evento `Failed`; não recua para a pasta compartilhada nem para o diretório atual.
- O workflow Windows Rust também ignora o caminho do sidecar global e prepara apenas arquivos placeholder de CI, sem empacotá-los para distribuição.

### CI de Tsunagu e estado dos forks
- Tsunagu branch `work/windows-desktop`, HEAD `cf800379778f203fbe5727455e336363bcb35322`: CI run `52024936592` — `completed/success`. Sandbox Gradle, backend Go build/vet/test e cross-compile para Windows, macOS e Linux (x64/ARM64) passaram.
- Tsunagu PR #1 permanece aberta e em draft, base `main`, head `work/windows-desktop`. Não mesclar.
- Moku SHA que contém o hardening de isolamento e passou no teste Rust Windows: `08b1b6f39da58c35e89537f7c0a4d6c33d6a696d`. Tsunagu SHA exato cuja CI passou neste checkpoint: `cf800379778f203fbe5727455e336363bcb35322`. A mudança de isolamento descrita acima é Moku-only; Tsunagu não recebeu alteração funcional neste marco.

### Perfil manual e próximos gates
- Para manter um perfil Moku Test preexistente, iniciar o aplicativo de teste definindo `MOKU_TEST_TSUNAGU_DATA_DIR` para o caminho isolado pretendido. Não reutilizar `TSUNAGU_DATA_DIR` para isso, pois essa variável pertence ao Moku normal.
- Não registrar um caminho pessoal específico no repositório; o valor será informado no comando de lançamento do Moku Test.
- O Windows Test Installer continua manual (`workflow_dispatch`). Nenhum Setup novo foi gerado nesta etapa; nenhum run manual novo foi encontrado e o artefato antigo não é válido para as alterações atuais.
- Próxima sequência: confirmar CI dos novos HEADs documentais sincronizados, iniciar manualmente o Windows Test Installer, inspecionar manifesto/SHA-256/SHAs e layout do artefato, só então validar Moku Test com perfil isolado.
- Testes visuais/funcionais ainda pendentes no Moku Test: Home Highlights/ícones SVG; modal e Heatmap em QHD/Windows 125%; Xcomic PT-BR; Manga Ball PT-BR; novel `sourceId=0`; opções existentes do leitor/Long Strip; diagnóstico do stutter da Biblioteca com JSON e Backend Logs sincronizados.

### Limites preservados
- Nenhum acesso, reset, import/export ou alteração no perfil principal ou nos dados originais do Suwayomi.
- Sem alteração em `main`/upstreams, sem merge do PR #1, sem tags/releases, sem migration real, Sync V2 ou repository isolation.


## Marco de isolamento Windows e gate integral do Setup (26/12/2026)

### Isolamento Moku Test — implementação e validação
- O guard de dados e binário do backend foi implementado em Moku `src-tauri/src/backend.rs` e chegou à revisão final no commit `14bdb6f969e08bac71e99ed6b592d60fb014e6c5`.
- Em builds de teste (`MOKU_TEST_BUILD=1`), o backend ignora `TSUNAGU_BIN` global e usa o sidecar `tsunagu.exe` incluído no bundle Moku Test.
- Moku Test não interpreta `TSUNAGU_DATA_DIR` como o próprio perfil. Essa variável permanece pertencendo à instalação normal e seu caminho é tratado como protegido contra reutilização pelo teste.
- Para apontar um perfil Moku Test preexistente, usar exclusivamente `MOKU_TEST_TSUNAGU_DATA_DIR`. Sem essa variável, o backend utiliza `app_config_dir()/Tsunagu`, derivado do identificador próprio do bundle de teste.
- O caminho de teste deve ser absoluto, não pode conter traversal `..`, e precisa ser diferente e não sobreposto ao diretório normal padrão nem ao override da instalação normal. A comparação normaliza caminhos, resolve o ancestral existente por `canonicalize` para detectar symlinks/junctions e usa comparação case-insensitive no Windows. Erros de resolução/verificação/criação falham fechados e emitem o evento de backend `Failed`.
- A instalação normal mantém o comportamento anterior de `TSUNAGU_BIN` e `TSUNAGU_DATA_DIR`.
- Os identificadores Tauri são distintos: normal `io.github.MokuProject.Moku`; teste `io.github.MokuProject.Moku.Test`. As pastas Tauri específicas usadas para settings/store, backup e downloads padrão seguem o bundle identifier.
- O Tsunagu Go executado pelo Moku recebe o caminho seguro via argumento CLI `--data-dir`; o entrypoint `backend/cmd/server/main.go` não lê `TSUNAGU_DATA_DIR` do ambiente para substituir esse argumento.

### Testes reais no runner Windows
- Moku Windows Rust Validation run `52028358083` no SHA `d1080a142e3c935255575fca3b276fd77114cc61`: `completed/success`.
- O log registra **11 testes aprovados, zero falhas**. O caso de alias não é skip: cria uma junction real usando `cmd /C mklink /J` e comprova que o caminho apontando para a pasta normal é rejeitado.
- Moku Desktop Validation run `52028358098` no mesmo SHA `d1080a142e3c935255575fca3b276fd77114cc61`: `completed/success`.
- Após ajuste do polling autenticado do workflow, os dois gates foram repetidos no HEAD atual `400a1e882ed118ef6c612122b4a23cbd000c2494`: Desktop Validation run `52028893641` — `completed/success`; Windows Rust Validation run `52028893631` — `completed/success`.
- O polling da CI Moku no instalador agora usa `GITHUB_TOKEN` com permissão `actions: read`, evitando consumir o limite anônimo da API nos retries de até 45 minutos. O polling do Tsunagu continua lendo o repositório público e tem o seu próprio limite de espera.

### CI Tsunagu e estado dos forks
- Tsunagu branch `work/windows-desktop`, HEAD `738931cc906dedc581df3e9d12524bc288197265`: CI run `52027283432` — `completed/success`. Sandbox Gradle, backend Go build/vet/test e cross-compile para Windows, macOS e Linux (x64/ARM64) passaram.
- As alterações funcionais de Tsunagu neste checkpoint continuam sendo as do commit `d6f15be958f73fc29513044b97dd9f42dd318ebc` (cache e MIME SVG/recuperação de cache legado). Os commits seguintes nessa linha são documentação.
- Tsunagu PR #1 permanece aberta e em draft, base `main`, head `work/windows-desktop`. Não mesclar.

### Gate do Windows Test Installer
- `.github/workflows/windows-test-build.yml` permanece deliberadamente manual (`workflow_dispatch`); não alterar para disparar por push.
- Antes de compilar, agora exige sucesso no SHA exato do Moku para três componentes: Moku Desktop Validation, Windows Rust Validation e CI do Tsunagu. Os SHAs e IDs desses runs são gravados em `BUILD-MANIFEST.txt`.
- O Windows Rust Validation executa em todos os pushes da branch Moku `work/windows-desktop`, com cache Cargo para reduzir a validação repetida.
- Depois que o workflow manual for disparado, conferir build/NSIS, SHA-256, manifesto e layout do artefato. Esperado: exatamente um Setup x64, seu checksum e `BUILD-MANIFEST.txt` na raiz do ZIP de artifact, sem ZIP aninhado.
- Na última consulta de 26/12/2026, não havia execução `workflow_dispatch` nova nem artefato produzido com os SHAs atuais.
- O artifact mais recente ainda era ID `17925327179`, run `51980748268`, Moku SHA `4bdcb0630bb96a427686d235f08c8a5eeeffe758`; não usar esse Setup antigo para validar a linha atual.

### Próxima sequência
1. Confirmar as CIs dos novos commits documentais sincronizados nos dois forks.
2. Disparar manualmente o [Windows Test Installer](https://github.com/mYagoSec/Moku/actions/workflows/windows-test-build.yml), selecionando `work/windows-desktop`.
3. Inspecionar o Setup, manifesto, SHAs, IDs dos três gates e checksum antes de instalar.
4. Só então validar no Moku Test, definindo `MOKU_TEST_TSUNAGU_DATA_DIR` para o perfil isolado desejado. Não usar `TSUNAGU_DATA_DIR` para o perfil de teste.

### Limites preservados
- Nenhum acesso, reset, import/export ou alteração no perfil principal ou nos dados originais do Suwayomi.
- Sem alteração em `main`/upstreams, sem merge do PR #1, sem tags/releases, sem migration real, Sync V2 ou repository isolation.
- Testes manuais ainda pendentes: Home Highlights/ícones SVG; modal e Heatmap em QHD/Windows 125%; Xcomic PT-BR; Manga Ball PT-BR; novel `sourceId=0`; opções existentes do leitor/Long Strip; diagnóstico do stutter da Biblioteca com JSON e Backend Logs sincronizados.
## Estado atual: Setup Moku Test 0.16.0 pronto para teste (27/12/2026)

### Resultado desta etapa
- O botão `Run workflow` não aparecia porque o arquivo de workflow do instalador estava apenas em `work/windows-desktop`, não na branch padrão `main`. A instrução anterior de clicar nesse botão não se aplicava.
- Corrigido sem tocar na `main`: commit Moku `bf1df0436416ae4e0cd5a3f2173e87fd85b3ef2a` agora dispara o instalador apenas em push que altera `.github/workflows/windows-test-build.yml` na branch `work/windows-desktop`; `workflow_dispatch` continua presente. Pushes normais de código não iniciam builds do Setup.
- Windows Test Installer run [52033181532](https://github.com/mYagoSec/Moku/actions/runs/52033181532) — `completed/success`.
- Moku Desktop Validation run `52033181544` e Windows Rust Validation run `52033181518`: ambos aprovados no commit Moku `bf1df0436416ae4e0cd5a3f2173e87fd85b3ef2a`.
- Tsunagu build SHA `b6da4ecd9a25b763068bb460231b487d47fd6958`, CI run `52029187114` — sucesso no mesmo SHA.

### Setup e verificação
- Arquivo: `Moku-Test_0.16.0_x64-setup.exe` (125.036.008 bytes).
- SHA-256 confirmado por recálculo dos bytes: `4cfda693e95991f4f96b85a4780f5acc7109aa0445adf57a91e19eb77fb24ceb`; igual ao checksum fornecido no artifact.
- Artifact ID GitHub Actions: `17945623110`; nome `Moku-Test-Windows-x64-bf1df0436416ae4e0cd5a3f2173e87fd85b3ef2a`; run `52033181532`; expira em 10/01/2027.
- ZIP inspecionado: exatamente três arquivos na raiz — Setup, `.sha256` e `BUILD-MANIFEST.txt`; sem pasta/ZIP portátil aninhado. Digest do ZIP informado pelo GitHub: `sha256:8737e968bc80841fe761554b1d68d420750ceda88eda847528004057e7a29c7c`.
- O manifesto identifica Moku SHA `bf1df0436416ae4e0cd5a3f2173e87fd85b3ef2a`, Tsunagu SHA `b6da4ecd9a25b763068bb460231b487d47fd6958`, IDs dos três gates CI e `MOKU_TEST_BUILD=1`.
- O ZIP do Actions é somente o transporte; não é distribuição portátil. Escopo de distribuição continua sendo exclusivamente Setup `.exe`.

### Próxima ação
1. Testar o Setup Moku Test usando perfil/diretório separado, sem tocar na instalação normal nem nos dados originais do Suwayomi.
2. Se precisar definir explicitamente o diretório Tsunagu do teste, usar `MOKU_TEST_TSUNAGU_DATA_DIR`; não usar `TSUNAGU_DATA_DIR` para o perfil de teste.
3. Depois da instalação isolada, verificar primeiro inicialização/backend e separação de dados; em seguida retomar a sequência manual pendente: Home Highlights/ícones SVG; modal e Heatmap em QHD/Windows 125%; Xcomic PT-BR; Manga Ball PT-BR; novel `sourceId=0`; opções existentes do leitor/Long Strip; diagnóstico do stutter da Biblioteca com JSON e Backend Logs sincronizados.


## Consolidação após Auditoria 2 — 26/12/2026

Esta atualização registra o bloco de correções feito após a segunda auditoria independente. Os SHAs abaixo são commits na branch `work/windows-desktop`; nenhum trabalho foi feito em `main`, upstreams ou dados originais do Suwayomi.

### Tsunagu — correções implementadas

- `38ea4f7da274200f159386c434fb10d3552179d2`: fallback entre fontes limitado a variantes com idioma conhecido e correspondente; idioma canônico normalizado; variantes `all`, `unknown`, `und` ou ausentes não autorizam fallback automático; resposta sem URLs agora retorna `ErrNoPages`; fallback lembrado é revalidado antes de leitura ou download; gravação de cookies migrou de `File.renameTo` para arquivo temporário único e `Files.move` com substituição atômica quando suportada e fallback seguro.
- `8b4e66f2d7e4ae64503a8697285f3bcbb4b89dce`, `152a6d2157bf11c6b08abefed5e483fa2df75e36` e `2b4b9d7563c775e483c9c88c91bf577458aee15f`: ajustes dos fixtures de idioma, bloqueio fail-closed de variantes indisponíveis e correção de import nos testes.
- `e7468e28f541d9d3aaf7c4ec4c0bf036d2fed25b`: migration aditiva 0045 recria o índice `idx_chapters_media_source_number` com `(media_id, source_id, number, bookmarked)`; teste verifica ordem e colunas do índice. O schema anterior é atualizado por migration transacional, sem alterar o banco manualmente.

**CI Tsunagu:** push run [52046518830](https://github.com/mYagoSec/Tsunagu/actions/runs/52046518830) e PR validation run [52046523044](https://github.com/mYagoSec/Tsunagu/actions/runs/52046523044) concluíram com sucesso nos jobs backend (build, vet, testes e cross-compile) e sandbox (Gradle tests).

### Moku — correções implementadas

- `3c3709c42733df2051dbdfd8c122385ea72beb7c`: Popular Now publica resultados progressivamente por fonte, preservando ordem configurada, deduplicação, snapshot final, cards em cache de fontes ainda pendentes e seleção atual do destaque. Resposta vazia substitui os cards antigos daquela fonte; se todas falharem, o snapshot anterior é mantido.
- `17532352cdfd1c20ac77ded19dbe593907f35a97`: erros SvelteKit, `window.error` e `unhandledrejection` são encaminhados ao log de diagnóstico existente via Tauri. Mensagens são limitadas; URLs, tokens e nomes de perfil Windows são redigidos. O handler não altera o layout da Home nem esconde a exceção original.
- `407b8d5f025ec55a8b2cbade04d2aef85d31c62b` e `ab784dc47a4af0b0dd7897ccbac2af82d51d9a09`: restauração de scroll aguarda o conteúdo atingir a posição salva, observa mudanças de tamanho/itens, cancela quando o usuário interage e usa fallback limitado por tempo. Aplicada aos containers de resultados Keyword, Popular e Source, incluindo sidebar/filtros; o scroll da Biblioteca permaneceu intocado. Diagnóstico não registra IDs dinâmicos de rota nos handlers globais.
- `3c27d80a9d4173c3e362ff555f44399b390902b7`: leitor mantém Width, Height e Screen; Original passa a limitar largura e altura sem ampliar páginas pequenas; novo modo Fill Window pode ampliar/reduzir mantendo proporção e sem corte. Long Strip continua com rolagem vertical natural.

**CI Moku:** frontend check/tests/static build run [52047444266](https://github.com/mYagoSec/Moku/actions/runs/52047444266) e Windows Tauri library tests [52047444299](https://github.com/mYagoSec/Moku/actions/runs/52047444299) concluíram com sucesso.

### Limitações e próximas validações

- A causa original da Home 500 ainda não foi identificada. A instrumentação agora registra stack/mensagem sanitizados no painel de diagnóstico; é necessário reproduzir no próximo Setup Moku Test para obter a exceção real.
- Páginas já baixadas antes da correção não possuem proveniência confiável da fonte/variante. Permanecem intactas e continuam podendo ser servidas localmente. Não apagar nem substituir automaticamente; investigar um fluxo explícito e seguro de rebaixar/identificar conteúdo legado.
- A migration 0045 é sustentada por benchmark e redução de páginas lidas em banco sintético; ganho no perfil real do usuário ainda precisa de medição fria e quente após o Setup atualizado. A latência observada em `LatestChapterByMediaIDs` também precisa de medição específica; a migration 0043 já possui índice de ordenação por fonte.
- A substituição de cookies tem teste de gravação repetida no sandbox CI, mas ainda requer validação prática no Windows que apresenta o erro original.
- A restauração cobre atualmente as telas/containers indicados acima, não deve ser declarada universal para todas as rotas. A Biblioteca segue excluída.
- Capa lenta/502, stutter da grade da Biblioteca, startup e medição real de disco continuam pendentes. Não reduzir overscan nem alterar a concorrência sem teste A/B.
- Os três comportamentos do leitor passaram por typecheck, unit tests e build; alinhamento visual em Windows 125%, double-page, imagens altas/largas e redimensionamento ainda depende de teste manual.

### Próximo ciclo

1. Gerar e validar Setup Moku Test isolado somente depois dos gates CI verdes; não substituir a instalação normal.
2. Reproduzir Home 500 e inspecionar a linha `WEBVIEW_ERROR` no Copy all.
3. Testar XComic PT-BR e Manga Ball PT-BR do capítulo à última página; verificar fonte/idioma efetivos e conteúdo local legado.
4. Medir Biblioteca a frio e a quente com o índice 0045; decompor métricas e LatestChapter; comparar CPU, RAM, disco e latência.
5. Validar cookies no Windows, retorno de scroll e os três modos do leitor em escala 125%.
6. Continuar o A/B de overscan/capas e investigar 502 por host, sem prefetch ilimitado.

As cópias de `CURRENT_HANDOFF.md` e `PROJECT_CONTEXT.md` nos dois forks devem continuar byte a byte idênticas.


## Continuação de execução — mitigação de falhas repetidas de capas remotas (27/12/2026)

### Tsunagu

- Commit funcional `ecf77d9268cfbe95ca9a489f442a2b5dda6a7d56` em `work/windows-desktop`: o endpoint de imagem remota (`/proxy/img/` e alias remoto de cover) agora aplica backoff negativo em memória por URL já validada e identificada por SHA-256. Após falha de upstream, evita repetir o timeout por 10 minutos; se houver cópia stale no cache local (até 30 dias), serve a cópia; após a janela, permite nova tentativa. Uma resposta bem-sucedida limpa a falha registrada.
- O cache negativo não persiste URL completa, não grava conteúdo no banco e não altera arquivos de biblioteca. A janela é local ao processo; reiniciar Tsunagu limpa o backoff. O endpoint de capa de biblioteca já tinha backoff próprio de 10 minutos; esta alteração cobre o proxy remoto genérico, que antes repetia a requisição quando não havia cópia fresca.
- Testes adicionados para janela de retry, expiração/limpeza de entradas e remoção após sucesso.
- CI para este commit iniciou nos runs [52054248611](https://github.com/mYagoSec/Tsunagu/actions/runs/52054248611) e [52054245135](https://github.com/mYagoSec/Tsunagu/actions/runs/52054245135); estavam em fila na hora desta documentação. Não declarar aprovado até conclusão dos jobs.

### Estado geral e próximo passo

- Continuar priorizando causas mensuráveis e mudanças pequenas. Não mexer no overscan/virtualização da Biblioteca sem A/B reproduzível.
- Próxima investigação de desempenho: separar a medição de `LatestChapterByMediaIDs` da consulta de métricas; medir contagens/cardinalidades e plano no perfil de teste, sem pedir ou copiar o banco real do usuário.
- Capas ainda precisam de validação com os mesmos hosts que falharam, inclusive verificar stale cache e retry depois de 10 minutos. O backoff reduz tempestade de requests, mas não torna o upstream disponível nem acelera o primeiro timeout.
- Moku e Tsunagu devem continuar com estas duas cópias de `CURRENT_HANDOFF.md` e `PROJECT_CONTEXT.md` byte a byte idênticas.

## Continuação — habilitar benchmark isolado de LatestChapterByMediaIDs (27/12/2026)

### Auditoria e correção do gate

- HEAD Moku: `c33d118f6f0b7ed60e7e04b6cf0493f4b73f41b0`. Moku Desktop Validation run `52054421085` e Windows Rust Validation run `52054421114`: ambos `completed/success`. Nenhuma alteração funcional foi feita no Moku nesta etapa.
- HEAD Tsunagu após a correção: `cf306fe12bca59e8ffde411bef422b0d5758edba`, na branch `work/windows-desktop`.
- A auditoria encontrou que o benchmark `BenchmarkLatestChapterByMediaIDs` já existia em `backend/internal/api/graph/library_metrics_benchmark_test.go`, mas o seletor do passo diagnóstico em `.github/workflows/ci.yml` não o incluía. O código de produção e o SQL não precisaram de alteração.
- Commit `cf306fe12bca59e8ffde411bef422b0d5758edba` altera somente a expressão do benchmark para incluir `BenchmarkLatestChapterByMediaIDs` junto com `BenchmarkLibraryChapterMetrics` e `BenchmarkQueryLibraryPage`. A mensagem inclui `[library-benchmark]`, que habilita o passo diagnóstico somente na execução de push. O run de PR testa build/test/cross-compile e sandbox; o benchmark ser skipped nele é esperado.
- O fixture de benchmark é sintético e descartável: `seedLibraryChapterMetricsBenchmark` cria banco em `b.TempDir()`, 100 obras e 30.000 capítulos, comparando lotes de 12/48/100. Não abre, copia ou altera o banco do usuário. O resultado mede a consulta SQL/backend, não o tempo completo de renderização do Moku.

### Caminho de execução auditado

- Moku: `Library.svelte` chama `loadLibrary`; `src/lib/state/library.svelte.ts` mede `library.load`/etapas primary e auxiliary e publica a biblioteca principal antes de iniciar consultas auxiliares; `src/lib/server-adapters/tsunagu/library.ts` pede `latestChapter { number uploadedAt }` e pagina em `gql.ts`. `LibraryGrid.svelte` mantém virtualização e captura de scroll/frame/long-task em `libraryScrollDiagnostics.ts`. Essa telemetria distingue latência GraphQL, trabalho frontend e stutter de frame; não é, por si só, uma correção.
- Tsunagu: `backend/internal/api/graph/schema.resolvers.go` resolve `Media.LatestChapter` via `LatestChapterByMedia` DataLoader em `loaders.go`, que chama `LatestChapterByMediaIDs` em `backend/internal/db/queries/chapters.sql` e registra o tempo via `logProfiledLoaderQuery`. O contador combinado segue no loader independente `ChapterMetricsByMedia` e em `LibraryChapterMetricsByMediaIDs`.
- Teste de correção `backend/internal/api/graph/library_latest_chapter_test.go` valida fonte ativa, desempate por `source_order`, ausência de resultado sem fonte/capítulos e uso do índice `idx_chapters_source_number_order` no plano. `library_chapter_metrics_test.go` valida o índice covering 0045 e os resultados dos contadores.
- Não criar índice ou migration especulativa antes de comparar resultados medidos e planos. Não mexer em overscan/virtualização da Biblioteca sem correlacionar a telemetria do Moku com os logs de backend no mesmo teste.

### Estado de CI no momento do registro

- Backoff do proxy remoto: Tsunagu push run [52054245135](https://github.com/mYagoSec/Tsunagu/actions/runs/52054245135) e PR run [52054248611](https://github.com/mYagoSec/Tsunagu/actions/runs/52054248611), commit `ecf77d9268cfbe95ca9a489f442a2b5dda6a7d56`: ambos `completed/success`, com backend e sandbox aprovados.
- Benchmark selector: Tsunagu push run [52055135379](https://github.com/mYagoSec/Tsunagu/actions/runs/52055135379) e PR run [52055140207](https://github.com/mYagoSec/Tsunagu/actions/runs/52055140207): `in_progress` na última consulta. No push, build/vet/test e Gradle ainda estavam em execução e o benchmark ainda não havia iniciado. Não declarar o commit de diagnóstico aprovado nem inferir medições até o run terminar e o log do step ser lido.
- O PR #1 do Tsunagu continua aberto em draft, base `main`, head `work/windows-desktop`; nenhum merge foi feito.

### Próxima sequência

1. Confirmar os dois runs do commit `cf306fe`; ler o log do step e registrar os valores de `BenchmarkLatestChapterByMediaIDs` para 12/48/100 keys, além de backend, cross-compile e sandbox.
2. Usar os valores apenas como diagnóstico de SQL sintético. Se houver custo relevante, analisar o plano real de query com cardinalidade sintética representativa e desenhar A/B antes de alterar consulta/índice.
3. No perfil isolado Moku Test, correlacionar Performance JSON e Backend Log sincronizados: operação GraphQL `Library`, loader `LatestChapterByMedia`, `LibraryChapterMetricsByMedia`, frame gaps e long tasks. Não copiar nem acessar o banco original do Suwayomi.
4. Manter pendente a validação manual de stale-cache/retry de capas nos mesmos hosts que falharam, incluindo nova tentativa após 10 minutos. Backoff reduz requisições repetidas; não remove o primeiro timeout nem corrige indisponibilidade do upstream.

## Continuidade integrada — Home, Biblioteca/scroll, capas, idiomas e leitor (27/12/2026)

Esta seção recupera o escopo funcional amplo do ciclo de correções. O diagnóstico de benchmark da consulta LatestChapter é apenas uma parte do trabalho; não substitui as pendências de Home, covers, idiomas ou reader.

### Evidência recebida — Performance JSON de 27/12/2026 01:49:15Z

- Arquivo enviado pelo usuário: `moku-library-scroll-2026-12-27T01-49-15-046Z.json`, `generatedAt=2026-12-27T01:49:15.039Z`, wrapper schemaVersion 1 e appPerformance schemaVersion 3.
- Foram preservadas 24 sessões, todas em abas de pasta (`tabKind=folder`), visualização grid, com 95/167/188 obras, oito colunas, viewport de aproximadamente 1434×727, `uiZoom=1.25`, devicePixelRatio 1 e overscanRows 6.
- A captura registra 2.440 frames, 533 amostras, 179 frames acima de 32 ms, 86 acima de 50 ms e 49 acima de 100 ms. Maior intervalo entre frames: 436,6 ms. Maior Long Task individual: 290 ms. Isso confirma jank real na sessão capturada, mas não identifica sozinho se a origem foi renderização de cards, decode de imagens, JavaScript, consultas, disco ou concorrência.
- No mesmo JSON: 456 requests e 42 falhas agregadas. GraphQL `Library`: 4 chamadas, média 52.785,7 ms, máximo 86.418,5 ms e última 44.171,8 ms, sem falhas GraphQL registradas. A etapa cliente `library.load.primary` aparece em aproximadamente 37,2 s, 43,3 s e 44,2 s; `library.load` completo em 37,3 s, 43,4 s e 44,2 s. Já `library.load.auxiliary` ficou entre 64,7 e 101,8 ms, `Folders` entre 11,2 e 23,1 ms e `OrphanedDownloads` entre 64,6 e 101,8 ms. O gargalo observado concentra-se na operação primária `Library`, não nas etapas auxiliares.
- Outras operações lentas no mesmo arquivo: `ExtensionLibrary` 48.690,3 ms (uma chamada), `SyncRepositories` 24.203,5 ms (uma chamada), `Search` 140 chamadas / 33 falhas / máximo 20.862,3 ms e `PopularManga` 100 chamadas / 9 falhas / máximo 9.007,9 ms. São sinais adicionais de latência/fontes, não prova de que causem a demora da query `Library`.
- As agregações por source mostram operações Popular com fontes que responderam entre aproximadamente 3 e 9 segundos; algumas terminaram vazias ou falharam. Esses dados podem explicar a percepção de conteúdo Popular lento, mas não devem ser misturados à carga principal da Biblioteca.
- A captura contém uma interação de seek no Long Strip com resultado `applied`; isso não é uma aprovação visual completa do leitor.
- A captura é uma baseline anterior aos commits Moku posteriores na mesma madrugada, incluindo Popular progressivo (`3c3709c42733df2051dbdfd8c122385ea72beb7c`), telemetria de erros WebView (`17532352cdfd1c20ac77ded19dbe593907f35a97`), restauração de scroll de Browse (`407b8d5f025ec55a8b2cbade04d2aef85d31c62b` / `ab784dc47a4af0b0dd7897ccbac2af82d51d9a09`) e Fill Window (`3c27d80a9d4173c3e362ff555f44399b390902b7`). O JSON não informa o SHA exato do aplicativo; não o tratar como validação da build atual.

### Não misturar com o backend log de 26/12

- A auditoria anterior da build de 26/12, documentada na seção 29 de `PROJECT_CONTEXT.md`, é um intervalo diferente do JSON de 27/12 01:49Z.
- Naquele backend log antigo, duas capas de media 145/146 no host `static.mfcdn.cc` expiraram o timeout HTTP de 15 s e retornaram 502; o caminho específico era o proxy de capas. Também foi registrada a falha da Manga Ball no pacote `eu.kanade.tachiyomi.extension.all.mangaball`, media 13188, source ID `1448906013733277368`, com `sql: no rows in result set` ao resolver a variante. O log antigo mostrou ainda chamadas de loaders de métricas da Biblioteca entre aproximadamente 1,4 e 2,2 s para lotes de 86–372 mídias.
- Esses dados históricos continuam relevantes para formular testes, mas não são logs sincronizados com o JSON de 27/12. Não afirmar correlação temporal entre eles.

### Benchmark sintético de backend — resultado concluído

- Tsunagu `BenchmarkLatestChapterByMediaIDs` foi incluído no seletor do workflow por `cf306fe12bca59e8ffde411bef422b0d5758edba`. O push run [52055135379](https://github.com/mYagoSec/Tsunagu/actions/runs/52055135379) concluiu success nos jobs backend e sandbox; o benchmark step foi executado e passou. A validação PR [52055140207](https://github.com/mYagoSec/Tsunagu/actions/runs/52055140207) também concluiu success; o benchmark ser skipped na PR é intencional, pois o passo diagnóstico só executa em push com `[library-benchmark]`.
- Fixture: SQLite temporário criado em `b.TempDir()`, 100 obras e 30.000 capítulos; nenhum banco de usuário é aberto. `LatestChapterByMediaIDs`: médias aproximadas de 80 µs para 12 chaves, 197,5 µs para 48 e 361 µs para 100. Não há evidência para adicionar um índice especulativo nessa consulta.
- `LibraryChapterMetricsByMediaIDs` (loader agregado) mediu aproximadamente 13,26 ms / 50,91 ms / 104,49 ms para 12/48/100 títulos, contra 304 ms / 1.226 ms / 2.519 ms da antiga baseline sintética de quatro consultas independentes. Isso valida a vantagem do loader agregado na fixture, não prova a latência no perfil real nem explica sozinho os 37–86 s da operação GraphQL `Library`.
- A continuação deve decompor a operação `Library` real com as linhas de backend `library_sql_perf`, `graphql_operation_perf`, `graphql_field_perf` e `graphql_loader_perf`. O benchmark de último capítulo não é suspeito prioritário com estes resultados.

### Estado consolidado das frentes

**Home**
- Implementado no código: Home Highlights configurável (até 10 itens e 5 pins), feeds selecionáveis, Popular Now limitado às sources escolhidas e concorrência até 3, snapshot/cache stale-while-revalidate, publicação progressiva, dedupe/ordem, rotação pausável e sinopse ativa em background. Ambiência Off/Home/Home+Preview/All title pages; modal com altura limitada e corpo rolável; ajustes do ActivityHeatmap e fallback/MIME de SVG.
- Também implementado: instrumentação sanitizada de `sveltekit`, `window.error` e `unhandledrejection` por `src/hooks.client.ts`, encaminhada ao Backend Log via `report_client_error`.
- Pendente: causa do Home 500 ainda não está capturada. A instrumentação só ajuda depois que a falha é reproduzida e a linha `WEBVIEW_ERROR`/stack sanitizada é inspecionada. Não declarar Home 500 resolvido sem essa evidência. Revisão visual de Home Highlights, ícones, modal, Heatmap e scroll no monitor QHD/Windows 125% também não foi aprovada pelo usuário.

**Biblioteca, scroll e capas**
- Scroll: `LibraryGrid.svelte` usa janela virtual, 6 linhas de overscan, amostragem contínua RAF, contagem de frames lentos e PerformanceObserver para Long Tasks. A captura enviada confirma engasgos; a causa continua aberta. Não reduzir overscan nem refazer virtualização sem uma nova reprodução A/B e correlação com backend.
- Carga de Biblioteca: caminho Moku `Library.svelte` → `loadLibrary` em `src/lib/state/library.svelte.ts` → `tsunagu.library()` em `src/lib/server-adapters/tsunagu/library.ts` → GraphQL `Library` em `backend/internal/api/graph/schema.resolvers.go` → `Syncer.QueryLibrary` em `backend/internal/sync/sync.go`. A etapa primária é a prioridade de diagnóstico; auxiliares não explicam as dezenas de segundos na captura.
- Capas: Moku `Thumbnail.svelte` usa lazy loading, `decoding=auto/async`, prioridade alta para os primeiros 12 itens e cache-busting. Tsunagu `CoverProxyHandler` já possui cache local por `CoverLocalPath`, serialização de requests por título, fallback entre override/cover_path/metadata e backoff negativo de 10 min por conjunto de candidatos; o proxy remoto genérico recebeu backoff negativo de 10 min por URL SHA-256 em `ecf77d9268cfbe95ca9a489f442a2b5dda6a7d56`. Stale até 30 dias é servido quando disponível no proxy remoto.
- Limite conhecido: o backoff reduz requisições repetidas depois da falha; não corrige o primeiro timeout de upstream, a indisponibilidade do host ou o tempo do primeiro fetch. O erro 502 de 15 s em `static.mfcdn.cc` continua uma evidência histórica que precisa ser revalidada por host. Testar separadamente cache hit local, primeira tentativa fria, stale disponível, repetição dentro dos 10 min e retry após expiração. Instrumentação disponível: `cover_candidate_perf` e `cover_source_perf`.

**Idiomas e identidade de extensões**
- Implementado em código: persistência de SourceID escolhido em fontes legacy no attach/merge; inferência só quando variante instalada e idioma/pacote tornam a identidade única; refresh exato de metadata/inventário quando o registro legacy não tem identidade; fallback automático restrito a variantes com idioma conhecido e correspondente; variantes `all`, `unknown`, `und` ou ausentes não autorizam fallback; rejeição de páginas sem URLs; variantes indisponíveis são bloqueadas.
- Novels podem usar legitimamente `sourceId=0`; a permissão é restrita a NOVEL.
- Pendente de aceitação manual: XComic PT-BR e Manga Ball PT-BR (não MangaBowl), conferir idioma real de metadata/título/descrição, capítulos, numeração e páginas após reabrir/cache; testar EN/ALL e primeira carga de novel com sourceId 0. O erro antigo da Manga Ball orienta a regressão, mas não prova que a correção atual foi aprovada em runtime.

**Leitor**
- Implementado: Width/Height/Screen; Original limita a página à janela sem ampliar página pequena; Fill Window amplia/reduz proporcionalmente sem corte; `fitWithinWindow` é CSS/presentation-only e não altera bytes; normalização conservadora do Long Strip usa mediana portrait, mínimo 3 amostras e tolerância relativa 12%, mantendo landscape/spreads/outliers; reflow preserva âncora. Correções anteriores de seek e cache assíncrono seguem fechadas quando já aceitas.
- Pendente: validação visual no Moku Test em QHD/Windows 125%, páginas simples/duplas, altas/largas, resize e Long Strip. Seek bar e Cover Picker não devem ser reabertos sem regressão reproduzível; contagem de páginas/imagens por capítulo permanece descartada.

### Próxima execução recomendada

1. Home 500: no próximo Moku Test que contenha a instrumentação atual, reproduzir a Home com falha e recolher `WEBVIEW_ERROR`/Backend Log. Só depois corrigir a causa real.
2. Biblioteca: capturar, na mesma sessão e no mesmo intervalo, Performance JSON + Backend Log (`Copy performance diagnostics` e `Copy all`). Conferir `library_sql_perf`, `graphql_operation_perf`, `graphql_field_perf`, `graphql_loader_perf`, waits do pool SQLite, duração do GraphQL `Library`, frame gaps e Long Tasks. Separar carga fria/quente e não copiar banco real.
3. Capas: diagnosticar os hosts que falharam e comparar cache local, primeiro download, fallback sandbox, stale e retry após 10 min. O backoff está implementado; não confundir mitigação de retry com correção do primeiro timeout.
4. Idiomas: validar XComic/Manga Ball PT-BR/EN/ALL e novel sourceId 0 em runtime; preservar a identidade exata, não usar fallback ambíguo.
5. Leitor e Home: concluir a bateria visual QHD/125% das funções existentes e registrar aceite do usuário separadamente de CI.
6. Só preparar novo Setup Moku Test quando houver um conjunto funcional relevante, CI exata verde e manifesto/SHAs/checksum verificáveis. Não substituir Moku normal nem tocar nos dados do Suwayomi.


## Execução técnica integrada — 27/12/2026

### CI e commits validados

- Moku `work/windows-desktop` em `df946b34422549de06daa5083f13a3d6bfbea740`: Moku Desktop Validation run `52058703376` e Windows Rust Validation run `52058703297` concluídos com sucesso. O commit anterior de performance da grade, `0c9d6ae09eb14d133944addbac1bc2008a867ef7`, também passou as duas validações (`52058487141` e `52058487152`). Tsunagu no HEAD `37f4f787bf37cbd7d5ca4b7cead85c7f810008cf` mantém a CI PR `52056788579` concluída com sucesso.

### Biblioteca — experimento A/B de overscan implementado

- `src/lib/components/library/LibraryGrid.svelte` usa quatro linhas de overscan no grid de capas e mantém seis no modo lista. A dimensão efetiva também é registrada em `library-scroll-diagnostics`; a função de virtualização e o conteúdo/ordenação da biblioteca não foram alterados.
- Novo teste em `libraryVirtualWindow.test.ts` compara um cenário equivalente ao JSON enviado (188 obras, oito colunas, viewport de 727 px, pitch aproximado de 372,2 px): seis linhas extras resultam em 112 itens montados; quatro resultam em 80, redução de 32 itens (28,6%). O número é uma previsão/teste de janela DOM para esse cenário, não prova de redução igual em RAM, decodificação ou rede.
- Estado: código e teste implementados; CI verde; **A/B em runtime pendente**. Repetir a mesma pasta e condições no Moku Test, confirmar `overscanRows=4` e comparar `renderedItemCount`, frame gaps e Long Tasks. Não declarar o stutter resolvido antes dessa captura.
- O carregamento primário GraphQL `Library` de 37–44 s (e operação agregada de 52–86 s) continua sendo um gargalo independente no JSON anterior. Overscan não reduz essa consulta. Recolher Performance JSON e Backend Log sincronizados e decompor SQL count/page/hydrate, GraphQL fields/loaders e pool waits; não criar índices especulativos.

### Home — classificação de telemetria corrigida

- `window.error` e `unhandledrejection` deixaram de anexar artificialmente `status=500`. O status real fornecido por SvelteKit continua preservado em `handleError`. Exceções genéricas do WebView passam a `status=-`.
- Foram adicionados testes para exceção JavaScript sem status HTTP, preservação de HTTP 500 real e redação de URL/token.
- Isso corrige a classificação dos diagnósticos, **não identifica nem corrige a causa do Home 500**. A causa só pode ser determinada após reprodução no Moku Test com a nova telemetria e inspeção da linha `WEBVIEW_ERROR` no Backend Log/Copy all.

### Demais frentes mantidas abertas

- Capas: negative cache/backoff de 10 min reduz repetição, mas não corrige o primeiro timeout do host. Validar cache frio/quente, stale, fallback sandbox e hosts que falham.
- Idiomas: runtime ainda precisa conferir XComic PT-BR e Manga Ball PT-BR (não MangaBowl), comparando EN/ALL e conteúdo real; NOVEL `sourceId=0` permanece restrito a novels.
- Reader/Home visual: aceitar após inspeção no perfil isolado Moku Test em QHD/Windows 125%, sem confundir escala do Windows com `uiZoom` do app. Seek bar e Cover Picker continuam encerrados; contagem de páginas/imagens por capítulo segue descartada.
- Não gerar Setup nesta etapa: o A/B ainda precisa de evidência runtime e há outras frentes funcionais pendentes. Nenhum PR foi integrado e nenhum dado original do Suwayomi foi tocado.

### Próxima sequência

1. Executar A/B da Biblioteca no Moku Test: pasta com ~188 itens, mesmo viewport e condições; exportar JSON e Backend Log no mesmo intervalo.
2. Reproduzir o Home 500 nesse build e identificar a exceção efetiva em `WEBVIEW_ERROR` antes de alterar a Home.
3. Validar capas em cold fetch/cache local/stale/fallback/retry; registrar host/status sem URLs privadas.
4. Completar regressões de XComic/Manga Ball PT-BR/EN/ALL e Reader visual no perfil de teste.


## Telemetria de imagens da Biblioteca — 27/12/2026

- Commit de código: `98ea6ff661324e6a7dd8e85beabb34de7bc232e3` (`perf(library): capture thumbnail resource timing`). CI Moku Desktop `52059561311` e Windows Rust `52059561162`: ambos concluídos com sucesso.
- `LibraryGrid.svelte` encaminha eventos de sucesso/erro de `Thumbnail` ao coletor de scroll. `readLibraryScrollImageTiming` consulta `PerformanceResourceTiming` pela URL atual somente em memória; URL, token e IDs não são armazenados ou exportados.
- O `library-scroll-diagnostics` passou para schemaVersion 2. Cada sessão mantém contagem de imagens carregadas/falhas, eventos sem Resource Timing, erros HTTP com status disponível, bytes transferidos/encoded/decoded, duração máxima e até 120 amostras de duração/TTFB/transfer/status. Eventos de imagem até 5 s após o fim do burst podem completar a sessão correspondente.
- A captura não chama `img.decode()`, não altera `loading`, prioridade, rede ou cache e não afirma que `transferSize=0` seja prova de cache; pode representar cache ou tamanho não disponibilizado pelo browser. Interpretar `responseStatus` como opcional, pois alguns WebViews não o expõem.
- Testes cobrem agregação sem dados sensíveis, eventos de imagem atrasados e limite de amostras. CI verde; validação runtime pendente no Moku Test.
- Na próxima sessão, executar scroll na mesma pasta grande e comparar `overscanRows`, `renderedItemCount`, gaps/Long Tasks e `imageTimingSamples`. Duração alta/TTFB alto aponta para entrega do recurso/servidor; timings curtos com jank persistente apontam mais para renderização/decodificação/layout. Não declarar causa antes da comparação sincronizada com Backend Log (`cover_candidate_perf`, `cover_source_perf`, `graphql_*_perf`, `library_sql_perf`).

## Auditoria do carregamento da Biblioteca e benchmark de escala — 27/12/2026

- A consulta principal do Moku em `src/lib/server-adapters/tsunagu/library.ts` pede por item `unreadCount`, `bookmarkedCount`, `downloadedCount`, `chapterCount`, `latestChapter { number uploadedAt }`, `trackLinks` e `folders`. `allLibraryPages` usa páginas de 500; a biblioteca inteira de 453 obras cabe numa única chamada. O filtro de pasta é aplicado posteriormente no cliente.
- No Tsunagu, os quatro agregados de capítulos compartilham o DataLoader `ChapterMetricsByMedia`; `LatestChapter` usa o DataLoader separado `LatestChapterByMedia`. Portanto, a medição cliente `library.load.primary` abrange o resolver raiz da biblioteca e os resolvers aninhados. `QueryLibrary` mede separadamente suas fases SQL de contagem, paginação de IDs e hidratação.
- A duração de 37–44 s da captura cliente ainda não pode ser atribuída a um loader específico: falta Backend Log sincronizado daquela sessão. Os tempos de loaders vistos num log anterior pertencem a outra captura e não devem ser tratados como a causa comprovada do registro mais recente.
- Tsunagu commit `8e314196321375d17b0cbb3511b61146f9de7e48` adiciona somente o benchmark `BenchmarkLibraryChapterMetricsLibraryScale` em `backend/internal/api/graph/library_metrics_benchmark_test.go`. O fixture usa 453 títulos × 149 capítulos (67.497 linhas sintéticas), mede os dois loaders em lotes de 188 e 453 chaves e usa SQLite em arquivo temporário. A fixture tem uma fonte ativa por título e cache de processo aquecido; não representa HDD externo, Windows, concorrência de tarefas, nem o banco real do usuário.
- O commit não modifica queries de produção, migrations, schema ou dados. CI push `52060512656` e PR `52060517056`: sandbox/Gradle concluído com sucesso; no último registro, `build / vet / test` do backend ainda estava em execução e o passo de benchmark aguardava essa etapa. Não declarar CI completo nem divulgar tempos do benchmark antes do encerramento do run.
- Não gerar Setup nesta etapa. Próximo gate runtime: no Moku Test, recolher Performance JSON e Backend Log `Copy performance diagnostics` + `Copy all` na mesma janela; comparar `graphql_operation_perf`, `graphql_field_perf`, `graphql_loader_perf`, `library_sql_perf`, waits do pool e telemetria de imagens/frames. A pasta de 188 itens é a referência do scroll; a chamada GraphQL primária continua buscando a biblioteca inteira.


## Atualização de CI do benchmark da Biblioteca — 27/12/2026

- Exato commit de código testado: `8e314196321375d17b0cbb3511b61146f9de7e48`.
- Push run `52060512656`: sandbox/Gradle, `build / vet / test` do backend e `Library path benchmarks` concluíram com sucesso; `cross-compile` ainda estava em execução na última verificação.
- PR run `52060517056`: sandbox/Gradle e `build / vet / test` do backend concluíram com sucesso; o benchmark foi corretamente ignorado por ser exclusivo do evento push; `cross-compile` ainda estava em execução.
- Os runs completos ainda não tinham conclusão final. O log consolidado do job não estava disponível enquanto a compilação cruzada permanecia ativa; por isso, nenhum número do benchmark foi registrado ou interpretado ainda.
- O benchmark é diagnóstico, não uma alteração de comportamento de produção. Não atribuir a latência da Biblioteca a um loader até ler os tempos medidos e correlacioná-los com Backend Log da mesma sessão Moku Test.


## Biblioteca — resultados de benchmark e ampliação da auditoria — 27/12/2026

### Benchmark de capítulos já concluído

- Tsunagu commit `8e314196321375d17b0cbb3511b61146f9de7e48`: CI push `52060512656` e PR `52060517056` concluíram com sucesso, incluindo `build / vet / test`, benchmark, sandbox/Gradle e compilação cruzada.
- Fixture do benchmark: 453 títulos × 149 capítulos = 67.497 linhas de capítulo, SQLite em arquivo temporário, cache de processo aquecido, uma fonte ativa por título. O runner era Linux/amd64 (Intel Xeon 6975P); não reproduz Windows, HDD externo, pool concorrente real ou o banco do usuário.
- Médias das três execuções: `ChapterMetricsByMedia` = 130,16 ms para 188 chaves e 318,06 ms para 453; `LatestChapterByMedia` = 0,677 ms para 188 e 1,589 ms para 453. Isso demonstra que o loader de métricas é o maior dos dois nesse fixture, mas não explica por si só os 37–44 s vistos em `library.load.primary`.
- No benchmark de `QueryLibraryPage` separado, uma página de 48 linhas custou aproximadamente 0,305 ms na primeira página e 0,456 ms na página profunda, num fixture de 5.000 mídias. Não confundir esse resultado com a consulta GraphQL completa nem com o banco real.

### Escopo confirmado no cliente

- `src/lib/server-adapters/tsunagu/library.ts` pede até 500 mídias por página. A biblioteca importada tem 453 obras; a chamada primária retorna todas as 453 numa única página, e a pasta de 188 itens é filtrada posteriormente no cliente. Portanto, 188 é o cenário A/B do scroll; 453 é a escala mais relevante para o carregamento GraphQL inicial.
- Para cada item, a seleção inclui os contadores de capítulos, `latestChapter`, `metadata { coverUrl }`, `trackLinks` e `folders { id }`. Contadores compartilham `ChapterMetricsByMedia`; último capítulo, metadados, trackers e pastas usam loaders separados. Os demais escalares vêm da linha de mídia hidratada.
- O tempo real de 37–44 s segue sem causa isolada. Sem Backend Log sincronizado, não atribuir o tempo a um campo específico; os tempos anteriores de outra captura não são evidência para a captura mais recente.

### Benchmark adicional concluído — resultados medidos em runner AMD EPYC

- Tsunagu commit de código `fdc2abe9849548a6ab4ad74a7f5c562f3d1ff1c8`. CI push `52061866635` concluiu **success** em backend build/vet/test, benchmarks, cross-compile e sandbox/Gradle. PR de código `52061871900` também concluiu **success** em backend build/vet/test, cross-compile e sandbox/Gradle; o benchmark foi corretamente ignorado no evento pull request e executado no push.
- A etapa de benchmark executada pelo push utilizou Linux/amd64, CPU AMD EPYC 9V74 80-Core Processor. Fixture SQLite em arquivo temporário, cache aquecido, 453 mídias, 149 capítulos por mídia (67.497 linhas), uma fonte ativa por mídia. Os números abaixo são médias de três repetições Go; os resultados são sintéticos e não representam o banco Windows/HDD externo do usuário.
- `ChapterMetricsByMedia`: 194,10 ms para 188 chaves e 469,79 ms para 453. `LatestChapterByMedia`: 0,668 ms e 1,577 ms, respectivamente.
- Loaders adicionais, medidos individualmente: `FoldersByMedia` 1,212 ms/188 e 2,871 ms/453; `TrackLinksByMedia` 0,330 ms/188 e 0,770 ms/453; `MetadataLinkByMedia` 0,518 ms/188 e 1,201 ms/453.
- Execução concorrente dos cinco loaders de campos dos cards (métricas de capítulos, capítulo mais recente, pastas, trackers e metadados): 204,58 ms/188 chaves (1.167.640 B/op em média) e 487,92 ms/453 chaves (2.619.723 B/op em média). No cenário de 453, a execução paralela ficou próxima do tempo do loader de métricas, que é o principal custo dentro desta fixture.
- `QueryLibraryPage`, em fixture separada com 5.000 mídias: página inicial de 48 = 0,319 ms; página profunda de 48 = 0,543 ms; página de 453 resultados = 1,909 ms. O cenário `full_library_453` significa 453 linhas retornadas de um fixture de 5.000, não uma base total de 453 mídias; esta medição não inclui a operação GraphQL completa nem a execução dos DataLoaders.
- Comparação de runners: a rodada anterior do commit `8e314196321375d17b0cbb3511b61146f9de7e48` foi executada em Intel Xeon 6975P e mediu ChapterMetrics em 130,16 ms/188 e 318,06 ms/453. A rodada atual usa AMD EPYC 9V74 e mede 194,10 ms/188 e 469,79 ms/453. Não declarar regressão entre esses números: o hardware/runner mudou. Os valores de `LatestChapterByMedia` são da mesma ordem de grandeza nas duas rodadas.
- Interpretação: a consulta isolada `QueryLibraryPage` e os loaders adicionais de pastas, trackers e metadados são rápidos nesta fixture. ChapterMetrics é o campo mais caro medido, mas mesmo a rodada atual ficou abaixo de 0,5 s para 453 chaves; isso não explica por si só os 37–44 s de `library.load.primary`. O resultado paralelo confirma que os loaders não somam linearmente, mas também não reproduz o banco real, Windows, HDD externo, capas remotas, inicialização do app ou a operação GraphQL completa. A causa dos 37–44 s continua **não isolada**.
- Os commits `ac1a76bcfe35d06ae386cbf6c133ff459cb23224`, `637ec0a0b5fa3072ddcf71bff8a1fdb3ae6e570e` e `fdc2abe9849548a6ab4ad74a7f5c562f3d1ff1c8` adicionaram apenas benchmarks/fixtures e alinharam o nome ao filtro de CI. Nenhuma consulta, migration, schema ou comportamento de produção foi alterado.
- Moku documentação no commit `a21cc26b0c363aac19fee6f4ca30fec47b6b630c`: Desktop Validation `52062582351` e Windows Rust Validation `52062582358` concluíram **success**.
- A CI documental PR mais recente então aberta, `52062581554`, já tinha sandbox/Gradle concluído com sucesso, mas o job backend ainda estava em andamento. Revalidar o SHA final depois das atualizações desta seção; não atribuir o resultado de um SHA antigo a commits posteriores.
- Não gerar Setup por causa deste diagnóstico.

### Próximos passos

1. Ler os tempos dos loaders adicionais, execução paralela e página de 453 assim que a CI atual encerrar.
2. Correlacionar esses resultados com uma nova captura Moku Test: Performance JSON e Backend Log (`Copy performance diagnostics` + `Copy all`) exportados na mesma janela.
3. Investigar a operação real por `graphql_operation_perf`, `graphql_field_perf`, `graphql_loader_perf`, `library_sql_perf` e waits do pool antes de modificar consultas ou índices.

## Correção de atribuição das imagens durante o scroll — 27/12/2026

- A auditoria identificou que um evento de imagem atrasado podia usar scrollDiagnosticSessionId já atualizado pela rolagem seguinte e contaminar as métricas do burst mais recente. A correção associa o evento ao instante real de início da requisição via Resource Timing, respeita a janela de cinco segundos da captura concluída e não redireciona eventos expirados a uma sessão nova.
- Implementação em Moku: src/lib/core/performance/libraryScrollDiagnostics.ts (findLibraryScrollImageSession, readLibraryScrollImageTiming, recordLibraryScrollImageResult). Teste: src/lib/core/performance/libraryScrollDiagnostics.test.ts, caso "attributes delayed image events to the session where the resource request began", cobrindo tanto a atribuição à primeira sessão quanto a expiração sem fallback para a segunda.
- Commits de código Moku: e9ce2521a2ad5c8cc9b1e79c0fe7f1abbe1b49e5 introduziu a correlação; 5db2a8df6d378b31f6ade2605a82543792431358 completou a segunda sessão no teste; cf0e9ca1518b1b36415cbe4421850e0021bd30ed tornou o timestamp opcional para preservar os caminhos sem Resource Timing e é o HEAD de código validado. O commit documental atual da branch Moku é 6c6723beff20c58156c134c754adbda8c9b6af8f.
- Validação do commit de código Moku cf0e9ca1518b1b36415cbe4421850e0021bd30ed: Desktop Validation 52063936277 success (Svelte/TypeScript, traduções, unit tests e build de produção); Windows Rust Validation 52063936215 success (Windows Tauri library tests). A primeira execução intermediária detectou a incompatibilidade de tipagem do timestamp obrigatório; ela foi corrigida tornando o campo opcional antes dos runs finais bem-sucedidos.
- HEAD de código Tsunagu bbfde2459e18cbd076ddffd0c46e295e85fa58cf: PR CI 52062981564 success em backend build/vet/test, cross-compile e sandbox/Gradle. O commit documental atual da branch Tsunagu é a190ffff0622ffee4176e99f2b0d7e21efbc05b0. Benchmark ignorado corretamente nessa alteração documental; os benchmarks de código continuam cobertos pelo push 52061866635, também success. Nenhum código de produção do Tsunagu foi alterado por esta correção.
- Situação: implementação presente, teste automatizado aprovado, GitHub Actions aprovado. Ainda não foi validada em execução real no Moku Test nem aprovada pelo usuário; esta etapa não alterou o carregamento/renderização das capas e não gerou Setup.

### Próxima atividade

Reproduzir o scroll no Moku Test com a mesma pasta de 188 itens e viewport/modo/zoom constantes. Exportar Performance JSON (Copy performance diagnostics) e Backend Log (Copy all) na mesma janela de reprodução. Conferir frame gaps, long tasks, contagens e tempos de imagem agora atribuídos à sessão correta; correlacionar com os marcadores de backend antes de atribuir os 37–44 s de library.load.primary a qualquer query ou índice. O BACKEND_LOG_INBOX.txt já existente é de 21/12 e não substitui a captura sincronizada. Não gerar Setup nesta etapa.



## Retomada — estabilização do núcleo Moku Test — 27/12/2026

### Escopo decidido nesta retomada

O bloco ativo é estabilizar Home, carregamento da Biblioteca, tela/catálogo de extensões, rolagem da Biblioteca e as duas opções já existentes do leitor. Permanecem fora deste bloco, por decisão explícita do usuário: separar repositórios de extensões, Prepare Chapter, tradução integrada e upscaling. Não iniciar essas frentes antes de concluir a rodada de estabilidade e receber novo aceite.

### Correções de código no Moku

- Commit `95d75096a479f1bc0998541c3a62c690ffeffe50`: o estado de cache da Biblioteca passou a depender de um timestamp de snapshot primário bem-sucedido, não de `items.length`. A resposta primária, inclusive uma biblioteca vazia, é marcada como carregada antes das consultas auxiliares de pastas/downloads. Uma falha ou demora nessa fase secundária deixa de provocar nova consulta GraphQL completa em cada navegação. Helper e limites de TTL de 20 s têm teste unitário em `libraryLoadStages.test.ts`.
- No mesmo commit, `ExtensionLibrary.svelte` passou a obter extensões instaladas por `loadInstalledExtensions()`, reutilizando o cache compartilhado de 30 s em vez de fazer uma consulta independente ao backend ao abrir a biblioteca de uma fonte.
- Commit `a797f722d77ba7996f12fe418917ac12677cbb83`: `LibraryGrid.svelte` deixou de ler `scrollHeight` e `clientHeight` a cada quadro RAF durante o scroll. As dimensões são medidas ao iniciar a captura e atualizadas via `ResizeObserver`; o loop por quadro usa os valores em cache e continua a medir frame gaps/long tasks.
- Commit `a3f770ef51819025bd5cf5c448c489a72d216667`: falhas no carregamento da biblioteca de uma fonte agora são capturadas, registradas no console e mostradas por toast, sem rejeição não tratada que deixava a tela sem feedback.

### CI e commits

- Moku `95d75096a479f1bc0998541c3a62c690ffeffe50`: Desktop Validation `52065849410` success; Windows Rust Validation `52065849381` success.
- Moku `a3f770ef51819025bd5cf5c448c489a72d216667`: Desktop Validation `52066144831` success (Svelte/TypeScript, tradução, testes unitários e build de produção); Windows Rust Validation `52066144827` success (testes Rust no runner Windows).
- A execução intermediária de `a797f722d77ba7996f12fe418917ac12677cbb83` foi cancelada pela execução posterior no mesmo branch; não é considerada evidência de CI. O SHA final `a3f770e` cobre cumulativamente essa mudança e a correção de tratamento de erro.
- Tsunagu permaneceu sem alteração de código de produção neste bloco. SHA de código de referência: `bbfde2459e18cbd076ddffd0c46e295e85fa58cf`, coberto por CI PR `52062981564` success. Os commits seguintes sincronizam somente a documentação compartilhada e o filtro de CI; o Windows Test Installer valida o HEAD exato do branch antes de empacotar.

### Limites que continuam abertos

- **Home / HTTP 500:** causa ainda não isolada. A rota Home é client-side e as chamadas visíveis em `Home.svelte` tratam falhas individualmente; não foi encontrado um stack trace ou erro correlacionado que justifique alteração específica. Não declarar resolvido nem editar às cegas. O próximo teste precisa preservar o erro WebView/cliente e o Backend Log da mesma execução.
- **Biblioteca / 37–44 s:** o novo cache evita recargas repetidas após sucesso parcial, mas não reduz por si só a duração da primeira consulta primária. Os benchmarks sintéticos existentes não reproduzem o banco Windows/HDD do usuário. Continuar usando `library_sql_perf`, `graphql_operation_perf`, `graphql_field_perf`, `graphql_loader_perf` e espera do pool na mesma captura.
- **Scroll:** o relatório anterior de 27/12 01:49:15Z mediu um gap máximo de 436,6 ms e uma long task de 207 ms na pasta de 188 títulos, grade 8 colunas, viewport 1434×727 e zoom 125%. A alteração remove leituras de layout repetidas no RAF, mas não tem ainda medição comparativa no Windows nem aceite visual do usuário.
- **Leitor:** `fitWithinWindow` (limite visual por CSS, sem reprocessar bytes) e `normalizePageSize` (normalização conservadora no Long Strip, com amostras de páginas retrato e preservação da âncora) já estão implementados. Nenhuma alteração foi necessária neste bloco; falta aceite manual no QHD/125%, incluindo páginas paisagem e toggles.
- **Setup:** esta rodada documental inclui uma verificação extra do payload do instalador, que exige somente o executável NSIS `*-setup.exe`, seu `.sha256` e `BUILD-MANIFEST.txt`, sem ZIP/portable. A execução do Windows Test Installer é o próximo artefato de validação, não uma declaração de que os problemas de runtime estão todos resolvidos.

### Próximo passo exato

Gerar o Setup isolado a partir dos SHAs exatos de Moku e Tsunagu após os gates de CI do commit de preparação. No Moku Test isolado, validar Home/erro 500, primeira e segunda abertura da Biblioteca, tela de extensões e biblioteca de uma fonte, rolagem no mesmo cenário de 188 itens/8 colunas/QHD/125%, e as duas opções atuais do leitor. Exportar Performance Diagnostics e Backend Log na mesma sessão antes de tentar atribuir a causa da Home ou dos 37–44 s. Não tocar nos dados originais do Suwayomi nem criar as frentes explicitamente adiadas.


## Retomada — Home, identidade de fontes e capas persistentes (27/12/2026)

### Home: recuperação direcionada

- O Moku recebeu um rollback seletivo de `Home.svelte`, `homeHighlights.ts` e `homeHighlights.test.ts` para o estado imediatamente anterior ao commit que introduziu a publicação progressiva do Popular e a reindexação do destaque ativo.
- A recuperação preserva as funcionalidades aprovadas antes dessa regressão: ambiência da Home, até dez destaques, descrições/sinopses e configuração dos destaques. Não houve rollback dos demais recursos do projeto.
- Commit Moku: `5e617a87eade6fd537c24a1ea21dbad67b77d7bf`. Desktop Validation `52077541404` e Windows Rust Validation `52077541359` concluíram com sucesso.
- **Limite:** o rollback isola a última alteração suspeita, mas não prova sozinho que o HTTP 500 da Home foi eliminado. A causa de qualquer 500 que persista precisa ser associada à requisição/operation e ao Backend Log da mesma execução; não atribuir causa sem essa evidência.

### Identidade de variante no leitor

- O Suwayomi mantém cada `Source` como unidade própria, identificada pelo seu próprio ID; capítulos e páginas são obtidos através dessa identidade, não apenas pelo pacote da extensão ou pelo rótulo do idioma.
- O Tsunagu já carregava e resolvia fontes por `extensionId@sourceId`, mas a consulta `GetMediaSourceByExtensionID` permitia que uma solicitação de variante não preferida herdasse uma linha antiga com `legacy_source_id IS NULL`. Na etapa posterior, o contexto de download podia então cair no `source_id` preferido da extensão — por exemplo, English — mesmo quando a interface mostrava PT-BR.
- A consulta agora só aceita a linha legada sem SourceID para a variante preferida declarada na extensão. Uma variante diferente precisa de um vínculo explícito com seu próprio SourceID. O caminho de recuperação por identidade do pacote/repositório permanece disponível e grava esse vínculo durante a associação da obra, preservando dados importados antigos sem permitir que sejam reutilizados como a variante errada.
- A verificação de fonte ativa também usa a prioridade persistida da fonte (`priority == 0`) em vez de comparar somente extensão e ID externo, que podem ser iguais entre variantes de idiomas diferentes.
- Teste de regressão adicionado: obra legada sem SourceID é válida para a variante preferida, não é retornada para outra variante, e passa a ser retornada para a variante correta depois de vinculada.
- Commits Tsunagu dessa correção e suporte: `ca6613a2a4a80a631b6824a9e282cbbf15ce6398`, `6526a2ddc0cc1d59788ea07583936fad5e092762`, `1b365ff7edec31a2cb8922bdfea00ec120f877e3` e `09e65bf17566b4f649ebaf2e3913ec2da72ed4b3`. A CI da revisão final precisa ser verificada antes de gerar Setup.

### Capas persistentes da Biblioteca

- O Tsunagu já tinha cache durável em disco no caminho `<media dir>/covers`, com `cover_local_path` persistido em SQLite, mas a gravação só acontecia no primeiro GET de uma miniatura. Isso deixava a primeira descida pela Biblioteca dependente dos servidores remotos.
- Foi adicionada uma pré-carga assíncrona no início do servidor. Ela varre as obras com `added_at` definido em lotes de 128 IDs e considera capa já local, override manual, `media.cover_path` e capa de metadata. Dois workers simultâneos (limite configurável até quatro) chamam o mesmo `CoverProxyHandler` usado pela UI, reaproveitando validação de URL, fallback pela sandbox de extensão, gravação em disco e persistência do caminho. O início do servidor não espera a rede concluir a pré-carga.
- A fila também é acionada quando uma obra entra na Biblioteca, é adicionada a uma pasta, tem a capa alterada ou recarregada, recebe metadata atualizada ou muda a fonte ativa. Alterações de capa ocorridas durante um fetch deixam uma nova passagem pendente, evitando perder a atualização. Os caminhos SQL existentes já limpam `cover_local_path` quando a URL da capa muda; o setter de override também limpa o caminho e remove o arquivo anterior.
- Foi adicionado teste de fila que verifica inclusão de obras salvas com capa principal, caminho local ou metadata, exclusão de obra fora da Biblioteca e deduplicação de IDs pendentes.
- O objetivo é que o primeiro acesso durante a rolagem leia o arquivo local já preparado, em vez de baixar a capa remota naquele momento. A confirmação de tempo/fluidez ainda depende de medir no Windows com a Biblioteca real; capas sem candidato público válido ou cujo host falhe continuarão sinalizadas nos logs e não podem ser declaradas pré-carregadas.

### Validação e próximo teste

- Moku rollback: CI Desktop e Rust passaram no commit `5e617a87eade6fd537c24a1ea21dbad67b77d7bf`.
- Tsunagu: verificar CI de Go/backend e sandbox no HEAD final do branch antes de empacotar.
- Nenhum Setup novo foi gerado nesta retomada; o instalador anterior não contém estas alterações e não deve ser usado para validar esta rodada.
- Após CI, gerar o Setup com os SHAs exatos e testar no Moku Test isolado: (1) abrir a Home e confirmar se o 500 desapareceu; (2) rolar a Biblioteca e verificar se as capas já vêm do disco depois da pré-carga; (3) adicionar uma obra e trocar sua capa, confirmando atualização local; (4) abrir Manga Ball PT-BR e X Comic PT-BR e verificar idioma real de título do capítulo e páginas, não apenas labels e cabeçalho.
- Continuam adiados: separação dos repositórios de extensões, Prepare Chapter, tradução integrada e upscaling. Não tocar nos dados originais do Suwayomi.


### Ajuste final da integração da pré-carga (27/12/2026)

- Revisão de integração encontrou que o serviço de pré-carga já era iniciado e o campo CoverWarmer já existia no resolver, mas faltava injetar a instância no graph.Resolver criado por server.go. Sem essa ligação, a varredura das capas existentes ocorria, porém os eventos GraphQL de novas obras/alterações não chegavam à fila.
- Corrigido em Tsunagu: server.go agora passa CoverWarmer: coverWarmup no construtor de graph.Resolver. Commit 70d8c4decdc5c48489837c1750e59d0f1dc3e043. A CI desse HEAD é obrigatória antes de gerar o Setup.
- PROJECT_CONTEXT.md e CURRENT_HANDOFF.md seguem idênticos em Moku/Tsunagu; manter essa igualdade ao incluir novas atualizações.


### Proteção do fallback de identidade de fonte legada (27/12/2026)

- A revisão do primeiro ajuste encontrou uma segunda consulta de recuperação, GetMediaSourceByExtensionIdentity, que ainda aceitava qualquer linha com legacy_source_id NULL. Isso permitiria que uma variante não preferida reutilizasse a linha da fonte padrão durante a resolução de obras importadas, em vez de criar sua própria linha por variante.
- A consulta agora só aceita legacy_source_id NULL quando target.source_id corresponde à variante solicitada. O fallback sem SourceID continua disponível para a variante preferida, enquanto variantes diferentes caem em titles.ForSource/create, que reutiliza a mesma obra e cria um registro MediaSource separado, mantendo inventários de capítulos independentes.
- O teste TestGetMediaSourceByExtensionIDDoesNotBorrowAnotherVariant cobre agora tanto GetMediaSourceByExtensionID quanto GetMediaSourceByExtensionIdentity: a variante preferida pode recuperar a linha antiga; a não preferida não pode; depois de vinculada explicitamente, a linha passa a ser retornada para o SourceID correto.
- Commit Tsunagu: 2c7cd133a9b3a070be709a39260ff612d1d2cbdb. A CI do HEAD final e a validação do pacote devem passar antes de empacotar.


### Teste atualizado para isolamento de variantes (27/12/2026)

- A primeira CI da correção estrita falhou porque TestForSourceBindsLegacyRowToSelectedLanguageAndRefreshesActiveDetails esperava que a linha legada inglesa fosse reescrita como PT-BR. Esse comportamento antigo é justamente a mistura que estamos eliminando.
- O teste foi reescrito para exigir a semântica correta: a mesma obra/library media permanece; a linha legada continua ligada à variante preferida/English; uma variante PT-BR ganha sua própria linha MediaSource com SourceID 22002 e listing português; a quantidade de fontes passa a duas; e metadados do título ativo não são sobrescritos por uma fonte secundária.
- Commit Tsunagu: 0994ae7d594d5e43d6d395bba31fbf5b75bfef71. A CI de backend e sandbox do HEAD mais recente precisa passar antes do Setup.


### Pré-carga de capas — cobertura dos eventos automáticos e concorrência (27/12/2026)

- A fila de capas passou a acordar até os dois workers configurados; antes, o canal de sinalização tinha capacidade 1 e podia deixar o segundo worker sem sinal durante a varredura inicial. O canal agora tem capacidade igual ao número de workers e há teste que bloqueia duas requisições e exige que ambas iniciem em paralelo.
- O cache continua sendo persistido pelo mesmo CoverProxyHandler em "media/covers", com "cover_local_path" no banco. A pré-carga não armazena todas as imagens em memória; a fila mantém apenas IDs, busca em lotes de 128 e limita downloads simultâneos a dois.
- A fila também recebe eventos de reordenação/remoção de fonte, migração, ApplyMetadataMatch e RefreshMetadataMatch, além dos eventos previamente ligados de salvar na Biblioteca/pasta, trocar/refazer capa, adicionar fonte e atualizar a obra.
- Enriquecimento automático de metadata pode acontecer durante o backfill assíncrono do servidor, sem mutation GraphQL. "metadata.Manager" agora aceita o serviço de pré-carga e, quando uma capa de metadata muda após o commit, agenda o arquivo da obra salva. O callback é protegido por RWMutex e ignora obras fora da Biblioteca. Teste adicionado para confirmar que só obras salvas entram na fila.
- Atualização de capa durante fetch permanece protegida pelo marcador dirty: ao terminar o download antigo, a fila agenda outra passagem para a URL mais recente.
- Tsunagu código nesta extensão: commits "f3da3de11360646fc51522d52ffe46c3bd3808e8", "6c1a0d452952eb9b0178d25e906cb832f8e37a82", "b5f3eded370bd37de376f6555ae883f142121e87" e "277276a5d5b0e7924d2d01d80cae35e90875fe28". CI atual associada ao SHA "277276a5d5b0e7924d2d01d80cae35e90875fe28" ainda está pendente; não usar instalador de SHA anterior para validar.
- A tentativa anterior do Setup ("52081075472") falhou corretamente porque havia fixado o Tsunagu "ab1f2d44e685276f7b404dbb185129c57a908c88", cuja CI ainda falhava no teste antigo que esperava reutilizar/reescrever a linha legada. O teste foi então corrigido para exigir uma linha MediaSource separada por variante. O próximo Setup precisa resolver o HEAD atual do Tsunagu e aguardar sucesso de backend + sandbox desse SHA exato.
- Ainda não foi feita validação Windows/runtime das capas, nem foi gerado Setup contendo os commits acima. O aceite depende de abrir Moku Test isolado, esperar a fila no startup e confirmar que as capas estão locais ao rolar a Biblioteca; depois adicionar uma obra, aplicar metadata e trocar a capa para verificar invalidação/atualização.



### Ordem de inicialização do backfill de metadata (27/12/2026)

- O backfill automático de metadata agora só é iniciado depois que CoverWarmup foi criado, injetado em metadata.Manager e iniciado. Isso fecha a janela em que o enriquecimento podia alterar uma capa antes de o callback de pré-carga estar conectado.
- Commit Tsunagu: "42e460841e19f2b7c7e31cd5fc247615e7f4791e". CI push "52082689948" está em execução e CI PR "52082695913" está na fila; aguardar sucesso no SHA exato antes de gerar Setup.
- As validações de Moku Desktop e Windows Rust no commit documental anterior "bc6646b27eac316e472ab6efb863a96c73127480" passaram (runs "52082502470" e "52082502670"). O Setup ainda precisa ser refeito depois do CI Tsunagu final, porque a tentativa anterior fixou um Tsunagu SHA que tinha um teste de variante falhando.


### Cobertura de capas mantidas exclusivamente no registro da fonte (27/12/2026)

- A auditoria final encontrou obras importadas cuja única URL de capa está em media_sources.cover_url da fonte de extensão ativa (priority 0), sem media.cover_path nem metadata. Esse caso agora é coberto.
- O CoverProxyHandler passa a usar a URL da fonte ativa como candidato adicional entre media.cover_path e metadata, sempre sujeita à mesma validação de URL pública e ao fetch/cache em disco. O snapshot de origem também compara a URL ativa no momento de persistir cover_local_path, rejeitando bytes antigos se a fonte ativa mudar durante o download.
- A varredura do startup inclui obras salvas que tenham somente media_sources.cover_url na fonte ativa. Testes adicionados para: escolher somente a fonte ativa (não uma fonte secundária ou local), rejeitar persistência após alteração da URL da fonte ativa e incluir obra somente-com-source-cover na pré-carga.
- Commit Tsunagu: c4f25e9e62d440911cba46ef0ee9195eefd18946. CI push 52083112348 e PR 52083116085 ainda em execução no momento desta anotação.
- Moku Home segue restaurada no commit de código 5e617a87eade6fd537c24a1ea21dbad67b77d7bf; CI Desktop/Rust do último HEAD documental passou nos runs 52082743225 e 52082743162.
- Não gerar Setup até a CI do Tsunagu para o SHA mais recente concluir com sucesso; depois disso, o Setup deve resolver o branch atual e pinar os dois SHAs exatos.



### Correções após CI do backend (27/12/2026)

- A CI de Tsunagu no SHA "55d39c50be4ad585db1f1ccbaf16bf2ac9a81f24" encontrou dois problemas de teste, não um problema de produção:
  - O segundo fixture sintético de CoverWarmup não criava a tabela media_sources, embora a consulta de startup agora examine também source covers. O fixture foi atualizado.
  - O teste do título esperava que uma linha importada sem SourceID fosse automaticamente reescrita com o SourceID preferido ao resolver PT-BR. Isso contradizia a regra correta de isolamento: uma linha legada sem SourceID pode ser usada apenas como fallback da variante preferida, mas a consulta PT-BR não deve reescrevê-la nem reutilizá-la. O teste agora exige que a linha legada permaneça inalterada e que PT-BR retorne sql.ErrNoRows até sua própria linha variante ser criada.
- Commit Tsunagu que corrige os testes: "e3d8706e0184bfcfdaa6abf6aeeb4fb5dbdfe2c5". A CI do SHA ainda precisa concluir; o CI anterior "52083225574" falhou por essas duas expectativas/fixtures e o sandbox associado passou.
- Não houve rollback de produção por causa dessas falhas; os dois casos são correções de fixtures/expectativas de testes.



### Correção de lifecycle do teste de pré-carga e validação exata da variante PT-BR (27/12/2026)

- A segunda execução Go encontrou um falso negativo causado por workers de teste que continuavam rodando após o teste. CoverWarmup agora tem WaitGroup e método Wait(); o cancelamento é conferido antes de retirar qualquer ID pendente. Os testes cancelam e aguardam explicitamente todos os workers e o scan de startup antes de terminar. Isso evita logs assíncronos vazando para testes seguintes e torna o encerramento determinístico.
- A asserção de variante foi ajustada para o cenário correto: o registro inglês legado sem SourceID continua sem ser reescrito durante o lookup PT-BR; o lookup para SourceID 22002 deve devolver a linha PT-BR recém-criada, e nunca a linha inglesa antiga. A expectativa anterior de ErrNoRows estava errada porque a linha própria PT-BR já deveria existir após ForSource.
- Commit Tsunagu: "ac5a3a8a8c9eb31390e2fc48caeaf50d73152298". CI precisa passar no SHA exato após este commit; ainda não existe novo Setup contendo essa revisão.
- As duas validações do Moku passaram no SHA de código "15b5745f0fd80ab6ab1f9a6ec1d00400b9ec3058": Desktop run "52083899588" success e Windows Rust run "52083899670" success.


## Handoff atualizado — Home, capas persistentes e variantes PT-BR (27/12/2026)

### SHAs e CI confirmados

- Moku código/testes: `bc65edc84dd08e4b42d3ba145361f196e9b30419`. Desktop Validation `52087310001` success; Windows Rust Validation `52087309996` success.
- Tsunagu código funcional mais recente neste ciclo: `ac5a3a8a8c9eb31390e2fc48caeaf50d73152298`; HEAD documental da branch: `8ce16a4910572af44b7587af9954ca32327d03c6`. CI de PR `52084796981` success com backend build/vet/test, sandbox/Gradle e cross-compile. Push `52084793308` continuava in_progress na instalação do ambiente Nix; nessa execução o backend ainda não chegou a build/vet/test. A aprovação da PR é para o SHA exato e foi aceita pelo gate do instalador.
- O antigo Windows Test Installer `52085559265` foi iniciado com Moku SHA `9d011d0822ea6dc3923aa1b64746648e80c9f698`, antes da correção `packageName`. Não usar esse artefato/build para validar a nova correção. A nova compilação deve fixar Moku e Tsunagu nos SHAs atuais, aguardar os gates exatos e verificar Setup, sidecar SHA-256, manifesto e conteúdo isolado do artefato.

### Último problema corrigido

- `src/lib/core/chapterSourceSelection.ts` comparava `variant.pkgName` com `MediaSource.packageName`, mas o catálogo de extensões fornece `Extension.packageName`. A inferência de idioma para uma linha de biblioteca antiga sem SourceID falhava por não achar a mesma extensão/pacote. O helper agora deriva seu tipo de `Pick<Extension, "id" | "lang" | "packageName">`; os testes usam `packageName`. Commits `a2c83bbfa619f5ed0cc5b37a59543ea33453c2f6` e `bc65edc84dd08e4b42d3ba145361f196e9b30419`. CI Desktop e Rust do SHA final passou.
- Ainda é necessária a validação manual depois do novo Setup: abrir Manga Ball PT-BR e X Comic PT-BR e confirmar título/numeração de capítulo e a imagem da página real, não só cabeçalho/labels. Em caso de divergência, coletar o ID de variante usado, fonte/idioma da linha `MediaSource`, capítulo e `source_id` e log do backend na mesma execução.

### Estado das frentes solicitadas

- Home: rollback seletivo no commit `5e617a87eade6fd537c24a1ea21dbad67b77d7bf`; ambiência, dez destaques e descrições preservados. Sem aceite manual do Home 500; causa raiz ainda precisa do erro/Backend Log sincronizado.
- Capas da Biblioteca: pré-carga assíncrona durável e limitada no Tsunagu, com fila, dois workers e lotes de 128; eventos de nova inclusão, capa override/refetch, metadata e mudanças de fonte ligados à fila para obras salvas. Runtime Windows ainda não validado. O objetivo é cache de capas de obras; não confundir isso com download antecipado de todas as páginas dos capítulos.
- Variantes: caminho de SourceID auditado de `SeriesDetail.svelte` a `query.Chapters`, registro de capítulo, `titles.Try` e sandbox; a inferência legada foi corrigida e a CI passou, mas falta teste manual das duas fontes portuguesas.
- Biblioteca/scroll e leitor: manter os gates já documentados. Não reabrir recursos aprovados/descartados sem regressão reproduzível.

### Próxima atividade operacional

1. Iniciar nova execução Windows Test Installer na branch depois das validações acima; confirmar que ela usa Moku SHA que contém a correção `packageName` e Tsunagu SHA `8ce16a4910572af44b7587af9954ca32327d03c6` (ou um SHA posterior com CI exata aprovada).
2. Após artefato final e manifesto/checksum aprovados, testar no perfil Moku Test isolado: Home/HTTP 500; capas de cold start e scroll, adicionar obra, trocar/refazer capa; Manga Ball PT-BR e X Comic PT-BR até a imagem da página.
3. Na mesma janela da reprodução, guardar Performance JSON e Backend Log (`Copy performance diagnostics` e `Copy all`) para correlar falhas de capa, SourceID, capítulos e páginas.
4. Não tocar nos dados originais do Suwayomi, perfil normal, nem fazer merge de PR/branch.



## Estado operacional da nova compilação Moku Test (27/12/2026)

- Moku branch HEAD de workflow: `82d48a92e41164b163eb05a99cf08b073b9878c2`. Este commit altera somente o comentário de gatilho em `.github/workflows/windows-test-build.yml` para iniciar um rebuild explícito; não altera a aplicação. Código/testes da correção `packageName`: commit `a2c83bbfa619f5ed0cc5b37a59543ea33453c2f6` e commit de testes `bc65edc84dd08e4b42d3ba145361f196e9b30419`.
- Validação Moku Desktop run `52087683839` success e Windows Rust run `52087683801` success, ambos no SHA exato `82d48a92e41164b163eb05a99cf08b073b9878c2`.
- Windows Test Installer run `52087683885` está em execução no SHA Moku `82d48a92e41164b163eb05a99cf08b073b9878c2`. Já passou pelos gates Desktop/Rust e resolveu/pinou o Tsunagu `fe20ffe893300af5d7326034ddf92e2231d4de7c`; na última consulta aguardava a conclusão da CI desse SHA. Ainda não há Setup/artefato aprovado nesta execução.
- Tsunagu branch SHA fixado pela execução acima: `fe20ffe893300af5d7326034ddf92e2231d4de7c`; código funcional de pré-carga/variantes consolidado em `ac5a3a8a8c9eb31390e2fc48caeaf50d73152298`. CI push `52087638515`: sandbox/Gradle success, backend build/vet/test success, cross-compile em andamento. CI PR `52087644971`: backend build/vet/test e sandbox/Gradle em andamento na última consulta. Não marcar o SHA documental `fe20ffe` como totalmente aprovado até ao menos uma execução exata terminar success.
- O antigo Installer run `52085559265` terminou success, mas está fixado no Moku `9d011d0822ea6dc3923aa1b64746648e80c9f698`, anterior à correção `packageName`; não usar como evidência nem como build para testar a correção.
- Após CI Tsunagu exata, acompanhar a execução `52087683885`: compilação backend Windows, sandbox JAR/runtime Java, Tauri build, manifesto, SHA-256 sidecar, verificação do conteúdo isolado e upload do artefato. Só então considerar o Setup disponível para teste.
- Gate manual continua pendente: no Moku Test isolado verificar Home/HTTP 500, capas persistentes (cold start, rolagem, obra nova e troca/refetch) e capítulos + páginas reais PT-BR de Manga Ball e X Comic. Não confundir labels da interface com conteúdo vindo da variante correta; se falhar, coletar Performance diagnostics e Backend Log na mesma janela. Não tocar nos dados originais do Suwayomi.


## Current operational handoff — cover event coverage and latest CI (27/12/2026)

- Tsunagu code HEAD at this handoff: `d8e86f50565a6db494433f0578611a05d86ed716` on `work/windows-desktop`. The latest code includes the Moku Sync callback, saved-cover invalidation for source membership/order operations, and a regression test that reorders two real source rows and asserts that `cover_local_path` is cleared before the queue callback.
- Exact CI gate: PR run `52091811067` for `d8e86f5`; at handoff it was queued with no jobs yet. Push duplicate `52091806061` is cancelled by the shared branch concurrency group. Older runs for `81fd743` passed, but that SHA does not include the final remote-sync invalidation/test. Wait for a successful workflow on the current exact SHA (or later docs-only SHA) before building.
- Code coverage in the current branch: startup preload (2 workers, batches of 128); GraphQL add/update/cover override/refetch/metadata/source changes; split and merge; Mihon and portable backup import; tracker-stub promotion; Moku Sync remote Library add, pending Library projection, TitleSource and TitleOrder. Sync source changes invalidate the prior local cover path, and the callback runs only after the transaction commits.
- CI concurrency was added so push/PR runs for the same branch share one group and superseded revisions are cancelled. Older runs started before this rule may still finish; do not treat them as evidence for the latest code.
- Moku branch HEAD at handoff: `7de7b71e5558c5b7fcfe4890c04b40d7230c39dd`; the Moku language fix is included in `82d48a92e41164b163eb05a99cf08b073b9878c2`, and Moku Desktop/Rust validation passed on that exact SHA.
- Older installer run `52087683885` completed and uploaded artifact `17968496223` (`Moku-Test-Windows-x64-82d48a92e41164b163eb05a99cf08b073b9878c2`, 124,787,844 bytes). It pins the older Tsunagu SHA `fe20ffe893300af5d7326034ddf92e2231d4de7c`; do not use it as the current build for cover testing.
- Next: wait for the exact latest Tsunagu CI; after documenting the passing SHA, update Moku's Windows Test Installer trigger so it resolves and pins the latest Tsunagu branch revision, waits for that exact CI, builds, and verifies manifest plus SHA-256. Use only the newly generated artifact.
- Manual acceptance remains mandatory in an isolated Moku Test profile: verify Home/HTTP 500 with same-session Performance JSON + Backend Log; cold-start and scroll cover cache hits/local files; add work, override/refetch, portable and Mihon backup import, split/merge, remote-device library/source-order changes; then validate Manga Ball PT-BR and X Comic PT-BR actual chapter names/order and actual page images. Do not touch the original Suwayomi data or merge/force-push anything.

## Operational handoff — latest source-aware cover implementation (27/12/2026)

- Tsunagu code revision: `2fc12d43252661bafaa1d416751022a562f30276` on `work/windows-desktop`.
- Current code covers local and remote source lifecycle. The graph helper `refreshLibraryCover` invalidates persisted local path and removes stale bytes before enqueueing; local active source changes, reorder, active-source removal, split on both titles, merge, and source migration use it. Moku Sync uses `applyAndCollectLibraryChanges` inside the transaction from `Apply`, `Serve`, and `syncWith`, then invokes the warmer after commit; remote source/order changes invalidate the previous local path first.
- Exact CI: PR run `52098312116` for SHA `2fc12d4` is pending; push duplicate `52098308385` is cancelled by the shared branch concurrency group. Previous run `52097594627` for `6a04199` had passed the main sandbox/backend test steps but remained in post-job cache cleanup. Do not claim current revision success until its exact workflow completes successfully.
- Prior Moku Test Installer `52092416512` failed on Tsunagu SHA `1a69268` before the current source-aware changes; do not use it. The Moku Desktop run `52092416609` and Windows Rust run `52092416610` passed on `76cfee8`.
- After the exact CI passes, the next Setup must resolve the latest `work/windows-desktop` Tsunagu branch and wait for CI on that exact SHA, then verify Windows backend, sandbox JAR/runtime, Tauri build, Setup contents, manifest and SHA-256 before exposing the artifact.
- `PROJECT_CONTEXT.md` and `CURRENT_HANDOFF.md` must remain byte-identical across Moku and Tsunagu. Manual acceptance remains isolated to Moku Test: Home/500 with same-session diagnostics; cold-start/scroll cover cache hit plus file presence; source add/activate/reorder/remove, split/merge/migration, both backup imports, tracker promotion, remote sync, manual override/refetch; then Manga Ball PT-BR and X Comic PT-BR actual chapter order and page images. Never modify the user's original Suwayomi data, main branches, or original repositories.

## Retomada — idioma legacy, navegação da Biblioteca e inventário por sourceId (27/12/2026)

### Correções Moku commitadas

- **Idioma legacy:** ficha e prévia preservam o idioma registrado na fonte salva; a preferência global não troca silenciosamente uma obra EN/ALL por PT-BR quando a linha antiga não tem SourceID. O idioma da rota é fallback apenas quando o idioma salvo é desconhecido. Commits funcionais Moku `ff2bee7c29e62fef4df981340b70b77e4437ac22` e `951891b96e40dc53cdf4006c5b49099b508c15bf`.
- **Retorno à Biblioteca da extensão:** o destino antes existia apenas no estado local `libraryTarget`, perdido quando a tela era desmontada para abrir uma obra. A tela agora persiste a seleção em `/extensions?library=<id>` e reconstrói a biblioteca ao voltar. Biblioteca local, fontes removidas e retorno de migração continuam cobertos. Commits Moku `599eca5f650f705481279014c8bbd90fdd1bc330` e `66450905014f22affb3ee90140ae6e8ec67051c4`.
- **Identidade dos capítulos:** Tsunagu já expunha `Chapter.sourceId` no schema estendido `backend/internal/api/graph/sources.graphqls` e o resolver já mapeava `chapters.source_id`. O cliente Moku não solicitava o campo. Agora as consultas `chapters` e `syncChapters` o pedem; o adaptador memoriza a capacidade por servidor e recua para a consulta antiga quando um servidor remoto antigo rejeita o campo. A identidade foi propagada ao modelo de capítulo.
- **ALL e lacunas:** a análise de lacunas e os marcadores do leitor são calculados por identidade da linha `MediaSource`, sem combinar sequências EN/PT-BR/ALL. A interface apresenta cada sequência separadamente no modo ALL. Em Tsunagu antigo sem `sourceId`, o agrupamento recua para idioma. Commit funcional final Moku `7432abc579bc79b87d08a7501d98db364af5ffff`.

### Validação automatizada exata

- Moku Desktop Validation `52167475669` — **success**: diagnósticos Svelte/TypeScript, verificação de traduções, testes unitários e build de produção.
- Windows Rust Validation `52167475661` — **success**: testes da biblioteca Tauri no runner Windows.
- A correção de navegação também passou em Desktop/Rust nos runs `52163888034` e `52163888094`. A correção de idioma legacy passou nos runs `52163031936` e `52163031890`.
- Tsunagu não recebeu alteração funcional neste bloco: a exposição de `Chapter.sourceId` já existia na branch `work/windows-desktop`. Referência de código consultada: `fcd790ccd01a4b3ffdaee44aa688ba0678fba90b`; CI `52098799796` — **success**.

### Limites e próximo teste

- Nenhum Setup novo foi gerado neste bloco. O Moku Test instalado anteriormente não contém os commits `7432abc`, `6645090` ou `951891b`.
- Falta validar em runtime no perfil Moku Test isolado: regressão EN/PT-BR/ALL, contagens e marcadores por fonte, retorno à biblioteca da extensão e conteúdo real das páginas de Manga Ball PT-BR e X Comic PT-BR. O idioma exibido no cabeçalho não prova que capítulos e imagens vieram da fonte correta.
- Home HTTP 500, tipografia, latência primária da Biblioteca e aceite visual do scroll/leitor continuam gates independentes. Estas alterações não os declaram corrigidos. Preservar instalação normal e dados originais do Suwayomi; não alterar `main`, upstreams ou a PR draft do Tsunagu.


## Correções concretas após a reprovação funcional do Moku Test — 27/12/2026

- **Moku — SHA `13e3ecc6911f6945f8be92c47ef39eccaddd55c6`:** a ficha da obra passa a apresentar título, descrição, status, autor e artista vindos da `MediaSource` exata escolhida para a rota, sem substituir o ID ou os campos de biblioteca/capa do título compartilhado. A consulta GraphQL agora solicita esses campos. Foram adicionados testes para variante PT-BR e fallback quando a fonte não informa metadados.
- **Moku — medições de layout:** `LibraryGrid`, `ActivityHeatmap` e `HeroStage` não atualizam mais estado reativo diretamente durante a entrega do `ResizeObserver`; as medições foram agrupadas no próximo frame e limpas no teardown. Isto ataca um ciclo de layout consistente com o aviso observado e com a lentidão do scroll, mas ainda não comprova que todo o congelamento foi eliminado.
- **Moku — diagnóstico da Home:** erros SvelteKit agora mantêm origem e caminho seguros da URL, removendo query, fragmento, credenciais e segmentos sensíveis; causas aninhadas de `Error` também são registradas de forma limitada. **A causa raiz da tela Home preta/erro 500 ainda não foi identificada**; a instrumentação foi melhorada para deixar a próxima ocorrência investigável.
- **Moku — CI exata do SHA `13e3ecc6911f6945f8be92c47ef39eccaddd55c6`:** Desktop Validation `52179807326` e Windows Rust Validation `52179807364` concluíram **success**. Isso cobre verificações Svelte/TypeScript, i18n, testes unitários, build de produção e testes Rust no Windows; não é aceite manual de runtime.
- **Tsunagu — SQL de variantes:** `GetMediaByExtensionID` não pode mais tomar uma linha legacy sem `legacy_source_id` como se ela pertencesse a qualquer idioma do mesmo pacote. A exceção legacy agora só vale quando o `source_id` da extensão corresponde à variante base/preferida; linhas com identidade explícita continuam sendo resolvidas por sua própria variante. O SQL gerado foi alinhado e `TestGetMediaByExtensionIDKeepsLegacyRowsOnPreferredVariant` cobre EN base, PT-BR sem associação própria e PT-BR com associação explícita no mesmo título.
- **Tsunagu — pré-carga inicial de capas:** o início do servidor agora espera a varredura inicial da Biblioteca e uma tentativa de pré-carga para cada título encontrado antes de abrir o listener HTTP. São usados até quatro workers; o limite é 120 segundos. O log `cover_warmup_startup` registra quantidade enfileirada, sucesso, falha e pendências. Falhas permanentes dos servidores de imagem não são disfarçadas: contam como tentativa concluída e continuam recuperáveis sob demanda. Se o limite de 120 segundos for atingido, o servidor inicia e registra explicitamente que a pré-carga ficou incompleta.
- **Tsunagu — validação exata:** workflow `52180130381`, SHA `fb253cd3278c48a15b539158f4beba7eebf78351`, estava em execução no momento deste registro; não atribuir sucesso até o backend, sandbox e cross-compile encerrarem.
- **Desempenho da Biblioteca continua em aberto:** no log real recebido, a hidratação SQL dos 453 títulos levou aproximadamente 5,5 s e o loader `LatestChapterByMedia` aproximadamente 10,1 s. Benchmarks sintéticos anteriores foram rápidos, mas não reproduzem o banco, disco e concorrência da execução real; nenhuma melhoria de velocidade foi declarada.
- **Nenhum Setup novo foi gerado.** O Setup anterior foi reprovado no teste funcional e não deve ser reinstalado para repetir os mesmos testes. Não pedir novos testes manuais amplos enquanto as correções e suas validações internas não estiverem fechadas. Não alterar perfil normal, banco original do Suwayomi, `main` ou upstreams. O trabalho permanece exclusivamente em correção e estabilização, sem expansão de funcionalidades.


## Correções adicionais após a auditoria da execução real — 27/12/2026

- **Moku — biblioteca e ordenação:** o campo GraphQL `latestChapter` não é mais pedido em cada item por padrão. O Moku só o solicita quando alguma aba está ordenada por `latestUploaded`; ativar essa ordenação força a atualização dos dados. Isso evita executar o loader `LatestChapterByMedia` para as 453 obras durante uma carga A–Z, que no relatório real havia consumido aproximadamente 10,1 s. Testes novos verificam a seleção dos campos. O comportamento real e o ganho de tempo ainda não foram medidos no perfil do usuário.
- **Moku — virtualização do scroll:** o `ResizeObserver` da Biblioteca deixou de observar o elemento raiz cuja altura muda conforme o virtualizador monta/desmonta linhas. A medição permanece agendada em RAF e observa o viewport estável e referências de geometria. Desktop Validation e Windows Rust Validation passaram no SHA `65d7c53e614ac5c32db005d37463e9fd491e6000` (runs `52184107212` e `52184107244`). Isto é validação automatizada; o congelamento visual ainda não foi aceite em runtime.
- **Moku — erro da Home:** o diagnóstico de `window.error` também registra arquivo, linha e coluna, preservando host/caminho seguro e eliminando query strings, fragmentos e tokens. Teste de regressão cobre a remoção de credenciais. A causa raiz da tela preta/erro da Home continua aberta; esta alteração aumenta a evidência disponível na próxima execução, não declara a Home corrigida.
- **Tsunagu — paginação da Biblioteca:** `Syncer.QueryLibrary` agora busca os registros completos da página e o total numa única instrução SQLite com `COUNT(*) OVER()`, eliminando o caminho normal anterior de contagem + consulta de IDs + hidratação dos registros. Páginas sem linhas mantêm a contagem total através de uma consulta de fallback. O log passa a identificar `strategy=single_page_query`; teste valida todos os campos da linha e paginação fora do limite. Objetivo: remover a segunda leitura que no relatório real levou cerca de 5,5 s para hidratar 453 itens. Ainda não há medição pós-correção no banco/disco real.
- **Tsunagu — metadados por variante:** novo teste confirma que EN e PT-BR usam a mesma linha de obra, mas mantêm título, sinopse, status, autor e artista próprios em suas linhas `MediaSource`. O cabeçalho da rota selecionada no Moku já usa esses metadados específicos.
- **Tsunagu — rastreio de idioma e capítulos:** logs agregados agora registram o mapa de `sourceId:lang` que a extensão anunciou, a variante selecionada na resolução da obra e a linha `MediaSource` usada para listar capítulos. Esses registros não incluem título nem ID externo da obra; servirão para distinguir uma variante anunciada incorretamente pela extensão de uma rota selecionada incorretamente pelo cliente.
- **Validação:** Moku SHA `65d7c53e614ac5c32db005d37463e9fd491e6000` — Desktop `52184107212` e Windows Rust `52184107244`, ambos **success**. Tsunagu SHA atual `0e881d33395fe03ba66250121f453d165dc7f740` — validação PR `52184443169` estava **pending** no momento do registro; a execução anterior no SHA `fc5d77a325c8074d818e01629197913d97a7e6fa` concluiu build/vet/test do backend com success, mas o cross-compile foi cancelado quando entrou uma revisão mais nova. Não transferir esse sucesso para o SHA atual.
- **Sem Setup e sem aceite manual:** nenhum instalador foi gerado. Home 500, travamento visual do scroll, tempo real da Biblioteca, disponibilidade de capas nas origens externas e páginas PT-BR efetivamente entregues continuam gates de runtime distintos. Não solicitar outra bateria ampla de testes ao usuário enquanto a validação exata e as correções internas não estiverem fechadas. Nenhuma funcionalidade nova foi adicionada.


## Estabilização integrada: Home, Biblioteca, variantes e pré-carga — 27/12/2026

- **Home — contenção de erros de renderização:** Moku agora envolve a Home inteira e os painéis HeroStage, ActivityFeed, ActivityHeatmap e StatsGrid em `svelte:boundary`. Uma falha de um painel mostra fallback local com ação de tentar novamente, sem substituir os restantes painéis. A rota Home também tem fallback geral. Os erros são encaminhados por `moku:component-boundary-error` para o diagnóstico existente com identificador do componente (`Home.HeroStage`, `Home.ActivityHeatmap`, etc.); a sanitização continua removendo query strings, fragmentos e tokens. Os fallbacks usam chaves i18n, cobertas pelo verificador.
- **Home — limite da correção:** a causa original da tela preta não foi reproduzida/identificada de forma conclusiva. Os boundaries protegem contra falhas de renderização e tornam a próxima ocorrência localizável; não constituem aceite manual nem provam que todos os erros assíncronos possíveis estejam cobertos.
- **Moku — validação exata:** SHA `6cc4901c58fb59c04b0c1aa4d35582ad6debdc17`. Desktop Validation `52186353718` — **success** (Svelte/TypeScript, verificação de traduções, testes unitários e build de produção). Windows Rust Validation `52186353730` — **success** (testes da biblioteca Tauri no runner Windows). Esse SHA também aumenta `READY_TIMEOUT_SECS` para 240 segundos para acomodar a pré-carga inicial do backend com margem de health check.
- **Tsunagu — validação exata:** SHA `3763a34133c0d8b6c347a61932b9a30da262c8a1`. CI `52186353501` — **success** no backend (`go build`, `go vet`, `go test`, cross-compile Windows amd64/arm64, macOS amd64/arm64 e Linux amd64/arm64) e no sandbox (`gradle test`). Esta é a validação automatizada do código atual; não equivale à aceitação visual no perfil real Moku Test.
- **Pré-carga de capas — janela final:** Tsunagu espera até 180 segundos pela varredura inicial e pelas tentativas de pré-carga dos títulos salvos; usa quatro workers e timeout por título de 45 segundos. A aplicação Windows aguarda até 240 segundos pelo READY, deixando 60 segundos para o listener/health check e hand-off. O log agregado `cover_warmup_startup` informa enfileiradas, guardadas, falhadas e pendentes. O servidor só inicia após a fila inicial drenar ou após o limite de 180 segundos; falhas de origens (403, DNS, 404, timeout) são registradas como falhas, não contadas como imagens guardadas. Ainda não existe medição de runtime no perfil Moku Test confirmando os arquivos de todas as capas antes da Biblioteca.
- **Rota de capa — identidade da extensão:** o fallback de imagem via sandbox usa o ID local exato da extensão, em vez do nome de pacote que pode ser ambíguo entre repositórios. Isso evita buscar imagem usando uma identidade de extensão diferente daquela associada ao título.
- **Biblioteca — desempenho:** Moku só solicita `latestChapter` quando alguma aba está ordenada por último capítulo enviado; a ordenação A–Z não deve mais disparar o loader de ~10,1 s observado nos logs anteriores. Tsunagu agora obtém a página completa e a contagem em uma consulta SQLite com `COUNT(*) OVER()`, evitando a consulta separada de hidratação que tinha custado ~5,5 s. Ambas as mudanças passaram nas suas validações automatizadas, mas ainda falta medir tempos pós-correção no banco/disco reais.
- **Variantes — identidade e metadados:** a consulta SQL legacy de `GetMediaByExtensionID` não permite que uma variante secundária reutilize sem critério uma linha legacy sem `legacy_source_id`; só a variante base/preferida pode usar esse fallback. Testes cobrem EN/PT-BR no mesmo título. O Moku aplica título, sinopse, status, autor e artista da `MediaSource` selecionada ao cabeçalho. Logs agregados no Tsunagu mostram o mapa `sourceId:lang` anunciado pela extensão, a variante resolvida e a linha de fonte que entregou os capítulos, sem registrar títulos/IDs externos.
- **Scroll:** LibraryGrid observa o viewport estável, não o root dinâmico da grade virtualizada; as leituras e atualizações de layout são agrupadas em RAF. ActivityHeatmap e HeroStage também adiam mutações de layout para o próximo frame. O Svelte/TypeScript e os testes passaram, mas o congelamento visual ainda não foi aceito no Windows Moku Test.
- **Estado operacional:** os dois documentos compartilhados continuam byte-idênticos nos dois forks. Nenhum Setup foi gerado. Continuam pendentes de aceite em runtime: ausência de tela preta na Home, scroll fluido, latência real da Biblioteca, arquivos de capas no cache antes da Biblioteca e conteúdo realmente PT-BR nos capítulos/imagens de Manga Ball PT-BR e X Comic PT-BR. Não solicitar nova bateria ampla de testes ao usuário nem tratar CI como aceite manual. Nenhuma funcionalidade nova foi adicionada.


## Handoff operacional — candidato integrado Moku Test (27/12/2026)

### SHAs e CI

- Moku branch `work/windows-desktop`: `ea07142fe1fd862590a720653246a7a1ca51a6ff`. Commit somente de workflow/comentário; código da aplicação permanece no pai `83e46a48e70ebea4596b8d207d963cd3b945c56a` (último commit de código de aplicação considerado aqui: `6cc4901c58fb59c04b0c1aa4d35582ad6debdc17`).
- Moku Desktop Validation `52188890767`: **success** no SHA exato; diagnósticos Svelte/TypeScript, i18n, testes unitários e build estático passaram.
- Moku Windows Rust Validation `52188890757`: **success** no SHA exato; testes unitários Rust passaram no runner Windows.
- Tsunagu branch `work/windows-desktop`: `30a32fa45de81493511f796ca5c29ad967436efe`. CI PR `52187591786`: **success** no SHA exato; backend build/vet/test, cross-compile e sandbox Gradle passaram. A PR #1 continua draft/open e não foi integrada.
- Links das validações: https://github.com/mYagoSec/Moku/actions/runs/52188890767 ; https://github.com/mYagoSec/Moku/actions/runs/52188890757 ; https://github.com/mYagoSec/Tsunagu/actions/runs/52187591786 .

### Instalador Windows Test

- Execução `52188890773`: criada na branch Moku `work/windows-desktop`, SHA `ea07142fe1fd862590a720653246a7a1ca51a6ff`.
- Os gates Moku exatos passaram; o workflow resolveu o Tsunagu e confirmou a CI do SHA `30a32fa45de81493511f796ca5c29ad967436efe`; ambos os checkouts exatos concluíram.
- Na última consulta (27/12/2026, 23:36:54 UTC), a execução ainda estava **in_progress**, na etapa `Install Go`. A consulta de artefatos retornou lista vazia. Portanto, **não há Setup novo disponível ou validado neste handoff**.
- Próxima ação operacional: consultar a execução `52188890773` e acompanhar, na ordem, backend Go Windows, sandbox JAR, runtime Java reduzido, validação dos componentes, build Tauri, verificação do Setup/manifesto/SHA-256 e upload. Em caso de falha, ler o log da etapa e corrigir somente a causa comprovada; não usar o artefato antigo `52169821346` para estes testes.
- Workflow usado: `.github/workflows/windows-test-build.yml`; a única alteração desta rodada foi a linha de comentário que habilita o rebuild explícito. O gate de CI dos dois SHAs e a verificação do conteúdo do artefato foram preservados.

### Próxima validação funcional após o artefato

Usar somente o Setup produzido por `52188890773` e somente o perfil Moku Test isolado. Fazer a validação focalizada: Home/HTTP 500 e, se falhar, Performance JSON + Backend Log na mesma sessão; log `cover_warmup_startup` e existência física das capas no cache antes do scroll; comportamento da Biblioteca fria/quente e do scroll; títulos/ordem dos capítulos e imagens reais das páginas de Manga Ball PT-BR e X Comic PT-BR confirmando a rota `extensionId@SourceID`; seek e Chapter Picker no leitor. Falhas de origem 403/DNS/404/timeout devem permanecer identificadas como falhas, não como cache concluído.

Não solicitar bateria ampla enquanto o artefato não estiver pronto. Não modificar perfil normal, dados originais do Suwayomi, upstreams, `main` nem fazer merge/force-push. CI e build não equivalem a aceite do usuário.


## Atualização do build integrado — status mais recente (27/12/2026)

- A execução Windows Test Installer `52188890773` continua **in_progress**.
- Concluídos com sucesso: checkout dos SHAs exatos Moku/Tsunagu; gates Moku Desktop e Windows Rust; CI exata do Tsunagu; instalação de Go, Rust, pnpm, Node.js, dependências frontend, Java 21 e Gradle 9; compilação do backend Tsunagu para Windows.
- Etapa ativa na última consulta: **Build sandbox JAR from the same Tsunagu revision**. Ainda não iniciou a criação do runtime Java reduzido, validação dos componentes staged, build Tauri, verificação do Setup/manifesto/SHA-256 ou upload.
- A lista de artefatos ainda está vazia. Não disponibilizar nem testar qualquer Setup até que a execução termine em `success` e as verificações finais estejam completas.
- A execução já fixou Moku `ea07142fe1fd862590a720653246a7a1ca51a6ff` e Tsunagu `30a32fa45de81493511f796ca5c29ad967436efe`. Os commits documentais posteriores nas branches não mudam esses checkouts.


## Entrega concluída — Moku Test 0.16.0 Windows x64 (27/12/2026)

### Artefato e verificação independente

- Workflow: Windows Test Installer #52188890773 — **success**, todos os passos.
- Moku revision pinada: ea07142fe1fd862590a720653246a7a1ca51a6ff; Tsunagu revision pinada: 30a32fa45de81493511f796ca5c29ad967436efe.
- Artifact ID: 18007263566; ZIP: Moku-Test-Windows-x64-ea07142fe1fd862590a720653246a7a1ca51a6ff; 124.793.257 bytes; expira em 10/01/2027.
- Installer: Moku-Test_0.16.0_x64-setup.exe; 125.056.576 bytes.
- SHA-256 do instalador: 6012e72be5bacc38d83bdc7683e397a1ec23fcacc936bd9d327bb89cae2d0a75 — recalculado após extração e igual ao BUILD-MANIFEST.txt e ao sidecar .sha256.
- SHA-256 do ZIP: b7a3f158e95a4b2472746a7966dc42f436e7e25b09eba3fefbbb0b852ba34a18. ZIP passou no teste de integridade; arquivo contém exatamente Setup, manifesto e sidecar, sem extras. O comando file reconheceu o Setup como PE Windows GUI / NSIS. Não foi executado no Windows nesta etapa.
- Download do artefato: https://github.com/mYagoSec/Moku/actions/runs/52188890773 . Build Manifest registra os runs Moku Desktop 52188890767, Rust 52188890757 e Tsunagu CI 52187591786, todos success nos SHAs fixados.

### Próximo passo obrigatório — aceite manual focalizado

Instalar somente no perfil isolado Moku Test e conferir o comportamento real. Priorizar:
1. Inicialização READY e Home; se houver HTTP 500/tela preta, guardar Performance JSON e Backend Log da mesma sessão.
2. Log cover_warmup_startup, arquivos efetivos no cache de capas antes do scroll e recuperação quando a origem falhar.
3. Biblioteca fria/quente, ordenação A–Z versus latestUploaded e scroll longo, guardando diagnósticos sincronizados para comparar o ganho real.
4. Manga Ball PT-BR e X Comic PT-BR: idioma efetivo da linha MediaSource, extensionId@SourceID, capítulos/ordem e imagens reais das páginas.


Não interpretar a criação do Setup ou CI verde como aceite manual. Falhas 403/DNS/404/timeout de servidores de imagem permanecem falhas reais, não "cache aquecido". Não testar por cima do perfil normal, não alterar o banco/dados originais do Suwayomi, não fazer merge e não publicar release.

### CI documental posterior

- Moku branch HEAD af5546e3c79c37f0547183acc0c4f57c988f53aa: Desktop 52189394769 e Windows Rust 52189394768 — **success**.
- Tsunagu branch HEAD 0149e148aca6ae04a28fed2648dc3bb2128a0ca8: PR CI 52189394384 ainda estava em andamento na última consulta; push duplicado cancelado pela regra de concorrência. A CI aprovada que alimentou o instalador é a PR 52187591786 para o SHA 30a32fa...


## Handoff operacional — candidato integrado Moku Test 0.16.0 (28/12/2026)

- **Workflow Windows Test Installer:** `52204509323` terminou **success** em todos os passos.
- **Moku fixado:** `d42e405d1bdd4695bde9b11b6cb15256d16ea286`; Desktop CI `52204509235` e Windows Rust CI `52204509222`, ambos **success** nesse SHA.
- **Tsunagu fixado:** `f999e0794b718ef658f280c821ab802b1fc1583b`; PR CI `52200775978` **success** no mesmo SHA, evento `pull_request`.
- **Artefato Actions:** ID `18013842875`, nome `Moku-Test-Windows-x64-d42e405d1bdd4695bde9b11b6cb15256d16ea286`, 124.805.401 bytes; expira em 11/01/2027.
- **Conteúdo ZIP verificado:** exatamente `Moku-Test_0.16.0_x64-setup.exe` (125.068.724 bytes), `BUILD-MANIFEST.txt` (619 bytes) e sidecar `.sha256` (98 bytes). ZIP íntegro; nenhum arquivo ou diretório extra.
- **SHA-256 Setup:** `ec961b8b74b524859d75c6ac6d2d410d4086dee5892b5ba47eed1fae3d9b6349`; recalculado após extração e igual ao manifesto e ao sidecar.
- **SHA-256 ZIP:** `9dec7d6ba1fc87559a3e6cf2e0fb99484b15cd9e01135a1e070502e496a83225`. O executável foi reconhecido como PE Windows GUI / NSIS. Isto confirma o pacote, não execução ou instalação no Windows.
- O manifesto fixa os mesmos SHAs de Moku/Tsunagu acima e aponta os runs exatos. Nenhum dado do perfil normal ou do Suwayomi foi acessado ou modificado nesta build.
- **Aceite manual ainda pendente:** Home/READY; cobertura física e métricas do cache de capas; tempos reais de Biblioteca/scroll; conteúdo efetivamente PT-BR nas duas fontes. Seek e Chapter Picker não são pendências.
- A documentação compartilhada deve continuar byte a byte idêntica nos dois forks. A PR Tsunagu #1 permanece draft/open e não pode ser mesclada.


## Instrumentação de escala nativa para diagnóstico de layout — 28/12/2026

- O problema de interpretação anterior foi corrigido: o ambiente de teste é monitor QHD com escala do Windows em **125%**. Escala do Windows, `uiZoom` do Moku e `devicePixelRatio` são medidas distintas; não inferir uma a partir da outra.
- O comando Tauri `get_platform_ui_scale` já existia em `src-tauri/src/commands/system.rs` e já estava registrado no handler, mas o logger `src/hooks.client.ts` não o incluía nos eventos WebView/Home.
- Novo commit Moku `eab0243603a816893db515044d75482d6d090f10`: `src/lib/core/displayDiagnostics.ts` formata `platformScaleFactor`, DPR, `uiZoom`, dimensões de screen, window, document e `visualViewport`, além de uma estimativa física identificada como estimativa. `hooks.client.ts` adiciona esse contexto ao `report_client_error` para erros WebView/boundary sem enviar URLs, títulos ou IDs.
- O coletor da Biblioteca em `src/lib/core/performance/libraryScrollDiagnostics.ts` acrescenta `platformScaleFactor` sem confundir o valor com DPR/zoom e passa schemaVersion 2 → 3. `LibraryGrid.svelte` lê o fator nativo uma vez ao montar e inclui-o na sessão de scroll. Valor desconhecido permanece `null`, nunca é preenchido como 100% por suposição.
- Testes adicionados para escala 1,25 (125%), DPR 1, `uiZoom` 1,25, estimativa física QHD 2560×1440, valores indisponíveis e valores não finitos.
- CI exata do commit `eab0243603a816893db515044d75482d6d090f10` ainda está em andamento no momento desta atualização: Desktop run `52208842198` queued; Windows Rust run `52208842197` in_progress. Não considerar validado até ambos terminarem.
- Nenhum Setup novo foi produzido ainda para esta instrumentação. O Setup já verificado `d42e405` permanece o último artefato, mas não contém os novos campos. Não pedir ao usuário para testar a captura de escala até gerar o candidato com CI exata aprovada.


## Handoff operacional — Moku Test 0.16.0 com diagnóstico DPI/125% (28/12/2026)

### Candidato e CI exata
- **Windows Test Installer:** run `52209406006` (run number 181) — **success** em todos os passos, incluindo backend, sandbox, runtime Java, build Tauri, verificação do Setup/manifesto, inspeção do ZIP e upload.
- **Moku commit fixado:** `bd2415e939e3d2d79940b1c1403158f703f13607`. Código funcional de diagnóstico: `eab0243603a816893db515044d75482d6d090f10`. Desktop Validation `52209405588` e Windows Rust Validation `52209405626` — ambos **success** no SHA exato do build.
- **Tsunagu commit fixado:** `1221c4ecd3419a9b5e22b29a2fa5c9a6e38f891d`. PR CI `52209012253` — **success** no mesmo SHA, com backend build/vet/test, cross-compile Windows/macOS/Linux amd64/arm64 e sandbox Gradle. A PR #1 continua aberta como draft, sem merge.

### Artefato verificado
- Artifact Actions ID: `18015939168`; nome `Moku-Test-Windows-x64-bd2415e939e3d2d79940b1c1403158f703f13607`; **124.812.997 bytes**; expira em **11/01/2027 às 02:45 UTC**.
- ZIP contém exatamente três arquivos: `Moku-Test_0.16.0_x64-setup.exe` (**125.076.318 bytes**), `BUILD-MANIFEST.txt` (**619 bytes**) e sidecar `Moku-Test_0.16.0_x64-setup.exe.sha256` (**98 bytes**). Teste de integridade do ZIP passou; nenhum extra ou diretório aninhado.
- SHA-256 do Setup: `f65004ea8c897f9695bfb2c709adfe3be56b9f5bcac0c2a7f65a08705b45849a` — recalculado após extração, igual ao manifesto e sidecar.
- SHA-256 do ZIP: `a5cf302af6e27ab1af8d93a3bb2dce124f3dcb2fcd45194111608d092ed4b9bd`. O Setup foi reconhecido como PE Windows GUI / NSIS.
- Manifesto confirma Moku `bd2415e939e3d2d79940b1c1403158f703f13607`, Moku Desktop `52209405588`, Moku Rust `52209405626`, Tsunagu `1221c4ecd3419a9b5e22b29a2fa5c9a6e38f891d` e Tsunagu PR CI `52209012253`.
- Isto valida a compilação e integridade do pacote; não valida a instalação/execução no Windows. Instalar apenas no perfil isolado Moku Test, preservando Moku normal e os dados originais do Suwayomi.

### Validação manual pendente
- Home/READY; se a Home falhar, obter Backend Log com `display_context` no mesmo evento e Performance JSON da mesma sessão.
- Pré-carga: logs e arquivos físicos reais das capas; separar sucessos, falhas de origem, ausência de candidato e pendências.
- Biblioteca fria/quente, ordenação e scroll, com telemetria de display/scale schemaVersion 3.
- Manga Ball PT-BR e X Comic PT-BR: capítulos e imagens reais, não apenas labels.
- O posicionamento do capítulo, seek e Chapter Picker está corrigido e encerrado; não é parte desta bateria.


## Diretriz estratégica permanente de continuidade — extensões e leitura (28/12/2026)

O usuário definiu a fundação de extensões e leitura como prioridade funcional máxima do Moku + Tsunagu. A ordem de trabalho é: estabilizar repositórios/extensões e identidade de fontes; resolver variantes/idiomas (PT-BR, inglês e ALL conforme capacidades reais); provar o fluxo de leitura completo em fontes reais; garantir preservação/backup de obras mesmo quando extensão ou repositório estiver ausente; e fazer a ficha de uma obra reutilizar imediatamente a capa já carregada/cacheada na Biblioteca. Somente depois desse gate devem ser retomadas as melhorias complementares aprovadas e a paridade ampla com Suwayomi.

A base conhecida como “#35” foi escolhida como referência para uma reconstrução controlada. Não presumir o que o rótulo identifica: localizar o commit/PR/build exato no histórico e registrar o SHA antes de agir. Não resetar a branch atual, reescrever histórico ou apagar trabalho já feito; preservar a branch atual e usar uma branch isolada se a reconstrução exigir.

Casos de regressão reais: Xcomic PT-BR e Manga Ball PT-BR (nome exato: Manga Ball). A validação precisa chegar às páginas efetivamente entregues, não parar na presença do nome/idioma na interface. A identidade de repositório/extensão/fonte precisa sobreviver à desinstalação/ausência da extensão; origem sem prova fica explicitamente desconhecida, nunca adivinhada. A ausência da extensão não pode apagar a obra e seus dados locais preserváveis.

Consulte docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md para os dois prompts atemporais de continuidade; consulte DOCUMENTATION_INDEX.md no repositório Moku para localizar todos os Markdown dos dois forks. O índice deve ser atualizado a cada criação/renomeação/remoção de Markdown. Os três prompts futuros de Cloud ficam planejados em sequência: auditoria completa do Suwayomi, leitura completa do código Moku/Tsunagu e correlação dos dois relatórios.

Esta seção registra uma decisão estratégica duradoura, não o status momentâneo de uma build/CI. Sempre verificar commits, branches, artefatos, testes e código reais antes de declarar qualquer etapa concluída.


## Retomada manual — Moku Test #28 como baseline comportamental (29/12/2026)

O usuário reinstalou o **Moku Test #28 (0.16.0 Windows x64)**, importou o backup que já possuía e escolheu essa build como referência para a próxima rodada de correções.

### Identificação histórica da build
- Windows Test Installer run: \`50870716123\`; workflow SHA: \`810df29f0a189afd58abb07eafbc1870f164a641\`.
- Moku funcional: \`cf6d60f6fa3a2587f6b617ecace6433f65138837\`.
- Tsunagu pin: \`2b49df858754d14a38e9929ca5cd04e9eaa09d40\`.
- Artifact ID: \`17469306566\`; ZIP SHA-256: \`7a7947c0d24f53d33cc763cdbfb7050f3970f77d73980f4060970b5e214cb54f\`.
- Setup interno: \`Moku Test_0.16.0_x64-setup.exe\`; SHA-256: \`9c2572d57476598d488528533b874025986b1a64ff12faf1c02e652ff60f9837\`.

### O que o usuário confirmou nesta instalação
- Biblioteca, Popular Right Now e Pesquisa Global estão rápidas.
- Capas podem demorar um pouco na primeira carga enquanto as extensões atualizam, mas aparecem depois.
- Ficha/lista de capítulos apresenta uma pequena demora, sem ser o bloqueio principal.
- O leitor ainda pode saltar inesperadamente para cima/baixo durante a leitura.
- A seleção de uma página (exemplo: 7 de 10) às vezes abre outra página; acontece menos que o salto geral.
- O scroll da Biblioteca continua com problema, mas o usuário pediu para adiar esse tema e priorizar a leitura.

### Próxima frente autorizada
Corrigir defeitos existentes, **sem adicionar funcionalidades**. Primeiro investigar os saltos do leitor e o mapeamento da página selecionada; depois corrigir os P0 das auditorias: G1/F1 (refresh de capítulos sem sync remoto), G2/F4 (retomada de variante não ativa), G3/F3 (resolução da fonte errada ao abrir pela Biblioteca) e G4 (capítulos locais indisponíveis quando a extensão falta). Manter G5/backup, F2/G6/trigger legado, ADR-0001 e Sync V2 nos gates posteriores definidos pelos relatórios.

### Snapshots: build versus auditorias
As auditorias de 28/12 examinaram Moku \`88aca502827c69aa66b9cee63e10be5029d90616\` e Tsunagu \`f802c12980a154e85db7d29f50b3def7905be10f\`, que são posteriores ao código da build #28. Antes de escolher o ponto de partida, comparar os diffs e preservar correções posteriores úteis. Não fazer checkout cego de #28 nem assumir que o HEAD atual foi instalado pelo usuário.

O usuário removeu os diretórios AppData/Local AppData do Moku Test e reinstalou o Setup, mas informou que **não apagou os dados que identifica como Tsunagu**. Não declarar o banco totalmente novo nem pedir outra limpeza; identificar os caminhos e schema antes de qualquer operação. Nenhum arquivo/log deve ser solicitado como pré-condição: usar o que já está disponível e pedir somente relato manual simples quando indispensável.

### Documentação que rege a continuação
Ler integralmente os três relatórios:
1. \`docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md\`
2. \`docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md\`
3. \`docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md\`

Ler também \`docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md\` e o Prompt 6 em \`docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md\`. O novo handoff detalha os sintomas, os critérios de aceite, a sequência e as proteções. Ele prevalece sobre notas antigas que consideravam seek/Chapter Picker encerrados em builds posteriores: reavaliar no runtime #28 efetivamente testado.

Nenhuma implementação funcional foi feita nesta atualização; somente documentação e continuidade foram atualizadas.


## Correção de precedência — fundação de extensões é a prioridade ativa (29/12/2026)

**Esclarecimento explícito do usuário:** a etapa ativa não começa pelo bug de scroll/página do leitor. A prioridade principal é corrigir o sistema de extensões, repositórios, identidade das fontes e variantes. Os problemas do leitor continuam registrados, mas ficam para depois da fundação, exceto quando uma prova do fluxo source → capítulo → página exigir validar conteúdo real.

### Ordem correta desta etapa
1. Repositórios e catálogo: adicionar, sincronizar, atualizar, arquivar/re-adicionar e apresentar falhas/collisions de forma correta.
2. Extensão e runtime: instalação, validação do artefato, carregamento, update/uninstall e isolamento por proprietário.
3. Identidade composta e proveniência: repository_key + package_name para extensão; repository_key + package_name + source_id para variante; source de obra deve preservar owner exato.
4. Idiomas e fontes reais: PT-BR e EN permanecem fontes distintas; ALL é um escopo real, não fallback global. Validar Manga Ball PT-BR e Xcomic PT-BR até páginas reais.
5. Preferências/cookies, backup/restore e Sync respeitam a identidade composta, com os gates de compatibilidade descritos na ADR.
6. Só depois tratar os bugs independentes do leitor e de scroll.

### Feedback manual preservado da build #28
- Biblioteca, Popular Right Now e Pesquisa Global estão rápidas.
- Capas podem demorar um pouco enquanto extensões atualizam e aparecem depois.
- A ficha/lista de capítulos tem alguma demora.
- O usuário confirmou bugs de salto e seleção de página no leitor, mas **não quer que eles sejam a prioridade desta etapa**.
- O scroll da Biblioteca também fica adiado.

### Primeira correção estrutural commitada
Tsunagu commit 6c37170137ff4badb597a5098ffc2f117d329e0f adiciona migration 0046_drop_legacy_package_only_title_relink.sql e teste legacy_title_relink_migration_test.go. A migration remove a trigger antiga title_sources_relink, que religava fontes somente por package_name. O teste parte do schema 0040, aplica as migrations até a atual, garante que a trigger antiga foi removida, mantém uma source com SourceID incompatível sem vínculo e confirma que a source com SourceID exato é religada à repository_key correta. CI exata ainda precisa ser confirmada antes de marcar como validado.

### Bloqueios seguintes conhecidos
- UNIQUE global em extensions.package_name ainda impede coexistência do mesmo pacote em dois repositórios.
- ON CONFLICT(package_name) ainda existe nas queries de upsert.
- A chave global de extension_source_variants ainda é (package_name, source_id).
- Preferências do sandbox ainda usam sourceId sem namespace da extensão; cookies/User-Agent usam arquivo compartilhado.
- runtime_id não deve ser considerado persistente até existir migration de produção e verificação do schema real.
- Moku Sync V2 continua sem capability anunciada; não ativar parcialmente.
- Protótipo de rebuild sintético ainda parte do schema 0040 e deve ser atualizado para o schema real atual antes de uma migration composta de produção.

**Regra:** este bloco substitui a ordem reader-first escrita no handoff anterior. O Prompt 7 em docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md é o prompt ativo. O Prompt 6 fica como frente futura do leitor. Nenhuma migration deve ser testada no banco real do usuário.

## Correção do leitor e confiabilidade de capítulos — marco em andamento (29/12/2026)

### Referência e escopo preservado
- Baseline comportamental escolhido pelo usuário: Moku Test #28, Moku funcional `cf6d60f6fa3a2587f6b617ecace6433f65138837`, Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`.
- Branches atuais foram mantidas, sem reset: Moku evoluiu 661 commits após #28; Tsunagu, 697. Ambas também já continham commits posteriores aos snapshots das auditorias (17 e 24, respectivamente). Nenhum trabalho posterior útil foi descartado.
- Biblioteca, Popular Right Now e Pesquisa Global não foram alterados nesta rodada. Nenhuma migration, alteração de extensão de terceiros, dado Suwayomi, `main`, upstream ou merge do Tsunagu PR #1 foi realizado.

### Moku — correções e testes no HEAD atual
- HEAD: `43a6e9d7d8390b59fccf40424ce1f4c1a04ca9dc`.
- Long Strip: substituído o estado mutável compartilhado da âncora por coordenação que conserva a primeira âncora pendente até a restauração no próximo animation frame. Mudanças simultâneas de layout/imagem não substituem a âncora já capturada. Reset de capítulo e unmount cancelam o RAF e limpam o estado. Cache, lazy loading, ordem, janela de carregamento, prefetch, cancelamento e guardas stale existentes foram preservados.
- Single/Double: viradas assíncronas agora conferem capítulo e página de origem depois da animação antes de confirmar a página ou cruzar a fronteira do capítulo. Uma seleção de página durante uma animação não pode ser sobrescrita pelo resultado atrasado.
- Navegação temporizada: callbacks atrasados de fade/slide são invalidados quando o usuário seleciona uma página; callbacks antigos não podem aplicar uma transição após a seleção.
- Seleção de página: contrato REST do Tsunagu confirmado como 1-based; Moku continua solicitando `i + 1`. Não houve inversão de arrays, offsets ou reordenação. Testes cobrem páginas 1, 7 e 10 em Single, slots de spreads em Double e índices locais/achatados em Long Strip.
- G1/F1: refresh e retry explícitos usam `force`; fontes disponíveis executam `resolveMedia(..., syncChapters: true)` na variante exata. Falha, resposta vazia ou resolução para outra obra é reportada; capítulos persistidos ainda são mostrados quando a atualização remota falha.
- G2/F4 + G4: retomada consulta o capítulo persistido por ID, confirma o media ID e carrega inventário pela linha exata de `MediaSource`, sem depender da variante ativa. Fonte detached continua apta a fornecer capítulos locais; identidade/língua persistidas são preservadas e origem ausente/ambígua falha fechada.
- G3/F3: a rota da Biblioteca existente qualifica a fonte salva por `SourceID` e não deve usar preferências globais para trocar variante; testes existentes cobrem fonte ativa, variante explícita e ambiguidade sem adivinhação. A validação manual da abertura de itens reais continua pendente.

### Tsunagu — mudança e prova pendente
- HEAD: `432afa17a2615903c6d4fafc904d14ff0e47a5ee`.
- GraphQL `Chapters` aceita o seletor interno `media-source-id:{rowID}`, lê somente capítulos da linha persistida indicada, verifica que ela pertence ao media ID solicitado e não resolve/consulta a extensão. Isso mantém o inventário local acessível quando a extensão está detached/removida.
- Testes adicionados para parsing/validação do seletor e isolamento entre fontes/obras; o teste de integração usa fonte detached e exige apenas os capítulos daquela linha.
- **CI exata ainda pendente:** PR workflow run `52527182932` (run #1715) está em `pending`, sem jobs atribuídos. O push duplicado `52527170272` foi cancelado pela concorrência do workflow. A execução anterior `52525406665` passou em SHA anterior, mas não contém o último teste de integração; portanto não é evidência suficiente para aprovar o HEAD atual.
- Nenhum Setup integrado foi produzido. Moku Desktop Validation `52526981284` e Windows Rust Validation `52526981172` passaram no SHA exato Moku acima.

### Limites e próximo gate
- CI verde do Moku não substitui o CI exato do Tsunagu, a build integrada nem o teste manual no Windows.
- Ainda é necessário obter CI Tsunagu verde no SHA exato, depois executar o workflow único do Setup integrado e verificar manifesto/SHAs/artefato. Somente então entregar um candidato para teste.
- Validação manual no Windows ainda precisa confirmar scroll contínuo estável, seleção N/T, modos Single/Double/Long Strip, cargas atrasadas, abrir/retomar capítulo e fonte exatos (incluindo PT-BR/EN/ALL e fonte detached). O teste automatizado não foi apresentado como prova visual de runtime.
- P0 G1/F1, G2/F4 e G4 têm implementação e testes automatizados no código atual, mas o gate integrado depende da CI Tsunagu. G3/F3 tem proteção e testes existentes; validar a Biblioteca com as fontes reais. G5, F2/G6, migration/identidade composta e Sync V2 seguem em seus gates próprios; Sync V2 permanece desabilitado.

---

## Aditivo — correção G3 e validação final do código de leitura (29/12/2026)

### G3/F3 — causa confirmada e correção
- A lista leve da Biblioteca em `buildLibraryListFields()` omite intencionalmente `sources` para preservar o carregamento rápido. O fluxo anterior tentava decidir a fonte salva a partir de `librarySnapshot.sources`, que normalmente não existia; ao prosseguir com uma rota base, a resolução podia escolher a variante preferida da extensão (com frequência EN).
- Corrigido no Moku: para entradas da Biblioteca, primeiro carrega o registro persistido da obra pelo media ID, cuja consulta de detalhe inclui as linhas `MediaSource`; somente depois determina a fonte salva/ativa e resolve a rota exata `extensionId@SourceID`. Para metadados ausentes, múltiplos proprietários sem exatamente uma fonte ativa, ou múltiplos ativos, falha fechada em vez de escolher uma variante por preferência global. Rotas explicitamente qualificadas continuam intactas.
- Testes incluem source metadata ausente, múltiplas fontes ambíguas e múltiplas fontes marcadas ativas. O fluxo preserva PT-BR, EN e ALL como escopos próprios; não introduz fallback entre idiomas.

### Código e CI por SHA
- Moku código HEAD `db6f02335d573ef58133f9f364532f8369cb9a88`: Desktop Validation run `52529394217` e Windows Rust Validation run `52529394442`, ambos concluídos **success** no SHA exato. Incluem check Svelte/TypeScript, unit tests, build frontend e testes Rust Windows.
- Tsunagu HEAD documental atual `363c94e04c94870520bb68a70d4d5fd1a1335f0d` (código de leitura `432afa17a2615903c6d4fafc904d14ff0e47a5ee`): PR CI run `52528577612` ainda em andamento na última consulta. Backend build/vet/test e sandbox Gradle passaram; cross-compile continua em execução. Não marcar gate Tsunagu verde antes da conclusão do job e do run.
- Nenhum Setup integrado desta rodada foi produzido. O Setup só pode ser iniciado quando Moku Desktop/Rust e Tsunagu CI passarem nos SHAs exatos que serão fixados.
- Aceite no Windows continua pendente: validar scroll contínuo real, seleção N/T e modos Single/Double/Long Strip; cargas atrasadas; abrir obra da Biblioteca e retomar capítulo a partir de Home/Recentes sem troca de source.

### Limites
- Biblioteca (inclusive scroll), Popular Right Now e Pesquisa Global não foram modificados; seus caminhos rápidos foram preservados.
- Nenhuma migration, alteração de schema persistente, banco real, backup, dado Suwayomi ou extensão de terceiros foi tocado. Tsunagu PR #1 continua aberta/draft e não foi mesclada. Sync V2 continua desabilitado. 
## Gate final de continuidade e candidato integrado — 29/12/2026

- Correções de runtime Moku estão no código SHA `db6f02335d573ef58133f9f364532f8369cb9a88`; Desktop run `52529394217` e Windows Rust run `52529394442` passaram no SHA exato.
- Correções de runtime Tsunagu estão no código SHA `432afa17a2615903c6d4fafc904d14ff0e47a5ee`; PR CI run `52528577612` passou backend build/vet/test, sandbox e cross-compile no SHA documental descendente `363c94e04c94870520bb68a70d4d5fd1a1335f0d`.
- Head de continuidade Tsunagu atual `deab19ddbe751fb73a870a9cbf0f66d8abfc0c93` é somente documental; o CI PR exato deste HEAD foi enfileirado no run `52530760818` e deve terminar success antes de o instalador continuar.
- Este commit Moku atualiza somente documentação e um comentário de acionamento do workflow; nenhuma lógica do instalador foi alterada. O workflow Windows Test Installer é iniciado pela alteração controlada do próprio YAML e verifica automaticamente CI Moku Desktop/Rust no SHA exato e CI Tsunagu no SHA exato resolvido da branch antes de compilar.
- Validação manual no Windows continua pendente após receber o Setup. Não mesclar Tsunagu PR #1.
## Correção adicional — identidade de variantes legadas ambíguas (29/12/2026)

Quando uma linha persistida não tem `SourceID` e o runtime oferece mais de uma variante do mesmo package/idioma, o fluxo anterior recusava inferir uma variante, mas ainda mantinha a rota-base como destino remoto. Um refresh forçado poderia então chamar o resolver default da extensão. Agora, se há uma linha persistida mas não existe uma variante runtime única comprovável, o pedido preserva `mediaSourceId` para leitura local e deixa `extensionId` vazio; a sincronização explícita reporta origem ambígua/não resolvível em vez de escolher o default. Rotas explicitamente qualificadas e variantes únicas continuam funcionando. Regressões incluem base EN com duas variantes PT-BR, package ausente, outra package e ALL.

---

## CI exata aprovada — consulta de capítulos da fonte persistida (29/12/2026)

- Tsunagu branch HEAD `363c94e04c94870520bb68a70d4d5fd1a1335f0d` validado pelo PR CI run `52528577612` (#1721), evento `pull_request`, conclusão **success** no SHA exato.
- Backend passou build, vet, testes e cross-compile; sandbox Gradle passou seus testes. O teste de integração cobre capítulos de fonte detached consultados pelo ID persistido da linha `MediaSource`, com validação do media ID e sem misturar capítulos de outra fonte.
- Em combinação com Moku código SHA `db6f02335d573ef58133f9f364532f8369cb9a88` (Desktop `52529394217` e Windows Rust `52529394442`, ambos success), os gates de CI de ambos os forks estão aprovados.
- Isso autoriza produzir um único Setup integrado. Não substitui instalação/execução e aceite manual no Windows. PR #1 continua aberta/draft, sem merge.
## Confirmação de CI do código e gate do HEAD documental (29/12/2026)

- Código funcional Tsunagu `432afa17a2615903c6d4fafc904d14ff0e47a5ee` foi validado como descendente documental `363c94e04c94870520bb68a70d4d5fd1a1335f0d` pelo PR CI run `52528577612` (#1721), concluído success: backend build/vet/test, sandbox Gradle e cross-compile.
- A documentação de continuidade foi sincronizada sem alterar código de runtime; o HEAD de documentação atual antes deste aditivo é `254b5c5ae67d5c5d87127d71c2986138e0b6203b`. Este aditivo também é documental. A execução PR CI exata para o novo HEAD fica registrada pelo workflow e será exigida pelo workflow do Setup integrado; o instalador não deve prosseguir com SHA pendente ou falho.
- Moku código SHA `db6f02335d573ef58133f9f364532f8369cb9a88` passou Desktop run `52529394217` e Windows Rust run `52529394442`.
- Nenhum merge da PR #1; validação manual Windows ainda pendente.
## Correção adicional — identidade de variantes legadas ambíguas (29/12/2026)

Quando uma linha persistida não tem `SourceID` e o runtime oferece mais de uma variante do mesmo package/idioma, o fluxo anterior recusava inferir uma variante, mas ainda mantinha a rota-base como destino remoto. Um refresh forçado poderia então chamar o resolver default da extensão. Agora, se há uma linha persistida mas não existe uma variante runtime única comprovável, o pedido preserva `mediaSourceId` para leitura local e deixa `extensionId` vazio; a sincronização explícita reporta origem ambígua/não resolvível em vez de escolher o default. Rotas explicitamente qualificadas e variantes únicas continuam funcionando. Regressões incluem base EN com duas variantes PT-BR, package ausente, outra package e ALL.

## Estado da validação integrada — 29/12/2026

- Moku código SHA `024d3240e43fea7740348fe32767183978022ee0`: Desktop Validation run `52532233601` e Windows Rust Validation run `52532233575` concluídos success; incluem a regressão para variantes legadas ambíguas.
- Tsunagu código SHA `b4c69c987c9be3d8458602093dc3fd417200bffb`: PR CI run `52532320961` concluído success (backend build/vet/test, sandbox Gradle e cross-compile).
- Setup integrado único: Windows Test Installer run `52532233615`, iniciado com Moku `024d3240e43fea7740348fe32767183978022ee0` e Tsunagu `b4c69c987c9be3d8458602093dc3fd417200bffb`; aguarda build/validação final do executável, manifesto e checksum. Não declarar o artefato pronto antes desses checks.
- Depois da entrega, falta validação manual no Windows: Single/Double/Long Strip, estabilidade do scroll, seek N/T, carregamentos atrasados, abrir Biblioteca e retomar Home/Recentes preservando a fonte e o progresso.

## Complemento G1/F1 — refresh conserva a seleção exata da ficha (29/12/2026)

A revisão final dos handlers encontrou um segundo detalhe em G1/F1: os botões de refresh/retry chamavam `loadChapters(..., "force")` sem repassar `selectedSourceRequests`. Isso permitia que o caminho de fallback sincronizasse o inventário genérico/ativo em vez da variante que a ficha estava exibindo. O Moku agora conserva a seleção de fontes no escopo do pedido da ficha, repassa a mesma seleção para refresh e retry e mantém uma cópia local por execução de `open()` para que cargas concorrentes não sobrescrevam o contexto umas das outras. A requisição continua source-scoped para PT-BR/EN e combina somente as fontes reais selecionadas para ALL.

Moku code commit `63c0eb06ee0b9584e9c1d1b914116a6fa8817c1d`: Desktop CI terminou **success**; Windows Rust Validation estava em execução na etapa final de cache/limpeza, com testes concluídos. Atualizar este estado com o resultado final antes de produzir o Setup. Tsunagu HEAD `3508e317a0bb138e153e1a67bf6a2d22c0254472` passou PR CI completo no run `52533606128`, incluindo backend, sandbox e cross-compile. Não gerar Setup até Rust Moku também concluir success.

## Marco consolidado — confiabilidade do leitor e P0 G1–G4 (29/12/2026)

### Código e referência
- Baseline comportamental confirmado pelo usuário: Moku Test #28, Moku cf6d60f6fa3a2587f6b617ecace6433f65138837, Tsunagu 2b49df858754d14a38e9929ca5cd04e9eaa09d40. Branches de trabalho foram preservadas; não houve reset/checkout cego nem descarte de correções posteriores.
- Moku código HEAD a01075b4c7e9306f1ae9ad402e4b0b920ae2da49: Desktop Validation run 52538693660 success e Windows Rust Validation run 52538693642 success, ambos no SHA exato. Desktop inclui Svelte/TypeScript, i18n, testes unitários e build de produção; Rust executa os testes nativos Windows.
- Tsunagu código HEAD c8430c6d71618e7be49523044e8847a049344797: PR CI run 52535662728 success, com backend build/vet/test, Gradle sandbox e cross-compile.
- Documentos são atualizados após o SHA funcional acima. Esses commits documentais precisam receber CI própria antes do Setup final; o workflow de Setup fixa os heads atuais e espera CI exata nos dois projetos.

### Leitor — correções e provas
- Long Strip — saltos de layout: âncora de leitura agora é coalescida; carregamentos de imagem no mesmo frame preservam a primeira âncora pendente. Reset de capítulo/unmount cancela restauração pendente.
- Long Strip — seeks concorrentes: cada scrollToFlatIndex usa token; só a última solicitação ainda válida pode alinhar o slot depois do tick. Troca de capítulo e unmount invalidam seeks pendentes.
- Single/Double — transições atrasadas: página/capítulo de origem são verificados após a operação assíncrona e antes de confirmar; uma seleção manual invalida callbacks temporizados de fade/turn.
- Mapeamento N/T: contrato Tsunagu é 1-based (pageNumber - 1 no URL); Moku conserva i + 1. Testes cobrem primeiras/intermediárias/últimas páginas, spreads e índice Long Strip. Nenhum array foi invertido e nenhum offset/ordem foi alterado.
- G1/F1: refresh/retry usam force na fonte selecionada, repassam os ChapterSourceRequest exatos da ficha e validam retorno vazio/mídia errada/falha. Capítulos locais permanecem visíveis quando a operação remota falha.
- G2/F4: retomar um capítulo consulta o capítulo persistido pelo ID, valida o mediaId e lê o inventário pela linha MediaSource exata, independente da variante ativa.
- G3/F3: a lista compacta da Biblioteca não tem sources; a ficha busca primeiro o registro completo por media ID e resolve depois a source persistida. Sem metadata ou com múltiplos owners sem único ativo, falha fechada; não escolhe variante preferida/PT-BR/EN por fallback.
- G4: quando obra não possui rota de extensão utilizável, ficha consulta fontes persistidas apenas se a fonte extension-backed indisponível for inequívoca: exatamente uma indisponível ativa, ou uma única fonte extension-backed indisponível total. Casos ambíguos falham fechados. Consulta por row ID no Tsunagu não resolve extensão e valida ownership do media ID.
- Idiomas PT-BR, EN e ALL continuam escopos reais. Não há fallback global PT-BR→EN nem troca silenciosa de fonte.

### Preservações e limites
- Biblioteca, Popular Right Now e Pesquisa Global não foram modificados; o scroll da Biblioteca continua fora desta rodada.
- Nenhuma migration/schema change, banco real, backup, dado original do Suwayomi, extensão de terceiros ou merge da PR #1 foi tocado. Sync V2 continua desabilitado.
- As correções automatizadas estão aprovadas nos SHAs funcionais acima. O Setup integrado desta nova rodada ainda não foi produzido neste marco; deve ser uma única build que fixe os heads documentais posteriores e valide manifesto/hash/payload.
- Aceite manual Windows permanece pendente: instalar apenas no perfil Moku Test e validar saltos/âncoras em Long Strip, duas seleções rápidas, páginas N/T e Single/Double/Long Strip, cargas atrasadas, refresh de fonte, abrir Biblioteca e retomar Home/Recentes com PT-BR/EN/ALL e fonte indisponível. CI não equivale a aceite visual no WebView.

## Aditivo final — retry offline e cancelamento visual de transição (29/12/2026)

- G4: a seleção local inclui uma fonte extension-backed quando estiver detached, indisponível, ou marcada com extensionRemovedAt; só escolhe uma única fonte ativa indisponível ou uma única fonte extension-backed indisponível total. Sem owner inequívoco, falha fechada.
- G4/retry: retry de chapters agora usa syncMode "never" quando todas as sources selecionadas são locais/indisponíveis. Só usa "force" se ao menos uma source selecionada estiver disponível remotamente. Isso impede erros falsos de sync quando apenas estamos relendo dados persistidos; uma combinação ALL ainda tenta atualizar as variantes realmente online.
- Transição de fronteira: cancelar fade por seek limpa ambos turning e boundaryFading. Helper puro e teste verificam o estado visual após cancelamento.
- Moku code HEAD a9fde5889210b186279dd56a206ec36b8db5012d: Desktop run 52540849156 success e Windows Rust run 52540849173 success, ambos SHA exato.
- Tsunagu HEAD documental 6d83d6b1c30607ceb390db14e76b296fea3b2e07: PR CI run 52539659427 success no SHA exato (backend build/vet/test, Gradle sandbox e cross-compile).
- Nenhuma alteração de schema/migration/banco real, backup, dados Suwayomi, extensão de terceiros ou merge PR #1. Biblioteca, Popular e Pesquisa Global preservados.
- Nenhum Setup integrado desta etapa ainda foi produzido. O workflow final deve fixar os dois heads atuais, validar CI exata e verificar Setup/manifesto/hash/payload. Aceite manual no Windows permanece pendente.


## Leitor — invalidação de restaurações Long Strip e gate integrado (29/12/2026)

### Correção funcional no Moku
- Baseline comportamental continua sendo Moku Test #28: Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837`, Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`. Nenhum checkout/reset do baseline foi feito; as correções posteriores úteis foram preservadas.
- Corrida adicional confirmada no Long Strip: uma restauração de âncora aguardando RAF podia reposicionar o leitor depois que o usuário assumia o scroll; uma seleção antiga podia instalar um `holdPosition` depois do `await tick()` de uma seleção mais nova; a restauração inicial podia sobreviver a uma troca de capítulo/entrada manual.
- Moku agora cancela âncoras pendentes e seeks ainda aguardando DOM tick ao iniciar controle manual, invalida holds assíncronos superados e cancela timers de restauração de capítulo. A âncora não é capturada durante scroll manual/drag/pausa. O hold temporário de posição de retomada só é usado quando há offset salvo não-zero; retomar sem offset mantém o alinhamento único anterior.
- Testes determinísticos adicionados para cancelar âncora em interação manual, invalidar seek em voo, impedir hold atrasado de seek superado e invalidar restauração de capítulo antigo.
- Arquivos funcionais: `PageView.svelte`, `viewer/LongstripViewer.svelte`, `scrollHandler.test.ts`, `readerTransitionGuard.test.ts`. Commits: `9811827f9e082eae9c2e2217853f28cb50d3d8eb`, `8573e7a00e567b610dfd03c3e215385d624777a8`, `f4a5acc087ea0e8721eb016cbd28afe82ec66124`.
- Single/Double, ordenação de páginas, spreads, contrato REST 1-based e offsets existentes não foram alterados. Não houve mudança em biblioteca, Popular Right Now ou Pesquisa Global.

### CI exata
- Moku código funcional `f4a5acc087ea0e8721eb016cbd28afe82ec66124`: Desktop Validation run `52563825565` success; Windows Rust Validation run `52563823631` success.
- Commit de acionamento do instalador `8f9d3407ace52fa1f8876bb2cda80ae27b9eb4c1` altera somente o comentário descritivo do workflow Windows Test Installer. CI exata deste SHA: Moku Desktop `52564116209` success; Windows Rust `52564116368` success (13 testes nativos, 0 falhas).
- Tsunagu HEAD `cae1e0ca4f2d5d488892571e201fe3ca642ce997`: PR CI `52541686335` success no SHA exato (backend, sandbox e cross-compile). Nenhuma alteração funcional Tsunagu foi necessária neste bloco.

### Setup integrado e limites
- Windows Test Installer run `52564116409` (#187) foi iniciado com Moku workflow SHA `8f9d3407ace52fa1f8876bb2cda80ae27b9eb4c1` e fixa Tsunagu `cae1e0ca4f2d5d488892571e201fe3ca642ce997`. Os gates exatos de ambos passaram; backend Go, sandbox JAR, runtime Java reduzido e validação dos componentes staged também passaram. No último checkpoint, a compilação Tauri/NSIS ainda estava `in_progress`; manifesto, inspeção do payload e upload ainda não tinham ocorrido. Não declarar Setup disponível até todos esses passos concluírem success e o artefato ser inspecionado.
- Aceite visual no Windows/WebView permanece pendente: saltos de Long Strip durante interação/decodes tardios, buscas rápidas concorrentes, páginas N/T, modos Single/Double/Long Strip, retorno/retomada, fronteiras de capítulo e fontes exatas PT-BR/EN/ALL. CI não substitui essa validação manual.
- Biblioteca/scroll, Popular Right Now e Pesquisa Global foram preservados. Sem migration/schema, banco real, backup, dados originais do Suwayomi, extensão de terceiros, main/upstream ou merge da Tsunagu PR #1. Sync V2 continua desabilitado. G5 (.tachibk), F2/G6 e gates completos de identidade composta continuam fora deste bloco.


## Setup integrado Moku Test #29 — publicado e checksum verificado (29/12/2026)

- Windows Test Installer run `52564116409` (#187) concluiu **success**. Builds, manifesto, inspeção do ZIP e upload passaram.
- Moku funcional: `f4a5acc087ea0e8721eb016cbd28afe82ec66124`. Commit de workflow/comment usado para acionar o instalador e validar CI exata: `8f9d3407ace52fa1f8876bb2cda80ae27b9eb4c1`. Moku Desktop run `52564116209` e Windows Rust run `52564116368` success neste SHA.
- Tsunagu fixado: `cae1e0ca4f2d5d488892571e201fe3ca642ce997`; PR CI `52541686335` success no SHA exato. O manifesto confirma ambos os SHAs.
- Target confirmado nos logs: `x86_64-pc-windows-msvc`; Tauri produziu NSIS `Moku Test_0.16.0_x64-setup.exe`. Backend Windows, sandbox JAR, runtime Java reduzido e validação dos componentes staged passaram. O instalador usa `installer-hooks-test.nsh`, sem ações globais de processo/firewall.
- Artifact ID `18163692451`, nome `Moku-Test-Windows-x64-8f9d3407ace52fa1f8876bb2cda80ae27b9eb4c1`, ZIP `124821036` bytes. ZIP SHA-256 `997bc6b70be469de2d8f0d7c8c5116243a8f115d2149e89d21db094304ad362b`; expira em `2027-01-12T16:45:49Z`.
- Payload contém exatamente: `BUILD-MANIFEST.txt` (619 bytes), `Moku-Test_0.16.0_x64-setup.exe` (125084351 bytes), sidecar `.sha256` (98 bytes). Nenhum diretório/arquivo adicional.
- SHA-256 do Setup: `d03f788b83315de7f09bc66d95ebb993a640edb1db8141d183ce68c2ab019acc`. Recalculado após download e comparado ao manifesto/sidecar; `sha256sum -c` confirmou **OK**.
- **Aceite manual não realizado:** o Setup ainda precisa ser instalado/testado pelo usuário no perfil Moku Test isolado. Validar Long Strip sem saltos ao decodificar imagens e após wheel/drag, seeks concorrentes, páginas N/T (1/intermediária/final), Single/Double/Long Strip, fronteiras, volta/retomada Home/Recentes e fontes reais PT-BR/EN/ALL/detached. Build/CI verdes não provam execução visual.
- Antes de instalar/atualizar, fechar graciosamente Moku normal e Tsunagu; Moku/Moku Test não devem coexistir simultaneamente devido IPC/portas locais compartilhadas. Preservar o perfil normal e os dados originais do Suwayomi. Nenhuma instalação ou teste runtime ocorreu neste workflow.

A correção de restaurações obsoletas descrita no aditivo anterior foi entregue no candidato integrado acima. Biblioteca/scroll, Popular Right Now e Pesquisa Global continuam fora do escopo. Nenhuma migration, banco real, dados Suwayomi, extensão terceiro, main/upstream ou merge PR #1 foi feito; Sync V2 continua desabilitado.


## Marco de correção pós-teste Moku Test #29 — regressões de Home, busca e variantes (29/12/2026)

O usuário testou o Setup #29 e reportou: Home ausente com erro de renderização; Busca Global mais lenta; variante PT-BR com cabeçalho EN; Biblioteca de extensões agrupando obras como EN e falha de correspondência em Manga Ball/XCOMIC. JSON de diagnóstico (684 requests, 35 failures) e backend log foram analisados.

Causas e evidências:
- Home: WebView registrou `effect_update_depth_exceeded` em `Home.Root`. A alteração posterior em `HeroStage.svelte` havia introduzido um `$effect` que escrevia em `rotationCycle`, variável que o próprio efeito lia. Isso era compatível com o ciclo reativo. Para remover a regressão e recuperar comportamento conhecido, restaurados ao baseline Moku Test #28: `Home.svelte`, `HeroStage.svelte`, `ActivityFeed.svelte`, `ActivityHeatmap.svelte`, `homeZoom.ts`, `homeZoom.test.ts` e `state/home.svelte.ts`.
- Busca Global/Popular: restaurados ao baseline #28 `browse/Search.svelte`, `browse/KeywordTab.svelte`, `browse/lib/popularPagination.ts` e seu teste. Rotinas de descoberta, participação de fontes, seleção de idiomas e concorrência da busca não foram alteradas. JSON mostrava primeiro resultado útil em ~4,8s e conjunto global observado cancelado em ~69,8s após 89 chamadas; muitas fontes individuais eram lentas ou falhavam. A restauração retorna o comportamento do #28, mas runtime visual ainda precisa de novo teste.
- Variantes: backend registrou Manga Ball como pacote `all.mangaball`, preferred source EN (source ID `1448906013733277368`), PT-BR source ID `35546023386335815`; XCOMIC como pacote `all.xcomic`, preferred EN ID `1951931397842101209`, ALL ID `7503768123990313103`, PT-BR ID `1660243858797526203`. O namespace APK `.all` não equivale a uma variante de source ALL; Manga Ball não expôs source ALL neste catálogo.
- Biblioteca de extensões: helper `extensionLibrary.ts` passou a usar `MediaSource` exata associada ao registro, selecionando apenas a linha active única (ou única linha disponível), recusando fallback quando existem múltiplas variantes ambíguas. O contador conta cada obra uma vez por extensão, mesmo com várias source rows. Testes cobrem ativo PT-BR versus source genérica EN, ambiguidade e contagem.
- Preview: `MediaPreview.svelte` passou a resolver o idioma/nome do cabeçalho a partir da variante efetivamente selecionada e a impedir que resolução assíncrona obsoleta de outra variante sobrescreva o rótulo.
- Hipótese de dados a investigar, não confirmada: migration Tsunagu `0034_extension_source_variants.sql` preenche `legacy_source_id` nulo com o source_id preferencial da extensão. Para pacote multilíngue cujo preferido é EN, uma linha antiga sem source_id original pode ter sido atribuída a EN. Isso poderia explicar obras antigas marcadas incorretamente e a falha de correspondência Manga Ball. Não foi feita atualização automática, nova migration ou mutação do DB do usuário; é necessário inspecionar source rows exatas antes de propor remapeamento.

Moku branch `work/windows-desktop` no SHA `b152a89332ad63249bd1e595606fadedb5649982`. Moku Desktop Validation run `52602129452` (#1335) e Windows Rust Validation run `52602129483` (#249) concluíram success; Svelte/TypeScript, i18n, unit tests, build estático e testes Rust Windows passaram. Nenhum instalador novo foi gerado ainda. Próximo passo: atualizar este handoff com o artefato depois do workflow integrado.

Nenhum dado real de Library/usuário foi alterado, nenhuma source extension third-party foi tocada, nenhum branch main/upstream foi alterado, PR #1 não foi mesclada, nenhuma migration/schema foi adicionada e Sync V2 permanece desabilitado. Aceite manual Windows ainda pendente.


## Gate de CI exato para novo Setup após sincronização documental (29/12/2026)

O conteúdo de `CURRENT_HANDOFF.md` e `PROJECT_CONTEXT.md` foi sincronizado byte a byte entre Moku e Tsunagu após o marco de regressões. Tsunagu app-code continua no SHA `cae1e0ca4f2d5d488892571e201fe3ca642ce997`; HEAD documental sincronizado atual `51f7121985bf8100a9551f01af30e7fcb23b5160`. As execuções CI documentais iniciais foram canceladas pela concorrência entre pushes sucessivos; será necessário um push final isolado em arquivo monitorado para obter CI success no HEAD exato antes do workflow de Setup. Nenhum novo instalador foi iniciado.


## Correção do cabeçalho do leitor e validação do candidato #30 (29/12/2026)

Após receber os logs do Moku Test #29, foi confirmada a última falha no cabeçalho do leitor: \`ReaderControls.svelte\` escolhia \`activeManga.sources.find(s => s.active)\` ou a primeira source row, sem considerar a origem do capítulo exibido. Em uma obra com EN/PT-BR isso podia mostrar EN mesmo quando o capítulo carregado pertencia à variante PT-BR.

Correção aplicada:
- Adicionado \`selectReaderMediaSource\` em \`src/lib/core/chapterSourceSelection.ts\`. Prioriza o \`Chapter.sourceId\` (ID exato da linha \`MediaSource\`); para servidores antigos sem esse campo, seleciona apenas quando a única source request identifica uma linha inequívoca ou existe uma única linha de origem. Não usa o idioma ativo/preferido para resolver ambiguidades.
- \`SeriesStore.chapterSourceRequestsFor(mediaId)\` expõe o contexto exato de source requests usado para carregar o inventário de capítulos.
- \`ReaderControls.svelte\` agora determina nome, ícone e idioma pela source row do capítulo visível; quando há contexto explícito/ambíguo e não há identidade correspondente, não exibe o rótulo genérico EN.
- Testes cobrem capítulo PT-BR com source EN ativa, fallback legado de source request única e caso ambíguo sem fallback.

Moku branch \`work/windows-desktop\` SHA de gatilho integrado \`7b294e961b4744422c355df67ea9d972c1ba4751\`; app code inclui os commits até \`e4eb68f306ba1a62e06ec74513803b0a0bb86988\`. Moku Desktop Validation run \`52605759096\` e Windows Rust Validation run \`52605758303\` concluíram success. A validação anterior do código corrigido no SHA \`e4eb68f...\` também passou após corrigir os fixtures dos testes.

Tsunagu código permanece sem alteração neste marco, SHA \`cae1e0ca4f2d5d488892571e201fe3ca642ce997\`; branch HEAD sincronizado \`537310c5180ed72d0b4b633edb087c19f8ba948d\`. CI do Tsunagu no SHA exato (PR event run \`52603302101\`) passou em backend e sandbox.

Integrated Windows Test Installer #189, run \`52605758404\`, está em andamento com Moku fixado em \`7b294e9...\` e Tsunagu já resolvido/validado no SHA acima. Até a última verificação, build backend Go, JAR sandbox, runtime Java reduzido e staged validation concluíram success; etapa \`Build isolated Windows desktop app\` ainda estava ativa. Nenhum artefato #30 foi liberado/validado ainda. O candidato integrado #188/run \`52603439271\`, que não continha a correção final do cabeçalho, fica supersedido e não deve ser distribuído.

Hipótese de identidade histórica em Manga Ball/XCOMIC continua aberta: migration Tsunagu \`0034_extension_source_variants.sql\` pode ter preenchido \`legacy_source_id\` ausente com o source ID preferencial EN em registros antigos. Não confirmado para as rows concretas; nenhuma migration corretiva, bulk relink, escrita no DB, re-salvamento ou mutação do perfil do usuário foi feita. A busca global foi restaurada ao baseline #28; resultados lentos de fontes externas ainda precisam de validação manual comparativa. Home e comportamento visual também precisam de teste no novo Setup.

Aceite manual Windows permanece pendente. Não instalar Moku normal junto do Moku Test/Tsunagu; não remover/alterar perfis ou dados.

## Continuidade técnica — rodada de confiabilidade do leitor (29/12/2026)

**Estado desta rodada:** correções locais de leitor e retomada implementadas; CI verde nos SHAs registrados abaixo. Ainda não é aceite manual no Windows e não foi gerado Setup integrado.

### Estado exato dos repositórios
- Moku work/windows-desktop: 02c6b37205137f16f8fc3e79e6faa9d857f9345c.
- Tsunagu work/windows-desktop: 1accbeaf4f958d57e091e884427ebd0afb483c2f (sem alterações de código nesta rodada).
- A base comportamental #28 continua como referência; não houve checkout/reset para #28 nem descarte das correções posteriores às auditorias.

### Mudanças implementadas no Moku
- Virada de página por peel: fallback só pode ser executado se a mesma identidade de capítulo e página continuar ativa e não houver outra virada em andamento. Isso fecha a corrida em que um peel do capítulo A falhava tardiamente e avançava por engano o capítulo B, que também estava na página 1.
- Double + flip: uma tentativa de boundary flip não começa depois que a tentativa de spread flip se tornou obsoleta por mudança de capítulo/página.
- Long Strip: a razão real da imagem é lida no decode antes de trocar o placeholder pela imagem renderizada; o slot recebe essa razão antes da renderização, evitando a alteração tardia de altura que podia deslocar o conteúdo. Não foi aumentado o prefetch nem a concorrência.
- Seleção de página: a conversão de página física 1-based para a posição visível foi centralizada em resolvePagedSeekTarget e é usada pelo caminho de navegação. Testes cobrem primeira, intermediária e última página em Single/Double; os testes existentes de Long Strip cobrem página 1, intermediária e última mantendo a ordem dos chunks.
- Retomada entre variantes: pickResume não escolhe outro capítulo quando o ID salvo não existe na lista da variante ativa. O ponto de retomada conserva o ID e a página originais mesmo quando o capítulo não está no inventário carregado; Home encaminha diretamente para a rota desse capítulo e não mostra capítulos de outra variante como “Próximos”.
- Refresh da ficha: o retorno cancelado de loadChapters não pode produzir mensagem de sucesso. O caminho source-scoped existente usa resolução remota forçada e consulta novamente os capítulos pela identidade persistida da fonte; falhas de sync são expostas como erro/estado parcial.

### Validação automatizada
- Moku Desktop Validation, run 52618876754, no SHA exato do Moku acima: sucesso.
  - svelte-check: 0 erros, 41 warnings.
  - verificação de traduções: sucesso.
  - testes unitários: 581/581 passaram.
  - build frontend de produção: sucesso.
- Windows Rust Validation, run 52618876733, no mesmo SHA: sucesso; testes da biblioteca Tauri para Windows passaram.
- Tsunagu CI, run 52608213405, no SHA exato do Tsunagu acima: sucesso; jobs backend e sandbox passaram.
- Nenhuma migration foi adicionada/executada e nenhum dado, banco, backup ou extensão do usuário foi alterado.

### Leitura exata da origem e capítulos persistidos
- A rota de capítulo consulta o capítulo persistido pelo ID e verifica que pertence à obra solicitada.
- O carregamento source-scoped de capítulos usa o ID da linha MediaSource via media-source-id:{id}, evitando resolver a extensão/variante preferida quando a intenção é ler inventário persistido.
- A Biblioteca resolve a origem salva antes de construir as solicitações de capítulos; PT-BR, EN e ALL continuam escopos distintos.
- Estes caminhos foram inspecionados no código, mas a cadeia completa ainda precisa de confirmação manual no Windows com fontes/variantes reais.

### Ainda não encerrado
- Não declarar scroll estável nem seleção visual de página aprovada antes de validar no Windows Single, Double e Long Strip, inclusive enquanto imagens carregam e durante troca rápida de capítulo.
- G1: validar manualmente refresh com novos capítulos e com falha remota; CI não substitui a confirmação do comportamento da fonte.
- G2: validar Home/Recentes retomando capítulo de variante não ativa e comparar fonte/capítulo/página/progresso.
- G3/G4: validar abertura da Biblioteca com variante exata e leitura de capítulos persistidos quando a extensão estiver indisponível.
- F2/G6 e G5 continuam pendentes de gate próprio; nenhuma migration de identidade foi aplicada. Sync V2 permanece incompleto/desabilitado.
- Biblioteca (scroll), Popular e Pesquisa Global não foram alterados nesta rodada.

### Próxima etapa
1. Fazer validação manual do leitor na build integrada somente depois dos gates exatos de CI.
2. Se o comportamento visual ainda falhar, usar os casos específicos e os diagnósticos do leitor para localizar a causa restante; não mexer na ordenação/offset das páginas sem uma reprodução que prove a divergência.
3. Só depois do aceite visual, avançar nos bloqueios restantes G1–G4 e nos gates separados de F2/G6/G5, sem tocar no banco real sem backup, testes sintéticos, integridade e rollback demonstrável.


## Reader reliability milestone — 29/12/2026

- Reference remains Moku Test #28 / 0.16.0 Windows x64. No reset to the old #28 commit: post-#28 fixes and guards were reviewed and preserved. At entry, the work branches were 802 Moku and 737 Tsunagu commits ahead of #28, and another 158 / 64 commits ahead of the audit snapshots.
- Moku reader fix: `9e18f35623fddc31be83e721362879994a1a63a2`. Tsunagu deterministic page-order regression: `d04c4ee97a8b09855113bb3fa9306524ecdf1b03`.
- Proven Long Strip cause: PageView selected the page crossing/nearest the read line, while LongstripViewer anchored the first page whose top was below it. A late height change in the page being read moved the next page's anchor and applied a false scroll correction. Both now share `findReadLineSlotIndex`; tests cover first/middle/last, gaps/boundaries, invalid geometry and 200 px late reflow.
- Page contract remains 1-based at REST: N resolves to URL element N-1. Sandbox `awaitAll` preserves input order despite out-of-order completion. Single keeps the physical page; Double maps to the spread containing it; Long Strip maps within the exact chapter chunk. Existing Moku tests cover 1/7/10 and spreads. No offsets, arrays or page order were changed because no defect was demonstrated there.
- Tsunagu `PageResolutionTest` forces out-of-order async completion and checks original order, including an existing image URL.
- Moku Desktop run `52648158485` and Windows Rust run `52648158509` passed on Moku code SHA `9e18f35623fddc31be83e721362879994a1a63a2`. Tsunagu run `52648640903` on test SHA `d04c4ee97a8b09855113bb3fa9306524ecdf1b03` had sandbox/Gradle and Go build/vet/test green; cross-compile was still active when this note was prepared. This documentation descendant must pass exact-SHA CI before Setup.
- G1–G4 source-scoped paths already exist in the current branch and were inspected, not reimplemented: G1 force refresh/retry with true error/cancel handling; G2 resume by persisted chapter ID and exact MediaSource; G3 resolve saved Library source and fail closed on missing/ambiguous ownership; G4 persisted chapters remain accessible without extension runtime where ownership is unambiguous. Manual Windows checks with real sources remain open.
- PT-BR, EN and ALL remain independent scopes. No global PT-BR-to-EN fallback was introduced. Existing same-known-language fallback remains restricted; ALL/unknown do not authorize it.
- One isolated Windows x64 Setup is requested after exact-SHA CI for manual Windows acceptance. Setup generation is not reader acceptance.
- Still open: manual Single/Double/Long Strip checks for pages 1/7/last, late image decode, chapter switches and exact source/chapter/progress resume; manual G1–G4 checks with real sources. F2/G6, G5/.tachibk, ADR-0001 and Sync V2 remain separate gates. No migrations, real database writes, third-party extension edits, Suwayomi data/backup edits, main/upstream changes or PR #1 merge. Library, Library scroll, Popular and Global Search were untouched.

## Continuidade — correções comprovadas de leitor e retoma de variante (30/12/2026)

### Código Moku

- SHA do código validado: 90e82e5aebcde6819584aa02c5c4ba7c2f50ccfc na branch work/windows-desktop.
- A chave de cache das páginas em Double agora inclui identidade da obra/capítulo, números físicos e URLs correspondentes. Isso impede que um spread numericamente igual de outro capítulo reutilize uma imagem resolvida anterior.
- Removido o descarte de páginas de borda por proporção extrema, tanto no carregamento corrente quanto no prefetch adjacente. A lista completa devolvida pela fonte permanece em ordem; o contrato REST de página segue 1-based, com URL em índice N - 1. Nenhum offset/array foi invertido.
- Teste integrado adicional compara as URLs originais das páginas físicas 1, 7 e 10 nos modos Single, Double e Long Strip. Double aponta para o spread que contém N; Long Strip resolve dentro do chunk exato do capítulo.
- Ao retomar capítulo de uma fonte não ativa, a rota do leitor marca a MediaSource exata do capítulo como ativa somente no snapshot em memória. O rótulo/cabeçalho acompanha a fonte real do capítulo sem mudar a preferência persistida da Biblioteca.
- A correção anterior de âncora do Long Strip (regra comum para página sob a linha de leitura) foi preservada. Não foi comprovada outra causa de salto só por inspeção; scroll ainda exige teste manual em WebView2.

### CI Moku

- Moku Desktop Validation run 52653782090, no SHA de código acima: success. Svelte/TypeScript, i18n, 591/591 testes e build frontend de produção passaram.
- Windows Rust Validation run 52653782135, no mesmo SHA: success. Testes Windows da biblioteca Tauri passaram.
- As falhas intermediárias de CI eram regressões nos novos passos de validação (referência de função de prefetch remanescente, parâmetro nullable e fixture de teste sem ID); foram corrigidas sem remover testes. O SHA final acima é o validado.

### Tsunagu / backend e diagnóstico runtime

- SHA de código preservado: e80ae9a3ff5de7e422ad137809a10abeb61cfda4; nenhum código Tsunagu foi alterado neste marco.
- A causa histórica compatível com sql: expected 20 destination arguments in Scan, not 18 era o uso de SELECT * FROM media_sources em scanners construídos para 18 colunas após o schema crescer para 20. A implementação atual usa colunas explícitas e o teste sintético TestChaptersByStoredMediaSourceIDWhenExtensionUnavailable percorre a consulta de capítulos por MediaSource persistida com extensão removida.
- O log enviado identifica o processo como Tsunagu dev (unknown); isso não corresponde ao backend versionado que o workflow integrado compila como 0.6.0-test. É um sinal de possível binário/dev runtime diferente ou antigo, mas não prova sozinho de onde veio o erro. O novo Setup precisa confirmar o comportamento; até lá, não declarar a falha runtime encerrada.
- Os erros e cancelamentos de Popular do JSON não foram modificados nesta rodada. Popular, Home, Biblioteca (incluindo scroll) e Pesquisa Global permaneceram intocados para preservar o desempenho já obtido.

### P0 G1–G4 e gates restantes

- G1/F1: mantido refresh source-scoped forçado e verificação de falha/cancelamento na ficha; testes unitários existentes cobrem os modos e o tratamento de origem local/offline. Requer teste manual com fontes reais.
- G2/F4: a retomada consulta o capítulo/MediaSource persistidos exatos; o cabeçalho do leitor agora também representa essa mesma origem no snapshot local. Requer teste Home/Recentes com variante não ativa e conferência de página/progresso.
- G3/F3: a Biblioteca resolve a origem salva antes de qualquer seleção de rota de extensão e falha fechada quando a origem está ausente/ambígua. Requer teste real no Windows.
- G4: inventário de capítulos persistidos continua consultável pelo ID da linha MediaSource mesmo com extensão indisponível; teste sintético também confirma que não há vazamento entre obras. Conteúdo de página não baixado continua dependendo de fonte online.
- F2/G6, G5/.tachibk, implementação completa de ADR-0001 e Moku Sync V2 continuam fora deste marco; nenhum schema, migration, backup ou banco real foi modificado, e Sync V2 permanece desabilitado.

### Próximo gate

A documentação sincronizada em ambos os repositórios deve passar CI nos SHAs finais. Só então executar um Setup integrado Windows x64. Não houve ainda teste runtime manual nem aceite visual do leitor. Validar no Setup Single/Double/Long Strip, N/T (primeira/intermediária/última), decode tardio, trocas de capítulo, scroll, retomada Home/Recentes, refresh remoto e leitura da origem salva/offline. Setup/CI verdes não substituem esse aceite.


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

## Continuidade — revisão do leitor e Setup integrado para validação Windows (30/12/2026)

### Reconciliação de versões e escopo
- Branch de trabalho preservada: work/windows-desktop. HEAD Moku: 0b918d71342f5569372ca172387842106f5b6d31; HEAD Tsunagu: 6db13ada751152436cd2832763a579683cdc2b2c.
- A referência comportamental #28 (Moku cf6d60f6fa3a2587f6b617ecace6433f65138837 / Tsunagu 2b49df858754d14a38e9929ca5cd04e9eaa09d40) está centenas de commits antes dos snapshots auditados e da branch atual. Não foi feito checkout/rebase cego nem descarte de alterações posteriores.
- Os três relatórios completos de auditoria e o documento de continuidade do leitor foram lidos. A comparação pós-snapshot identificou mudanças relevantes de leitor, origem de capítulos e resolução de páginas; as implementações atuais foram avaliadas sem regressão deliberada à base #28.
- Nenhuma alteração de código-fonte foi feita neste bloco: a investigação não demonstrou uma causa única e reproduzível para os saltos visuais reportados. Não alterar índices, offsets, ordem da lista ou cache sem evidência.

### Contrato de página verificado
- Moku mantém números físicos de página em base 1 e consulta a URL pelo índice page - 1 em Single, Double e Long Strip. chapterLoader preserva a lista ordenada recebida da extensão e monta endpoints locais com n = índice + 1.
- Tsunagu recebe o número de página do endpoint REST em base 1, valida o intervalo e consulta a lista remota com pageNumber - 1. O sandbox resolve URLs concorrentes com awaitAll, que preserva a ordem de entrada; há teste determinístico para conclusões fora de ordem.
- Os testes Moku existentes cobrem páginas 1, 7 e 10 e a resolução do URL físico correspondente em Single, Double e Long Strip, além de páginas inicial/intermediária/final no page picker. Não foi encontrada inversão geral entre número exibido, índice da lista, identificador e URL.
- Semântica específica do Double: selecionar a página física 7 abre o spread que contém 7 (por exemplo, páginas 6–7 na configuração sem offset); o estado/cabeçalho do spread pode exibir a primeira página do grupo, 6. Isso não significa que o conteúdo físico 7 foi reindexado. Validar o conteúdo da dupla, não apenas o número principal.
- Progress bar e page picker foram rastreados até os commits de seek. Gestos de ponteiro capturam o contexto exato de capítulo/layout, preferem o segmento sob o ponteiro no release e descartam respostas obsoletas. Os testes cobrem cancelamento, clique nativo duplicado, contexto obsoleto e mapeamento de slots. Ainda falta reprodução manual do sintoma em cada modo.

### Saltos de scroll — estado da investigação
- Long Strip foi inspecionado de ponta a ponta: carregamento com decode antes de publicar a imagem, janela limitada por proximidade da linha de leitura, proteção por URL/índice contra respostas obsoletas, preservação de âncora de layout e cancelamento de restauração quando o usuário assume o scroll.
- A regra de seleção de página sob a linha de leitura usa a mesma geometria no PageView e no LongstripViewer, com histerese para pequenas oscilações N/N−1. Testes cobrem fronteiras, gaps, reflow da página atual e saltos intencionais de várias páginas.
- Esses testes comprovam as funções e contratos isolados, não o comportamento visual integrado sob eventos reais do Windows, trackpad/roda, decode tardio e mudança de capítulo. O salto visual continua NÃO reproduzido nem encerrado; não foi feita alteração especulativa no scroll.
- Single e Double também foram verificados quanto a resolução/commit assíncrono e identidade de capítulo/página, mas não há teste de browser que simule integralmente reflow, resize, gesto e imagem real. A validação manual é necessária antes de alterar esses caminhos.

### G1–G4 e demais gates
- G1/F1: a ficha usa refresh remoto forçado e source-scoped nos caminhos explícitos, trata extensão indisponível/falha como erro e mantém a leitura do inventário local separada. Testes unitários cobrem sync forçado e falhas; teste com fontes reais permanece manual.
- G2/F4: retomada e estado do leitor consultam a MediaSource/capítulo persistidos exatos, inclusive variante não ativa; testes verificam ativação da origem salva e recusa de ID desconhecido. Fluxo real Home/Recentes no Windows continua manual.
- G3/F3: rota da Biblioteca qualifica a origem salva exata antes de resolver metadados e falha fechada para origem ausente/ambígua; testes impedem escolher EN por preferência quando a origem vinculada é outra. Execução real no Windows continua manual.
- G4: capítulos já persistidos são consultados pela identidade da MediaSource, sem exigir extensão online; fixture confirma isolamento entre obras. Páginas não baixadas continuam dependendo da origem online.
- F2/G6: migração Tsunagu 0046_drop_legacy_package_only_title_relink.sql remove o trigger legado que reassociava apenas por packageName; teste de migração sintético cobre colisões de repositório e Source ID exato. Nenhum banco real do usuário foi migrado nesta rodada.
- G5 (.tachibk), implementação completa de ADR-0001 e Sync V2 permanecem pendentes/gated. Não houve execução de migration, alteração de backup real ou ativação de Sync V2.
- Biblioteca, Popular Right Now e Pesquisa Global não foram alterados nesta rodada.

### CI e artefato integrado
- Moku SHA 0b918d71342f5569372ca172387842106f5b6d31: Desktop Validation run 52671527515 success (593 testes Node: 593 pass, 0 fail; validação Svelte/TypeScript/traduções e build estático também passaram); Windows Rust Validation run 52671527390 success.
- Tsunagu SHA 6db13ada751152436cd2832763a579683cdc2b2c: PR CI run 52671378332 success no SHA exato (backend e sandbox). O push run 52671373641 foi cancelado antes dos jobs e não é tratado como aprovação. PR #1 permanece aberta; não foi mergeada.
- Windows Test Installer run 52671527535 success; verificou os dois SHAs exatos e CI bem-sucedido correspondente antes de compilar.
- Artifact ID 18208338092, ZIP Moku-Test-Windows-x64-0b918d71342f5569372ca172387842106f5b6d31, SHA-256 do ZIP 7f929f0d6ba355d34fa3a69f164dffca1ee224b700083b07a2c4a461a394bec5.
- Setup Moku-Test_0.16.0_x64-setup.exe, SHA-256 verificado independentemente: 11911ea191ee8ded81f36ca180402006b40a90a857aeb3816d4f9759dc5a8126. ZIP contém apenas Setup, sidecar SHA-256 e manifesto. Manifesto confirma os SHAs Moku/Tsunagu acima e hooks de teste sem ações globais de processos/firewall.
- O build comprova CI, compilação e empacotamento; não comprova execução visual no Windows nem elimina a necessidade de teste manual.

### Próximo gate manual
1. Em Single e Long Strip, escolher 1, 7 e 10 de 10 e conferir a imagem física exibida.
2. Em Double, escolher 7 e conferir que a dupla contém a página 7 (ex.: 6–7); verificar também primeira e última dupla.
3. Em Long Strip, rolar lentamente e rapidamente através de limites de páginas, com wheel/trackpad e carregamento de imagens; observar se a posição física salta mesmo quando a linha de leitura não cruza para outra página. Repetir perto da transição entre capítulos.
4. Testar retomada Home/Recentes em uma variante PT-BR/EN/ALL que não seja a ativa, refresh remoto da ficha e acesso ao inventário local com a extensão temporariamente indisponível, sem apagar dados.
5. Relatar apenas qual modo/ação reproduz o salto ou a página divergente; não é necessário enviar banco, backup ou log para continuar a análise.

Não limpar AppData, não resetar biblioteca, não mexer em dados originais do Suwayomi, não alterar extensões de terceiros, não mergear PR #1 e não iniciar migrations adicionais sem os gates definidos.
## Telemetria reforçada — leitor, Biblioteca e resolução de páginas (30/12/2026)

- Novo diagnóstico compartilhado: docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md nos dois repositórios. Ele registra o JSON schemaVersion 3, Backend Log, observações do usuário, limites das evidências e requisitos de telemetria.
- O JSON atual não registra scroll real do leitor: os dois eventos são seek Long Strip. O campo pageAfter foi capturado imediatamente após disparar uma operação assíncrona e não prova falha de navegação.
- A Biblioteca tem somente duas amostras parciais de frame gap (277,8 ms e 189,7 ms), sem contexto da virtualização, cartões montados, imagens/decode, reflow ou posição do item âncora. A queixa do usuário é de irregularidade visual da Biblioteca durante a rolagem, não apenas de velocidade do scroll.
- Próxima etapa de observabilidade: JSON/frontend deve registrar timelines limitadas de scroll/página/âncora/imagens do leitor e virtualização/cartões/imagens/reflow da Biblioteca. Backend deve correlacionar resolução de capítulo/página, MediaSource/Source ID/extension/runtime e resultados vazios/erros/cancelamentos. Os dois arquivos devem compartilhar diagnosticSessionId e requestId.
- Home: o log tem rejeições navigation_route_missing e mensagens Home.Root render failed 500, mas o usuário verificou os botões e relatou Home normal, sem sintoma visível. Classificar como anomalia não reproduzida; não declarar Home quebrada.
- Kagane: startup encontrou metadado extension_id=1840 sem JAR local (missing-local-extension-jar). O usuário não conseguiu localizar Kagane na lista de extensões. Não foi confirmado que o repositório a removeu; não houve remoção nem limpeza de registro.
- Variantes PT-BR de Manga Ball e XCOMIC aparecem no registry. Isso não prova a identidade correta de obras antigas já salvas na Biblioteca.
- Falhas de capas 403/404/DNS e uma falha TLS foram registradas separadamente; não atribuir essas falhas ao problema de páginas sem request ID correlacionado.
- Código ainda não alterado nesta etapa documental. Nenhuma migration, alteração no perfil de usuário/Suwayomi, remoção de extensão ou novo Setup.
- Correção documental: artifact ID GitHub 18208338092 aparece na metadata anterior, mas o arquivo não foi baixado para /mnt/data; o caminho sandbox anteriormente fornecido não estava verificado. Não reutilizar esse link nem afirmar verificação local do Setup. O Backend Log atual também não contém Build SHA, portanto o binário testado não está identificado por commit.
- Fonte detalhada e ordem de implementação: docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md.
### Retificação — telemetria existente da Biblioteca (30/12/2026)
- O Session Performance Measurements JSON fornecido tinha somente duas amostras agregadas library.scroll.frame_gap; isso não significa que o Moku não tenha um relatório detalhado.
- Já existe relatório separado em Configurações → Desempenho → Scroll da Biblioteca → Download. O arquivo moku-library-scroll-*.json inclui libraryScroll + appPerformance.
- O coletor existente registra range virtualizado, quantidade renderizada, scrollTop/delta/velocidade, frame gaps, long tasks e timing/erros de imagens. Inspecionado em libraryScrollDiagnostics.ts, LibraryGrid.svelte e PerformanceSettings.svelte.
- O relatório dedicado ainda não foi recebido; analisá-lo antes de alterar a coleta da Biblioteca. Possíveis lacunas no código atual: cartão âncora estável e causa explícita de reflow/layout.
- Já no leitor, o JSON atual registra seek/seleção de capítulo, mas PageView.measureScroll e LongstripViewer.captureAnchor/restoreAnchor não produzem uma timeline equivalente. Priorizar essa instrumentação sem alterar a lógica de rolagem.
### Por que uma requisição Chapter pode não falhar mesmo quando o leitor recebe zero páginas
- Código Tsunagu atual retorna []string{}, nil em chapterResolver.Pages quando a origem do capítulo e todas as alternativas de mesma língua retornam lista vazia. O pagecache converte a lista vazia da extensão em ErrNoPages para permitir fallback; depois de esgotar os candidatos, GraphQL entrega lista vazia normal.
- Por isso, Chapter com zero falhas contabilizadas no JSON não prova que as páginas foram recebidas. A nova telemetria backend deve registrar cada candidato/Source/MediaSource/runtime tentado, quantidade de URLs, cache hit/miss, vazio/erro/cancelamento e motivo do fallback, por request ID correlacionado.
- Detalhes e referências de código em docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md. Isso explica a lacuna do contador, mas não identifica ainda qual obra antiga tem identidade incorreta.
## Plano ativo — portabilidade e fontes multilíngues (30/12/2026)
- Plano detalhado criado em docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md, compartilhado nos dois forks.
- Separar três arquivos/contratos: .mokuext (repositórios + binários instalados), .tachibk (biblioteca Mihon/Suwayomi) e .mokubackup (backup completo Moku). Não confundir um com outro.
- .mokuext já tem UI e endpoints; no estado atual leva repositórios associados às extensões instaladas, binários APK/JAR/JS com SHA-256 e estado enabled/disabled. Falta validar restore end-to-end e decidir a inclusão dos repositórios remotos ainda não usados por extensões instaladas.
- Foco da correção de obras: extensões multilíngues, sem presumir que todas as fontes estejam afetadas. Preservar repository_key + packageName + Source ID e MediaSource exata ao pesquisar, adicionar, abrir Biblioteca, listar capítulos, ler páginas, retomar e gravar progresso.
- Importação .tachibk associa Source ID somente quando único; ambiguidade deve continuar não atribuída. Exportação atual ainda não preenche lastPageRead/dateFetch nem BackupHistory; corrigir e testar round-trip antes de migração limpa.
- Ordem: inventário somente leitura → round-trip .mokuext → reproduzir casos PT-BR/EN/ALL (obra nova vs importada) → corrigir a origem exata → completar round-trip .tachibk → CI/Setup único Windows x64 → validação isolada.
- Nenhuma alteração funcional, migration real, limpeza de dados ou reset de perfil nesta etapa. Critérios e limitações no plano detalhado.



## Retificação crítica do escopo — leitor e dados importados (30/12/2026)

O usuário esclareceu que os fluxos de extensão já estão funcionais: pesquisar, abrir a obra/ficha, obter e exibir capítulos e selecionar/abrir o capítulo funcionam. **Não tratar o sistema geral de extensões como quebrado.** O sintoma restante é mais estreito: em algumas obras/capítulos, só quando entra na leitura de fato o leitor falha ao obter/mostrar páginas ou apresenta a mensagem de que não há páginas/capítulo disponível. O texto exato do erro ainda precisa ser capturado; o diagnóstico de `ErrNoPages` no backend é uma possibilidade técnica, não prova de que seja a mensagem/cause do caso relatado.

A investigação deve começar no trecho capítulo selecionado → resolução da origem/capítulo → obtenção das URLs de páginas → carregamento das imagens no leitor. Capturar o erro exato e correlacionar request ID, Source ID/MediaSource, repository/package/runtime, cache, contagem de páginas e resultado empty/error/cancelled/timeout. Não alterar busca, cadastro de extensões, descoberta de fontes, ficha ou listagem de capítulos sem prova direta de regressão nesses fluxos.

A divergência PT-BR/EN observada na Biblioteca é outro problema: o usuário suspeita que vínculos de obras antigas tenham sido contaminados por exportações/importações de versões anteriores problemáticas. Comparar registros importados antigos com obras adicionadas novamente; não concluir que a extensão atual esteja errada e não reassociar por título.

O usuário planeja testar a build atual com a biblioteca esvaziada (após preservar backups), adicionar somente obras Manga Ball/X-Men e verificar idioma + leitura; em seguida adicionar várias obras para verificar rolagem e eventual relação entre volume da biblioteca e falha de leitura. Esse teste ainda não foi feito. Usar seus resultados como comparação, sem recomendar reset total de AppData nem tocar nos dados originais do Suwayomi.

**Regra de não regressão:** nenhuma correção ampla/refatoração das extensões ou do leitor. Primeiro reproduzir o capítulo que falha e localizar a etapa exata; depois fazer a menor correção necessária e manter testes para os fluxos de pesquisa, adição, ficha e capítulos que já funcionam.



## Handoff — resultado do teste limpo e prioridades atuais (30/12/2026)


## Resultado do teste em instalação realmente limpa e nova ordem de prioridades (30/12/2026)

Este registro supersede o status anterior que dizia que o teste de biblioteca limpa ainda seria executado: o usuário já desinstalou o Moku Test e removeu os dados do perfil, reinstalou a mesma build e repetiu os fluxos.

### Resultado confirmado pelo usuário

- **Leitura de capítulos — prioridade máxima:** o erro continua em algumas obras mesmo no perfil limpo. A mensagem relatada é **`This chapter has no pages`**. A obra abre, detalhes aparecem, capítulos são listados e o capítulo pode ser aberto; a falha só aparece na leitura real, quando o leitor deveria receber/exibir páginas. O usuário confirmou que a mesma extensão/caso funciona no Suwayomi standalone. Isso mostra que dados antigos importados não são condição necessária para reproduzir o erro. Ainda não prova qual camada do Moku/Tsunagu falha.
- **Idioma das fontes:** no perfil limpo, as extensões estão retornando/apresentando corretamente os idiomas. Não reabrir uma correção geral de idioma/variantes sem nova evidência. A proveniência de obras antigas importadas continua sendo uma questão separada para a etapa de migração.
- **Adicionar pela busca da própria source:** ao tentar adicionar um resultado por esse fluxo, o usuário recebe **`The source returned a different title. Nothing was added.`**. Ocorre tanto escolhendo uma pasta quanto usando Saved All; nada é adicionado.
- **Adicionar pela ficha da obra:** abrir a página real da obra e usar Add to Library funciona e permite escolher uma pasta. Porém, essa rota não oferece a opção Saved All, diferentemente do fluxo que abre a janela de escolha.
- **Popular Right Now / preview:** pelo preview, Add to folder adiciona corretamente. Portanto, os caminhos de adição não falham todos da mesma forma; não refatorar o mecanismo comum sem identificar exatamente a diferença entre as rotas.
- **Adição lenta e janela bloqueante:** algumas adições, especialmente observadas pelo usuário no XComic, levam aproximadamente 10 segundos; Manga Ball foi rápido. Durante a espera, a janela/modal mantém o usuário preso e impede continuar usando o aplicativo. Separar o tempo de resposta da extensão do bloqueio da interface: a melhoria desejada é executar a operação sem congelar/bloquear o restante da UI, com estado de progresso/resultado e proteção contra duplicação. Não atribuir automaticamente a demora ao Moku, pois pode variar conforme a extensão.
- **Scroll da Biblioteca:** adicionar cerca de 30 obras não reproduziu o problema de scroll nesta sessão. O cenário anterior tinha aproximadamente 200 obras e não foi repetido; o resultado com 30 itens é inconclusivo para o caso de grande volume.
- **Preview longo:** textos extensos de source/autor/artista/scanlator no preview de Popular Right Now podem ocupar visualmente espaço excessivo. O usuário pediu truncamento com reticências, mas classificou isso como polimento futuro, fora do escopo atual.
- **Seleção múltipla para testes:** adicionar muitas obras uma a uma é demorado; seleção múltipla/bulk add poderia facilitar testes de volume, mas não é prioridade de implementação agora.

### Ordem de execução confirmada

1. **P0 — corrigir a falha real de páginas do capítulo.** Reproduzir um capítulo que falha no perfil limpo e no Suwayomi; traçar capítulo selecionado → MediaSource/Source ID efetivo → chamada de páginas da extensão → URLs retornadas → carregamento HTTP/decodificação das imagens. Distinguir zero URLs retornadas pela extensão, resolução da origem/capítulo incorreta, erro/cancelamento/timeout e falha ao obter imagens. A mensagem `This chapter has no pages` deve ser rastreada até o ponto que a produz; não tratar como simples erro de UI.
2. **P1 — corrigir o caminho de Add from Source/Search** que retorna `The source returned a different title. Nothing was added.`, preservando os caminhos que já funcionam. Comparar a identidade/título do objeto clicado com o objeto entregue ao comando de adição; proteger Saved All e seleção de pasta com testes separados.
3. **P1/P2 — corrigir a experiência de adição lenta.** Desacoplar a espera do trabalho da janela/modal quando isso puder ser feito sem perder estado/resultado, permitir navegação no restante do app e impedir adições duplicadas. Não esconder erros nem afirmar sucesso antes de a operação confirmar.
4. **P2 — retomar a validação de migração/portabilidade:** testar .mokuext e repositórios/extensões em fixture/perfil isolado; depois importar o .tachibk exportado do Suwayomi e comparar integralmente as obras, Source IDs/idiomas, capítulos, progresso e histórico, identificando ausências/ambiguidades sem alterar o Suwayomi original.
5. **Depois de estabilidade e migração aprovadas:** recuperar funcionalidades antigas perdidas no rollback e considerar melhorias solicitadas. Preview com reticências e seleção múltipla ficam no backlog, não entram na correção P0.

### Guardrails de não regressão

- O perfil limpo mostrou que o erro de páginas persiste sem depender da biblioteca antiga. Não usar isso como motivo para reset adicional, migration ou apagar os dados do Suwayomi.
- Não mexer genericamente nas extensões, descoberta de fontes, busca, listagem de capítulos, idioma das variantes ou fluxo de leitura que já funciona. A correção deve tocar somente a transição comprovadamente defeituosa.
- Os caminhos de adição por ficha e Popular Right Now que funcionam precisam continuar funcionando; corrigir a janela de busca sem quebrar os outros caminhos.
- O teste de 30 obras não autoriza marcar scroll como resolvido; o teste equivalente a aproximadamente 200 obras continua pendente.
- Nenhuma melhoria cosmética ou funcionalidade nova deve tomar prioridade antes de P0 e dos gates de migração definidos acima.



## Evidência dos logs da sessão de 30/12/2026

O JSON schemaVersion 3 registra 969 requisições e 18 falhas agregadas, mas as 18 correspondem exatamente aos cancelamentos de PopularManga (6 Manga Ball PT-BR, 7 Manga Ball EN, 3 XCOMIC EN, 2 XCOMIC); não são falhas de leitura. Chapters, Chapter e MediaSources têm zero falhas. O JSON contém 17 eventos seek e uma seleção de capítulo, mas não registra abertura do leitor, pedido/retorno de páginas nem falha de imagem. Portanto, ainda não há correlação que explique This chapter has no pages.

O Backend Log confirma resolução de variante para Manga Ball PT-BR (extension 103, Source ID 35546023386335815) e XCOMIC PT-BR (extension 198, Source ID 1660243857802336382). Registra também uma transação titles.ForSources status=body_error às 08:06:23.524 sem causa/request ID, relevante mas insuficiente para explicar The source returned a different title. A operação AddMediaToFolder teve 67 sucessos, zero falhas, média ~778 ms e pico ~11,25 s. O FlareSolverr falhou ao iniciar Chrome e encerrou com exit status 1; isso pode afetar fontes que dependem de challenge solving, mas ainda não está correlacionado ao capítulo que falha. O trecho de backend termina às 08:07:28 e o JSON foi gerado às 08:13:55 local, deixando um intervalo final sem log backend.

Próximo gate: telemetria sanitizada/correlacionada no caminho capítulo → resolver Pages → GetPageURLs → URLs → HTTP/decode de imagens, e telemetria da comparação de identidade/título na adição pela busca. Sem refatoração geral de extensões ou alteração de schema baseada apenas nesse snapshot. Detalhes completos em docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md.


## Atualização mais recente — navegação entre capítulos e retorno no Long Strip (30/12/2026)

Novo requisito explícito: toda troca para outro capítulo (anterior, seguinte, seleção de capítulo ou avanço automático) começa na página 1 do novo capítulo. Não transportar a página/âncora do capítulo anterior. Reabrir o mesmo capítulo para retomar a leitura continua respeitando o progresso salvo.

Novo bug confirmado manualmente: perto do fim de um capítulo, ao avançar automaticamente no Long Strip para o próximo, o leitor volta a apresentar/repetir páginas anteriores. Tratar como regressão prioritária separada do problema de capítulos sem páginas. A causa não foi determinada; não presumir que seja extensão, cache ou âncora sem rastrear a transição.

O JSON limpo mais recente (08:20:52 local) registra 4 atualizações de progresso e 1 consulta DownloaderStatus, zero falhas e readerInteractions vazio. Portanto, não captura a rolagem nem a transição visual. Backend disponível até 08:18:25 local contém métricas da listagem de capítulos, não a timeline visual do leitor.

Especificação, hipóteses, telemetria e testes: [docs/READER_NAVIGATION_REGRESSION_2026-12-30.md](docs/READER_NAVIGATION_REGRESSION_2026-12-30.md). Não houve alteração funcional nesta atualização.

## Navegação do leitor e Setup integrado — 30/12/2026

### Reconciliação dos SHAs e preservação da base
- Moku Test #28 de referência: `cf6d60f6fa3a2587f6b617ecace6433f65138837`; Tsunagu pin #28: `2b49df858754d14a38e9929ca5cd04e9eaa09d40`.
- Snapshots das auditorias: Moku `88aca502827c69aa66b9cee63e10be5029d90616`; Tsunagu `f802c12980a154e85db7d29f50b3def7905be10f`.
- Heads de código usados no Setup desta rodada: Moku `dba30c9fc3d7f62d204afa3c9b07ab84e22d6879`; Tsunagu `ddd4ce57ea7a33bd4554c7c9a906f4d381586592`.
- Comparação GitHub: Moku está 877 commits à frente do #28 e 233 à frente do snapshot auditado; Tsunagu está 797 commits à frente do pin #28 e 124 à frente do snapshot auditado. Os diffs contêm correções posteriores em leitor, fontes, cache, identidade e outros fluxos. Nenhum checkout/rollback para #28 foi feito.
- O Tsunagu não recebeu alteração de código nesta rodada. Foram preservados seu resolver REST/GraphQL, paginação, identidade de Source/MediaSource, cache e testes existentes.

### Contrato físico de páginas — resultado da auditoria
- Moku monta os endpoints de conteúdo em ordem física e 1-based (`pages/1` até `pages/N`). Tsunagu converte o número REST para índice interno com `pageNumber - 1`; o sandbox mantém a URL de cada página ligada ao índice original, mesmo quando a resolução assíncrona termina fora de ordem.
- Os testes existentes cobrem a primeira, intermediária (7/10) e última página em Single, Double e Long Strip; o Double seleciona o spread que contém a página física escolhida. Os testes de sandbox também cobrem resolução fora de ordem.
- Não foi encontrada evidência que autorize inverter arrays, deslocar offsets ou alterar a ordenação devolvida pela extensão. Nada disso foi alterado.
- O relato de seleção ocasional incorreta não foi reproduzido numa execução visual integrada. Portanto, N/T mapping está coerente e coberto em testes, mas o sintoma ainda precisa de aceite manual no Setup Windows; não marcar como resolvido apenas pelo CI.

### Correção implementada — início de capítulo
- Foi removida a seleção implícita de `last`, `boundaryForward` e `boundaryBack` que podia transportar a leitura para uma página diferente de 1 ao trocar de capítulo.
- O helper `chapterStartPolicy.ts` separa troca de capítulo (`first`) de reabertura/retomada (`resume`). Trocas feitas por navegação Single/Double/Long Strip e seleção no picker iniciam na página 1. Bookmark explícito continua apontando para sua página. Reabrir/retomar o mesmo capítulo continua respeitando a página salva.
- A intenção de iniciar na primeira página permanece durante falha de carregamento e retry, sendo limpa somente após uma carga bem-sucedida. A Biblioteca, Popular e Pesquisa Global não foram alteradas.
- Moku code commit: `576802baed461adf6aebbd12f47f305fc2b355fc`. O commit seguinte `dba30c9fc3d7f62d204afa3c9b07ab84e22d6879` sincroniza este registro e aciona o workflow do Setup.

### CI e instalador integrado
- Moku Desktop Validation: run `52748760133`, success — Svelte/TypeScript, traduções, testes unitários e build frontend.
- Windows Rust Validation: run `52748760000`, success — testes nativos Tauri em Windows.
- Tsunagu CI: run `52740898324`, success — backend build/vet/test, cross-compile e sandbox Gradle no SHA exato `ddd4ce57ea7a33bd4554c7c9a906f4d381586592`.
- Windows Test Installer: run `52748760005`, success. O manifesto confirma os SHAs exatos acima; compilou backend, JAR sandbox e runtime Java 21 do mesmo checkout Tsunagu.
- Artifact ID `18241540419`; contém somente o Setup, sidecar SHA-256 e manifesto. Instalador: `Moku-Test_0.16.0_x64-setup.exe`; tamanho 125,078,037 bytes; SHA-256 `a6d69dfcd574248b559759fad418bdad08677eae2683f069d924ea73a0150e9f`. Assinatura MZ/PE e hash conferidos após extração. Artefato expira em 13/01/2027.
- O Setup está pronto para teste manual, não é release de produção.

### Aceite manual ainda pendente
1. Testar Single, Double e Long Strip, navegando para a frente/para trás e selecionando páginas 1, 7 e 10 de 10; confirmar que N abre N (no Double, o spread deve conter N).
2. Em Long Strip, rolar devagar e rápido junto às fronteiras, interromper/inverter o scroll e observar se imagens que terminam de decodificar ou capítulos anexados puxam a posição para cima/baixo. Essa causa visual não foi comprovada nesta rodada.
3. Trocar de capítulo pelo picker e pelos controles; confirmar página 1. Reabrir o mesmo capítulo por Home/Recentes e confirmar retomada do progresso; abrir bookmark e confirmar página marcada.
4. Repetir G1/F1 (refresh remoto com sucesso e falha), G2/F4 (variante não ativa em Home/Recentes), G3/F3 (origem exata da Biblioteca) e G4 (capítulos persistidos sem extensão disponível).

G1/F1, G2/F4, G3/F3 e G4 tinham caminhos source-scoped implementados no HEAD e foram auditados/preservados; nenhum foi declarado fechado por um teste Windows nesta rodada. G5 (`.tachibk` com progresso/histórico completo), ADR-0001 e Sync V2 continuam pendentes/gated. A migration 0046 existente foi apenas inspecionada; nenhum banco real foi migrado. Nenhum dado/backup do usuário ou Suwayomi, extensão de terceiros, Biblioteca, Popular, Pesquisa Global, `main`, upstream ou PR #1 foi alterado.

## Regra permanente — versão exclusiva por Setup (30/12/2026)

- A política canônica está em [docs/BUILD_VERSIONING_POLICY.md](docs/BUILD_VERSIONING_POLICY.md).
- O Setup entregue nesta rodada continua identificado como `0.16.0`, com Moku `dba30c9fc3d7f62d204afa3c9b07ab84e22d6879`, Tsunagu `ddd4ce57ea7a33bd4554c7c9a906f4d381586592` e SHA-256 `a6d69dfcd574248b559759fad418bdad08677eae2683f069d924ea73a0150e9f`.
- Próximo Setup na linha `0.16.x`: `0.16.1`. Se a base oficial `0.17.0` for adotada depois, o primeiro Setup próprio será `0.17.1`.
- A versão precisa ser igual no About do aplicativo, metadados do Windows, nome do Setup e manifesto. Cada recompilação/rollback que produza um Setup novo consome um número novo.
- O último build funcional anterior ao Setup `0.16.0` ainda não foi identificado. Não fazer rollback automático para #28 nem presumir outro SHA; confirmar pelo MD da conversa de testes que o usuário vai anexar.


## Continuidade — histórico recuperado e experimento upstream 0.17 (30/12/2026)

### Histórico do usuário
- Foram conferidos `conversa 1.md` e `conversa 2.md`. São exportações duplicadas da mesma conversa: mesmo conversation ID, 5.498 linhas e 364.448 caracteres; só muda o horário de exportação.
- Revisão consolidada: [docs/CHAT_HISTORY_REVIEW_2026-12-30.md](docs/CHAT_HISTORY_REVIEW_2026-12-30.md).
- O histórico reforça que pesquisa, detalhe, capítulos e identificação de idiomas haviam sido recuperados em grande parte. O problema primário que permaneceu foi a abertura de páginas de certos capítulos (`This chapter has no pages`), mesmo com a fonte funcionando no Suwayomi. A falha ao adicionar diretamente por Source (`The source returned a different title. Nothing was added.`) é separada.
- O usuário confirmou duas questões distintas do leitor: (1) ao mudar de capítulo, iniciar sempre na página 1; (2) Long Strip por vezes retorna/reapresenta páginas anteriores perto do fim ou durante a mudança automática. Não confundir e não declarar o segundo corrigido pelo primeiro.

### Prompt mestre de continuidade
- Prompt amplo para novas conversas: [docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md](docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md).
- O prompt delega prioridades e tarefas concretas aos documentos vivos; deve ser usado junto com `DOCUMENTATION_INDEX.md`, este handoff, `PROJECT_CONTEXT.md`, matriz, plano de feedback, ADRs e auditorias.

### Experimento upstream isolado
- Branches: [Moku experiment/upstream-0.17](https://github.com/mYagoSec/Moku/tree/experiment/upstream-0.17) e [Tsunagu experiment/upstream-0.17](https://github.com/mYagoSec/Tsunagu/tree/experiment/upstream-0.17).
- Moku experiment HEAD: `62e0b5be7abecc09555fc933af5e8542aca7cb87`.
- Tsunagu experiment HEAD: `b3baa5d95996b92f38440af04d0dc1c1ba7f6ab7`.
- Registro técnico: [docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md](docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md), idêntico nos dois forks.
- Foram adaptados seletivamente: pré-carregamento leve de metadados ao receber intenção, capas na dimensão de exibição com cache/proxy de thumbnail, pan de páginas grandes em Single/Double, e round-trip de backup para página/histórico/categorias.
- Não foi feito merge do upstream completo; não trocar IDs de variantes `@sourceId` por `package#sourceId`; não substituir a virtualização da Biblioteca ou o Long Strip do fork.
- Moku Desktop Validation run `52845785357`: success. Moku Windows Rust Validation run `52845785347`: success. Tsunagu CI run `52845193171`: success; sandbox, backend build/vet/test e cross-compile concluíram.
- Nenhum Setup foi produzido. Nenhuma alteração funcional foi aplicada à branch estável por este experimento; nenhum banco real, AppData, backup, Suwayomi ou extensão de terceiros foi alterado.

### Pendências explícitas
1. Validar que o status “salvo na Biblioteca” respeita a variante da fonte: obra salva em PT-BR não pode aparecer como salva em EN e vice-versa. IDs distintos no backend, isoladamente, não provam isso. A interface upstream de enable/disable por idioma ainda não foi portada ao modelo do fork.
2. O retorno inesperado de páginas no Long Strip continua aberto.
3. `This chapter has no pages` continua exigindo rastreamento da resposta real de páginas/resolução/renderização.
4. A rejeição de adição via Source search continua trilha separada.
5. Backup round-trip precisa passar CI e depois teste apenas em perfil descartável.
6. Não criar Setup até todos os gates e a validação visual. Se a base upstream 0.17 for aprovada para um Setup próprio, usar `0.17.1`, conforme `docs/BUILD_VERSIONING_POLICY.md`.
### Achado arquitetural confirmado — variante PT-BR/EN e status da Biblioteca

O código atual explica o indicador de Biblioteca compartilhado entre idiomas: `backend/internal/titles/titles.go:create()` usa `GetMediaByExtensionID(... LegacySourceID: 0)` para reutilizar o mesmo `Media` quando o mesmo pacote/extensão retorna o mesmo external ID em outra variante; o comentário explícito trata a variante como outra fonte do mesmo título, não como outra linha da Biblioteca. `Media.inLibrary` pertence ao `Media`, e `MediaSource` não tem um campo de estado salvo próprio. Assim, a variante EN consultada pode herdar `inLibrary=true` quando apenas a variante PT-BR foi salva. Isso não cumpre a semântica do Suwayomi relatada pelo usuário. Nenhuma correção foi feita ainda: separar exige desenho de identidade/estado por variante e migração preservando capítulo, progresso, download, tracker, pastas e Sync. Não resolver com um override superficial de UI.

## Avaliação manual do upstream Moku 0.17 — nova referência de aceitação (30/12/2026)

O usuário testou manualmente o Moku upstream 0.17 e aprovou um conjunto específico de comportamentos. O registro detalhado e os critérios estão em [docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md), com cópia idêntica em Moku e Tsunagu.

**Pontos positivos aprovados para estudo/port seletivo:**
- Mesma obra da mesma extensão salva por variantes de idioma diferentes aparece como entradas independentes na Biblioteca.
- Filtro Language na navegação por Source, menu de contexto pelo botão direito e descoberta das extensões instaladas que possuem obras.
- Agrupamento de versões do mesmo capítulo com expansor/contagem e escolha da versão exata.
- Biblioteca com ambiência/descrição melhoradas, capas disponíveis rapidamente e scroll sem espera gradual por novas levas.
- Popular Right Now carrega conteúdo/capas muito mais rápido.
- Progresso de leitura da obra e do capítulo.

**Requisitos que acompanham esses pontos:**
- Preferências globais de idioma selecionáveis e ordenadas.
- Language=ALL agrega as variantes dentro do escopo global e respeita a ordem; PT-BR e EN isolam somente cada idioma. Inglês deve ser explícito e nunca ser tratado como ALL ou ficar escondido nele.
- Mostrar origem e idioma efetivos na página da obra e em cada versão de capítulo.
- Ao abrir a página da obra, reutilizar e exibir imediatamente a capa já cacheada na Biblioteca.
- A identidade da variante precisa permanecer correta na Biblioteca, capítulos, leitor e progresso.

**Não aprovado/incerto:**
- A Pesquisa Global do upstream continua ruim e lenta; não portá-la como melhoria.
- A navegação de página e Long Strip continuam exigindo validação separada; não assumir correção nem transplantar o leitor inteiro.
- O usuário não aprovou uma integração ampla de tudo do upstream.

**Estado:** evidência manual de aceitação do upstream, não prova de implementação no fork. Nenhum código funcional ou Setup foi alterado por este feedback. A próxima integração deve comparar os símbolos/commits upstream exatos e portar os mecanismos mínimos que produzem os comportamentos aprovados.


## Port autorizado do leitor upstream Moku 0.17 — estado inicial (30/12/2026)

O usuário esclareceu que, no teste manual dele, **não percebeu o retorno/rollback de páginas no leitor do upstream 0.17**. O sintoma de retorno/repetição apareceu no fork depois do rollback amplo de código que foi feito para recuperar a Home que havia parado de funcionar. Com base nessa evidência manual, o usuário autorizou iniciar o port do leitor upstream 0.17 para o fork. Essa explicação é o contexto relatado pelo usuário; a causa exata no código ainda precisa ser comprovada.

**Branches e bases exatas**
- Moku branch isolada: `integration/upstream-017-reader-port-20261230`, criada a partir de `work/windows-desktop` SHA `986db9536f0320a7607a74112d44a56511a82cec`.
- Tsunagu branch isolada, documental nesta etapa: `integration/upstream-017-reader-port-20261230`, criada a partir de `work/windows-desktop` SHA `296015172b9d55404c51c20244ed03c43e743aa2`.
- Moku upstream 0.17.0: `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Moku PR #2: [Port upstream 0.17 Long Strip reader core](https://github.com/mYagoSec/Moku/pull/2), draft, aberta, não mesclada. Não mesclar antes do CI e aceite manual.
- A branch antiga `experiment/upstream-0.17` continua preservada e não foi promovida nem sobrescrita.

**Código adaptado até este ponto**
- Renderer Long Strip upstream adaptado para `LongstripViewer.svelte`, com chaves estáveis `chapterId + localIndex`, sem a restauração automática de âncora após cada decode/load de imagem; foram preservados janela limitada/prioridades, normalização opcional, retries/cache, epoch de seek e contrato de gestos do fork.
- `PageView.measureScroll()` usa a busca binária e a página cujo centro está mais próximo da linha de leitura, como no upstream, sem a histerese customizada que podia manter o slot anterior ativo.
- Adicionado `PanelSkeleton.svelte` do upstream.
- Portados `pagePan.ts`, `pagePan.test.ts`, `pagePanner.svelte.ts` e a geometria `inspectPanRange`; `PageView` e `MangaReader` agora deslocam páginas maiores que a viewport antes de virar, tratam wheel na borda, RTL/LTR e posicionamento de entrada/retomada.

**Limites, validação e próximos passos**
- Isto é uma integração parcial, não uma substituição completa do leitor. Single/Double e Long Strip continuam usando componentes e contratos do fork em parte; sistemas de progress/history e Tsunagu não foram trocados integralmente.
- CI anteriores identificaram e ajudaram a corrigir incompatibilidades de handler pointer/mouse introduzidas pelo port. Não reduzir cobertura para ocultar erros.
- Moku Desktop Validation e Windows Rust Validation precisam terminar em sucesso no HEAD exato que contém o código e a documentação atuais; consultar os runs mais recentes antes de marcar CI como verde.
- Não foi gerado Setup, nem houve teste manual deste port no Windows. **Não declarar rollback corrigido** até validar no Windows em Long Strip perto do fim e durante auto-append/transição, além de scroll reverso, seek, retomada, Single/Double, pan, wheel e RTL/LTR.
- Nenhuma alteração foi feita em `work/windows-desktop`, `main`, upstream, Tsunagu funcional, Home, banco, AppData, dados/backup Suwayomi, extensões de terceiros ou PRs preexistentes.


### Addendum — panner do 0.17 e correção do primeiro CI (30/12/2026)

O port foi ampliado com o panner oficial 0.17 para páginas maiores: `pagePan.ts`, `pagePan.test.ts`, `pagePanner.svelte.ts`, geometria `inspectPanRange` em `inspectGestures.ts`, integração no `PageView` e roteamento em `MangaReader`. O pan é tentado antes de virar páginas Single/Double, com wheel, RTL/LTR e canto de entrada; o offset salvo do capítulo/página deve ser preservado na retomada.

O CI encontrou uma duplicação de `clampInspectPan` após o port da geometria. Ela foi removida no Moku SHA `c0a071900719ad824cf088d122b15ffcf4f3581c`. O Execution Log contém os runs que falharam em heads anteriores e esse ajuste. O código permanece parcial; aguardar CI no HEAD atual, revisar eventuais novos erros e só então avançar a próxima fatia. Ainda não há Setup nem teste manual; não declarar rollback corrigido.


### Resultado de CI — primeira fatia do port (30/12/2026)

No Moku SHA `147748ad7cc90fa05aed3fb130cac4aec478a6e2`, Moku Desktop Validation run `52882624970` concluiu **success** (Svelte/TypeScript, traduções, unit tests e build de produção). No Windows Rust Validation run `52882624926`, a etapa de testes Rust nativos concluiu **success**, mas o job ainda aparecia em limpeza/cache posterior no último snapshot; verificar o estado final do workflow antes de registrar o run como integralmente concluído. Sem Setup e sem teste visual/aceite manual até agora. O rollback não está declarado resolvido.


### Addendum — retenção Long Strip e ProgressSaver (30/12/2026)

O port ganhou mais duas peças do leitor upstream 0.17:
- Retenção limitada no Long Strip, mantendo o capítulo atual e dois anteriores. A remoção de capítulos antigos usa o slot ainda visível como âncora e ajusta a posição de scroll; após a reconciliação do DOM, o índice da página ativa é recalculado para não deixar o salvamento de progresso apontando para o índice removido.
- `ProgressSaver` isolado em `src/lib/components/media/manga/lib/progressSaver.ts`, com testes. O componente flush pendente ao trocar capítulo/obra, coalesce atualizações no mesmo capítulo e mantém o campo `completed` do fork.

Commits Moku: `61dbb338d52faaff62dd111c78770d9fbcfdab50`, `9513ca906049e77cc457a18a3bcfffa434e6b19c`, `4a3deb640f8f88921da8584e96f1b622cd8c27f2`, `6f819043287b91c3067878e0d49050cf523f344a`, `ac542d8cf6c2cad649ebb248b49601b39b35bbd3`, `aaacf803519367fa94edd4881292f799abea93e2`. O CI iniciado no HEAD anterior ao ProgressSaver precisa ser substituído por validação no HEAD atual. Sem Setup e sem teste manual/aceite do usuário; rollback não declarado corrigido.


### Addendum — retenção, progresso e zoom/pan após revisão mais ampla (30/12/2026)

Foram portadas mais três diferenças do leitor upstream 0.17:
- Long Strip agora retém o capítulo atual e dois anteriores, usando uma âncora visível para remover os mais antigos sem salto. O índice de leitura/progresso é corrigido depois que o DOM é reconciliado.
- ProgressSaver saiu da lógica inline do MangaReader e agora tem módulo + testes. Flush acontece na troca de capítulo/obra; posições no mesmo capítulo são coalescidas; o payload do fork, inclusive completed, foi preservado.
- A geometria de pan agora combina a matriz de transformação com o CSS zoom real do .inspect-wrap. Isso adapta o algoritmo do upstream ao fato de o fork manter CSS zoom em Single/Double; sem esse ajuste, o panner poderia calcular limites incorretos.

CI intermediário: Desktop run 52883405741 passou no SHA 9513ca9 (antes do ProgressSaver); Desktop run 52883718957 falhou exclusivamente por tipo do mock nos novos testes ProgressSaver, corrigido no SHA 760da68f. Windows runs intermediários foram cancelados por commits posteriores. CI completo do HEAD atual 760da68f ainda precisa ser confirmado. Nenhum Setup/teste visual/aceite manual ainda; não marcar rollback resolvido.


### Resultado de validação — revisão consolidada do leitor (30/12/2026)

No Moku HEAD de código `690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d`, Desktop Validation run `52884412005` concluiu success: Svelte/TypeScript, traduções, 618 testes unitários (618 pass / 0 fail) e build de produção. Windows Rust Validation run `52884412020` teve o passo `Run Windows Rust unit tests` concluído em success; as etapas pós-cache ainda apareciam em execução na última consulta, então confirmar o fechamento do workflow antes de chamar o run inteiro de concluído.

Depois da rodada intermediária, ProgressSaver foi desacoplado do import runtime de Tsunagu e recebe uma função injetada; MangaReader injeta o sender real. Também foi corrigida a seleção de página ativa durante append: anexar o capítulo seguinte preserva o índice; trocar capítulo-base reseta; trim recalcula a posição após o DOM; a identidade da obra agora é observada no efeito que faz flush de progresso.

O port continua sem Setup e sem teste manual/aceite no Windows. Não declarar rollback corrigido. A PR #2 permanece draft e não mesclada.


### Addendum — Setup candidato Moku Test 0.17.1 gerado (31/12/2026)

O workflow Windows Test Installer #200 concluiu com success: https://github.com/mYagoSec/Moku/actions/runs/52897308471. O artefato Actions 18303002278 contém somente:
- Moku-Test_0.17.1_x64-setup.exe (125.082.370 bytes)
- Moku-Test_0.17.1_x64-setup.exe.sha256
- BUILD-MANIFEST.txt

SHA-256 do Setup: 9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831. O checksum foi recalculado sobre o executável extraído do artefato e conferiu com o sidecar. O ZIP continha exatamente esses três arquivos, sem pacote portable ou formatos extras.

Validações no Moku SHA 0aea6bb254629ce4c2cdee75e861f5921fa2deaa: Desktop Validation run 52897316109 success, 618/618 testes; Windows Rust Validation run 52897316069 success. Tsunagu SHA 296015172b9d55404c51c20244ed03c43e743aa2, CI run 52856369118 success; o backend Windows, sandbox JAR e runtime Java reduzido foram construídos do fork. Manifesto registra os mesmos SHAs e runs.

O Setup foi compilado com target x86_64-pc-windows-msvc, nome Moku Test, identificador separado io.github.MokuProject.Moku.Test e hooks NSIS de teste vazios; não há ações globais de encerramento de processos ou firewall. A inspeção estática do envelope NSIS retorna PE32/i386 (launcher); não foi extraído/inspecionado separadamente o executável interno. Confirmar a arquitetura do aplicativo instalado no Windows.

Próximo passo obrigatório: instalar o candidato Moku Test e executar aceite manual do leitor. Validar Long Strip com 4+ capítulos, append automático, fim/transição, scroll para trás, trim, progresso/retomada e Single/Double com pan/zoom/wheel/RTL/LTR. A regra permanece: capítulo novo começa na página 1; reabrir o mesmo capítulo retoma o progresso.

O Setup estar gerado e o CI estar verde não prova que o rollback foi corrigido. Não mesclar PR #2, não alterar work/windows-desktop e não tratar o aceite manual como concluído antes do teste do usuário.


## Retificação de prioridade após teste do Moku Test 0.17.1 — 31/12/2026

### Decisão explícita do usuário — ordem obrigatória

O usuário testou o Setup **Moku Test 0.17.1** e reportou que o leitor ainda apresenta os problemas anteriores e que o retorno/repetição de páginas no Long Strip está mais frequente. Também reportou que a barra inferior de progresso/página fica parcialmente cortada quando a janela não está maximizada, aparecendo inteira somente em tela cheia.

A ordem solicitada e autorizada a partir de 31/12/2026 é:

1. **Primeiro:** recuperar e integrar corretamente o leitor do Moku upstream 0.17 no fork, corrigir o retorno/repetição do Long Strip e fazer a barra inferior respeitar o tamanho da janela.
2. **Depois:** voltar às funcionalidades de extensões aprovadas no teste do Moku upstream 0.17, conforme a lista canônica em `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`.
3. A etapa de extensões só começa depois que o leitor passar os gates de código/CI e a validação funcional no Windows. Não fazer merge da PR/branch experimental sem aprovação explícita.

Esta decisão **substitui a ordem extension-first registrada em 29/12/2026**. Não significa autorização para merge amplo do upstream, mexer em `main`, alterar dados locais, backups ou extensões de terceiros. Pesquisa Global continua fora do escopo aprovado.

### Evidência do teste 0.17.1

- O usuário relata que o Long Strip continua mostrando páginas anteriores/rollback e que o sintoma piorou.
- A barra de progresso/página no rodapé não se adapta corretamente à janela não maximizada.
- Não foi fornecido log da sessão, gravação ou reprodução passo a passo nesta mensagem; a frequência exata e a causa raiz ainda precisam ser rastreadas.
- O build 0.17.1 passou CI e gerou Setup, mas isso não satisfaz aceite visual/funcional.

### Diagnóstico do código e correção experimental iniciada

- Moku base branch `work/windows-desktop`: exact SHA `986db9536f0320a7607a74112d44a56511a82cec`.
- Moku branch experimental antes da correção: `integration/upstream-017-reader-port-20261230` SHA `3d24b1db2e5f91545a83916d8ff5d0bb0392ccb0`.
- Tsunagu branch experimental antes da atualização documental: `integration/upstream-017-reader-port-20261230` SHA `df7f75bb86ed5965e2c0fcbaac77fe514e22b1d7`.
- Moku upstream 0.17.0: SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Revisão do LongstripViewer identificou que a 0.17.1 deixou `captureAnchor()`/`restoreAnchor()` vazias e passou a inserir imagens sem decodificar previamente a proporção real. A build anterior do fork pré-decodificava e preservava a página sob a linha de leitura. Essa diferença é uma hipótese forte para deslocamento visual por reflow, não uma causa raiz já provada.
- A `ReaderProgressBar.svelte` mantinha largura baseada em `100vw`; não havia adaptação específica ao contêiner do leitor/janela.

Correção experimental commitada no Moku: `7932af56fbad07a370e79477aaa4c6a40bc74ce7` (Long Strip: pré-decode e âncora da página ativa; mesma regra de seleção de página em PageView e âncora; cancelamento da restauração em navegação manual; barra inferior limitada à largura real do contêiner). PR #2 permanece draft e não mesclada.

### Gates e próximo passo

- Moku Desktop Validation run `52920742286`: queued no commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7`.
- Moku Windows Rust Validation run `52920742289`: queued no mesmo commit.
- Nenhum Setup novo foi gerado. Não reutilizar a versão 0.17.1; seguir `docs/BUILD_VERSIONING_POLICY.md` apenas depois de CI e aceitação.
- Após CI: revisar logs/diff, corrigir eventuais falhas e validar manualmente Long Strip por 4+ capítulos, append automático, scroll para trás, trim, troca de capítulo, retomada, e barra inferior em janela redimensionada/não maximizada. Só então iniciar a fase de extensões.


## Fechamento dos workflows de validação da correção do leitor — 31/12/2026

Os dois workflows concluíram com sucesso no SHA exato do código Moku `7932af56fbad07a370e79477aaa4c6a40bc74ce7`:
- [Moku Desktop Validation — run 52920742286](https://github.com/mYagoSec/Moku/actions/runs/52920742286): success; Svelte/TypeScript, traduções, 618/618 unit tests e production frontend build.
- [Windows Rust Validation — run 52920742289](https://github.com/mYagoSec/Moku/actions/runs/52920742289): success; Windows Tauri library tests, 13 passed / 0 failed.

Isso libera a validação visual/funcional no Windows, mas **não prova que o rollback foi corrigido**. Nenhum Setup novo foi produzido. O próximo gate continua sendo sessão Long Strip 4+ capítulos, append, scroll reverso, trim, troca de capítulo, retomada e redimensionamento da janela; depois do aceite do leitor, iniciar a etapa de extensões.


## Comparação estrutural do leitor upstream 0.17 com o fork — 31/12/2026

Comparação das árvores Git no upstream Moku SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b` e no fork após a correção do leitor:
- A área `src/lib/components/media/manga/` tem 33 entradas no tree upstream e 51 no fork (incluindo entradas de diretório).
- O único arquivo-fonte existente no upstream e ausente com o mesmo caminho no fork é `lib/pageTurn.svelte.ts`. O comportamento equivalente de animação de virar página/spread aparece diretamente em `PageView.svelte` do fork (`runPeelAnim`, `runSpreadPeelAnim`, geometria/easing de peel e flip); não foi adicionado arquivo duplicado.
- O fork tem 19 helpers/testes adicionais que não estão no upstream, incluindo chapter start policy, transition epoch, scroll anchor, seek activation, strip append guard, load window, page grouping e normalização. Devem ser preservados e validados, não descartados por cópia de pasta.
- Existem diferenças de conteúdo em 22 caminhos compartilhados, incluindo MangaReader, PageView, ReaderControls, ReaderOverlay, ReaderPresetPanel, ReaderProgressBar, viewers, page/chapter loaders, navigation, progress saver, gestures e reader state. Muitas contêm integrações próprias (Tsunagu, origem/idioma, seek, cache, progresso e proteções); uma diferença de hash não significa por si só função ausente.

**Limite:** esta é uma comparação estrutural e uma inspeção direcionada da lógica de page turn, não prova de paridade comportamental completa. O port permanece em validação funcional. A correção do Long Strip/barra no commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7` passou CI, mas aguarda teste visual/funcional real no Windows. A fase de extensões continua depois do aceite do leitor.


## Ajuste da ordem de trim do Long Strip em paridade com upstream — 31/12/2026

A comparação do fluxo real de trim no upstream 0.17.0 e no fork encontrou uma divergência adicional:
- Upstream `PageView.svelte`: dentro do callback síncrono passado a `holdInPlace`, remove os chunks e chama `strip.notifyScrollCenter(...)` imediatamente; depois `holdInPlace` aguarda `tick()` e ajusta o scroll físico.
- Fork anterior: removia os chunks no callback, mas aguardava o `.then()` de `holdInPlace` para reindexar `lastCenterIdx`, recuperar `flatPages[nextCenter]`, corrigir `lastTrackedPage/Chapter` e notificar o centro. Isso aplicava a reindexação após o DOM tick usando o índice capturado antes da mudança.

A ordem tardia não é idêntica ao upstream e poderia reaplicar um índice antigo depois da atualização da lista visual; é uma causa plausível para rollback próximo ao trim/auto-append, mas não é causa raiz comprovada sem sessão reproduzível.

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51` ([diff](https://github.com/mYagoSec/Moku/commit/ccfcffd8e99c02c3f78c305769f20bf19fd1aa51)) corrige a ordem:
- calcula a página atual retida antes de alterar a lista;
- atualiza raiz, chunks, índice rebaseado e dados de página local no mesmo callback síncrono da mutação;
- chama `notifyScrollCenter(nextCenter)` antes que `holdInPlace` aguarde `tick()`;
- preserva as proteções/identidade local do fork.

O commit altera somente `src/lib/components/media/manga/PageView.svelte`. Aguarda CI. A aceitação funcional real no Windows permanece pendente; não gerar Setup ainda.


### CI da correção do trim — resultado em 31/12/2026

No commit de código Moku `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`:
- [Desktop Validation run 52922514808](https://github.com/mYagoSec/Moku/actions/runs/52922514808): success; Svelte/TypeScript sem erros (41 warnings), traduções, 618/618 testes e build frontend de produção.
- [Windows Rust Validation run 52922514773](https://github.com/mYagoSec/Moku/actions/runs/52922514773): success; 13/13 testes, zero falhas.

CI verde não prova correção visual do rollback. Sem Setup novo e sem teste manual Windows; aguarda validação do Long Strip com append/trim e barra em janela não maximizada.


## Candidato Moku Test 0.17.2 gerado — 31/12/2026

<badge color="success">Setup gerado e checksum conferido</badge>

O workflow [Windows Test Installer #52924743080](https://github.com/mYagoSec/Moku/actions/runs/52924743080) terminou com `success` e publicou o candidato **Moku Test 0.17.2**.

### Revisões e validações

- Moku: `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`, branch `integration/upstream-017-reader-port-20261230`.
- [Moku Desktop Validation #52924748717](https://github.com/mYagoSec/Moku/actions/runs/52924748717): success; 622/622 testes, zero erros Svelte/TypeScript (41 warnings), traduções e build frontend passaram.
- [Windows Rust Validation #52924748716](https://github.com/mYagoSec/Moku/actions/runs/52924748716): success; 13/13 testes Windows passaram.
- Tsunagu empacotado: `296015172b9d55404c51c20244ed03c43e743aa2`, branch `work/windows-desktop`; [CI #52856369118](https://github.com/mYagoSec/Tsunagu/actions/runs/52856369118): success.
- Tsunagu não recebeu mudança funcional nesta etapa.

### Instalador

- Arquivo: `Moku-Test_0.17.2_x64-setup.exe`
- Tamanho: 125.088.147 bytes.
- SHA-256: `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3`.
- Artifact id: `18314685385`; ZIP: 124.824.872 bytes, SHA-256 `ebdae4a47bed5b476cb930c35cccf27fb2e43a68143af3455833fc8f4cdeefb9`; expira em 14/01/2027 07:55 UTC.
- O ZIP contém exatamente Setup, sidecar SHA-256 e `BUILD-MANIFEST.txt`. O SHA-256 do Setup foi recalculado após extração e coincide com o sidecar/manifesto.

### Aceite funcional ainda pendente

Este é um candidato para validação manual, não prova de que os defeitos foram resolvidos. Testar Long Strip por 4+ capítulos, auto-append, trim repetido, rolar para trás/frente durante carregamento/trim, evitar páginas antigas, abrir capítulo diferente na página 1, retomar o mesmo capítulo e conferir o rodapé em janela restaurada/redimensionada com `readerContainerized`.

A ordem permanece reader-first. Não iniciar extensões antes do aceite do leitor. PR #2 continua draft e sem merge.
