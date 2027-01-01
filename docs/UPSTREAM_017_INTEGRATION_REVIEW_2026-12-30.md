# Revisão de integração — Moku 0.17.0 + Tsunagu 0.10.0

**Data:** 30/12/2026  
**Escopo:** integração seletiva em branches isoladas, sem merge do upstream e sem modificar a branch estável `work/windows-desktop`.

## Fontes upstream e estratégia

- Moku upstream 0.17.0: [release](https://github.com/moku-project/Moku/releases/tag/v0.17.0), release commit `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Tsunagu upstream 0.10.0: [release](https://github.com/moku-project/Tsunagu/releases/tag/v0.10.0).
- A diferença entre os forks e o upstream é grande. O modelo de identidade de extensões do fork usa Runtime ID/Repository ID e variantes com sufixo `@sourceId`; o upstream usa `package#sourceId`. Uma integração ampla trocaria pressupostos de identidade, tabelas, APIs, backups e rotas.
- Decisão: não fazer merge/rebase do upstream inteiro. Portar e adaptar funcionalidades isoladas, preservando os IDs e as proteções já existentes.

## Branches e SHAs do experimento

O experimento foi criado a partir dos heads de trabalho estável então existentes:

- Moku `work/windows-desktop`: `99e79efa8169eee8d4e7915627fb7d4861525515`.
- Tsunagu `work/windows-desktop`: `865fc3ad156517539a92b886ff37da66b0bbd527`.

Branches isoladas:

- [Moku experiment/upstream-0.17](https://github.com/mYagoSec/Moku/tree/experiment/upstream-0.17)
- [Tsunagu experiment/upstream-0.17](https://github.com/mYagoSec/Tsunagu/tree/experiment/upstream-0.17)

Heads no snapshot deste registro:

- Moku: `62e0b5be7abecc09555fc933af5e8542aca7cb87`.
- Tsunagu: `b3baa5d95996b92f38440af04d0dc1c1ba7f6ab7`.

## Funcionalidades do upstream adaptadas

### Moku — pré-carregamento por intenção

A ideia upstream `Load Series on Hover` foi adaptada sem chamar o carregador completo da série:

- Novo `src/lib/core/ui/intent.ts`: attachment com atraso curto no pointer hover/foco, cancelamento ao sair e execução imediata ao pressionar.
- Novo `prefetchSeries()` em `src/lib/state/series.svelte.ts`: busca somente metadados da série/source exata. A sincronização dos capítulos fica para a abertura real.
- `LibraryGrid.svelte` usa o attachment nos cards/linhas.

Isso evita que o prefetch de cada card dispare sincronizações de capítulo ou mude a fonte ativa. A virtualização própria da Biblioteca e sua telemetria foram mantidas; não substituímos o grid por outro mecanismo upstream.

### Moku + Tsunagu — capas redimensionadas na dimensão de exibição

A ideia upstream `Ask for Covers at the Size They Are Shown` foi adaptada ao proxy e cache já endurecidos no fork:

- Novo `src/lib/core/cover/coverSize.ts` e testes: calcula escala CSS × device pixel ratio × UI zoom e seleciona tamanhos limitados (128, 256, 384, 512, 768).
- `Thumbnail.svelte` envia `?w=N` somente para rotas locais de proxy; URLs externas permanecem intactas.
- Novos `backend/internal/image/thumb.go` e `thumb_test.go` usam cache limitado e resize com dimensões discretas.
- O proxy existente de Tsunagu preserva validação, autenticação, fallback para a capa original, cache e controle de concorrência. As miniaturas redimensionadas também são removidas pela rotina de limpeza do cache.

Não substituímos o proxy existente pelo código upstream sem adaptação.

### Leitor Single/Double — páginas maiores que a área visível

A navegação de leitura de páginas grandes do upstream foi integrada aos componentes atuais:

- Novos `pagePan.ts`, `pagePan.test.ts` e `pagePanner.svelte.ts`.
- `PageView.svelte` usa o panner para percorrer o excedente antes de virar e preserva o offset de retomada.
- `MangaReader.svelte` direciona navegação, tap zones, swipe e teclas por uma função que primeiro tenta pan; só vira quando não há mais área a percorrer.
- `inspectGestures.ts` calcula os limites a partir da geometria transformada da página.
- `DoubleViewer.svelte` ajusta spreads maiores ao modo de ajuste e evita limitar o tamanho do spread em Fit Width/Original.

**Limite:** isto é melhoria de navegação em páginas grandes; não demonstra nem resolve o bug separado de Long Strip que retorna a páginas anteriores. Long Strip continua usando as proteções do fork, sem ser substituído pelo viewer upstream.

### Tsunagu — round-trip de progresso/histórico/categorias em backups

A correção upstream de backup foi adaptada ao schema já existente no fork:

- Exporta `LastPageRead` (convertendo Moku 1-based para o índice 0-based do formato Mihon).
- Exporta histórico de leitura e duração por capítulo.
- Exporta categorias customizadas vazias e sua ordem.
- Importa páginas, histórico e ordem de categorias.
- Reutiliza as tabelas existentes `reading_pages`, `reading_sessions`, `reading_progress` e `folders`. Não foi criada migration nova e nenhum banco real foi migrado.

Foi adicionado o teste de round-trip `TestARestoredBackupExportsTheSameReadingState`, cobrindo página, histórico e categoria. A compilação/testes do backend é o gate obrigatório antes de considerar esta adaptação aprovada.

## Identidade multilíngue: preservar o modelo atual, não transplantar IDs upstream

O Tsunagu do fork já possui:

- tabela `extension_source_variants`, com chave `(package_name, source_id)`;
- catálogo persistente de variante, idioma, content type, ícone, base URL e Source ID;
- associação de `media_sources.legacy_source_id`;
- triggers que reconectam fontes exatas quando a extensão retorna e marcam a variante indisponível quando some;
- runtime IDs próprios e endereçamento de variante via `@sourceId` no sandbox/GraphQL.

Por isso, o formato upstream `package#sourceId` não deve ser copiado nem misturado com o runtime ID existente. A tela/API upstream para listar e habilitar/desabilitar cada idioma ainda não foi portado para o modelo de dados atual; a implementação deve ser avaliada separadamente.

**Critério ainda aberto:** o usuário exige que uma obra salva na variante PT-BR não apareça como salva na variante EN e vice-versa, conforme o comportamento do Suwayomi. A presença de Source IDs distintos no backend não prova, sozinha, que a Biblioteca, o status salvo, a ficha, o leitor e o progresso respeitam essa separação. Verificar se o agrupamento de múltiplas `MediaSource` sob um único `Media` produz duplicação entre grupos de idioma; criar testes de aceitação com duas variantes da mesma extensão. Não declarar a paridade de idioma concluída até validar essa semântica.

**Achado arquitetural confirmado no código — status salvo PT-BR/EN:**

- `backend/internal/titles/titles.go`, função `create()`, procura um título existente com `GetMediaByExtensionID(... LegacySourceID: 0)`; o comentário diz explicitamente que outra variante de idioma do mesmo pacote é anexada como nova fonte do mesmo título, não como uma linha de Biblioteca separada.
- A busca/ficha devolve o mesmo `Media` através das variantes; `Media.inLibrary` é uma propriedade do título/row `media.added_at`. O tipo `MediaSource` não possui um `inLibrary` próprio.
- Portanto, abrir a variante EN pode herdar o indicador `inLibrary=true` só porque a variante PT-BR ligada ao mesmo `Media` foi salva. A Biblioteca também escolhe a única fonte ativa para exibir o grupo, mas isso não torna a associação/salvamento independente por variante.
- Este caminho explica tecnicamente o relato do usuário e demonstra que apenas portar a UI upstream de idiomas ou manter IDs `@sourceId` distintos não satisfaz o comportamento do Suwayomi.
- Ainda não foi implementada correção experimental para esse modelo. Resolver exige uma decisão de identidade/associação e estado de Biblioteca por variante, com plano de migração de títulos já agrupados e preservação de capítulos, progresso, downloads, trackers, folders e Sync. Não aplicar uma alteração superficial de `inLibrary` nem dividir linhas automaticamente sem plano de integridade.

## Funcionalidades deliberadamente não substituídas

- Virtualização/scroll da Biblioteca: mantida a implementação própria com telemetria; não substituída por `VirtualGrid` upstream.
- Identidade de obras/fontes e migrations: mantidas as chaves e o modelo do fork.
- Long Strip: não substituído pelo leitor upstream; bug de retorno de páginas permanece aberto.
- Source language enable/disable UI: ainda não portado.
- Não houve alteração em `work/windows-desktop`, `main`, upstream, PRs, dados Suwayomi, extensões de terceiros ou dados locais do usuário.

## CI e artefatos

Runs acionados na branch experimental:

- Moku Desktop Validation: [52845785357](https://github.com/mYagoSec/Moku/actions/runs/52845785357). No snapshot desta revisão: sucesso.
- Moku Windows Rust Validation: [52845785347](https://github.com/mYagoSec/Moku/actions/runs/52845785347). Concluiu com success.
- Tsunagu CI: [52845193171](https://github.com/mYagoSec/Tsunagu/actions/runs/52845193171). Sandbox, backend build/vet/test e cross-compile concluíram com success.

Ainda não foi criado Setup. Não instalar nem distribuir esta branch até completar os testes de aceitação visual e o teste de backup em perfil descartável. Quando o código 0.17 for empacotado como fork customizado, a próxima versão será **0.17.1**, conforme `docs/BUILD_VERSIONING_POLICY.md`; não reutilizar 0.16.0 nem o número oficial 0.17.0.

## Próximas etapas

1. Os três resultados CI estão verdes nos SHAs exatos; manter esse resultado registrado e revalidar em qualquer commit posterior.
2. Corrigir falhas de build/test sem retirar cobertura nem alterar a branch estável.
3. Adicionar testes específicos para identidade da variante PT-BR/EN na Biblioteca/status de salvo.
4. Continuar a investigação instrumentada do retorno no Long Strip; não confundir com o novo page panner de Single/Double.
5. Fazer validação adicional do backup round-trip em perfil descartável, incluindo categorias vazias, ordem, página de leitura e histórico.
6. Só então gerar Setup separado com versão exclusiva e manifesto dos SHAs.

## Nova evidência manual do usuário — Moku upstream 0.17 (30/12/2026)

O usuário testou a versão original do Moku upstream 0.17 e aprovou comportamentos descritos em detalhe em [docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md). Esta evidência é teste manual relatado pelo usuário, não auditoria independente dos símbolos internos do upstream.

Ponto arquitetural que muda a prioridade: o usuário confirmou que a mesma obra, salva por outra variante de idioma da mesma extensão, aparece como outra entrada independente na Biblioteca. Portanto, a separação funcional por idioma existe no upstream testado e deve ser estudada diretamente no código upstream antes de desenharmos uma solução própria. Não assumir que é apenas UI: localizar como IDs de variante, Media/Library membership, chapters, chapter alternatives e reading progress são mantidos.

Outros comportamentos aprovados: filtro Language (ALL e idioma específico), menu de contexto por botão direito, descoberta de extensões instaladas com obras, versões alternativas de capítulos agrupadas/expansíveis, progresso por obra/capítulo, Biblioteca com capas rápidas e melhor ambiência/descrição e Popular Right Now mais rápido. O usuário também quer rótulos explícitos de origem/idioma na ficha e em cada versão de capítulo, EN de primeira classe, preferências globais ordenadas e capa cacheada visível imediatamente na ficha.

Limites: Pesquisa Global do upstream não foi aprovada; navegação de página e Long Strip não foram aceitos como resolvidos. O usuário não autorizou merge completo ou cópia indiscriminada do upstream. Esta nova evidência não altera as branches experimentais antigas nem promove o experimento upstream-0.17. Nenhum código funcional foi alterado nesta etapa.


## Rejeição funcional do candidato 0.17.1 e correção inicial do leitor (31/12/2026)

O usuário testou o Setup Moku Test 0.17.1 e reprovou sua aceitação funcional: o Long Strip ainda mostra rollback/repetição de páginas e o problema foi percebido como mais frequente; a barra inferior de progresso/página fica cortada quando a janela não está maximizada. O resultado de CI não elimina esta reprovação. Não há log/vídeo da sessão nova e a causa raiz permanece não comprovada.

### Correção experimental posterior

Moku commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7` no branch `integration/upstream-017-reader-port-20261230`:
- restaura pré-decode de imagens antes de substituir placeholders;
- restaura captura/restauração de âncora visual com `ScrollAnchorCoordinator`;
- compartilha com PageView a mesma regra de seleção da página sob read-line;
- cancela a correção de scroll pendente quando o usuário assume controle ou o capítulo muda;
- adapta largura/limites da barra inferior ao contêiner efetivo do leitor, não a `100vw`.

A análise confirmou que a integração 0.17.1 havia deixado os hooks de âncora como no-op; o reflow tardio é hipótese forte, mas o commit aguarda CI e teste visual/funcional no Windows. Moku Desktop Validation run `52920742286` e Windows Rust Validation run `52920742289` estavam queued no SHA exato. Nenhum Setup novo foi gerado.

### Mudança de prioridade aprovada

A partir de 31/12/2026, fechar a integração e validação do leitor upstream 0.17 vem antes do port das melhorias de extensões. Após aceite funcional do leitor, avançar nos itens de `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`. Pesquisa Global não aprovada; não fazer merge amplo nem mesclar PR #2 sem autorização.


### Resultado dos workflows para o commit 7932af5

Os workflows completaram com sucesso no SHA `7932af56fbad07a370e79477aaa4c6a40bc74ce7`:
- Desktop Validation run `52920742286`: 618/618 unit tests, Svelte/TypeScript, traduções e build frontend passaram.
- Windows Rust Validation run `52920742289`: 13 testes passaram, 0 falhas.

O estado agora é CI verde, mas aceite visual/funcional pendente. Não gerar Setup novo até fechar os cenários Long Strip e responsividade da barra; não iniciar o port de extensões antes da aceitação do leitor.


### Comparação estrutural de reader tree registrada em 31/12/2026

Comparados os trees da pasta `src/lib/components/media/manga/` no Moku upstream release SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b` e no fork após o commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7`. O upstream contém 33 entradas e o fork 51, incluindo diretórios. O único arquivo-fonte do upstream sem o mesmo caminho no fork é `lib/pageTurn.svelte.ts`; seu comportamento de peel/flip foi localizado implementado inline em `PageView.svelte` do fork, usando geometria/easing e estados de animação equivalentes. O fork contém helpers/testes adicionais para chapter-start, transições, scroll anchors, seek, append, load window, page groups e normalização. Vários componentes compartilhados diferem por adaptações locais (identidade/proveniência de fonte, Tsunagu, cache, progresso e guardas).

Este resultado não é prova de paridade funcional: há 22 caminhos compartilhados com conteúdo diferente e cada diferença relevante ainda precisa ser revisada/validada antes do port ser declarado completo. Não copiar a pasta inteira por cima nem remover os helpers do fork. A prioridade segue leitor primeiro; extensões depois do aceite funcional.


### Paridade temporal do trim do Long Strip — correção em 31/12/2026

Revisão do upstream `PageView.svelte` (SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`, trecho do trim) vs fork revelou uma diferença temporal:
- upstream notifica/rebaseia o centro dentro do callback de mudança de chunks passado a `holdInPlace`;
- fork fazia o rebase de `lastCenterIdx`, `lastTrackedPage/Chapter` e a notificação somente no `.then()` após o DOM `tick()`.

Commit experimental Moku `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51` move a atualização lógica para o callback síncrono e guarda previamente a página que permanecerá, preservando `stripRootChapterId` e metadados por capítulo. Isto aproxima a ordem efetiva do upstream e evita restaurar um índice obsoleto após o DOM tick. A relação com o rollback reportado ainda depende de teste funcional; sem causa raiz confirmada, sem Setup novo e sem merge.


### CI da paridade temporal do trim — 31/12/2026

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`:
- Desktop Validation run `52922514808`: success; 618/618 testes, zero erros Svelte/TypeScript (41 warnings), checks de tradução e build frontend concluídos.
- Windows Rust Validation run `52922514773`: success; 13/13 testes, zero falhas.

CI confirma compilação/testes automatizados; teste visual/funcional do rollback e da barra inferior no Windows continua pendente. Não gerar Setup ou fazer merge até aceite.


### Candidato Moku Test 0.17.2 construído após os ajustes do leitor — 31/12/2026

Moku SHA `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`, Tsunagu SHA `296015172b9d55404c51c20244ed03c43e743aa2`. O workflow [Windows Test Installer run 52924743080](https://github.com/mYagoSec/Moku/actions/runs/52924743080) concluiu success e criou `Moku-Test_0.17.2_x64-setup.exe`. SHA-256: `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3`; tamanho 125.088.147 bytes.

Pré-requisitos de build:
- Moku Desktop Validation run `52924748717`: 622/622 testes, zero erros Svelte/TypeScript (41 warnings), traduções e build frontend passaram.
- Moku Windows Rust run `52924748716`: 13/13 testes passaram.
- Tsunagu CI run `52856369118`: success.
- Build Go do backend Tsunagu, sandbox JAR, runtime Java reduzido, validação dos componentes staged e build Tauri Windows passaram. Validação de versão/manifesto e conteúdo de três arquivos passou; o SHA-256 do Setup foi recalculado independentemente após extração e confere com o manifesto/sidecar.

O Setup continua sendo candidato para teste manual. Não prova que rollback ou clipping da barra foram corrigidos em uso real. A etapa de extensões continua bloqueada até aceite do leitor. PR #2 permanece draft, sem merge.
