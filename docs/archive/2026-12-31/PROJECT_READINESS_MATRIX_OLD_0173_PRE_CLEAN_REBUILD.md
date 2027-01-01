# Matriz de prontidão — Moku + Tsunagu

**Snapshot:** 31/12/2026. CI, build e aceite funcional são estados diferentes.

| Frente | Estado | Próximo gate |
|---|---|---|
| Organização documental | Concluída nesta etapa | Validar commits e manter a fonte única no Moku. |
| Moku Test 0.17.2 | Build e checksum verificados; aceite funcional não presumido | Registrar resultado do teste manual quando ocorrer. |
| Leitor upstream 0.17 | Port e build 0.17.3 concluídos; aceite manual pendente. CI no SHA 2b4887617fafa06d715d9c2603bb64db6d939f99: Desktop 52954520607 (640/640 testes, 0 erros Svelte/TS, 41 warnings), Rust 52954520609 (13/13). Setup Moku-Test_0.17.3_x64-setup.exe gerado no run 52954513964 e SHA verificado. | Usuário testar no Windows: seleção 18/40 em Double offset, navegação de borda, Long Strip com auto-append/trim/reversão, retomada, novels, barra inferior e fechamento/flush. Manter Etapa 2 bloqueada até aceite. |
| Biblioteca | Planejada após o leitor | Trazer carregamento/renderização preservando Migration, pastas, In Library e edição de capas. |
| Página da obra | Planejada | Progresso por obra/capítulo e agrupamento de versões alternativas; preservar idioma e contagem. |
| Extensions / Sources | Planejada | Carga rápida com obras salvas, configuração individual e filtros de idioma. |
| Idiomas/proveniência | Requisito ativo; integração completa não declarada concluída | Validar PT-BR, EN e ALL em todo o fluxo. |
| Recuperação de perdas | Inventário investigativo inicial | Comparar versões aprovadas, histórico Git, documentos e código. |
| Backlog futuro | Catalogado, não priorizado | Considerar depois das substituições e recuperação. |
| Identidade multi-repositório | ADR/fundação parcial documentados; coexistência completa não presumida | Retomar gates do ADR na etapa de Sources. |

## Evidências do Setup 0.17.2
- Moku source SHA: ec582d6fda1347aca4c7f9a31cb616e6e88227d7.
- Tsunagu source SHA: 296015172b9d55404c51c20244ed03c43e743aa2.
- Workflow: 52924743080 — success.
- Artefato: Moku-Test_0.17.2_x64-setup.exe.
- SHA-256: b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3.
- Próximo PATCH: 0.17.3.

O artefato foi gerado e verificado; isso não comprova aceite funcional em runtime.

## Gate por etapa
1. Confirmar branches/SHAs.
2. Registrar escopo e classificação.
3. Implementar somente a etapa ativa.
4. Executar testes/CI nos SHAs exatos.
5. Gerar Setup x64 e conferir versão/manifesto/checksum.
6. Entregar para teste manual.
7. Corrigir apenas problemas relatados e reproduzidos.
8. Avançar após validação e atualização documental.


## Atualização de execução — 31/12/2026

- Moku integration HEAD: `708ef8da0ff245aee0ff196a1644934a2cc5ca5c`. Tsunagu integration permanece em `8122dcb3981fb39921c6fdca00e929cc17c45450`, sem código alterado nesta fatia.
- Portado `PageTurn` do upstream Moku 0.17 SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`; `PageView` passou a delegar animação Single/Double ao helper oficial.
- Desktop Validation `52945154449`: success. Windows Rust Validation `52945154458`: success, 13/13.
- Não há Setup desta fatia, nem teste manual. Leitor 0.17 permanece parcial e bloqueia a Etapa 2.


## Atualização de execução — 31/12/2026

- Moku integration HEAD: `e73832641f43f4521701d3c4deafca0c616896b0`. PR #2 aberta/draft; nenhuma mesclagem. Tsunagu permanece sem código funcional alterado nesta fatia.
- Leitor manga: helper oficial `PageTurn` integrado; source label do estado de erro resolvido pelo capítulo. Guardas de Long Strip do fork foram preservados.
- Leitor novel: helper oficial `NovelPages` integrado; retenção limitada de segmentos portada; retomada e identificação de fonte/lang passam pelo capítulo/source exato.
- Progresso salvo atualiza cache somente para o chapter ID retornado pelo backend. Dois testes novos cobrem variantes com mesmo número e IDs distintos.
- CI no SHA exato `e73832641f43f4521701d3c4deafca0c616896b0`: Desktop run `52949106575` success — 624/624 unit tests, 0 erros Svelte/TypeScript (41 warnings), traduções e build; Rust run `52949106795` success — 13/13.
- Nenhum Setup 0.17.3 ou teste manual foi feito. Etapa 1 continua bloqueando Biblioteca e demais frentes.


## Atualização de execução — seletor Double (31/12/2026)

- Moku integration HEAD: `584356444f21452001d97ab0c631b835db163f8d`; PR #2 open/draft e sem merge.
- Correção: seek numérico em Double preserva a página física escolhida dentro do grupo que a contém (ex.: 18 no grupo [17,18], 40 no [39,40]). A barra inferior permanece em slots de spread.
- Testes específicos 18/40 e URL física selecionada passaram.
- CI no SHA exato `584356444f21452001d97ab0c631b835db163f8d`: Desktop run `52949944103` success — 625/625 testes, Svelte/TypeScript 0 erros (41 warnings), traduções e build passaram; Windows Rust run `52949944183` success — 13/13.
- Sem Setup 0.17.3 e sem teste manual; etapa 1 permanece parcial.


## Atualização de execução — bordas entre capítulos (31/12/2026)

- Moku integration HEAD: 4a9e831be97571f8553667944e3bb91a25e46963; PR #2 open/draft e sem merge.
- navigation.goBack voltou a distinguir a última página/último spread do capítulo anterior, em Single/Double/Long Strip. goForward Double preserva a regra de offset de borda e PageView.onCrossBoundary pode passar o alvo exato do spread adjacente.
- A política de início de capítulo foi estendida sem alterar seleção manual: as viradas usam intenção explícita; chapter picker e setas de escolha direta continuam iniciando pela página 1; reabertura do mesmo capítulo mantém a retomada.
- Testes novos de política aprovados: última página, primeira página da borda Double, último spread com/sem grupo isolado e alvo exato.
- CI SHA 4a9e831be97571f8553667944e3bb91a25e46963: Desktop run 52951181030 success — 629/629 testes, 0 erros Svelte/TypeScript (41 warnings), traduções e build; Rust run 52951180999 success — 13/13.
- Sem Setup 0.17.3 e sem teste manual. A Etapa 1 permanece aberta.


## Atualização de execução — consistência do progresso novel (31/12/2026)

- Moku integration HEAD: 8582b32f233442347651f5d21c4b5ecc1780d778; PR #2 open/draft e sem merge.
- A escolha de progresso inicial em NovelReader diferencia um registro cacheado com null de ausência de registro. Cached null é autoritativo e não permite fallback para um snapshot antigo de activeChapter.
- Helper readingProgressForChapter() cobre seleção por capítulo exato, null autoritativo e fallback quando a linha ainda não foi carregada.
- CI SHA 8582b32f233442347651f5d21c4b5ecc1780d778: Desktop run 52951799153 success — 632/632 testes, 0 erros Svelte/TypeScript (41 warnings), traduções e build; Rust run 52951799167 success — 13/13.
- Sem Setup 0.17.3 e sem teste manual. Etapa 1 permanece em andamento.


## Atualização de execução — fit do DoubleViewer (31/12/2026)

- Moku integration HEAD: cdab6171e0a28a2eff4da8783a1a0c3906ea45b2; PR #2 open/draft e sem merge.
- Restaurada a semântica upstream separada: Fit Width calcula o spread pela largura e pode exceder a altura; Fit Height usa a altura pedida e pode exceder a largura; Screen/Fill limitam ambos os eixos. O Fit Original customizado do fork foi preservado.
- Alinhamento safe center permite scroll até o começo do spread em overflow horizontal.
- Testes novos: Width, Height, Screen/Fill, Original e falta de geometria/medidas.
- CI no SHA cdab6171e0a28a2eff4da8783a1a0c3906ea45b2: Desktop run 52952538579 success — 637/637 testes, 0 erros Svelte/TypeScript (41 warnings), traduções e build; Rust run 52952538660 success — 13/13.
- Sem Setup 0.17.3 e sem teste manual. Etapa 1 continua em andamento.

## Evidências do Setup Moku Test 0.17.3

- Workflow 52954513964: success.
- Moku SHA 2b4887617fafa06d715d9c2603bb64db6d939f99; Desktop 52954520607 — 640/640 unit tests, Svelte/TypeScript 0 errors (41 warnings in 14 files), traduções e build passaram; Rust 52954520609 — 13/13.
- Tsunagu SHA 296015172b9d55404c51c20244ed03c43e743aa2; CI 52856369118 — success.
- EXE: Moku-Test_0.17.3_x64-setup.exe, 125083787 bytes; SHA-256 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e.
- ZIP artifact id 18326740761, 124820508 bytes; SHA-256 facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29. Conteúdo verificado: Setup, sidecar .sha256 e BUILD-MANIFEST.txt.
- Próximo PATCH: 0.17.4. Setup gerado não equivale a aceite funcional em runtime.
