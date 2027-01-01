# Moku + Tsunagu — handoff atual

**Atualizado:** 31/12/2026  
**Foco:** leitor upstream 0.17 portado, CI aprovada e Setup Moku Test 0.17.3 gerado para teste manual. A documentação compartilhada está centralizada em mYagoSec/Moku.

## Estado verificado
| Item | Estado |
|---|---|
| Branch Moku | integration/upstream-017-reader-port-20261230 |
| HEAD atual Moku (Setup 0.17.3) | 2b4887617fafa06d715d9c2603bb64db6d939f99 |
| Último SHA funcional do leitor | 4b98c55772c1a8b4938e3af406e36258009de1c3 |
| Commit de limpeza documental Moku | c65841e1cd29f36c2f1476fbcd84a472d0be2f34 |
| SHA do código Moku no Setup 0.17.2 | ec582d6fda1347aca4c7f9a31cb616e6e88227d7 |
| Branch Tsunagu | integration/upstream-017-reader-port-20261230 |
| Commit de limpeza documental Tsunagu | 8122dcb3981fb39921c6fdca00e929cc17c45450 |
| SHA do código Tsunagu no Setup 0.17.2 | 296015172b9d55404c51c20244ed03c43e743aa2 |
| Setup atual | Moku-Test_0.17.3_x64-setup.exe |
| Workflow Setup | 52954513964 — success |
| Moku code SHA | 2b4887617fafa06d715d9c2603bb64db6d939f99 |
| Tsunagu code SHA | 296015172b9d55404c51c20244ed03c43e743aa2 |
| SHA-256 do Setup | 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e |
| Aceite funcional | Setup 0.17.3 gerado, manifesto e hash verificados; aguardando teste manual do usuário no Windows |
| Próximo PATCH | 0.17.4; versões 0.17.1, 0.17.2 e 0.17.3 consumidas |

Os commits de limpeza acima foram aplicados nas branches de integração. Os SHAs funcionais empacotados no Setup são distintos dos commits documentais. Revalidar os heads antes de agir.

## Decisão principal
A substituição do leitor pelo Moku oficial 0.17 está portada e passou pela CI/empacotamento. PageTurn oficial controla animações Single/Double; NovelPages oficial controla paginação/geometria de novels; a retenção limitada de capítulos do novel foi portada; navegação, progresso, retomada e rótulos de fonte/idioma preservam a identidade exata do capítulo. A comparação estrutural não encontrou caminhos de reader do upstream ausentes; as adaptações remanescentes são explícitas (por exemplo, manter todas as páginas físicas para não deslocar índices do seletor e manter o cache LRU/guards do fork). O Setup 0.17.3 está pronto para teste manual. A Etapa 1 não está aceita até o usuário testar o runtime Windows; em particular, o Long Strip ainda requer reteste direcionado por causa da regressão relatada anteriormente.

**Defeito relatado no leitor oficial 0.17 — correção de código aplicada:** ao digitar uma página física par (por exemplo, 18 ou 40) em Double com spreads deslocados, o seek convertia a seleção para o primeiro número do spread (17 ou 39). Agora preserva o número físico solicitado enquanto o viewer mostra o spread que o contém; não altera a semântica da barra de progresso por spread. CI e testes passaram; a confirmação visual no aplicativo continua pendente. Também foi restaurada a posição de início de capítulo nas viradas de borda: retroceder abre o capítulo anterior no fim/último spread, e o avanço respeita a página de borda Double. A confirmação manual continua pendente.

## Ordem
1. Leitor oficial 0.17.
2. Biblioteca, preservando fluxos próprios aprovados.
3. Página/ficha da obra.
4. Extensions e Sources.
5. Idiomas, variantes, identidade e proveniência ponta a ponta.
6. Recuperação de recursos comprovadamente perdidos.
7. Backlog futuro, conforme prioridade.

Detalhes: [docs/UPSTREAM_017_STAGED_PORT_PLAN.md](docs/UPSTREAM_017_STAGED_PORT_PLAN.md).

## Preservações obrigatórias
- Global Search do fork.
- Edição/alteração de capas do fork.
- Migração de obras e seu botão/fluxo.
- In Library: abrir janela de gerenciamento com obra e pastas selecionadas; permitir remover de uma pasta ou adicionar em outra, sem ação imediata ao clicar.
- Gerenciamento/seletor de pastas da Biblioteca.
- Popular Right Now atual.
- Prévia flutuante sem mudanças por enquanto.
- Menu de contexto do botão direito: inventariar ações e consultar o usuário antes de alterar.

## Método
Portar/substituir uma área → executar testes/CI → gerar Setup Windows x64 → usuário testa → corrigir problemas relatados/reproduzidos → validar → avançar. CI não equivale a aceite funcional. Não criar lista de bugs hipotéticos.

## Limites
Trabalhar somente nas branches indicadas; não tocar em main/upstream, dados locais, bancos reais, backups ou extensões de terceiros; não mesclar PRs sem autorização; não declarar validação sem evidência. Comunicação em português do Brasil.


## Atualização de execução — PageTurn oficial integrado (31/12/2026)

- Moku HEAD da branch de integração: `708ef8da0ff245aee0ff196a1644934a2cc5ca5c`. Tsunagu continua sem mudança funcional nesta fatia; branch de integração `8122dcb3981fb39921c6fdca00e929cc17c45450`.
- Portado sem alteração funcional o arquivo upstream `src/lib/components/media/manga/lib/pageTurn.svelte.ts`, do Moku oficial 0.17 SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- `PageView.svelte` agora usa `PageTurn` para peel Single e flip Double/boundary. Foram removidas as animações RAF duplicadas inline. Mantidos o cálculo/seleção de spreads, resolução/decode das URLs, chave de grupo source-aware do fork, guards de transição e IDs exatos dos capítulos.
- Moku Desktop Validation run `52945154449` (#1568): success no SHA exato; diagnósticos Svelte/TypeScript, traduções, testes unitários e build frontend passaram.
- Windows Rust Validation run `52945154458` (#467): success no SHA exato; `13 passed; 0 failed`.
- Sem testes locais ou visuais no PC nesta fatia. Não foi gerado Setup; não houve aceite manual; PR #2 continua draft/open e sem merge. Etapa 1 permanece em progresso até concluir a paridade do leitor oficial, adaptar contratos restantes e passar por Setup/manual acceptance.


## Atualização de execução — novels, identidade exata e progresso (31/12/2026)

- Moku HEAD: `e73832641f43f4521701d3c4deafca0c616896b0`; PR #2 continua open/draft e sem merge; base `work/windows-desktop`.
- Portados `NovelPages` do upstream 0.17 e sua utilização em `NovelReader.svelte`; os cálculos inline de coluna/página foram substituídos pela API oficial. O novel também retém até dois capítulos em cada lado do capítulo visível e compensa a posição visual ao podar segmentos.
- A retomada de novel passou a ler `readingProgress` do capítulo source-scoped exato, não a consultar progresso media-wide e depois filtrar. `mapChapter` preserva o progresso vindo do DataLoader por capítulo.
- Depois de salvar progresso em manga e novel, a resposta confirmada atualiza somente a linha da cache de capítulos cujo ID coincide exatamente com `saved.chapterId`. O helper `applySavedChapterProgress` centraliza essa regra e tem testes para duas variantes com o mesmo número de capítulo e IDs diferentes.
- O overlay de erro do leitor manga e o cabeçalho de novels identificam a fonte/idioma pelo `Chapter.sourceId` efetivo e pela resolução source-aware; não presumem a fonte ativa/principal quando há alternativas.
- Moku Desktop Validation run `52949106575` (#1577), SHA `e73832641f43f4521701d3c4deafca0c616896b0`: success. Diagnósticos Svelte/TypeScript: 0 erros, 41 warnings; traduções passaram; testes unitários: 624/624, incluindo os dois novos testes de atualização de progresso por ID exato; build frontend de produção passou.
- Windows Rust Validation run `52949106795` (#476), SHA `e73832641f43f4521701d3c4deafca0c616896b0`: success; 13/13 testes.
- A CI de `d3cf7fe0017cd1ce4b3057b6f749cb7af89da6d0` também passou nos dois workflows; o SHA anterior `1972a74f2ee6b8f0866868ec899364b143d5fb66` teve um erro TS remanescente (`along` não encontrado) e foi corrigido em `d3cf7fe`.
- Sem teste local/visual/runtime no PC, sem novo Setup e sem aceite funcional. O próximo PATCH permanece 0.17.3; não consumido. Etapa 1 continua em progresso.
- A revisão do seletor de página não justificou uma alteração semântica ainda: em Double, o alvo físico pode ser representado pelo início do spread; a reclamação original não identificou claramente o modo/caminho. O gate precisa de teste manual direcionado, sem confundir com a regressão Long Strip independente.
- Nenhuma mudança no backend Tsunagu, na branch estável, em main/upstream, bancos, backups, instalação normal ou extensões de terceiros.


## Atualização de execução — correção do seletor Double (31/12/2026)

- Moku HEAD de código: `584356444f21452001d97ab0c631b835db163f8d`; PR #2 permanece open/draft, base `work/windows-desktop`, sem merge.
- `resolvePagedSeekTarget()` agora preserva o número físico digitado quando existe um grupo Double contendo aquela página. Antes retornava `group[0]`, fazendo 18 voltar para 17 e 40 voltar para 39 em spreads deslocados. Se o inventário de spreads não contém a página, não adivinha um grupo anterior.
- `MangaReader.currentGroup`, virada, cache e progresso continuam resolvendo o spread por `includes(pageNumber)`; por isso guardar a página física exata ainda mostra o mesmo spread. A barra inferior continua usando slots de spread e não foi alterada.
- Testes atualizados/adicionados para página física exata, URL física selecionada, spread deslocado e exemplos 18/40.
- Moku Desktop Validation run `52949944103` (#1580), SHA `584356444f21452001d97ab0c631b835db163f8d`: success; Svelte/TypeScript 0 erros e 41 warnings/14 arquivos; traduções passaram; testes unitários `625 passed; 0 failed`; build de produção passou.
- Windows Rust Validation run `52949944183` (#479), mesmo SHA: success; `13 passed; 0 failed`.
- Não foi gerado Setup 0.17.3 nem houve teste manual. O seletor está corrigido e validado por código/CI, mas a Etapa 1 permanece parcial até a paridade restante do leitor e o aceite manual. Próximo PATCH segue 0.17.3 (não consumido).


## Atualização de execução — posição nas bordas entre capítulos (31/12/2026)

- Moku HEAD de código: 4a9e831be97571f8553667944e3bb91a25e46963; PR #2 continua open/draft, base work/windows-desktop, sem merge.
- A rotina de navegação agora preserva intenção explícita ao cruzar capítulos: last, boundaryForward, boundaryBack e exact. O capítulo escolhido manualmente continua usando a política chapterFirst (página 1); reabrir o mesmo capítulo pode continuar retomando.
- Single e Long Strip, ao voltar do início, carregam o capítulo anterior pela última página. Double volta para o último spread válido do capítulo anterior; em spreads deslocados, quando a última página é um grupo isolado, usa o grupo completo imediatamente anterior, conforme a lógica upstream. No avanço Double, quando o capítulo atual termina com grupo isolado, o novo capítulo começa na página 2 se tiver mais de uma página; caso contrário, página 1. A virada animada transfere o alvo físico exato.
- A montagem do Long Strip usa a página física efetivamente selecionada após o carregamento, para alinhar a posição do viewer com a intenção de navegação.
- Moku Desktop Validation run 52951181030 (#1582), SHA 4a9e831be97571f8553667944e3bb91a25e46963: success; Svelte/TypeScript 0 erros, 41 warnings em 14 arquivos; traduções passaram; unit tests 629 passed; 0 failed; build frontend de produção passou.
- Windows Rust Validation run 52951180999 (#481), mesmo SHA: success; 13 passed; 0 failed.
- Os quatro testes novos cobrem última página Single/Long Strip, avanço Double, retorno Double com/sem offset e alvo exato da virada animada.
- Sem Setup 0.17.3, sem teste visual/funcional no PC e sem aceite manual. PATCH 0.17.3 permanece reservado/não consumido. Etapa 1 continua em progresso.


## Atualização de execução — consistência do progresso de novels (31/12/2026)

- Moku HEAD de código: 8582b32f233442347651f5d21c4b5ecc1780d778; PR #2 continua open/draft, base work/windows-desktop, sem merge.
- A seleção do progresso inicial de novel agora usa o registro atual do capítulo no cache como autoritativo. Se o capítulo existe no cache e readingProgress é null, um snapshot antigo de activeChapter não pode ressuscitar progresso obsoleto. Só usa activeChapter como fallback enquanto o capítulo ainda não está no cache.
- A regra foi centralizada em readingProgressForChapter() e ganhou três testes: null atual vence snapshot stale, seleção por chapter ID exato entre variantes com mesmo número, e fallback apenas quando a linha não está cacheada.
- Moku Desktop Validation run 52951799153 (#1583), SHA 8582b32f233442347651f5d21c4b5ecc1780d778: success; Svelte/TypeScript 0 erros, 41 warnings em 14 arquivos; traduções passaram; unit tests 632 passed; 0 failed; build frontend de produção passou.
- Windows Rust Validation run 52951799167 (#482), mesmo SHA: success; 13 passed; 0 failed.
- Sem Setup 0.17.3, sem teste visual/funcional do PC e sem aceite manual. PATCH 0.17.3 permanece reservado/não consumido. Etapa 1 continua em progresso.


## Atualização de execução — fit independente do DoubleViewer (31/12/2026)

- Moku HEAD de código: cdab6171e0a28a2eff4da8783a1a0c3906ea45b2; PR #2 continua open/draft, base work/windows-desktop, sem merge.
- O DoubleViewer voltou a distinguir Fit Width, Fit Height e Screen/Fill como no upstream 0.17. Fit Width calcula a altura pela largura disponível e não limita a altura (pode rolar verticalmente); Fit Height mantém a altura disponível e permite overflow horizontal; Screen/Fill limitam ambos os eixos.
- O Fit Original foi preservado como implementação própria do fork: dimensão nativa por página, reduzindo apenas quando excede os limites. Não foi substituído pelo cálculo upstream de altura natural uniforme.
- O alinhamento do spread usa safe center para que, quando houver overflow horizontal, a primeira borda continue acessível.
- Helper resolveDoubleSpreadFit e cinco testes novos cobrem os modos e a geometria ainda não mensurável.
- Moku Desktop Validation run 52952538579 (#1587), SHA cdab6171e0a28a2eff4da8783a1a0c3906ea45b2: success; Svelte/TypeScript 0 erros, 41 warnings em 14 arquivos; traduções passaram; unit tests 637 passed; 0 failed; build frontend de produção passou.
- Windows Rust Validation run 52952538660 (#486), mesmo SHA: success; 13 passed; 0 failed.
- Sem Setup 0.17.3 e sem teste manual/visual no PC. PATCH 0.17.3 permanece reservado/não consumido. A Etapa 1 ainda não está concluída.

## Setup Moku Test 0.17.3 — gerado e verificado (31/12/2026)

- Workflow: Windows Test Installer run 52954513964, success.
- Moku source SHA: 2b4887617fafa06d715d9c2603bb64db6d939f99 (branch integration/upstream-017-reader-port-20261230).
- Moku Desktop Validation run 52954520607: success; Svelte/TypeScript 0 erros e 41 warnings em 14 arquivos; traduções passaram; unit tests 640 passed; 0 failed; build frontend de produção passou.
- Windows Rust Validation run 52954520609: success; 13 passed; 0 failed.
- Tsunagu source SHA: 296015172b9d55404c51c20244ed03c43e743aa2 (branch work/windows-desktop); CI run 52856369118, success.
- Setup: Moku-Test_0.17.3_x64-setup.exe; tamanho 125083787 bytes.
- SHA-256 do Setup, recalculado independentemente depois de extrair do artifact ZIP: 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e.
- Artifact ZIP: Moku-Test-Windows-x64-2b4887617fafa06d715d9c2603bb64db6d939f99, artifact id 18326740761, 124820508 bytes, SHA-256 facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29; retenção até 14/01/2027 11:29:39 UTC.
- Conteúdo do ZIP conferido: exatamente Moku-Test_0.17.3_x64-setup.exe, seu sidecar .sha256 e BUILD-MANIFEST.txt. O hash independente do EXE coincide com o sidecar e o manifesto.
- A versão 0.17.3 está consumida, pois o Setup foi produzido. Próximo PATCH: 0.17.4.
- Estado: entregue para teste manual; aceite funcional ainda pendente. CI/build não comprovam que Long Strip, seleção de página, retomada, barra inferior e fechamento foram aceitos no runtime Windows.
- Nenhuma release/tag publicada. PR #2 permanece open/draft, base work/windows-desktop, sem merge. Nenhum código funcional do Tsunagu foi alterado nesta etapa.
