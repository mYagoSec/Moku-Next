# Handoff de continuidade — confiabilidade da leitura (29/12/2026)

**Estado:** continuidade ativa. Código do leitor e retomada alterado na rodada de 29/12; ver o registro de implementação, CI e gates ao final deste documento.  
**Objetivo imediato:** corrigir regressões de leitura já existentes, usando a build Moku Test atualmente em validação como referência de comportamento e as três auditorias em \`docs/audits/\` como especificação técnica. Não adicionar funcionalidades novas.

## 1. Baseline de runtime escolhido pelo usuário

O usuário reinstalou e está testando o **Moku Test #28 (0.16.0, Windows x64)**, build que havia sido entregue anteriormente e que ele escolheu como base comportamental para a próxima rodada.

Identificadores históricos confirmados:
- Windows Test Installer workflow run: \`50870716123\`.
- SHA do workflow/build: \`810df29f0a189afd58abb07eafbc1870f164a641\`.
- Commit funcional do Moku: \`cf6d60f6fa3a2587f6b617ecace6433f65138837\`.
- Commit/pin do Tsunagu: \`2b49df858754d14a38e9929ca5cd04e9eaa09d40\`.
- Artifact Actions ID: \`17469306566\`.
- ZIP SHA-256: \`7a7947c0d24f53d33cc763cdbfb7050f3970f77d73980f4060970b5e214cb54f\`.
- Setup interno: \`Moku Test_0.16.0_x64-setup.exe\`, SHA-256 \`9c2572d57476598d488528533b874025986b1a64ff12faf1c02e652ff60f9837\`.

**Não confundir** o runtime #28 com os SHAs de código analisados pelas auditorias de 28/12. Os snapshots de código dos relatórios foram Moku \`88aca502827c69aa66b9cee63e10be5029d90616\` e Tsunagu \`f802c12980a154e85db7d29f50b3def7905be10f\`. A branch Moku inclui um commit documental posterior, \`acbaccdbe08883748be8b028eacbdd51d242ee09\`; o código funcional auditado continua no snapshot \`88aca502...\`.

Antes de implementar, compare os commits do #28 com os snapshots auditados e identifique quais mudanças funcionais ocorreram depois do #28. **Não** faça checkout cego do commit antigo, não descarte correções posteriores sem análise e não assuma que o HEAD mais recente é o runtime que o usuário está testando. Preserve a branch atual e trabalhe numa branch de correção isolada quando necessário. Não faça reset destrutivo nem force-push.

## 2. Procedimento de instalação e dados — fato a preservar

Na retomada de 29/12, o usuário:
- apagou as duas pastas de dados do Moku Test indicadas anteriormente (AppData/Roaming e Local AppData do identificador Moku Test);
- **não apagou a pasta/dados que ele identifica como Tsunagu**;
- abriu o Setup, usou a opção de desinstalação com remoção dos arquivos do programa, instalou novamente o Moku Test #28 e importou o backup que já possuía.

Não afirmar que o banco do Tsunagu foi zerado. Antes de qualquer operação em banco, localizar e identificar os caminhos reais do perfil e conferir schema/migrations. Não pedir ao usuário para apagar mais pastas, reinstalar novamente ou enviar arquivos/logs como pré-condição. O backup original deve continuar preservado.

## 3. Resultado manual mais recente do usuário

Após a instalação e a importação do backup, o usuário relatou em 29/12:

**Comportamentos bons ou aceitáveis**
- Biblioteca está carregando rapidamente.
- Popular Right Now está carregando rapidamente.
- Pesquisa Global está rápida e retorna resultados adequadamente.
- As capas podem demorar um pouco na primeira carga, especialmente enquanto extensões estão sendo atualizadas; depois aparecem. O usuário considera o resultado aceitável.
- A abertura da ficha/lista de capítulos tem alguma demora, mas não foi considerada bloqueadora neste momento.

**Problemas que continuam**
1. **Leitor: salto/instabilidade durante a leitura.** Enquanto o usuário lê, o conteúdo/posição pode “bugar” e saltar para cima ou para baixo, aparentemente sem uma sequência óbvia. Ainda não há causa ou gatilho reproduzível confirmado.
2. **Leitor: seleção de página pode abrir outra página.** Exemplo relatado: clicar na imagem/posição correspondente à página 7 de 10 pode levar a uma página diferente. O usuário disse que isso ocorre menos frequentemente que o salto geral.
3. **Biblioteca: problema de scroll permanece**, mas o usuário pediu explicitamente para deixar isso para depois e priorizar o fluxo de leitura.

Não atribuir os sintomas a extensões ou ao Suwayomi sem evidência. As extensões testadas no Suwayomi são consideradas funcionais; investigar primeiro a integração Moku/Tsunagu, o estado do leitor, o mapeamento de páginas e as corridas de carregamento.

## 4. Escopo autorizado — correções, não funcionalidades

O usuário foi explícito: **não é hora de adicionar funcionalidades**. O trabalho desta frente é corrigir os problemas já existentes e os bloqueios de leitura documentados pelas auditorias.

### Prioridade imediata: estabilidade e navegação do leitor

Investigar primeiro, com rastreamento de estado e testes:
- identidade da obra, capítulo, fonte e página ativa durante scroll, clique, troca de capítulo e retomada;
- mapeamento entre número de página exibido (1-based), índice interno, número usado na URL de conteúdo e posição real da lista retornada;
- seleção de página por miniatura/controle/indicador: selecionar N de T deve sempre abrir exatamente N;
- se eventos de pointer/click/scroll são processados duas vezes ou em ordem incorreta;
- se uma resposta de imagem/página antiga, prefetch ou decode tardio pode sobrescrever o estado atual;
- se imagens que terminam de carregar alteram a altura do conteúdo e deslocam o scroll/âncora;
- proteção contra respostas obsoletas ao navegar rapidamente, cancelar loads e mudar de capítulo;
- consistência entre Single, Double e Long Strip, sem presumir que todos usam o mesmo mecanismo;
- preservação do progresso e da posição depois de navegar, voltar, reabrir e retomar.

O bug de “página 7 de 10 abre outra” e os saltos de scroll são relatos distintos até que testes provem uma causa comum. Não corrigir por tentativa mudando simplesmente a ordem global dos capítulos/páginas, invertendo arrays ou ajustando offsets sem provar o contrato da extensão e da API.

### P0 de leitura identificados na correlação das auditorias

- **G1/F1 — Atualizar capítulos na ficha não consulta a fonte.** Corrigir o caminho de refresh para executar sincronização remota real quando apropriado e apresentar falha real, sem falso sucesso. A auditoria comprovou que o caminho com fonte selecionada envia apenas \`chapters\`/\`resumePoint\`, sem \`syncChapters\`.
- **G2/F4 — leitura/retomada por variante não ativa.** A retomada via Home/Recentes/leitor pode buscar apenas a fonte ativa e falhar para capítulo de outra variante; conferir também contagem de não lidos e persistência do progresso da fonte exata.
- **G3/F3 — abrir obra da Biblioteca pode resolver a variante preferida do backend em vez da fonte exata da obra.** Preservar a origem/variante que pertence ao registro da Biblioteca; nunca introduzir fallback global PT-BR → EN. PT-BR, EN e ALL são identidades/escopos reais, não preferências que autorizam trocar a fonte.
- **G4 — capítulos locais não devem desaparecer da ficha/leitura quando a extensão/variante não está disponível.** Separar o que é leitura local de dados já armazenados das operações remotas que exigem runtime.

A prova de leitura precisa atravessar a cadeia real: obra → source exata → capítulo → rota de conteúdo → páginas/imagens reais → progresso/retomada. Nome de extensão na interface, resposta HTTP 200 ou CI verde não são prova suficiente.

### P1 e gates posteriores da auditoria

- F2/G6: trigger legado de \`0026_title_sources.sql\` pode religar fonte/obra só por \`packageName\`, ignorando repositório/proveniência. Exige migration corretiva e testes em schema sintético; nunca auto-reparar vínculos ambíguos.
- G5: \`.tachibk\` não preserva atualmente \`last_page_read\`/histórico embora o protobuf tenha os campos. Definir compatibilidade e testes de round-trip; manter leitura de formatos antigos.
- ADR-0001: identidade composta por repositório, pacote, source ID e runtime ID é parcialmente aplicada. Não remover constraints nem aplicar migration no banco real sem gates de backup, integridade, IDs/FKs, rollback e compatibilidade.
- Moku Sync V2 continua incompleto/desabilitado; não anunciar nem ativar capabilities parcialmente implementadas.
- Lifecycle de instalação/extensões, fontes obsoletas, colisões multi-repositório e desempenho continuam no inventário da auditoria, mas não devem desviar a primeira correção do leitor.

## 5. Fontes obrigatórias antes de qualquer alteração

Abrir o índice e os documentos completos; este handoff não substitui a documentação.

**Moku**
- \`DOCUMENTATION_INDEX.md\`, \`README.md\`, \`CURRENT_HANDOFF.md\`, \`PROJECT_CONTEXT.md\`, \`USER_FEEDBACK_AND_REMEDIATION_PLAN.md\`, \`PROJECT_READINESS_MATRIX.md\`, \`MOKU_TEST_DIAGNOSTICS_2026-12-21.md\`;
- \`docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md\`;
- \`docs/adr/0001-repository-scoped-extension-identity.md\`;
- **ler integralmente os três relatórios do Cloud/Claude:**
  1. \`docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md\`
  2. \`docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md\`
  3. \`docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md\`

**Tsunagu**
- \`README.md\`, \`CURRENT_HANDOFF.md\`, \`PROJECT_CONTEXT.md\`, \`USER_FEEDBACK_AND_REMEDIATION_PLAN.md\`, \`PROJECT_READINESS_MATRIX.md\`;
- \`docs/adr/0001-repository-scoped-extension-identity.md\`.

Use \`DOCUMENTATION_INDEX.md\` para descobrir os demais Markdown e consultar os arquivos históricos quando forem relevantes. Leia as duas cópias de \`PROJECT_CONTEXT.md\` e \`CURRENT_HANDOFF.md\`; mantenha-as byte a byte idênticas quando forem atualizadas. As auditorias são snapshots de 28/12/2026: confronte cada achado com o código que será realmente alterado.

## 6. Regras de trabalho e proteção

- Repositórios: \`mYagoSec/Moku\` e \`mYagoSec/Tsunagu\`.
- Branches de trabalho: \`work/windows-desktop\`; nunca trabalhar em \`main\`, upstream ou branch original.
- Tsunagu PR #1 permanece draft/open e não pode ser mesclada sem autorização explícita.
- Não alterar dados originais do Suwayomi, extensões de terceiros, bibliotecas do usuário ou backups originais.
- Não pedir ao usuário para enviar ZIPs/logs/JSONs como condição para prosseguir. Usar código, testes, documentação e diagnósticos já disponíveis; pedir apenas validação manual simples quando o resultado depender do PC dele.
- Não apagar testes, caches do leitor, proteção contra respostas obsoletas, lazy loading ou limites de concorrência só para simplificar.
- Não introduzir polling, prefetch excessivo, scans ou trabalho de fundo que concorram com o leitor, CPU, RAM, disco externo ou SQLite.
- Não fazer otimização de performance sem medição comparável. Preservar a rapidez de Biblioteca, Popular e Pesquisa Global observada pelo usuário.
- Não fazer Setup pequeno a cada commit. Acumular correções coesas, executar CI exata e gerar um único candidato integrado quando os gates permitirem.
- Atualizar documentação em cada marco substancial. Nunca afirmar que um bug foi corrigido apenas por teste unitário se ainda faltar validação integrada no Windows.

## 7. Sequência recomendada

1. Confirmar refs, histórico, SHAs e diferenças entre runtime #28 e snapshots auditados; verificar quais mudanças do pós-#28 devem ser preservadas.
2. Mapear a implementação do leitor no Moku e as rotas de capítulos/páginas do Tsunagu; desenhar o fluxo de estado e as identidades envolvidas.
3. Criar casos de reprodução determinísticos para seleção de página, scroll/jump, carregamento tardio, cancelamento e troca de capítulo.
4. Corrigir primeiro a causa comprovada do leitor com testes de regressão.
5. Corrigir G1–G4 em blocos pequenos, preservando source ID/idioma e leitura local.
6. Executar testes focados, suítes Moku, Go/Kotlin/Rust pertinentes e CI para os SHAs exatos.
7. Preparar um único Setup integrado e pedir ao usuário validação curta dos casos de leitura. Registrar resultado e atualizar handoff/matriz.
8. Só depois avançar nos gates P1 de backup, trigger e identidade composta.

## 8. Critérios de aceite do leitor

- Selecionar qualquer página exibida como N/T abre a página N correta, inclusive início, meio e última página.
- Scroll para cima/baixo e navegação contínua não provocam saltos inesperados, troca de capítulo ou regressão de página.
- Long Strip, Single e Double não entram em estado visual inconsistente quando páginas são carregadas/decodificadas fora de ordem.
- Respostas atrasadas/canceladas não alteram o capítulo ou a página atualmente selecionados.
- Avançar/voltar de capítulo, reabrir a obra e retomar mantêm capítulo, fonte e progresso corretos.
- A cadeia chega a imagens reais da source escolhida, sem troca de idioma ou fonte não solicitada.
- Não há regressão perceptível na rapidez atual de Biblioteca, Popular Right Now ou Pesquisa Global.

**Regra de precedência:** este handoff e o feedback manual de 29/12 prevalecem sobre notas antigas que declaravam seek/Chapter Picker encerrados em builds posteriores. Esses estados devem ser reavaliados na build #28 em uso; não marque como resolvidos até o usuário confirmar a leitura no Windows.

## Atualização da execução — 29/12/2026

O trabalho desta rodada preservou o HEAD pós-auditoria e a referência comportamental #28. Não houve checkout/reset para #28.

### SHAs e CI
- Moku: 02c6b37205137f16f8fc3e79e6faa9d857f9345c.
- Tsunagu: 1accbeaf4f958d57e091e884427ebd0afb483c2f (sem alteração de código nesta rodada).
- Moku Desktop Validation run 52618876754: sucesso; 581/581 testes, build de produção, check Svelte/TypeScript com 0 erros.
- Moku Windows Rust Validation run 52618876733: sucesso.
- Tsunagu CI run 52608213405: sucesso em backend e sandbox.

### Correções desta rodada
- Fallback de peel agora exige mesma identidade de capítulo/página e ausência de outra virada ativa. Double não inicia boundary flip depois de uma tentativa de spread flip obsoleta.
- Long Strip aplica a razão real decodificada da imagem ao slot antes da troca do placeholder pela imagem.
- O mapeamento da página física para a posição paginada está centralizado e coberto por testes de início, meio e fim; Long Strip mantém a resolução local dentro do capítulo exato.
- A retomada não escolhe um capítulo de outra variante quando o ID salvo não está no inventário carregado. Home preserva e abre a rota do capítulo persistido.
- Refresh cancelado não é reportado como sucesso.

### Estado das prioridades G1–G4
- G1/F1: o caminho force/source-scoped consulta remotamente e lê o inventário persistido da fonte; cancelamento/falha não pode virar sucesso. Exige teste manual com fonte real.
- G2/F4: ID exato do capítulo e progresso são preservados entre inventários; exige validação Home/Recentes em variantes diferentes.
- G3/F3: o código seleciona a origem salva da Biblioteca antes de montar os requests; exige validação PT-BR/EN/ALL real.
- G4: rota de capítulo e consulta de capítulos usam a linha MediaSource persistida por ID, sem resolver outra extensão; exige validação com extensão indisponível e conteúdo baixado/local.

F2/G6, G5/.tachibk e a implementação de identidade composta ADR-0001 continuam pendentes. Nenhuma migration foi aplicada, nenhum banco real foi modificado, e Sync V2 continua desabilitado/incompleto. Biblioteca, Popular e Pesquisa Global não foram alterados nesta rodada.

**Não declarar o leitor aprovado nem produzir Setup integrado antes da validação manual no Windows** dos modos Single, Double e Long Strip, incluindo seleção N/T, scroll durante carregamentos atrasados, troca de capítulo e retomada por variante.


## Addendum — leitor corrigido e Setup para aceite manual (29/12/2026)

A divergência de âncora Long Strip foi corrigida em Moku `9e18f35623fddc31be83e721362879994a1a63a2`: PageView e LongstripViewer compartilham `findReadLineSlotIndex`. Os testes cobrem slots inicial/intermediário/final, gaps, limites, geometria inválida e late reflow de 200 px. Moku Desktop e Windows Rust passaram nos runs `52648158485` e `52648158509`.

O contrato 1-based de página e a ordem da source foram preservados; não se alterou offset ou array sem reprodução. Tsunagu adicionou `PageResolutionTest` para concorrência fora de ordem e URL já presente. Na primeira CI do teste, sandbox/Gradle e Go build/vet/test passaram; cross-compile ainda estava ativo, portanto a documentação final exige CI verde no SHA que a contém.

O usuário solicita um único Setup integrado depois dos gates exatos de CI, para realizar o aceite manual no Windows. Setup pode ser produzido antes da confirmação visual desde que Moku Desktop, Windows Rust e Tsunagu CI estejam verdes nos SHAs exatos consumidos. A geração do Setup não significa que leitor ou G1–G4 tenham sido aceitos.

Continuam pendentes: Single/Double/Long Strip, páginas 1/7/última, late decode/reflow, troca de capítulo, retomada por fonte/capítulo/progresso e testes reais G1–G4. F2/G6, G5, ADR-0001 e Sync V2 permanecem inalterados.


## DOC-2027-01-02-032 — Reader: manter o conteúdo ligado à Source do capítulo (02/01/2027)

### Diagnóstico confirmado no backend 0.17
- A navegação Moku solicita `Chapter.pages` e depois abre `/content/{mediaId}/{chapterId}/pages/{n}`. O caminho antigo resolvia páginas no Graph resolver e no REST `servePage` através de `titles.Try`.
- No Tsunagu atual, `titles.Try` consultava uma Source alternativa lembrada antes da Source do próprio capítulo. O fallback fica registrado por 30 minutos. Se a Source selecionada falhasse anteriormente, uma leitura futura podia continuar indo diretamente para outra Source.
- `ListChapterAlternates` no SQL novo selecionava capítulos de qualquer outro `source_id` da mesma obra e mesmo número, sem comparar idioma. O fork antigo tinha um CTE `source_languages` que restringia o fallback a idiomas conhecidos e iguais e rejeitava `all/unknown/und`; isso era mais seguro, mas ainda permitia outra Source. O requisito vigente em `PROJECT_CONTINUITY.md` é mais estrito: não misturar Sources associadas à obra durante a leitura.
- Consequência comprovável: a lista de páginas podia ser contada a partir de uma Source e a resposta real da imagem podia vir de outra; cache de fallback podia manter essa escolha por 30 minutos. Isso viola a identidade do capítulo mesmo quando ambas as Sources têm o mesmo número de capítulo.

### Correção Tsunagu-Next
- Novo método `titles.Serving.Own(ctx, chapterID)` obtém apenas o contexto persistido do capítulo via `GetChapterDownloadContext`; ignora a cache de fallback e nunca consulta `ListChapterAlternates`.
- Graph `chapterResolver.Pages`, REST `ContentHandler.servePage` e `warmChapter` agora usam essa Source exata para obter lista, servir imagens e fazer prefetch. `serveText` aplica a mesma regra ao conteúdo de novels.
- A leitura local de capítulos baixados continua prioritária e intacta: os handlers servem as páginas/texto do disco antes de pedir uma Source online. Não foi alterado o mecanismo genérico `titles.Try` nem suas rotas que não fazem parte deste caminho de leitura; não declarar todo tipo de stream corrigido.
- Teste novo `TestOwnKeepsChapterSourceAfterFallbackWasRemembered`: cria a mesma obra com duas Sources, força o fallback genérico para a Source B e comprova que o caminho `Own` continua retornando a Source A vinculada ao capítulo.
- Tsunagu código principal: `0cef187bdeafa13b0087feb9a608a623ca1d0488`; remoção de import Go não usado: `d08404026996b201d060ec2be80b83fb0ffcf7b0`; comentário final: `becef41af4e0b43fb4ba528c0ca427522823f1ce` (HEAD). Nenhum dado, migration, backup ou metadado de provedor foi alterado.

### Validação e limites
- O repositório tem `.github/workflows/ci.yml` com `go build ./...`, `go vet ./...`, `go test ./...`, cross-compile e Gradle sandbox tests. Porém, para o SHA atual `becef41`, GitHub Actions não retornou runs de push e o combined commit status está vazio. Não afirmar que o Go suite passou.
- A execução local não foi possível porque o ambiente desta sessão não consegue resolver `github.com` para clonar o repo. O teste de regressão foi adicionado, mas segue pendente de execução por CI/runtime.
- A correção garante a regra de Source no caminho manga/novel, mas não prova ainda que ela seja a única causa do relato original “This chapter has no pages”. Ainda precisam ser exercitados Source real, chapter ID, URLs e resposta de imagem end-to-end.
- Moku Desktop Validation `53289010041` e Windows Rust Validation `53289009774` passaram no HEAD documental `571621471c9b3bd8f2aee353148ac3bf62e8c638`. Moku code grouping fix `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288` e fixture `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc` permanecem validados.
- Lote 1.5 segue ativo; nenhum Setup foi criado. Antes de fechar o Lote 1: CI Go/Sandbox no SHA Tsunagu exato, leitura real com duas Sources e falha simulada na primeira, leitura local baixada, runtime Windows isolado, semântica ALL/EN/PT-BR, capa imediata e checklist manual. Importação do backup pessoal permanece adiada até o Lote 2 após aceite.


## DOC-2027-01-02-033 — Validação cruzada da Source do leitor (02/01/2027)

O teste Tsunagu foi reforçado em `7fa4ab884e339a93de466ef2245fcf4f21e01854`: agora a Source alternativa é explicitamente PT-BR e a Source original EN; o fallback genérico é forçado para PT-BR e `Serving.Own` deve continuar retornando EN do chapter row. Continuidade Tsunagu atualizada em `099a273344e4d2dd8c5bb333dd8b35abd372571a`. CI/Go não executados: não há run/status de Actions para o SHA e o clone local falhou por DNS. Moku Desktop `53289833389` e Windows Rust `53289833385` passaram no HEAD `6fb50927f9250c3cd692a2ffa2b446c67569af12`. Correção Tsunagu cobre páginas/imagens, prefetch e texto novel; fallback genérico e vídeo ficam fora deste ajuste. Lote 1.5 aberto; sem Setup.


## DOC-2027-01-02-035 — Retomada de capítulos pela Source persistida e CI integrada (02/01/2027)

### Correção Moku: Home/Recentes → capítulo → Source exata
- A rota do leitor agora consulta `chapter(id)` quando o ID histórico não existe no inventário ativo. Confirma `mediaId` e `sourceId` antes de continuar; depois localiza a `MediaSource` pelo ID persistido e consulta `chapters(mediaId, extensionId, externalId)` para obter exclusivamente o inventário daquela Source.
- O novo helper `validateReaderSourceChapters()` recusa respostas vazias, misturas de Sources, obra diferente e ausência do capítulo alvo. Não faz match por título, número, nome de extensão nem idioma presumido. Para Source indisponível, só abre o capítulo exato se houver download local; não inventa capítulos adjacentes.
- O inventário alternativo fica em snapshot temporário separado do inventário principal da ficha/Biblioteca. A navegação do leitor usa esse snapshot; ao retornar ao inventário ativo ou sair da rota, o snapshot é limpo. Progresso e ações locais de leitura/download atualizam o snapshot sem fundir Sources ou alterar o inventário principal.
- Home Continuar, Recentes/Histórico e itens de atualização agora preservam `chapterId` e página final do histórico ao encaminhar para o leitor. O botão Continuar mantém o fluxo de próximo não lido da Source ativa quando o capítulo histórico já pertence a ela; só resolve Source alternativa quando o ID não está no inventário ativo.
- ReaderControls (mangá) e NovelReader mostram a identidade da Source do capítulo exibido, não a Source ativa da ficha. O rótulo usa a variante da extensão com o `extensionId` exato e seu `lang`; a normalização reutiliza `baseName()` para não duplicar sufixos como `(PT-BR)`. Sem metadado de idioma, preserva o nome de apresentação legado, sem inventar idioma.
- Testes novos em `readerSource.test.ts` validam Source/media exatos, rejeição de inventário cruzado, patch isolado de estado e rótulo limitado à Source correta. `sourceIdentity.test.ts` cobre PT-BR, EN, ALL, legado sem lang e ausência de sufixo duplicado. A CI Moku executa esses testes.

### Relação com a correção Tsunagu do reader
- Mantém-se a correção Tsunagu DOC-032/033: Graph `Chapter.Pages`, REST páginas/imagens, prefetch e texto de novels obtêm conteúdo pela Source registrada no próprio capítulo via `Serving.Own`; páginas/texto locais baixados continuam prioritários. `titles.Try` genérico e a rota de vídeo não foram refatorados por esta correção.
- A leitura source-scoped de capítulos usa os campos já existentes no schema GraphQL (`Chapter.sourceId`, `Media.sources`, `chapters(mediaId, extensionId, externalId)`); não houve migration nem alteração de banco.

### SHAs e validação automatizada
- Moku `work/windows-desktop` HEAD: `6ea7718c4445f9775263111ce2ddbeab363686e2`. Commits funcionais principais desta frente: `bc5f26d6b5d96dbe9ecd4b125a2af164f372205a` (resolução por Source exata), `37f140fb11e41f6e227bba30800ec150318e058e` (Home/Recentes e pipeline de validação), `ea4e34ddabc26682d864485d090a3073f7d334ce` (sincronia do snapshot), `01d1b0666c64d1253f82bf8e124414734d783f10` (rótulo da Source no leitor), `706cb805d0f5b26b8e7b69d646f5005c16cc776a` e `6ea7718c4445f9775263111ce2ddbeab363686e2` (normalização sem duplicar idioma).
- Moku Desktop Validation run `53294216428`: **success** no SHA exato `6ea7718c4445f9775263111ce2ddbeab363686e2`. Passaram Svelte/TypeScript, traduções, testes unitários e build frontend de produção.
- Windows Rust Validation run `53294216405`: **success** no mesmo SHA. O passo `cargo test --lib` concluiu success.
- Tsunagu `work/windows-desktop` HEAD: `099a273344e4d2dd8c5bb333dd8b35abd372571a`; não houve alteração de código Tsunagu nesta continuação. O workflow integrado no Moku run `53292870981` fixou explicitamente esse SHA e concluiu **success**: `go build ./...`, `go vet ./...`, `go test ./...`, seis cross-compilações (Windows/Darwin/Linux amd64/arm64) e Gradle Sandbox tests. Os logs confirmam o SHA pinado `099a273344e4d2dd8c5bb333dd8b35abd372571a` e `BUILD SUCCESSFUL` do Gradle. Avisos de cache/rate limit não impediram os passos nem alteraram a conclusão.
- O rerun integrado iniciado no Moku SHA `65d6165a6c9c86da4769f29b5c5ab66c570844ef` ainda aparecia em execução na última consulta; a execução completa `53292870981` acima já validou o HEAD Tsunagu exato `099a273`. Não tratar a execução pendente como uma segunda aprovação.

### Limites e gates manuais ainda abertos
- CI verde não comprova a cadeia de runtime: testar no Windows, em perfil Moku Next Test isolado, o histórico de uma obra com duas Sources (EN/PT-BR), falha simulada da Source original, capítulo/páginas/imagens reais e retorno ao capítulo correto. Confirmar que o cabeçalho mostra a variante do capítulo, não a Source ativa da ficha.
- Testar retomada pela Home, Recentes e Histórico incluindo a página final; marcar lido, bookmark e progresso na Source alternativa; avançar/voltar capítulo; confirmar que a Biblioteca e a contagem da Source ativa não absorvem a Source alternativa.
- Testar capítulo já baixado quando a extensão/Source não está disponível e assegurar que somente o capítulo local exato é aberto. Testar páginas já baixadas e leitura online sem redirecionamento entre Sources.
- Continuam obrigatórios Single/Double/Long Strip, páginas 1/intermediária/última, late decode/reflow, scroll/jump, cancelamento/respostas antigas e troca/retomada de capítulo. G1 refresh real, G3 abertura por registro da Biblioteca, G4 offline/local e a reclamação exata do filtro/toggle ALL/EN/PT-BR requerem smoke test no Windows.
- Validar reuso imediato da capa visualmente e round-trip .tachibk em DB descartável. A suíte do importador passou no Go suite do SHA Tsunagu `099a273`, mas o backup pessoal e o DB real não foram usados.
- Nenhuma instalação, AppData, banco, backup pessoal, migration, AniList/MAL/MangaBaka ou integração herdada foi alterada nesta sessão.
- Lote 1.5 continua ativo; Lote 1 não aceito e Lote 2 bloqueado. Nenhum Setup foi produzido. Manter `L1-v1.0.1`/`0.17.1` em `planned` até terminar os testes de runtime Windows, fechar o checklist abrangente e receber aceite explícito.


## DOC-2027-01-02-036 — Carregamento e ações pelo registro da Source do leitor (02/01/2027)

### Último fechamento técnico
- Moku HEAD de código: `0ab22a1184d84fff5e310f4a4cf839530534ea29`. Além do fluxo Home/Recentes/Histórico já descrito em DOC-035, a busca do capítulo usada pelo carregador de páginas agora prefere o snapshot da Source atualmente aberta e só recorre ao inventário ativo quando o capítulo não está no snapshot.
- `getPagesForChapter()` e o cálculo de `opening/lastPageRead` em `chapterLoader.ts` consultam `readerChapterRecord(mediaId, chapterId)`. Isso mantém no mesmo contexto a decisão sobre páginas locais, PDF, page count e retomada de capítulos de Sources alternativas; não basta apenas obter o capítulo certo na rota.
- `MangaReader.chapterById()` também resolve ações de página/bookmark pelo registro source-scoped, em vez de procurar primeiro a lista do reader filtrada e depois o cache ativo. O helper `findReaderChapterRecord()` prefere o snapshot da Source exata e usa a lista ativa somente como fallback.
- `readerPageFromProgress()` mapeia a fração de progresso e o page count para `lastPageRead` 1-based, como no inventário normal. O `jumpTo` explícito vindo da Home/Recentes/Histórico continua tendo prioridade sobre esse fallback. Testes cobrem inventário alternativo vs ativo, progresso válido, progresso ausente/concluído e limite inferior.
- Nenhuma lista da Biblioteca é unida à lista alternativa; não há alteração de Source ativa, contagens globais, migration ou schema GraphQL.

### Validação automatizada — SHAs exatos
- Moku Desktop Validation run `53298831844`: **success** no SHA `0ab22a1184d84fff5e310f4a4cf839530534ea29`; passaram Svelte/TypeScript, traduções, testes unitários e build frontend de produção.
- Windows Rust Validation run `53298831827`: **success** no mesmo SHA; `cargo test --lib` passou.
- Tsunagu branch `work/windows-desktop` HEAD documental: `0160c7cbbfb08f74e044182415ed58e7b41c0aad`. O commit é documental; o código backend testado é o mesmo do ancestral funcional `7fa4ab884e339a93de466ef2245fcf4f21e01854`.
- Moku workflow backend run `53297662062` fixou o SHA Tsunagu exato `0160c7cbbfb08f74e044182415ed58e7b41c0aad` e concluiu **success** em Go build/vet/test, seis cross-compilações (Windows/Darwin/Linux amd64/arm64) e Gradle Sandbox. Logs confirmam o SHA pinado, as seis plataformas e `BUILD SUCCESSFUL`.
- Avisos do cache Nix/limite de API foram não fatais; a conclusão do workflow e todos os passos de build/test/cross-compile/Gradle foram success.

### Estado do lote e validação que falta
- Implementação e CI automatizada de código estão verdes; isso **não** comprova leitura end-to-end com uma extensão real nem aceite do Lote 1.
- No Windows, testar capítulo de Source alternativa por Home/Recentes/Histórico, retomada na página correta, navegação seguinte/anterior, páginas e imagens, ações de bookmark/mark-read e progress saver. Confirmar também o cabeçalho com a variante correta e que a Biblioteca/contagem da Source ativa não absorve o snapshot.
- Exercitar source original indisponível ou falhando, Source alternativa disponível, capítulo já baixado com extensão ausente e PDF/local; verificar que o leitor permanece na identidade do próprio capítulo e que os capítulos vizinhos só vêm do inventário dessa Source.
- Continuam abertos: isolamento real do diretório Tsunagu sob o Moku Next Test (nunca `%APPDATA%\\Tsunagu`), filtro/toggle ALL/EN/PT-BR na tela exata, Single/Double/Long Strip, seleção de página 1/intermediária/final, scroll/jump, late decode/reflow/cancelamento, G1 refresh, G3 abertura pela linha exata da Biblioteca, G4 offline/local, reuso visual imediato de capa, .tachibk em DB descartável e Discord Rich Presence.
- Nenhuma instalação, AppData, DB real, backup pessoal, migration ou integração AniList/MAL/MangaBaka foi alterada. O Lote 1 não foi aceito; Lote 2 permanece bloqueado; nenhum Setup foi gerado e `L1-v1.0.1`/app `0.17.1` continua `planned`.


## DOC-2027-01-02-037 — Retomada pós-fetch e bookmarks de Sources alternativas (02/01/2027)

### Correções finais desta rodada
- Moku HEAD de código: `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`.
- Quando a Source não informa `pageCount` antes de consultar as páginas, `chapterLoader.ts` agora usa a quantidade real de URLs retornadas para converter a fração `readingProgress.progress` em página 1-based. O helper compartilhado `readerPageFromProgress()` faz a conversão; `jumpTo` explícito de Home/Recentes/Histórico e `resumePoint` exato continuam tendo prioridade.
- A consulta de conteúdo, o cálculo de retomada, o page count/PDF/local e as ações por capítulo usam `readerChapterRecord(mediaId, chapterId)`, que prefere o snapshot da Source aberta e só usa o inventário ativo como fallback.
- `BookmarkList` deixou de exigir um objeto Chapter vindo da lista ativa. Mostra o nome persistido do bookmark quando a Source não está carregada e abre por `chapterId + page`. Leitores e ficha encaminham a rota exata, para o backend/Moku resolverem o `sourceId` persistido; não é necessário fundir inventários nem procurar por número/título.
- A primeira CI após mudar o contrato detectou um consumidor antigo em `SeriesActions.svelte` que ainda passava Chapter; corrigido em `040b8d7`. A CI final abaixo cobre o contrato atualizado em BookmarkList, ReaderControls e SeriesDetail.

### CI exata
- Moku Desktop Validation run `53299878453`: **success** no SHA `040b8d7c0d33abc3a16ef09a9e48dc65d0484841`; Svelte/TypeScript, traduções, testes unitários e build frontend de produção passaram.
- Windows Rust Validation run `53299878462`: **success** no mesmo SHA; testes da biblioteca Tauri passaram.
- Tsunagu permanece sem alteração de código nesta correção; o backend exato `0160c7cbbfb08f74e044182415ed58e7b41c0aad` já passou no run integrado `53297662062`: Go build/vet/test, seis cross-compilações e Gradle Sandbox. Esse SHA é documentalmente mais novo, mas o seu código de backend é o que foi verificado no job.
- Não houve Setup/artefato, bump de versão, acesso a AppData, instalação, DB real, migration ou uso de backup pessoal.

### Validação manual ainda necessária
- Abrir um bookmark de uma Source alternativa tanto no popover do leitor quanto no popover da ficha; confirmar que abre o chapterId certo, a Source real no cabeçalho e a página salva.
- Para Sources online sem `pageCount` inicial, confirmar retomada pela fração quando a lista de páginas revela o total; confirmar que o page jump explícito do histórico e o resumePoint do servidor prevalecem.
- Exercitar a navegação entre capítulos da Source alternativa, páginas/imagens reais, progresso/mark-read, leitura local com extensão removida, Source original falhando e variante alternativa disponível.
- Lote 1.5 segue em correções/revalidação; Lote 1 não aceito e Lote 2 bloqueado. `L1-v1.0.1`/app `0.17.1` continua `planned`. Continuam pendentes perfil Tsunagu app-specific no Windows, semântica real ALL/EN/PT-BR, reuso visual da capa, G1/G3/G4, regressão Single/Double/Long Strip, .tachibk em DB descartável, Discord Rich Presence e aceite explícito do usuário.
