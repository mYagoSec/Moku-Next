> **Aviso de precedência — 31/12/2026:** este plano registra a estratégia anterior de port seletivo do upstream para a linhagem antiga. Ela foi supersedida pela decisão de reconstruir os forks a partir dos SHAs oficiais Moku 0.17.0 e Tsunagu 0.10.0. Não usar este arquivo como plano ativo nem continuar o port antigo sem nova autorização. A estratégia atual está em [CLEAN_REBUILD_MASTER_PLAN.md](CLEAN_REBUILD_MASTER_PLAN.md), o catálogo está em [CLEAN_REBUILD_FEATURE_CATALOG.md](CLEAN_REBUILD_FEATURE_CATALOG.md) e os testes da base limpa em [CLEAN_BASE_ACCEPTANCE_MATRIX.md](CLEAN_BASE_ACCEPTANCE_MATRIX.md).

# Plano staged — substituições do Moku upstream 0.17

Status: Etapa 1 portada, CI aprovada e Setup Moku Test 0.17.3 gerado/verificado. A etapa aguarda aceite manual no Windows; Biblioteca e demais áreas continuam bloqueadas.

## Princípios
1. Trazer comportamento/implementação oficial antes de aperfeiçoar; não transformar a primeira etapa em refatoração do leitor antigo.
2. Trabalhar uma área por vez.
3. Classificar cada recurso como copiar do upstream, preservar do fork, não copiar ou avaliar depois.
4. Adaptar APIs/identidades por um adapter pequeno e isolado; não trocar silenciosamente o contrato das fontes, variantes, obras ou proveniência.
5. Se a cópia exigir redesenho arquitetural amplo, parar e documentar o bloqueio para decisão.
6. CI, Setup e teste manual são gates diferentes.

## Etapa 1 — Leitor oficial 0.17
**Objetivo:** substituir o leitor antigo do fork pela implementação e comportamento do leitor oficial 0.17, incluindo componentes, estado, navegação e dependências necessárias.

Não corrigir o leitor antigo como solução principal; não alterar o comportamento oficial por preferência; não importar bugs antigos do fork como bugs do upstream; não reescrever identidade de capítulo/fonte.

Identificar diferenças de API, identidade source/chapter, progresso, retomada e provenance. Criar somente o adapter necessário, mantendo-o fora do núcleo upstream quando possível.

**Único defeito relatado:** o seletor de páginas pode escolher um índice e abrir página anterior/posterior em vez do alvo. Não inventar outros defeitos.

**Saída:** CI nos SHAs exatos, Setup Windows x64 exclusivo (próximo PATCH 0.17.3), manifesto/checksum verificados e build pronta para teste do usuário. Corrigir somente falhas reproduzidas e relatadas; avançar após aceite.

## Etapa 2 — Biblioteca
Trazer carregamento/renderização, fluidez, organização e comportamento de capas/cache do upstream. Preservar Migration, botão/semântica In Library, gerenciamento de pastas, identidade da variante salva e demais fluxos aprovados. Se a capa já estiver cacheada na Biblioteca, abrir a ficha deve reutilizá-la imediatamente, sem refetch desnecessário. Medir cache frio/quente e evitar preloads ilimitados.

## Etapa 3 — Página/ficha da obra
Trazer progresso por obra e por capítulo; agrupamento de versões alternativas com quantidade e expansão/seleção; apresentação de fonte/idioma. Preservar idioma real dos capítulos (PT-BR/EN/ALL) e contagem total próxima da ordenação caso não venham com o componente copiado.

## Etapa 4 — Extensions e Sources
Trazer carregamento rápido mesmo com obras salvas, configuração individual pela engrenagem, filtros por idioma, navegação por Source e apresentação de obras/fontes salvas sem exigir abrir a extensão. Não trocar identidade composta do fork por package#sourceId sem adapter e testes.

## Etapa 5 — Idiomas, variantes e proveniência
Validar PT-BR/EN/ALL em busca, ficha, Biblioteca, capítulos, leitor, progresso, retomada, backup e Sync. Uma variante não pode ser confundida com outra. ALL abrange variantes habilitadas sem ocultar EN explícito.

## Etapa 6 — Recuperação de regressões confirmadas
Usar docs/LOST_FEATURES_RECOVERY.md. Só marcar como perdida uma função após comparação de código/build ou relato/reprodução. Não remover recursos que já são melhores no fork.

## Etapa 7 — Backlog futuro
Usar docs/FUTURE_FEATURES_BACKLOG.md. Priorizar somente depois das substituições e da recuperação.

## Ciclo obrigatório por etapa
1. Confirmar branches/SHAs.
2. Registrar escopo e classificação.
3. Implementar somente a etapa ativa.
4. Executar testes/CI e registrar resultados exatos.
5. Gerar somente Setup Windows x64 e conferir versão/manifesto/SHA-256.
6. Entregar para teste manual.
7. Corrigir somente problemas relatados/reproduzidos.
8. Avançar após validação e atualização do handoff/matriz.

## Não copiar nesta sequência
Global Search, edição de capas, Migration, In Library/folder picker e Popular Right Now do fork. Manter prévia flutuante inalterada. O menu de contexto do botão direito exige inventário e decisão do usuário.


## Registro de execução — Etapa 1 / PageTurn (31/12/2026)

- Upstream: `moku-project/Moku`, SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Moku integration HEAD após o port: `708ef8da0ff245aee0ff196a1644934a2cc5ca5c`.
- Arquivo oficial `src/lib/components/media/manga/lib/pageTurn.svelte.ts` portado sem alteração funcional.
- `src/lib/components/media/manga/PageView.svelte` passou a usar `PageTurn.peelTo()` e `PageTurn.flip()`; animações duplicadas inline foram removidas. A seleção de imagens, URLs, identidade source/chapter, `pageGroupSourceKey` e guards de transição próprios do fork permanecem.
- CI do SHA exato: Moku Desktop Validation `52945154449` success; Windows Rust Validation `52945154458` success, 13 testes.
- Sem Setup e sem teste manual nesta fatia. Não avançar à Etapa 2; continuar auditoria/port do restante do leitor e de suas APIs/estado. O único defeito oficial relatado continua sendo o seletor de páginas que pode abrir uma página vizinha.


## Registro de execução — Etapa 1 / novels e provenance (31/12/2026)

- Upstream Moku SHA: `6f758488e7a35f3d4c73833fbff3936e0e3f180b`; Moku integration HEAD: `e73832641f43f4521701d3c4deafca0c616896b0`.
- `novelPages.svelte.ts` foi portado; `NovelReader.svelte` delega paginação, cálculo de páginas por capítulo e coluna ao helper oficial. A retenção limitada a dois capítulos em cada lado da posição atual foi adicionada, com correção do scroll baseada na posição visual do anchor.
- A retomada de novel usa progresso retornado no capítulo exato. O mapper preserva o DataLoader field. Ao salvar progresso manga/novel, a cache é atualizada apenas para o mesmo chapter ID retornado pelo Tsunagu.
- `applySavedChapterProgress` centraliza a atualização e os testes confirmam que variante de mesmo número não é alterada.
- PageView error overlay e NovelReader chrome identificam extensão/idioma do capítulo efetivamente aberto, usando o resolvedor source-aware.
- CI exato no HEAD `e73832641f43f4521701d3c4deafca0c616896b0`: Desktop run `52949106575` success (624/624 unit tests, Svelte/TypeScript 0 erros, 41 warnings, translations e build); Windows Rust run `52949106795` success (13/13).
- Não criar Setup ainda; não houve teste manual. Continuar a paridade de MangaReader, PageView, viewers, controls, loading e lifecycle. O problema do seletor de página segue sem reprodução suficiente para corrigir sua semântica; Long Strip permanece gate distinto.


## Registro de execução — correção do page picker (31/12/2026)

- Moku integration HEAD: `584356444f21452001d97ab0c631b835db163f8d`.
- Em `resolvePagedSeekTarget()`, Single continua retornando a página física. Double agora confirma que o alvo pertence a um grupo e retorna o próprio número físico, não `group[0]`. Isso mantém no estado e no campo a página escolhida enquanto `currentGroup` usa `includes(pageNumber)` para renderizar o spread correto.
- O mapeamento da barra de progresso não foi modificado: seus slots representam spreads e continuam escolhendo o primeiro número do grupo.
- Testes novos/atualizados cobrem 18 e 40 em offset spreads, preservação da URL física e rejeição de grupo indisponível.
- CI exato: Desktop run `52949944103` (#1580) success — 625/625 unit tests, 0 erros Svelte/TS (41 warnings), traduções e build de produção; Windows Rust run `52949944183` (#479) success — 13/13.
- Sem Setup/manual acceptance. A correção de código está automatizada, mas o usuário ainda precisa confirmar o comportamento visual na build Windows. O resto da paridade do leitor permanece em andamento.


## Registro de execução — posições de borda entre capítulos (31/12/2026)

- Moku integration HEAD: 4a9e831be97571f8553667944e3bb91a25e46963.
- A política explícita ChapterNavigationStart estende first/chapterFirst com last, boundaryForward, boundaryBack e exact. O helper resolve alvo físico após o loader obter a contagem completa e os grupos do capítulo.
- Single e Long Strip ao voltar abrem no fim. Double para trás usa o grupo final completo se a página final for singleton; caso contrário, última página/grupo. Double para frente respeita page 2 quando o último grupo do capítulo anterior estava isolado e o próximo capítulo tem mais páginas. A virada animada fornece alvo exato para o capítulo adjacente.
- As chamadas de seleção manual permanecem em chapterFirst; reabrir o mesmo capítulo continua no fluxo normal de resume. O callback de borda limpa somente o marcador automático de primeira página associado a openReader.
- Long Strip monta com o readerState.pageNumber efetivamente resolvido pelo loader para manter a posição de início.
- CI exato: Desktop run 52951181030 (#1582) success — 629/629 unit tests, Svelte/TS 0 erros (41 warnings), traduções e build; Windows Rust run 52951180999 (#481) success — 13/13.
- Sem Setup 0.17.3 nem teste manual. Continuar paridade e validação de runtime antes de avançar à Etapa 2.


## Registro de execução — cache atual de progresso novel (31/12/2026)

- Moku integration HEAD: 8582b32f233442347651f5d21c4b5ecc1780d778.
- NovelReader.loadInitial() agora chama readingProgressForChapter() em vez de usar nullish fallback simples. Se a linha do capítulo existe na cache atual, seu progresso (inclusive null) prevalece; o objeto activeChapter serve apenas de fallback quando a linha não foi carregada.
- Três testes asseguram null autoritativo, correspondência por chapter ID entre variantes de mesmo número e fallback sem cache.
- CI exato: Desktop run 52951799153 (#1583) success — 632/632 unit tests, Svelte/TS 0 erros (41 warnings), traduções e build; Windows Rust run 52951799167 (#482) success — 13/13.
- Sem Setup 0.17.3 nem teste manual. Continuar paridade e validação de runtime antes da Etapa 2.


## Registro de execução — comportamento independente de fit Double (31/12/2026)

- Moku integration HEAD: cdab6171e0a28a2eff4da8783a1a0c3906ea45b2.
- A regra de dimensionamento do DoubleViewer foi extraída para resolveDoubleSpreadFit e aplicada ao viewer. Fit Width fixa a largura do spread e permite transbordo vertical; Fit Height fixa altura e permite transbordo horizontal; Screen/Fill limitam ambos.
- O container interno usa justify-content:safe center para preservar a borda inicial em overflow.
- Fit Original continua customizado pelo fork (native per-page CSS pixel size, shrink-only-if-overflow); não transplantar altura natural uniforme do upstream.
- Cinco testes cobrem Width, Height, Screen/Fill, Original e geometria não mensurável.
- CI exato: Desktop run 52952538579 (#1587) success — 637/637 testes, 0 erros Svelte/TS (41 warnings), traduções e build; Windows Rust run 52952538660 (#486) success — 13/13.
- Sem Setup 0.17.3 nem teste visual. Etapa 1 segue aberta.

## Estado final do port e Setup 0.17.3 — 31/12/2026

- PageTurn e NovelPages oficiais foram integrados.
- Navegação de borda, seek Double por página física, recuperação de capítulo/progresso por identidade exata e layout Double Width/Height/Screen foram conferidos por diff/testes.
- A árvore do reader foi comparada recursivamente: nenhum caminho upstream de reader está ausente. Helpers e guards adicionais do fork permanecem quando protegem cache, source/chapter identity, transições e o Long Strip. O filtro de páginas extremas upstream não foi copiado para evitar renumerar páginas físicas.
- TitleBar passou a interceptar a solicitação de fechamento nativa com onCloseRequested().preventDefault() antes de rodar o fluxo de persistência.
- CI Moku SHA 2b4887617fafa06d715d9c2603bb64db6d939f99: Desktop 52954520607, 640/640 testes; Rust 52954520609, 13/13. Tsunagu SHA 296015172b9d55404c51c20244ed03c43e743aa2, CI 52856369118 success.
- Setup run 52954513964 success. EXE Moku-Test_0.17.3_x64-setup.exe, 125083787 bytes, SHA-256 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e. Artifact id 18326740761; ZIP 124820508 bytes, SHA-256 facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29; exatamente três entradas.
- Não aceitar Etapa 1 apenas por CI/Setup. O teste manual do usuário ainda deve cobrir seek 18/40, bordas, Long Strip com auto-append/trim/reversão, retomada, novels, rodapé em janela redimensionada e persistência ao fechar. A Etapa 2 Biblioteca continua bloqueada até esse aceite.
- PR #2 continua open/draft e sem merge. Nenhuma tag/release foi publicada.
