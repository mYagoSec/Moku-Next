> **Aviso de precedência — 31/12/2026:** a decisão mais recente do usuário é reconstruir os forks a partir dos snapshots oficiais Moku 0.17.0 e Tsunagu 0.10.0. A antiga estratégia abaixo de continuar o port seletivo do leitor na linhagem existente está supersedida. Para o plano ativo, leia docs/CLEAN_REBUILD_MASTER_PLAN.md, o catálogo docs/CLEAN_REBUILD_FEATURE_CATALOG.md e a matriz docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md. As seções antigas permanecem como evidência histórica e requisitos, não como sequência ativa de implementação. Os registros de implementação do leitor pertencem à linhagem antiga; não atribua seus diagnósticos ou resultados à base oficial limpa. Só considere uma diferença da base oficial quando ela for verificada diretamente nos SHAs fixos.

> **Clarificação posterior — 01/01/2027:** o significado de "funcionalidades perdidas" foi corrigido. Refere-se a recursos que foram implementados em versões posteriores do próprio fork e desapareceram quando voltamos ao baseline aprovado; não significa recursos ausentes no upstream oficial. "Futuras" são somente as funcionalidades nunca implementadas em qualquer versão histórica. O baseline técnico registrado para Moku Test #28 é Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837` e Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`. Essa identificação é a referência da auditoria histórica, mas não confirma sozinha qual código deve iniciar a nova linhagem. A decisão anterior de usar os snapshots oficiais 0.17.0/0.10.0 permanece registrada como direção anterior; a base final de implementação precisa ser reconciliada com a explicação posterior do usuário antes de criar repositórios ou começar código. Até lá, a Fase 0 — auditoria — é a única ativa.

# Decisões e requisitos ativos do usuário — Moku + Tsunagu

**Atualizado:** 31/12/2026. Este arquivo contém decisões confirmadas; ideias e hipóteses ficam separadas no backlog.

## Estratégia upstream
A primeira substituição funcional será o leitor do Moku oficial 0.17, trazendo sua implementação e comportamento como um todo. Não continuar corrigindo o leitor antigo do fork como estratégia principal. Fazer apenas compatibilidade mínima e isolada com os contratos do fork, sem alterar o comportamento oficial por iniciativa própria.

**Único defeito relatado no leitor oficial 0.17:** a seleção no seletor de páginas pode abrir uma página vizinha em vez do alvo. Não atribuir ao oficial relatos antigos do leitor do fork sem reprodução.

Ordem aprovada: docs/UPSTREAM_017_STAGED_PORT_PLAN.md.

## Recursos do fork que devem ser preservados
- **Global Search:** a implementação do fork é considerada muito melhor; não copiar a busca global oficial.
- **Edição de capas:** manter a implementação do fork.
- **Migração de obras:** preservar botão e fluxo atuais.
- **In Library:** abrir janela de gerenciamento com obra e pastas selecionadas; permitir remover de uma pasta ou adicionar em outra. Não adicionar/remover imediatamente ao clicar.
- **Pastas da Biblioteca:** preservar o seletor/gerenciamento atual.
- **Popular Right Now:** manter a versão atual, considerada melhor que a oficial.
- **Prévia flutuante:** manter sem mudanças agora; avaliar rapidez/barra de progresso só posteriormente.
- **Menu de contexto do botão direito:** distinguir da engrenagem da extensão e da prévia; inventariar ações e consultar o usuário antes de alterar.

## Comportamentos upstream aprovados
- Biblioteca fluida e com capas reaproveitadas/cacheadas ao abrir a ficha.
- Barra de progresso por obra e por capítulo.
- Agrupamento de versões alternativas de capítulos, com quantidade e expansão para escolher.
- Extensions/Sources com carregamento rápido mesmo com obras salvas, configuração individual por extensão e filtros de idioma.
- Identificação de idioma real nos capítulos e contagem total no topo se não vierem com a implementação copiada.

A aprovação é específica aos itens listados; não autoriza copiar toda tela/menu do upstream indiscriminadamente.

## Contrato multilíngue
- PT-BR retorna/salva apenas PT-BR.
- EN retorna/salva apenas EN.
- ALL abrange todas as variantes habilitadas, inclusive PT-BR e EN, sem esconder a opção explícita EN.
- Salvar PT-BR não marca EN como salva, e vice-versa. PT-BR, EN e ALL podem ser entradas independentes.
- Preservar identidade/proveniência em busca, ficha, Biblioteca, capítulos, leitor, progresso, retomada e Sync.

## Método de validação
A cada etapa: substituir/portar → compilar e CI → gerar Setup → teste do usuário → corrigir somente o que for relatado e reproduzido → validar → avançar. CI não é aceite funcional.

## Preservação e segurança
Não alterar main/upstream, PRs, instalações normais, bancos reais, backups originais ou extensões de terceiros sem autorização. Não mesclar experimentos sem aprovação. Não apagar dados para limpar o ambiente.

## Inventário sem memória exaustiva
O usuário não precisa enumerar tudo que existiu, regrediu ou foi planejado. Reconstruir primeiro a lista usando commits, versões aprovadas, documentos históricos, código e evidências. Perguntar só diante de conflito real, ausência de evidência ou decisão pessoal de prioridade.


## Registro de implementação — leitor oficial 0.17 (31/12/2026)

Primeira fatia funcional do novo ciclo:
- Importado o helper oficial `src/lib/components/media/manga/lib/pageTurn.svelte.ts` do upstream SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- O fork agora usa o controlador oficial em `PageView.svelte` para animação de página única e virada de spreads. Foram removidos os loops RAF equivalentes mantidos inline.
- Preservados o modelo de URLs/capítulos source-scoped, `pageGroupSourceKey`, Guards de transição, lógica de spreads e contratos Tsunagu; nenhum backend foi alterado.
- CI exato Moku SHA `708ef8da0ff245aee0ff196a1644934a2cc5ca5c`: Desktop run `52945154449` success; Windows Rust run `52945154458` success (13/13).
- Status: **parcial**. Sem Setup nem validação manual; não declarar leitor completo ou etapa aceita.


## Registro de implementação — identidade/progresso no leitor (31/12/2026)

- O leitor de novels usa o progresso do objeto Chapter source-scoped exato. Não consulta mais todo o progresso do Media e filtra depois, evitando depender da fonte ativa quando há variantes.
- Manga e novel atualizam a cache local após a mutação de progresso completar; apenas o capítulo cujo ID persistido coincide com `saved.chapterId` é atualizado. O helper compartilhado `applySavedChapterProgress` é coberto por testes que usam capítulos de mesmo número e IDs/source IDs diferentes.
- O estado de erro em PageView e o cabeçalho de NovelReader mostram fonte/idioma apenas quando a resolução source-aware é inequívoca; não inventam a fonte usando a primeira fonte ativa em situações ambíguas.
- A indicação visual de fonte/idioma foi adicionada ao cabeçalho de novels. O requisito maior de proveniência ponta a ponta (busca, ficha, biblioteca, sync e idioma) continua aberto; esta mudança cobre somente o leitor.
- CI no Moku SHA `e73832641f43f4521701d3c4deafca0c616896b0`: Desktop run `52949106575` success (624/624 testes, 0 erros Svelte/TS, 41 warnings, traduções e build); Windows Rust run `52949106795` success (13/13).
- Sem Setup nem aceite manual. Não declarar a Etapa 1 concluída.


## Correção do seletor de página Double (31/12/2026)

- A seleção numérica em modo Double não deve substituir a página física pedida pelo início do spread. O seek agora mantém a página física exata como estado ativo e deixa o viewer encontrar o grupo que a contém.
- Exemplos cobertos: com offset spreads, a página 18 continua 18 dentro do grupo [17,18], e a página 40 continua 40 dentro de [39,40]. O campo numérico não retrocede para 17/39; a barra inferior continua selecionando slots de spread.
- Se o inventário atual não tiver grupo contendo o alvo, o helper retorna null em vez de adivinhar um spread anterior.
- Testes cobrindo página física exata, spread e URL foram aprovados.
- CI no Moku SHA `584356444f21452001d97ab0c631b835db163f8d`: Desktop run `52949944103` success (625/625 testes, 0 erros Svelte/TS, 41 warnings, traduções e build); Rust run `52949944183` success (13/13).
- A correção não foi confirmada visualmente no aplicativo; Setup 0.17.3 e aceite manual continuam pendentes.


## Navegação entre capítulos — posição correta na borda (31/12/2026)

- Restauradas as intenções explícitas de início em transições de capítulo. Ao voltar do início de Single ou Long Strip, abre a última página do capítulo anterior; em Double, abre o último spread utilizável, inclusive quando a última página isolada precisa agrupar com a anterior.
- Ao avançar em Double, se o capítulo atual termina com grupo singleton, o próximo capítulo começa na página 2 quando tem múltiplas páginas, ou página 1 quando só tem uma. Viradas animadas usam o target físico calculado pelo viewer.
- A mudança de capítulo manual por ChapterPicker/setas continua começando na página 1. Reabrir o mesmo capítulo continua respeitando a retomada. Assim, voltar fisicamente e selecionar manualmente um capítulo seguem intenções distintas.
- O Long Strip usa a página física resultante do carregamento para posicionar o strip.
- CI Moku SHA 4a9e831be97571f8553667944e3bb91a25e46963: Desktop run 52951181030 success (629/629 testes, 0 erros Svelte/TS, 41 warnings, traduções e build); Windows Rust run 52951180999 success (13/13).
- Sem Setup e sem teste manual; comportamento ainda precisa de confirmação visual na build Windows.


## Retomada de novel e cache com progresso nulo (31/12/2026)

- Ao inicializar a retomada, um registro de capítulo presente na cache atual é autoritativo mesmo quando readingProgress é null. Isso evita recuperar um progresso obsoleto do objeto activeChapter que permaneceu na memória.
- O fallback para activeChapter só ocorre enquanto a linha do capítulo exato ainda não está no cache. Correspondência sempre pelo ID persistido do capítulo, não por número ou nome da obra.
- Três testes novos cobrem: cached null sobrepõe snapshot antigo; variantes com mesmo número selecionam apenas o ID exato; fallback quando o capítulo não está cacheado.
- CI Moku SHA 8582b32f233442347651f5d21c4b5ecc1780d778: Desktop run 52951799153 success (632/632 testes, 0 erros Svelte/TS, 41 warnings, traduções e build); Windows Rust run 52951799167 success (13/13).
- Sem Setup e sem aceite manual; a Etapa 1 continua em progresso.


## Fit do leitor Double — separar Width, Height e Screen (31/12/2026)

- Fit Width em Double usa a largura disponível para determinar a altura do spread e não limita a altura ao espaço visível; o usuário pode rolar verticalmente.
- Fit Height usa a altura efetiva disponível mesmo quando o spread excede a largura; o usuário pode rolar horizontalmente. O alinhamento safe center mantém a borda inicial acessível.
- Screen/Fill continuam limitando os dois eixos para manter o spread visível.
- Fit Original preserva a lógica por página do fork: tamanho nativo em CSS pixels quando cabe e redução apenas para caber nos limites. Não aplicar o cálculo uniforme upstream de altura natural.
- Helper resolveDoubleSpreadFit com cinco testes unitários. CI no SHA cdab6171e0a28a2eff4da8783a1a0c3906ea45b2: Desktop run 52952538579 success (637/637 testes, 0 erros Svelte/TS, 41 warnings, traduções e build); Windows Rust run 52952538660 success (13/13).
- Sem Setup ou teste visual/manual; comportamento precisa ser confirmado no Windows.

## Implementação, CI e Setup do leitor 0.17 — 31/12/2026

### Port e compatibilidade preservada
- PageTurn foi trazido do Moku upstream 0.17 e integrado em PageView, substituindo as implementações RAF inline do fork para peel Single e flip Double.
- NovelPages oficial foi portado; NovelReader usa a classe para paginação, cálculo de spans/seek/progresso e estilo das colunas. Também foi portada a retenção limitada de segmentos, mantendo o anchor visual.
- A comparação recursiva da árvore do reader encontrou 36 caminhos de arquivo no upstream e nenhum ausente no fork. Helpers extras do fork foram mantidos quando protegem identidade source/chapter, geração de transição, cache LRU, ordem física de páginas e Long Strip. A poda de páginas extremas do chapterLoader upstream não foi copiada porque mudaria os índices físicos usados pelo seletor.
- O seletor de página Double preserva a página física solicitada (ex.: 18/40) mesmo quando o viewer desenha o spread que a contém.
- Navegação de borda, retomada de chapter ID exato, progresso cache-aware e fit independente Width/Height/Screen foram integrados. Fit Original próprio do fork foi preservado.
- Fechamento nativo corrigido: TitleBar agora usa Window.onCloseRequested() e chama preventDefault() antes do fluxo de confirmação/flush, evitando que Alt+F4 destrua a webview antes de persistir progresso.

### CI do candidato
- Moku SHA 2b4887617fafa06d715d9c2603bb64db6d939f99.
- Desktop run 52954520607: success; 640/640 unit tests, zero erros Svelte/TypeScript, 41 warnings em 14 arquivos, traduções e build frontend de produção aprovados.
- Windows Rust run 52954520609: success; 13/13 testes.
- Tsunagu SHA 296015172b9d55404c51c20244ed03c43e743aa2; CI run 52856369118 success.

### Setup 0.17.3
- Gerado pelo run 52954513964; artifact id 18326740761.
- Moku-Test_0.17.3_x64-setup.exe, 125083787 bytes. SHA-256 independente: 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e.
- O ZIP tem exatamente três entradas (Setup, sidecar .sha256, BUILD-MANIFEST.txt); seu tamanho é 124820508 bytes e SHA-256 facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29.
- Status: versão 0.17.3 consumida; entregue para reteste manual. CI/build não são aceite funcional.

### Gate manual obrigatório
- Conferir seek por página física 18 e 40 em Double com offset e em Single.
- Testar próxima/anterior, borda de Single/Double, ChapterPicker em página 1 e retomada do mesmo capítulo.
- Long Strip com mais de quatro capítulos: auto-append, trim repetido, scroll reverso/frente durante load/trim, continuidade monotônica sem replay/rollback, novo capítulo na página 1.
- Novels: modo paginado/rolagem, troca de capítulo, retenção de segmentos, retomada e relayout por fonte/largura.
- Redimensionar/restaurar janela e conferir rodapé/barra inferior inteira, inclusive readerContainerized.
- Fechar via Alt+F4 e fluxo normal; confirmar que a confirmação/hide/quit respeita a preferência e que progresso/histórico ficam persistidos.
- Não limpar AppData, bancos, backups ou dados de extensão para testar. Não avançar à Biblioteca até aceite do leitor.


## Nova decisão de estratégia — reconstrução limpa (31/12/2026)

O usuário decidiu adotar uma nova linhagem dos forks a partir dos snapshots oficiais Moku 0.17.0 e Tsunagu 0.10.0, mantendo os repositórios antigos intactos como referência técnica/histórica. Essa estratégia substitui a prioridade anterior de continuar adaptando o leitor na branch antiga.

SHAs oficiais de origem:
- Moku v0.17.0: 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Tsunagu v0.10.0: d96c6b3d7870b5c2ce3eb73903a866d5794f537c.

O usuário relata que o Setup antigo 0.17.3 continua apresentando rollback. Apesar da CI (640/640 testes frontend e 13/13 Rust Windows) e do artefato terem sido verificados, o leitor não está funcionalmente aceito. Não copiar automaticamente para a nova linhagem as adaptações introduzidas no leitor antigo.

O novo processo começa por inventário, criação controlada dos repositórios e validação completa da base oficial sem adaptações. Só depois de a base estar aceita no Windows serão corrigidos problemas reproduzidos e reconstruídas as funcionalidades próprias. O catálogo e as fases estão em docs/CLEAN_REBUILD_FEATURE_CATALOG.md e docs/CLEAN_REBUILD_MASTER_PLAN.md.

### Requisito de idioma atualizado pelo usuário

O usuário quer um botão/controle de idioma na barra da aba Extensions, próximo aos botões de health/diagnóstico. A preferência global inicial é PT-BR primeiro e EN em seguida; deve permitir alterar ordem/ativar/desativar idiomas. O Moku tenta aplicar automaticamente essas preferências nas extensões que oferecem configuração nativa de idioma; fontes sem essa capacidade devem ser identificadas sem inventar suporte. A engrenagem de configuração individual por extensão continua existindo.

No filtro Language da Source:
- PT-BR mostra somente PT-BR.
- EN mostra somente EN.
- ALL mostra todas as linguagens disponíveis na Source, inclusive as que não estejam na preferência global.
- ALL é filtro agregado próprio, não sinônimo de EN nem de metadado técnico literal lang=all.
- A preferência global orienta prioridade e configuração automática, mas não limita a visão explicitamente escolhida como ALL.

Não exigir que o usuário enumere tudo de memória. Reconstruir o inventário usando versões, commits, código, auditorias e feedbacks históricos. Marcar recurso como perdido somente depois de evidência.


## Política de preservação de provedores de metadados (01/01/2027)

Não desenvolver recursos novos de AniList/MyAnimeList, mas preservar integralmente o comportamento upstream existente, incluindo enriquecimento de descrições, gêneros, tags e relações/alternativas por provedores como AniList/MangaBaka. Não remover, desativar, bloquear, substituir ou refatorar integrações, dependências, dados ou chamadas já existentes. Tratar como comportamento herdado congelado para não regressão.


## Feedback aprovado — refinamento da Home em 125% (02/01/2027)

**Lote responsável:** Lote 7 — Home completa. Não implementar no Lote 1.5.

- 125% é o zoom preferido do usuário; em 100% a interface parece pequena, enquanto em 125% a Home ocupa altura demais e precisa de rolagem excessiva.
- Revisar altura e densidade do Hero/faixa superior (obra, capítulos, metadados e descrição), aproveitando melhor espaços vazios e aproximando elementos com cuidado, sem descaracterizar ou remover informação.
- Mostrar descrição/sinopse da obra separadamente. A ambiência é fundo visual e não substitui nem oculta a descrição.
- Aproveitar melhor o espaço livre de Recent Activity, sem remover datas, metadados ou ações.
- Corrigir nomes dos meses do heatmap: fonte, cortes, baseline, alinhamento, espaçamento e distribuição.
- Preservar clique em cada dia, tooltip, detalhe/histórico diário, seletor e navegação mês/ano, e estatísticas.
- Validar a 125% e comparar 100% e tamanhos de janela relevantes. Não alterar à força a escala do Windows.
