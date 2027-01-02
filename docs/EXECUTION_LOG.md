# Registro cronológico de execução — Moku + Tsunagu

**Finalidade:** manter um histórico verificável das investigações, decisões, alterações, comandos, testes, falhas, commits e artefatos produzidos durante o desenvolvimento dos forks.

**Regra:** este arquivo é append-only. Adicione novas entradas em ordem cronológica; não apague nem reescreva registros antigos. Para corrigir um registro, adicione uma retificação com data e referência à entrada original. A cópia deste arquivo em Moku e Tsunagu deve permanecer byte a byte idêntica.

## Como registrar o trabalho

Cada atividade relevante deve ter um identificador e registrar, conforme aplicável:

1. **Objetivo e origem:** solicitação do usuário, requisito/feedback relacionado e o que se pretende verificar ou alterar.
2. **Estado inicial:** data, repositório, branch, SHA inicial, PR/workflow relacionado e arquivos/documentos consultados. Não presumir que um estado antigo ainda está vigente.
3. **Decisões e autorização:** decisões do usuário, opções consideradas, escolha adotada, justificativa, limites aprovados e itens que continuam sem autorização. Distinguir decisão do usuário de recomendação técnica.
4. **Investigação:** caminhos, símbolos/funções, commits, logs e evidências examinados; registrar achados confirmados, hipóteses e pontos desconhecidos separadamente.
5. **Execução:** cada alteração por arquivo/caminho, motivo e resultado. Registrar comandos/scripts completos, diretório de trabalho, parâmetros importantes, entradas/saídas e código de saída. Para extrações, cópias ou arquivos gerados, anotar origem e destino exatos.
6. **Verificação:** testes e cenários exatos, SHA testado, resultado por etapa, avisos, falhas e testes que não foram executados. Para CI, incluir workflow, run ID/link, jobs e SHA do commit testado.
7. **Artefatos:** nome/caminho, versão, workflow/run, SHAs dos repositórios de origem e SHA-256. A política de versão do Setup continua em `docs/BUILD_VERSIONING_POLICY.md`.
8. **Fechamento:** estado real (investigado, implementado, compilado, testado, validado visual/funcionalmente ou aceito pelo usuário), limitações, riscos, bloqueios e próxima ação concreta.

Registre também tentativas malsucedidas, erros e rollbacks relevantes. Não transforme CI verde em aceite visual/funcional. Não afirme que algo foi corrigido sem evidência correspondente. Não registre tokens, senhas, chaves privadas, cookies ou outros segredos; remova-os dos comandos e logs.

## Qual documento deve receber cada informação

- **Este registro:** sequência cronológica do que aconteceu, quando, em qual SHA e com quais evidências.
- **`CURRENT_HANDOFF.md`:** fotografia atual do trabalho ativo, bloqueios e próximos passos. Não precisa repetir o diário completo.
- **`PROJECT_CONTEXT.md`:** regras e contexto técnico duradouros.
- **`USER_FEEDBACK_AND_REMEDIATION_PLAN.md`:** solicitações, requisitos, preferências, problemas relatados e critérios de aceite do usuário.
- **`PROJECT_READINESS_MATRIX.md`:** situação por área, gates, prioridade e evidência de prontidão.
- **ADRs:** decisões arquiteturais duradouras e suas consequências.
- **`docs/BUILD_VERSIONING_POLICY.md`:** identificação e histórico dos Setups.

Quando o usuário tomar uma decisão relacionada ao projeto, registre-a com data, sentido fiel e efeito prático tanto neste histórico quanto no documento especializado correspondente. Não trate silêncio como aprovação nem hipótese como decisão.

Não crie automaticamente um arquivo separado `ACTIVE_WORK.md` ou `TODO_NOW.md` para repetir o handoff. Um plano técnico próprio só deve virar documento separado quando tiver escopo duradouro, critérios específicos e responsabilidade que não caibam nos documentos existentes; nesse caso, atualize o índice canônico.

---

## Entradas

### DOC-2026-12-30-001 — Política de documentação e rastreabilidade

**Data:** 30/12/2026  
**Tipo:** decisão de organização documental e atualização do prompt de continuidade  
**Solicitação:** o usuário pediu que o prompt mestre deixasse explícito que toda atividade e toda decisão do usuário devem ser documentadas; pediu também que perguntas futuras sejam respondidas primeiro pela documentação e, se ela não bastar, pela inspeção do código e das evidências. Perguntou se deveria existir um Markdown separado para tarefas imediatas.

**Estado inicial conferido**
- Moku, branch `work/windows-desktop`: `0ff48dde4023e4262ab6d8fbc8fbea5f020234c9`.
- Tsunagu, branch `work/windows-desktop`: `1393070b6ea3a9e914ff572f48f3dbd6f49cbdf7`.
- Branches `experiment/upstream-0.17` foram localizadas nos dois forks; esta atividade não as alterou.
- `DOCUMENTATION_INDEX.md` Moku consultado (blob inicial `98277d9fddc2d490ccdfc79b1ee3961b12cbf113`).
- Prompt mestre consultado (blob inicial `78f5775c4248f8f2b3445239f29a61d011fdc3fe`).
- `CURRENT_HANDOFF.md` consultado para confirmar sua função de resumo de estado e próximos passos.

**Decisão de organização adotada nesta atualização**
- Não criar `ACTIVE_WORK.md` nem `TODO_NOW.md`: o handoff já é o lugar do bloco ativo, bloqueios e próximos passos; a matriz mantém prioridades e critérios. Um segundo arquivo com a mesma função criaria fontes concorrentes.
- Criar este `docs/EXECUTION_LOG.md` como histórico cronológico append-only, que registra ações e decisões sem substituir os documentos especializados.
- Manter este arquivo byte a byte idêntico em Moku e Tsunagu.

**Alterações documentais**
- Atualizado `docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md` para exigir registro de investigações, comandos, alterações, decisões, testes, falhas, rollbacks, SHAs, workflows e artefatos; explicitar o papel de cada documento; orientar perguntas futuras a começarem pela documentação e avançarem ao código/testes quando necessário; e impedir arquivos paralelos de tarefas imediatas sem necessidade.
  - Commit resultante da atualização do prompt em Moku: `ba8ea3deb6f8986cb567ffbc4f531e7c2dc4919b`.
- Atualizado `DOCUMENTATION_INDEX.md` Moku para catalogar o registro de execução nos dois repositórios, explicar sua função e atualizar as contagens esperadas.
  - Commit resultante da atualização do índice em Moku: `52a09c17e783cbbfed5f6c1afb8f9a2abf4f0058`.
- Criado este arquivo nos dois forks. Os SHAs dos commits de criação são informados no retorno desta atividade e podem ser conferidos no histórico GitHub; este arquivo não tenta conter o SHA do próprio commit que o cria.

**Escopo e segurança**
- Atividade somente documental.
- Nenhum código funcional, branch upstream, `main`, PR, banco de dados, backup, AppData, extensão de terceiros ou Setup foi alterado ou gerado.
- Nenhum teste de runtime ou build foi executado; a validação desta tarefa é documental e de consistência entre as cópias.

**Próxima ação**
- Confirmar que as duas cópias de `docs/EXECUTION_LOG.md` são byte a byte idênticas, que o índice lista o novo arquivo e que os heads das branches estáveis apontam para os commits documentais esperados.

### DOC-2026-12-30-002 — Aceitação manual seletiva do Moku upstream 0.17

**Data:** 30/12/2026  
**Tipo:** feedback de teste manual do usuário e direção de integração seletiva.

**Origem e evidência**
- O usuário testou a versão original/upstream do Moku 0.17: fontes e filtro Language, idiomas de extensões, Biblioteca, adição da mesma obra por outra variante, capítulos alternativos, progresso, página de detalhes e Popular Right Now.
- O usuário confirmou explicitamente que a mesma obra da mesma extensão, salva por outra variante de idioma, aparece como uma entrada separada na Biblioteca.
- O registro integral, limites da evidência e critérios de aceite estão em docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md, criado em ambos os forks com conteúdo idêntico.
- Esta é uma observação manual relatada pelo usuário. Não foi feita auditoria independente do código upstream nesta entrada e não se afirma que todas as extensões tenham o mesmo comportamento.

**Decisões/requisitos registrados**
- Estudar e portar seletivamente a semântica upstream que mantém obras/estado de Biblioteca independentes por variante.
- Expor preferências globais ordenadas de idioma e filtro Language por Source; EN é idioma explícito, ALL agrega variantes dentro do escopo habilitado e respeita a ordem global.
- Portar agrupamento/expansão de versões alternativas de capítulos, com idioma/origem e abertura da versão exata.
- Estudar navegação de extensões instaladas com obras e menu de contexto por botão direito.
- Estudar as melhorias aprovadas da Biblioteca, cache/prefetch de capas, capa imediata na ficha, Popular Right Now e progresso de obra/capítulo.
- Não portar Pesquisa Global como melhoria: o usuário a considerou ruim e lenta.
- Não assumir correção de seleção de página/Long Strip; manter aceitação específica.
- Não fazer merge total nem copiar funções que não foram elogiadas. Não considerar esses itens implementados no fork antes de port, testes e aceite Windows.

**Estado inicial e branches**
- Moku work/windows-desktop antes do registro: 235f45200c96bc64a82452f8a527932dd8a92bb7.
- Tsunagu work/windows-desktop antes do registro: aa94a932c58cef03aa37fd14db1f5032b773bf87.
- Branches isoladas experiment/chapter-pages-observability criadas para futura instrumentação P0 a partir desses heads. Nenhum arquivo de código foi alterado ao criá-las.
- O experimento anterior experiment/upstream-0.17 permanece separado e não foi promovido.

**Alterações documentais**
- Criado docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md nos dois forks, com conteúdo idêntico.
- Este registro e os resumos correspondentes foram adicionados ao handoff, à matriz, ao plano de feedback e à revisão da integração upstream.
- DOCUMENTATION_INDEX.md do Moku atualizado para localizar o novo registro e refletir as contagens.

**Verificação**
- Nenhum build ou teste foi executado porque esta etapa não alterou código funcional.
- Nenhum Setup foi gerado.
- Nenhum banco, AppData, backup, extensão de terceiros, instalação local, Suwayomi, main, upstream ou PR foi alterado.


## Integração experimental do leitor upstream 0.17 — primeira fatia (30/12/2026)

**Tipo:** início autorizado de port seletivo do leitor, em branches isoladas. A atividade não representa aceite funcional nem autorização para mesclar.

**Referências exatas**
- Moku upstream v0.17.0: `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Base Moku `work/windows-desktop`: `986db9536f0320a7607a74112d44a56511a82cec`.
- Base Tsunagu `work/windows-desktop`: `296015172b9d55404c51c20244ed03c43e743aa2`.
- Branch isolada Moku: `work/windows-desktop`.
- Branch isolada Tsunagu (documentação/paridade; sem alteração funcional): `work/windows-desktop`.

**Alterações funcionais no Moku**
- `src/lib/components/media/manga/viewer/LongstripViewer.svelte`: renderer adaptado a partir do upstream 0.17.0. O estado de carregamento/resolução passa a ser keyed por `chapterId + localIndex`, evitando que a identidade visual da página dependa apenas do índice mutável da lista concatenada. Foi removida a captura/restauração automática de âncora disparada após cada resolução de imagem; a implementação usa o comportamento de renderização upstream para essa parte.
- Preservados do fork a janela limitada de carregamento e prioridades, a opção `normalizePageSize`, a integração com os retries/cache existentes e uma proteção por epoch para seeks pendentes. Foram mantidos métodos de compatibilidade com o `PageView` atual; os hooks antigos de captura/restauração de âncora são no-op porque o renderer portado não executa esse ciclo por imagem.
- Handlers de pointer down/move/up foram adaptados ao contrato `StripGestureTarget` do fork para preservar drag e gestos.
- Adicionado `src/lib/components/media/manga/viewer/PanelSkeleton.svelte` do upstream para placeholders do renderer.

**Commits e validação**
- Moku: `74ddf95b68f591b4562f2ede658db4577f1ef672` — primeiro port do renderer.
- Moku: `127d864a71d8373a797b145c5a391c5578fb1723` — skeleton upstream.
- Moku: `9cde72be50a477059f7a53e025f10d10ef73211a` — compatibilidade dos handlers pointer.
- PR Moku #2 criada em rascunho: https://github.com/mYagoSec/Moku-Next/pull/2, base `work/windows-desktop`, head `work/windows-desktop`; não mesclada.
- Moku Desktop Validation run `52881525351` e Windows Rust Validation run `52881525270` foram observados em execução. Nenhum resultado final foi declarado neste registro; verificar novamente o estado e associar a validação ao SHA exato do head atualizado.
- Nenhum Setup foi gerado.

**Escopo que permanece pendente**
- Esta é somente a primeira fatia focada em Long Strip; não substitui ainda o conjunto completo de `MangaReader`, `PageView`, Single/Double e fluxo de progresso.
- O retorno/rollback de páginas não está declarado corrigido. Exige CI verde no head final e teste manual no Windows perto do fim do capítulo, durante append/transição automática, além de scroll manual, retorno, retomada e carregamento tardio.
- O código Tsunagu não foi alterado: as rotas e o contrato de conteúdo/páginas ainda não foram modificados.

**Proteções**
- Nenhuma alteração foi feita em `work/windows-desktop`, `main`, upstream, banco, AppData, backups, dados do Suwayomi, extensões de terceiros ou PRs existentes.
- A branch experimental antiga `experiment/upstream-0.17` foi preservada sem alteração.
- Nenhum rollback destrutivo, migration ou alteração de schema foi executado.


## Continuação — rastreamento Long Strip alinhado ao upstream e correção dos contratos de gestos (30/12/2026)

**Alterações adicionais na branch isolada**
- Moku commit `9cde72be50a477059f7a53e025f10d10ef73211a`: handlers pointer adicionados/adaptados no `LongstripViewer.svelte`.
- A primeira validação do frontend encontrou incompatibilidades de integração: identificador duplicado `onPointerDown`, assinatura de `onPointerMove` divergente e ausência do método de mouse-up exigido por `StripGestureTarget`. Esses foram erros introduzidos pelo port, não foram apresentados como defeitos prévios do projeto.
- Moku commit `e51cb2eb6cde7cc2f0941c925ff501dabb2a523c`: removido o identificador duplicado e ajustada a assinatura de pointer move; a validação subsequente ainda apontou ausência de `onMouseUp` na interface do Long Strip.
- Moku commit `81482074fde3254df3f203a148d1c8fca6e19d6e`: adicionado `onMouseUp` para completar a interface de gestos e preservar os caminhos de drag.
- Moku commit `4487b85b425ac2bb6220d33204042317438e3ed1`: `PageView.measureScroll()` passa a determinar a página ativa com a mesma busca binária e regra de centro mais próximo usada pelo upstream 0.17. Foi removida dessa chamada a histerese de `findReadLineSlotIndex` do fork, que podia reter o índice anterior durante a passagem da linha de leitura entre slots. O helper permanece no módulo `scrollHandler.ts`, mas não é mais utilizado nesse rastreamento.
- PR #2 atualizada para descrever essa mudança e seus limites; permanece draft, aberta e não mesclada: https://github.com/mYagoSec/Moku-Next/pull/2.

**Histórico real de CI**
- Run Moku Desktop Validation `52881525351` / Windows Rust Validation `52881525270`: cancelados quando a branch recebeu commits posteriores.
- Moku Desktop Validation `52881629018` falhou no commit `f7f3ef9613f14f4394805380976dc89fc1c43d4d`; diagnóstico Svelte/TypeScript encontrou handlers de pointer duplicados e incompatibilidade com a interface `StripGestureTarget`.
- Moku Desktop Validation `52881769145` falhou após o primeiro ajuste, pois ainda faltava `onMouseUp` na interface de gestos. O restante do workflow foi pulado por causa dessa falha de check.
- Novas validações no HEAD que incluiu o ajuste de gestos e a seleção de página: Moku Desktop Validation `52881959216` e Windows Rust Validation `52881959605`. Estavam pendentes/na fila ao registrar esta entrada; consultar novamente antes de declarar qualquer resultado.

**Estado técnico após esta continuação**
- A mudança em `PageView.measureScroll()` alinha explicitamente a seleção da página ativa ao upstream 0.17; é uma hipótese técnica razoável para a divergência visual, não prova de que o rollback foi resolvido.
- O port ainda é parcial. Os caminhos Single/Double, page panning, page turn e o ciclo integral de navegação/progresso upstream não foram substituídos. Tsunagu não recebeu alteração funcional.
- Não foi gerado Setup nem feito teste manual Windows. O aceite visual e o comportamento próximo à transição automática de capítulo continuam pendentes.


## Integração adicional do page panner upstream 0.17 (30/12/2026)

**Arquivos e commits Moku nesta continuação**
- `src/lib/components/media/manga/lib/pagePan.ts` adicionado do upstream v0.17.0: `f298fea07279b60789e307a9f878e106d9284c9a`.
- `src/lib/components/media/manga/lib/pagePan.test.ts` adicionado do upstream v0.17.0: `252fce6836cd0aa822b3b3c409a4b2048a8c2745`.
- `src/lib/components/media/manga/lib/pagePanner.svelte.ts` adicionado do upstream v0.17.0: `b8cc8d75a1de69445d6b23a362eddd044ca2b2a9`.
- `src/lib/components/media/manga/lib/inspectGestures.ts` recebeu a geometria `inspectPanRange` do upstream e o clamp passou a respeitar a transformação/retângulo realmente desenhado: `fcc0d472e777a86ccc13f0a7b0474c205e6a18e2`.
- `src/lib/components/media/manga/PageView.svelte` integra o panner, panReading/panVertical, entrada na página, wheel, scrollend e animação de glide; `restoreOffset` marca a chave capítulo/página para não sobrescrever o offset de retomada: `59a5e61cba1d95e15196a5f9869913c2c1a0655f` e `26bda676419dbed066b792e9fc28c7683fe4189d`.
- `src/lib/components/media/manga/MangaReader.svelte` tenta pan antes de virar páginas, roteia o wheel que chega à borda e define o canto de entrada ao avançar/voltar: `f036ec2b68c0cc5e2bcd28715cab2ef4abb7d1cb`.

**Comportamentos que precisam ser testados**
- Single/Double com páginas maiores do que o viewport: pan horizontal/vertical antes da virada, scroll wheel no sentido correto, RTL e LTR, zoom e pinch.
- Avanço e retorno de página: a página nova entra pela borda/canto apropriado; retomar uma página salva preserva o offset em vez de resetar.
- Long Strip continua usando o renderer upstream adaptado, com seleção de slot alinhada ao algoritmo upstream 0.17 e sem a histerese anterior do fork.
- Os testes unitários upstream `pagePan.test.ts` foram adicionados, mas ainda não foram validados pelo CI no HEAD final desta continuação.

**CI / HEAD**
- Após os commits de código, Moku Desktop Validation `52882212701` e Windows Rust Validation `52882212643` foram observados em execução no HEAD `26bda676419dbed066b792e9fc28c7683fe4189d`. Status final ainda pendente neste registro.
- PR #2 continua draft e não mesclada. Não foi criado Setup nem efetuado teste manual no Windows.
- Esta etapa não alterou código Tsunagu; a branch Tsunagu recebeu somente o espelho documental deste registro.


## Correção de duplicação em inspectGestures após integração do panner (30/12/2026)

- O Moku Desktop Validation run `52882389906`, no HEAD `7beebf2e002ba436e461d7f3d76c00df9ed1e739`, falhou em Svelte/TypeScript. O erro apontado foi a duplicação de duas declarações idênticas de `clampInspectPan` em `src/lib/components/media/manga/lib/inspectGestures.ts`, causada ao incorporar o bloco upstream de `inspectPanRange` e também adicionar manualmente a função de clamp.
- Removida a segunda declaração duplicada e mantida uma única versão baseada em `inspectPanRange`.
- Moku fix commit: `c0a071900719ad824cf088d122b15ffcf4f3581c`.
- Após a correção, a branch Moku PR #2 reportou HEAD `c0a071900719ad824cf088d122b15ffcf4f3581c`, draft/open/not merged/mergeable. No momento desta entrada, ainda não havia um run CI retornado para este SHA; não declarar os checks verdes até consultar os runs do HEAD exato.
- O código Tsunagu permanece sem alterações funcionais. Nenhum Setup ou teste manual Windows foi feito.


## Resultado da primeira validação completa do frontend e testes nativos (30/12/2026)

- HEAD funcional/documental avaliado: Moku `147748ad7cc90fa05aed3fb130cac4aec478a6e2`; upstream de referência permanece `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Moku Desktop Validation run `52882624970`: **success**. Svelte/TypeScript diagnostics, interface translation checks, unit tests e production frontend build concluíram todos com sucesso.
- Windows Rust Validation run `52882624926`: a etapa **Run Windows Rust unit tests** concluiu com **success**. No instante desta consulta, o job/workflow ainda aparecia `in_progress` somente em etapas posteriores de limpeza/cache; por precisão, não registrar o workflow inteiro como concluído até confirmar o status final.
- O sucesso do frontend elimina os erros de compilação que ocorreram nos heads anteriores e valida a compilação, testes unitários e build estático no SHA de código atual.
- Não houve Setup, teste visual no Windows, nem aceite manual do Long Strip. O rollback de páginas continua sem declaração de correção/aceite.
- A PR #2 segue draft, aberta, não mesclada. Nenhum código funcional foi alterado depois do SHA testado; este registro é documental.


## Continuação do port — retenção Long Strip e ProgressSaver (30/12/2026)

**Retenção de capítulos no Long Strip**
- Moku commit `61dbb338d52faaff62dd111c78770d9fbcfdab50`: portado o mecanismo upstream de retenção limitada no `PageView.svelte`, mantendo o capítulo ativo e dois anteriores; capítulos anteriores são removidos somente quando há um slot-âncora disponível.
- Moku commit `9513ca906049e77cc457a18a3bcfffa434e6b19c`: após a mudança de `stripChunks`, a correção preserva o mesmo índice de leitura depois da reconciliação do DOM e atualiza a janela de carregamento do filho. A posição de progresso deixa de depender de um índice antigo durante o corte do DOM.
- A remoção usa `LongstripViewer.holdInPlace()` para compensar a alteração do layout sem saltar a posição visual. Não remove os dois capítulos imediatamente anteriores ao ativo.

**ProgressSaver**
- Moku commits `4a3deb640f8f88921da8584e96f1b622cd8c27f2` e `6f819043287b91c3067878e0d49050cf523f344a`: adicionado `progressSaver.ts` e testes unitários do mecanismo de fila.
- Moku commit `ac542d8cf6c2cad649ebb248b49601b39b35bbd3`: `MangaReader.svelte` passa a usar ProgressSaver e faz flush quando a identidade capítulo/obra muda.
- Moku commit `aaacf803519367fa94edd4881292f799abea93e2`: removido o import direto não mais utilizado do adaptador Tsunagu no componente.
- O módulo preserva o payload do fork, inclusive `completed`; a fila envia posição pendente antes de substituir por posição de outro capítulo/obra, coalesce atualizações do mesmo capítulo, e descarta posição antiga quando a leitura já foi marcada como concluída.
- Testes cobrem troca de capítulo, coalescência, progresso completo e descarte após conclusão.

**CI / limites**
- O CI do commit `9513ca906049e77cc457a18a3bcfffa434e6b19c` foi iniciado (Desktop run `52883405741`, Windows Rust run `52883405681`); consultar os resultados, pois o HEAD depois recebeu a integração do ProgressSaver.
- HEAD de código/documentação atual: `aaacf803519367fa94edd4881292f799abea93e2`; ainda requer nova validação completa no HEAD exato.
- PR #2 continua draft, aberta e não mesclada. Não foi gerado Setup, nem feito teste visual no Windows. O rollback continua sem aceite funcional.
- Tsunagu recebeu somente espelho documental; nenhuma alteração funcional/backend foi feita.


## Continuação — retenção, ProgressSaver e compatibilidade CSS zoom (30/12/2026)

**Retenção Long Strip**
- Commit Moku `61dbb338d52faaff62dd111c78770d9fbcfdab50`: portado o mecanismo upstream de manter o capítulo atual e dois anteriores no DOM.
- Commit Moku `9513ca906049e77cc457a18a3bcfffa434e6b19c`: após a reconciliação do DOM, o índice ativo de leitura é preservado e a janela de carregamento do filho é atualizada. O corte usa `LongstripViewer.holdInPlace()` e um slot-âncora ainda visível para não deslocar a leitura.

**ProgressSaver**
- Commits Moku `4a3deb640f8f88921da8584e96f1b622cd8c27f2` e `6f819043287b91c3067878e0d49050cf523f344a`: módulo de fila de progresso e testes unitários.
- Commit Moku `ac542d8cf6c2cad649ebb248b49601b39b35bbd3`: MangaReader usa ProgressSaver, faz flush na mudança de capítulo/obra, mantém o flag `completed` e descarta a posição de retomada quando o capítulo já foi marcado como concluído.
- Commit Moku `aaacf803519367fa94edd4881292f799abea93e2`: removido import direto do adaptador que deixou de ser usado.

**Correção do modelo de zoom para pan**
- Commit Moku `cced095d1f671ef5f7cd84d92acbe245d19e83ff`: `readerZoomLayout.ts` agora inclui um helper puro para compor transform e CSS zoom.
- Commit Moku `b654dd8604f61d8ef916bc97f7870ca49cece7fe`: o cálculo de geometria do pan em `inspectGestures.ts` passa a considerar `getComputedStyle(.inspect-wrap).zoom`, compondo escala e translação com o transform efetivamente desenhado. Isso é necessário porque Single/Double do fork usam CSS `zoom`, ao contrário do `transform: scale()` do upstream.
- Commit Moku `706dd3d05f22d8511f46ec12d1154cd8b5f77381`: testes unitários da composição CSS zoom/transform.
- CI Desktop run `52883718957` no SHA `9ba0f941d3f2047b1a9d8c2632cf7ec4b09b7edb` falhou em Svelte/TypeScript somente nos mocks do ProgressSaver: os testes retornavam `Promise<void>`, enquanto o callback de produção estava tipado com `Promise<ReadingProgress>`. O tipo de injeção do módulo foi corrigido para `Promise<unknown>` sem relaxar o tipo do payload.
- Commit Moku `760da68fcb9f949cce0260034e95dc3fdd42d42f`: correção do tipo de retorno do adaptador de teste.

**Histórico de CI nesta continuação**
- Desktop run `52883405741` no SHA `9513ca906049e77cc457a18a3bcfffa434e6b19c`: success (código de retenção Long Strip; anterior ao ProgressSaver).
- Windows Rust run `52883405681` no mesmo SHA: cancelled após novo commit.
- Desktop run `52883718957` no SHA `9ba0f941d3f2047b1a9d8c2632cf7ec4b09b7edb`: failure pelos cinco erros de retorno do mock descritos acima.
- Windows Rust run `52883718946` nesse SHA: cancelled.
- HEAD atual com correção do ProgressSaver e CSS zoom: `760da68fcb9f949cce0260034e95dc3fdd42d42f`. CI completo nesse SHA ainda pendente; consultar antes de declarar verde.
- Nenhum Setup ou teste manual no Windows foi feito. PR #2 continua draft e não mesclada. Tsunagu recebeu somente este espelho documental; código backend não foi alterado.


## Validação da revisão consolidada do leitor — resultado (30/12/2026)

**HEAD de código avaliado:** Moku `690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d`; PR #2 permanece draft, aberta e não mesclada.

**Moku Desktop Validation**
- Run `52884412005` no HEAD exato `690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d`: workflow **success**.
- Svelte/TypeScript diagnostics: success; Interface translation checks: success; Unit tests: success; Production frontend build: success.
- Logs do passo de testes registram **618 testes, 618 pass, 0 fail**. Os novos testes de ProgressSaver cobrem flush antes da troca de capítulo, coalescência no mesmo capítulo, capítulo completo e limpeza da retomada; testes de pan cobrem CSS zoom e transform.

**Windows Rust Validation**
- Run `52884412020` no mesmo HEAD: o passo `Run Windows Rust unit tests` terminou com **success**.
- Na última consulta do job, as etapas pós-teste (limpeza do cache/checkout) ainda apareciam em execução; não declarar o workflow inteiro encerrado até uma consulta final confirmar status/conclusion do run.

**Correções integradas depois da validação intermediária**
- ProgressSaver passou a receber a função de envio por injeção, evitando importar o adaptador Tsunagu no executor Node dos testes (commits `2f526b93bc64ca5d3e91fe156bf0c1db5ac7236e`, `998d30291f61305a87966794125f48e2dc9febd4`). O MangaReader mantém a chamada real ao Tsunagu.
- `PageView` preserva o índice ativo quando apenas anexa o capítulo seguinte ao Long Strip; só troca capítulo-base reseta. Trim atualiza a raiz e recalcula índice após DOM tick (commit `b55667dc60edab1cbd8f2412ff25a1681e02ee96`).
- O efeito de troca de capítulo rastreia também `activeManga.id`, garantindo flush quando a identidade da obra muda (commit `690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d`).

**Aceite ainda pendente**
- Nenhum Setup foi gerado e nenhum teste visual foi realizado no Windows do usuário.
- O rollback de páginas não está declarado corrigido. Exigir validação manual do Long Strip atravessando 4+ capítulos, append automático no final, scroll para trás, trim/remoção, progresso e retomada; Single/Double com pan/zoom/wheel/RTL/LTR.
- PR #2 continua draft. Tsunagu recebeu somente este espelho documental; código backend não foi alterado.


## Candidato Moku Test 0.17.1 — artefato gerado e verificado (31/12/2026)

Branch/PR:
- Moku branch: work/windows-desktop.
- Código do leitor previamente validado: 690b3dfb7ecd9c6ec2fcbe0332d96965f6230b8d.
- Moku HEAD no build: 0aea6bb254629ce4c2cdee75e861f5921fa2deaa. O delta após o SHA funcional validado contém alterações de versão, workflow e documentação, sem alteração funcional do leitor.
- PR #2: aberta, draft, não mesclada. Base work/windows-desktop.
- Tsunagu: SHA 296015172b9d55404c51c20244ed03c43e743aa2, sem mudanças de backend nesta rodada.

CI:
- Moku Desktop Validation run 52897316109: success; Svelte/TypeScript, traduções, testes unitários e build de produção.
- Unit tests: 618 pass, 0 fail.
- Windows Rust Validation run 52897316069: success, incluindo Run Windows Rust unit tests.
- Tsunagu CI run 52856369118 no SHA exato acima: success.

Build Windows Test Installer:
- Workflow run 52897308471 (#200): success.
- Etapas aprovadas: validações exatas Moku/Tsunagu, checkout dos dois forks, Go, Rust, pnpm, Node, dependências, compilação backend Tsunagu, Java 21, Gradle, sandbox JAR, runtime Java reduzido, validação dos componentes, build desktop, validação do arquivo Setup e upload.
- Tauri foi invocado com target x86_64-pc-windows-msvc e config src-tauri/tauri.windows.conf.json.
- Produto/identificador: Moku Test / io.github.MokuProject.Moku.Test. Hooks usados: src-tauri/installer-hooks-test.nsh, macros vazias, sem encerramento global de processos ou alterações de firewall.

Artefato verificado:
- GitHub Actions artifact ID: 18303002278; retenção anunciada até 14/01/2027.
- ZIP: Moku-Test-Windows-x64-0aea6bb254629ce4c2cdee75e861f5921fa2deaa.
- Conteúdo exato (3 arquivos): BUILD-MANIFEST.txt, Moku-Test_0.17.1_x64-setup.exe, Moku-Test_0.17.1_x64-setup.exe.sha256.
- Setup: 125.082.370 bytes.
- SHA-256 recalculado: 9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831; idêntico ao sidecar e ao manifesto.
- O manifesto registra Moku SHA/CI runs e Tsunagu SHA/CI run.

Observação de arquitetura:
A inspeção estática do envelope NSIS mostra PE32/i386 (launcher). O workflow construiu explicitamente com target x86_64-pc-windows-msvc; o executável interno instalado não foi extraído/inspecionado separadamente nesta etapa. A validação definitiva da arquitetura do aplicativo e do comportamento real será feita no Windows.

Aceite ainda pendente:
O Setup existir e a CI estar verde não prova que a regressão de retorno/repetição de páginas foi resolvida. Próximo passo é o teste manual do usuário: Long Strip com 4+ capítulos, auto-append, fim/transição, scroll para trás, trim, progresso e retomada; Single/Double com página maior que viewport, pan/zoom/wheel, RTL/LTR, seek e retomada. A regra aprovada permanece: capítulo diferente começa na página 1; reabrir o mesmo capítulo retoma a posição. Não mesclar PR #2 antes do aceite.


## Rejeição funcional do Moku Test 0.17.1 e correção inicial do leitor — 31/12/2026

### Solicitação, decisão e baseline

- Solicitação do usuário: corrigir primeiro o leitor Moku upstream 0.17 integrado ao fork, pois o Setup 0.17.1 mantém/piorou o retorno de páginas no Long Strip e a barra inferior fica cortada em janela não maximizada; só depois avançar para os recursos de extensões aceitos no teste do upstream 0.17.
- Decisão explícita: prioridade reader-first substitui a prioridade extension-first de 29/12/2026; não fazer merge amplo, não atualizar `main`, upstream, branches estáveis, PRs ou dados locais; PR experimental permanece draft e sem merge. Pesquisa Global segue fora do escopo aprovado.
- Repositórios: `mYagoSec/Moku-Next` e `mYagoSec/Tsunagu-Next`.
- Branch de trabalho isolada: `work/windows-desktop`.
- Moku HEAD inicial deste bloco: `3d24b1db2e5f91545a83916d8ff5d0bb0392ccb0`; Moku base estável então registrada: `work/windows-desktop` `986db9536f0320a7607a74112d44a56511a82cec`.
- Tsunagu HEAD inicial: `df7f75bb86ed5965e2c0fcbaac77fe514e22b1d7`; não houve alteração funcional do backend nesta atividade.
- Upstream Moku 0.17.0 consultado no SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- PR Moku #2: aberta, draft, base `work/windows-desktop`, sem merge.

### Documentação consultada

- `DOCUMENTATION_INDEX.md` do Moku, blob `9dca5f6ebe8fb6a62692860a75bce29dd7e32f55`; índice canônico do conjunto Moku/Tsunagu. Não existe índice paralelo no Tsunagu e não foi criado.
- Handoffs/contexto/matriz/feedback/ADR-0001 em ambos os forks; READMEs do Moku e Tsunagu e CONTRIBUTING do Moku.
- Auditorias Moku: `docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md` blob `153d76c752d054679eaf2c87f8aadd8215dc04d4`; `docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md` blob `165208d0266d8a92ba1d1f71f545b17802274213`; `docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md` blob `23e80a8a54b045b0fe17d03de18957c10bfa8ce5`.
- Também consultados: `docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md`, `docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md` blob `d92786bd6eb603bc49a3b52125a7eb4fb43cb7c4`, `docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md`, `docs/BUILD_VERSIONING_POLICY.md`, `docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md` blob `d488680a5b8d1524cf8dfd2bb2cc004886d38813` e `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md` blob `0745e2ee3d393c718412728becf543ee6bf6f236`.
- Estado compartilhado antes da atualização: `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `PROJECT_READINESS_MATRIX.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `docs/EXECUTION_LOG.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md` e documentos de aceitação/revisão foram comparados entre os forks. As cópias de continuidade compartilhadas citadas foram idênticas. ADR-0001 mantém divergência histórica entre cópias e não foi alterado porque esta tarefa não toma nova decisão sobre identidade de extensões.

### Verificação do Setup 0.17.1 reprovado funcionalmente

- Moku Desktop Validation run `52897316109`, SHA `0aea6bb254629ce4c2cdee75e861f5921fa2deaa`: success; 618 testes passaram.
- Windows Rust Validation run `52897316069`: success.
- Tsunagu CI run `52856369118`, SHA `296015172b9d55404c51c20244ed03c43e743aa2`: success.
- Windows Test Installer run `52897308471`, artifact `18303002278`: Setup `Moku-Test_0.17.1_x64-setup.exe`, 125.082.370 bytes, SHA-256 `9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831`.
- O usuário testou este Setup e reprovou a aceitação funcional: rollback/repetição de páginas continua e foi percebido com mais frequência; barra inferior é cortada com janela não maximizada. CI/build/artefato válido não constituem aceite do leitor.

### Investigação e evidências no código

- Comparado o leitor do Moku upstream SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b` com o Moku fork na branch experimental SHA `3d24b1db2e5f91545a83916d8ff5d0bb0392ccb0` e a base `work/windows-desktop` SHA `986db9536f0320a7607a74112d44a56511a82cec`.
- `src/lib/components/media/manga/viewer/LongstripViewer.svelte`: na build 0.17.1, `captureAnchor()`, `restoreAnchor()` e `cancelPendingAnchorRestore()` eram no-op. `loadPage` inseria a imagem após resolver URL, sem decode prévio das dimensões; a proporção real era atualizada no `onload`. A base anterior do fork executava `Image.decode()`, reservava a proporção real antes de inserir a imagem e preservava a página sob a read-line.
- `src/lib/components/media/manga/PageView.svelte`: o índice ativo usava regra inline de lower-bound/nearest-center. Reutilizar exatamente a mesma regra para selecionar a âncora evita preservar uma página diferente daquela que controla o progresso.
- `src/lib/components/media/manga/ReaderProgressBar.svelte`: a barra inferior usava `width: min(1320px, calc(100vw - var(--sp-8)))`; a raiz do leitor pode estabelecer containing block por transform, portanto a largura global do viewport não representa necessariamente a janela/contêiner efetivo.
- Hipótese, não conclusão: a alteração tardia de altura das páginas pode mover a página que cruza a linha de leitura e produzir saltos/retorno visual. Só teste integrado e reprodução real podem confirmar causalidade.

### Alterações funcionais no Moku

Commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7` — [Fix: Restore Long Strip Layout Anchoring and Responsive Progress Bar](https://github.com/mYagoSec/Moku-Next/commit/7932af56fbad07a370e79477aaa4c6a40bc74ce7). Atualização da branch realizada como fast-forward com expected parent SHA `3d24b1db2e5f91545a83916d8ff5d0bb0392ccb0`; não foi usado force.

Arquivos:
- `src/lib/components/media/manga/viewer/LongstripViewer.svelte`: restaura pré-decode das imagens e aplica a proporção antes de mostrar; reintroduz `ScrollAnchorCoordinator`/captura/restauração pela página sob read-line; usa a mesma regra sem histerese do PageView; cancela âncora pendente em navegação/scroll manual, troca de capítulo e cleanup; mantém keys estáveis `chapterId + localIndex`, janela limitada, retries e guards da integração.
- `src/lib/components/media/manga/PageView.svelte`: usa `findReadLineSlotIndex` para compartilhar exatamente a regra de página ativa com a âncora.
- `src/lib/components/media/manga/ReaderProgressBar.svelte`: barra inferior passa a limitar left/right ao containing block/contêiner do leitor, com margens e máximo 1320px, eliminando o cálculo baseado em `100vw`.

GitHub API operações executadas sem shell local: criar blobs, criar tree baseado no tree `0f9b31c35c50bb914438e0da482063807ca9b34c`, criar commit com parent `3d24b1db2e5f91545a83916d8ff5d0bb0392ccb0` e atualizar somente a branch experimental com expected SHA. Tree do commit `07646f647e476bd68c906388add65a48fb1a8fe3`. Blobs funcionais: LongstripViewer `6e417da124ec5b5edfb4ea3a9a18ee996d35dd69`; PageView `036e288f5e7f482d047b5654febbb37bb2093541`; ReaderProgressBar `4cd5a60b0051531e28ad57db4670a4094c8e08b8`.

### Testes, CI e limitações

- Validação estrutural dos três blobs recém-criados pelo GitHub: confirmou remoção dos stubs no-op, presença de pré-decode, captura/restauração de âncora, cancelamento em scroll manual, função compartilhada de seleção e ausência do cálculo de largura `100vw` na barra inferior.
- Moku Desktop Validation run `52920742286`: queued no commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7` no momento desta entrada.
- Moku Windows Rust Validation run `52920742289`: queued no mesmo SHA.
- Testes locais `pnpm check`, `pnpm test`, build frontend/Tauri: não executados nesta sessão; nenhum checkout local disponível nesta execução.
- Teste visual Windows, sessão de 4+ capítulos, auto-append, scroll reverso, trim, troca de capítulo, retomada e redimensionamento de janela: pendentes.
- Nenhum Setup novo foi produzido, nenhum artefato novo foi publicado e nenhum dado/backup local, banco, extensão de terceiros, `main`, upstream, branch estável ou PR foi modificado/mesclado.
- Tsunagu recebeu apenas a cópia documental compartilhada; não houve commit de código no backend.
- Próxima ação: aguardar/consultar os dois runs no SHA exato; corrigir eventuais falhas; depois executar os testes visuais/funcionais Windows antes de declarar resolução e antes de iniciar o port das melhorias de extensões.


## Resultado dos workflows no SHA 7932af5 — 31/12/2026

- Moku Desktop Validation run `52920742286`, commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7`: workflow success. Job `Frontend check, tests and static build` (`163839942055`) passou Svelte/TypeScript diagnostics, interface translation checks, unit tests e production frontend build. Log de teste: `tests 618`, `pass 618`; sem falhas reportadas.
- Windows Rust Validation run `52920742289`, mesmo commit: workflow success. Job `Windows Tauri library tests` (`163839942518`) terminou `13 passed; 0 failed`.
- Os workflows foram consultados novamente após o estado queued inicial; ambos agora estão `completed/success`.
- Não foi executado teste visual/funcional do aplicativo no Windows do usuário. Não foram testados Long Strip 4+ capítulos, late image decode em sessão real, auto-append, retorno manual, trim, retomada, nem layout da barra em janela redimensionada. Nenhum Setup novo foi gerado. Portanto, o patch passou CI, mas o bug ainda não pode ser declarado corrigido.


## Commits de sincronização documental e conferência das cópias — 31/12/2026

- Moku documentação inicial: commit `9f2600a3ee5f0c04083bcf7182010ece66e6e6a2` (fast-forward de parent `7932af56fbad07a370e79477aaa4c6a40bc74ce7`), atualizou `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `PROJECT_READINESS_MATRIX.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `docs/EXECUTION_LOG.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md`, `docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md` e o índice canônico `DOCUMENTATION_INDEX.md`.
- Tsunagu espelho documental: commit `6caa7b2cb904b76624ce5822e2e0577b55f84ac1` (parent `df7f75bb86ed5965e2c0fcbaac77fe514e22b1d7`), atualizou as sete cópias compartilhadas; sem alterações funcionais do backend.
- Após confirmação dos workflows, Moku commit `f8e15dd8fe298ddf7d66367cfad8633536526f3b` e Tsunagu commit `2dd59f6134964c09816eb33866452d093edec078` registraram o resultado 618/618 frontend e 13/13 Rust nos documentos compartilhados. Ambos foram fast-forward com expected parent SHA.
- Comparação pós-commit dos blobs confirmou igualdade byte a byte entre os forks para `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `PROJECT_READINESS_MATRIX.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `docs/EXECUTION_LOG.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md`, `docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md` e `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`.
- `DOCUMENTATION_INDEX.md` permanece somente no Moku como índice canônico único; atualizado no commit `9f2600a3ee5f0c04083bcf7182010ece66e6e6a2`. Não houve criação/remoção/renomeação de Markdown; contagens catalogadas mantidas.
- ADR-0001 tem divergência histórica entre Moku e Tsunagu (os snapshots não são cópias byte a byte idênticas). Não foi reescrito nesta etapa de leitor, pois nenhuma decisão sobre identidade/migração de extensões foi tomada; o index já identifica a diferença para revisão quando esse assunto voltar a ser trabalhado.


## Comparação estrutural adicional do reader tree — 31/12/2026

- Consultados recursivamente os Git trees do Moku upstream `6f758488e7a35f3d4c73833fbff3936e0e3f180b` e do fork (tree da correção `07646f647e476bd68c906388add65a48fb1a8fe3`), filtrando `src/lib/components/media/manga/` e reader state.
- Resultado: 33 entradas upstream e 51 no fork, incluindo diretórios. Único arquivo-fonte do upstream sem caminho equivalente no fork: `lib/pageTurn.svelte.ts`. Inspecionada a função correspondente no fork `PageView.svelte`: `runPeelAnim` e `runSpreadPeelAnim` executam animação single/spread diretamente, usando `peelGeometry`, `easeOutCubic`, `PEEL_MS` e `FLIP_MS`; por isso não se adicionou o helper como arquivo duplicado.
- O fork tem 19 helpers/testes adicionais sem caminho correspondente no upstream: chapterStartPolicy, pageGroups, pageNormalization, progressSaver tests, readerTransitionGuard, readerZoomLayout, scrollHandler, seekActivation, stripAppendGuard, stripLoadWindow e zoomHelpers. Existem 22 caminhos compartilhados com hashes/content diferente, incluindo componentes e lógica de reader. Diferenças requerem revisão funcional; não são automaticamente ausências.
- Esta inspeção é estrutural e direcionada, não é uma auditoria completa de paridade funcional. Nenhum código funcional foi alterado por este passo; continua pendente validação real do leitor no Windows.


## Segunda correção experimental de rollback: ordem síncrona do trim — 31/12/2026

### Investigação e evidência

- Consultado upstream Moku `PageView.svelte` no SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`, linhas 145–180. Upstream remove chunks e chama `strip.notifyScrollCenter(rebasedIndex)` dentro do callback síncrono de `holdInPlace`; o helper depois aguarda `tick()` e ajusta o scroll físico.
- Consultado fork Moku `PageView.svelte` antes do patch, blob `036e288f5e7f482d047b5654febbb37bb2093541`, linhas 201–234. A remoção ocorria no callback, mas rebase de `lastCenterIdx`, atualização de `lastTrackedPage/Chapter` e `notifyScrollCenter` eram adiados para `.then()` pós-`tick()`.
- Histórico dos commits que introduziram a adaptação: `61dbb338d52faaff62dd111c78770d9fbcfdab50` (port bounded trim), `9513ca906049e77cc457a18a3bcfffa434e6b19c` (rebase pós-tick), `b55667dc60edab1cbd8f2412ff25a1681e02ee96` (identidade de raiz ao append/trim).
- A diferença temporal poderia reaplicar um índice calculado antes da remoção depois que a lista/DOM já mudou. Plausível para rollback perto de auto-append/trim; não é causa raiz confirmada.

### Alteração

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51` — [Fix: Rebase Long Strip trim index before layout restoration](https://github.com/mYagoSec/Moku-Next/commit/ccfcffd8e99c02c3f78c305769f20bf19fd1aa51). Parent `dda3251efe0750bc01d8af49782dfa290361027d`; branch `work/windows-desktop`; force não utilizado; expected parent verificado.

Arquivo alterado:
- `src/lib/components/media/manga/PageView.svelte`: captura a página lógica atual antes do trim; dentro do callback síncrono atualiza raiz/chunks, índice rebaseado, tracking local por capítulo/página e notifica o novo centro. Removida a mutação lógica adiada no `.then()`; `LongstripViewer.holdInPlace` continua compensando somente a posição física depois do DOM tick.

Blob novo `378aded12094bde1bebb578644525edd370bef53`; tree `f893f0a29199ffb3ac82f3c0ceee9edbcd772326`.

### Testes e limites

- Inspeção estrutural do patch confirmou um único arquivo funcional alterado e a mudança de ordenação descrita.
- Nenhum teste local ou teste funcional de aplicativo foi executado nesta etapa.
- CI ainda não tinha criado runs para o novo SHA no momento do commit; consultar Actions depois.
- O patch depende de CI e de teste manual no Windows: 4+ capítulos, auto-append, trim repetido, scroll para trás/frente durante mudanças, capítulo atual/progresso, retomada e barra inferior em janela redimensionada.
- Nenhum Setup novo foi produzido; nenhum merge, alteração upstream, main, branch estável, banco, backup ou dado local.


## Resultado da CI da correção de ordem do trim — 31/12/2026

- Moku Desktop Validation run `52922514808`, commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`, job `163845786383`: success. Svelte/TypeScript: 0 erros e 41 warnings; checks de tradução passaram; unit tests `618` / `618` passaram; production frontend build passou.
- Windows Rust Validation run `52922514773`, mesmo SHA, job `163845786647`: success; `13 passed; 0 failed`.
- O patch de trim foi submetido a CI por PR; os dois workflows completaram com sucesso no SHA exato. Não houve novo teste local, visual ou funcional do usuário.
- Nenhum Setup novo foi gerado; o rollback permanece aberto até teste Windows no Long Strip com append/trim, navegação manual e retomada. A responsividade da barra inferior também depende de validação visual.


## Identificação final dos commits de sincronização documental — 31/12/2026

- Moku: commit documental `6bb6025f7f35574ae954d94d3923decec5cb5eb9` — registra a segunda diferença temporal de trim e a CI concluída no SHA de código `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`.
- Tsunagu: espelho documental `b85d8e5fe7400149331f82cd2d7057dc6a9f3147`; nenhuma alteração funcional no backend.
- Ambos são commits encadeados por fast-forward sobre os respectivos heads anteriores. O commit de código do leitor está na ancestralidade Moku; a PR #2 continua draft, sem merge.
- Conferência após a sincronização: os documentos compartilhados recebem os mesmos blobs Git nos dois forks. O índice canônico continua apenas no Moku e não foi necessário mudar seus caminhos/totais.


## Reserva e preparação do candidato Moku Test 0.17.2 — 31/12/2026

### Estado inicial e decisão de versionamento
- Branch Moku: `work/windows-desktop`, SHA inicial `bb59c3c98650aa377724afb535de22fac7e7b93a`.
- Branch Tsunagu usada pelo instalador: `work/windows-desktop`, SHA `296015172b9d55404c51c20244ed03c43e743aa2`; CI aprovado em run `52856369118`.
- Moku Desktop Validation run `52924244436`, SHA `bb59c3c98650aa377724afb535de22fac7e7b93a`: success; 622/622 testes, 0 erros Svelte/TypeScript (41 warnings), traduções e build de produção passaram.
- Windows Rust Validation run `52924244350`, mesmo SHA: success; 13/13 testes Rust passaram.
- Versão anterior `0.17.1` foi entregue e reprovada funcionalmente; versão consumida conforme `docs/BUILD_VERSIONING_POLICY.md`. Reservado PATCH exclusivo `0.17.2`.

### Arquivos versionados
- `package.json`: 0.17.1 → 0.17.2.
- `src-tauri/tauri.conf.json`: 0.17.1 → 0.17.2.
- `src-tauri/Cargo.toml` e a entrada do pacote Moku em `src-tauri/Cargo.lock`: 0.17.1 → 0.17.2.
- `nix/versions.nix` e `packaging/moku/PKGBUILD`: versão Moku 0.17.2.
- `.github/workflows/windows-test-build.yml`: comentário/identificação do candidato 0.17.2 alterado deliberadamente para disparar somente o instalador Setup no branch experimental; o workflow continua exigindo CI no SHA Moku exato e CI no SHA Tsunagu exato.
- `src/lib/components/settings/sections/AboutSettings.svelte` já usa `platformService.getVersion()`; não foi inserida versão hardcoded no About.

### Artefato
No momento desta entrada, a mudança de versão/workflow está sendo preparada para o commit de candidato; ainda não existe Setup 0.17.2 nem SHA-256. A versão só ficará definitivamente consumida se o workflow produzir o Setup. Após o run, registrar Moku SHA, Tsunagu SHA, workflow/run, artefato, tamanho e SHA-256 na política antes de entregar.


## Setup Moku Test 0.17.2 gerado e verificado — 31/12/2026

### Objetivo e estado inicial

- Objetivo: produzir somente um Setup Windows x64 para retestar os ajustes do leitor, depois do CI do código no SHA exato.
- Moku branch `work/windows-desktop`: SHA inicial `bb59c3c98650aa377724afb535de22fac7e7b93a`; versão anterior `0.17.1` consumida/reprovada pelo usuário.
- Tsunagu branch `work/windows-desktop` pinada para o empacotamento: `296015172b9d55404c51c20244ed03c43e743aa2`, CI run `52856369118` success.
- Versão exclusiva reservada: `0.17.2`. Arquivos de versão Moku atualizados: `package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, entrada do pacote Moku em `src-tauri/Cargo.lock`, `nix/versions.nix`, `packaging/moku/PKGBUILD`. O About usa `platformService.getVersion()`; sem versão hardcoded.
- Moku commit de preparação: `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`, parent `bb59c3c98650aa377724afb535de22fac7e7b93a`. Tsunagu commit documental de sincronização: `724a732cf1d997df7213d1885c3ebcc4d03efd24`, parent `e9d35a4854f91589231f5af02ee9722105c2401e`; sem mudanças funcionais do backend.
- A versão `0.17.2` foi consumida porque um Setup foi efetivamente criado. Qualquer rebuild exige novo PATCH; próximo candidato `0.17.3`.

### CI e workflow de empacotamento

- Moku Desktop Validation run `52924748717`, SHA `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`, job `163853064825`: success; Svelte/TypeScript sem erros (41 warnings em 14 arquivos), i18n passou, testes `622` / `622` passaram, build frontend de produção passou.
- Windows Rust Validation run `52924748716`, mesmo SHA, job `163853064503`: success; `13 passed; 0 failed`.
- Tsunagu CI run `52856369118`, SHA `296015172b9d55404c51c20244ed03c43e743aa2`: success (evento pull_request).
- Windows Test Installer run `52924743080`, SHA `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`: success. Etapas passaram: pinagem/checkout de Moku e Tsunagu; CI exato Moku/Tsunagu; instalação de toolchains; `pnpm install --frozen-lockfile`; build Go do backend Tsunagu; Gradle `shadowJar -x test`; `jlink` e verificação do runtime Java; validação dos componentes staged; Tauri Windows x64 NSIS build; conferência de versões, manifesto e SHA-256; validação do payload; upload do artefato.

### Artefato e verificação independente

- Artifact id `18314685385`, nome `Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7`, ZIP `124824872` bytes, SHA-256 `ebdae4a47bed5b476cb930c35cccf27fb2e43a68143af3455833fc8f4cdeefb9`; retenção até 14/01/2027 07:55 UTC.
- Conteúdo do ZIP validado: exatamente `BUILD-MANIFEST.txt`, `Moku-Test_0.17.2_x64-setup.exe`, `Moku-Test_0.17.2_x64-setup.exe.sha256`.
- Setup: `Moku-Test_0.17.2_x64-setup.exe`, `125088147` bytes.
- SHA-256 no manifesto e sidecar: `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3`. Recalculado independentemente após extração para `/mnt/data/Moku-Test_0.17.2_x64-setup.exe`; resultado idêntico.
- SHA-256 independente do ZIP materializado em `/mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip`: `ebdae4a47bed5b476cb930c35cccf27fb2e43a68143af3455833fc8f4cdeefb9`, coincide com o digest do artifact informado pelo GitHub.
- Comandos de inspeção executados:
  - `unzip -l /mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip` — confirmou os três arquivos esperados.
  - `unzip -p /mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip BUILD-MANIFEST.txt` — manifesto confere versão, SHAs, runs, nome e hash.
  - `unzip -p /mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip Moku-Test_0.17.2_x64-setup.exe.sha256` — sidecar contém o hash esperado.
  - `unzip -p /mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip Moku-Test_0.17.2_x64-setup.exe > /mnt/data/Moku-Test_0.17.2_x64-setup.exe` — extraiu o Setup.
  - `sha256sum /mnt/data/Moku-Test-Windows-x64-ec582d6fda1347aca4c7f9a31cb616e6e88227d7.zip` e `sha256sum /mnt/data/Moku-Test_0.17.2_x64-setup.exe` — hashes independentes iguais ao artifact digest e sidecar.
  - `stat -c '%n %s bytes' /mnt/data/Moku-Test_0.17.2_x64-setup.exe` — `125088147` bytes.
- Não foram executados testes locais `pnpm check`, `pnpm test`, `cargo test` nem testes visuais no computador do usuário nesta etapa; as validações automatizadas ocorreram nos workflows citados.
- Nenhuma release/tag foi publicada; nenhum dado local, banco, backup, extensão de terceiros, upstream, `main` ou branch estável foi alterado. PR #2 permanece draft e sem merge.

### Estado final e próximo passo

- Artefato: gerado; manifesto validado; conteúdo do ZIP confirmado; SHA-256 independentemente verificado.
- Leitor: **não declarado corrigido**. O Setup precisa de validação manual: Long Strip com 4+ capítulos, auto-append, trim repetido, rolagem reversa durante carregamento/trim, sequência sem páginas repetidas, capítulo diferente começa na página 1, retomada do mesmo capítulo e rodapé em janela redimensionada/restaurada com `readerContainerized`.
- Somente depois do aceite funcional do leitor iniciar as melhorias de extensões aprovadas em `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md`. Pesquisa Global continua fora do escopo.


## Commits que registram o candidato 0.17.2 e a conferência documental — 31/12/2026

- Moku commit de documentação do candidato/artefato: `7783f5aa731882481ecb31d6b3468418b08bbf25`, parent `ec582d6fda1347aca4c7f9a31cb616e6e88227d7`.
- Tsunagu espelho documental correspondente: `149d77ac2b0b7fc9ffa9fa55cd9d96cb5fe22952`, parent `724a732cf1d997df7213d1885c3ebcc4d03efd24`.
- Os dois commits atualizaram as mesmas seis cópias compartilhadas: `CURRENT_HANDOFF.md`, `PROJECT_READINESS_MATRIX.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md`, `docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md` e `docs/EXECUTION_LOG.md`. Os blobs Git foram conferidos iguais após o push.
- `docs/BUILD_VERSIONING_POLICY.md` permanece canônico somente no Moku e foi atualizado no commit Moku `7783f5aa731882481ecb31d6b3468418b08bbf25` com a linha do Setup 0.17.2, SHA e situação consumida/aguardando aceite. `DOCUMENTATION_INDEX.md` não precisou de atualização: nenhum Markdown foi criado, renomeado ou removido.


## 31/12/2026 — consolidação da documentação compartilhada

- Solicitação do usuário: autorizar limpeza documental após confirmar o download dos snapshots completos dos dois repositórios.
- Branches trabalhadas: Moku e Tsunagu, work/windows-desktop. Nenhum código funcional foi alterado.
- Centralizada a documentação comum no repositório Moku; o Tsunagu passou a manter encaminhamentos curtos, README e NOTICE locais.
- Reduzidos handoff, contexto permanente, readiness matrix e plano de feedback; criado plano staged do upstream 0.17, inventário investigativo de possíveis perdas e backlog futuro.
- As versões integrais anteriores e a variante histórica do ADR do Tsunagu foram preservadas em docs/archive/2026-12-31. Um export de conversa foi preservado; a cópia idêntica exceto pelo horário de exportação foi removida.
- Nenhum Setup foi gerado, nenhum dado local foi acessado e nenhuma mudança de código, main, upstream, PR ou branch estável foi feita nesta limpeza.


## 31/12/2026 — verificação final da centralização documental

- Commit de limpeza Moku: c65841e1cd29f36c2f1476fbcd84a472d0be2f34.
- Commit de limpeza Tsunagu: 8122dcb3981fb39921c6fdca00e929cc17c45450.
- Validação GitHub após os commits: Moku contém 37 arquivos Markdown, incluindo os arquivos históricos preservados; Tsunagu contém 4 arquivos Markdown: README.md, NOTICE.md, DOCUMENTATION_INDEX.md e CURRENT_HANDOFF.md.
- A documentação extensa compartilhada está centralizada no Moku; no Tsunagu restam somente os encaminhamentos para a fonte canônica. Nenhuma referência relevante no README do Tsunagu apontava para os documentos removidos.
- Os 12 documentos comuns que eram byte a byte idênticos deixaram de ser duplicados no Tsunagu. O ADR-0001 dos dois repositórios era diferente; a versão específica do Tsunagu foi preservada no arquivo histórico do Moku.
- Os dois exports de conversa eram iguais em todo o conteúdo exceto o horário de exportação na linha 6; um foi preservado em docs/archive/2026-12-31/CHAT_EXPORT_CONVERSA_1.md e os dois arquivos da raiz foram removidos.
- As versões completas anteriores do handoff, contexto, readiness, feedback e prompts foram arquivadas antes de substituição. Nenhum código funcional foi alterado.


## 31/12/2026 — port do controlador oficial PageTurn (Moku 0.17)

### Escopo e referência
- Etapa ativa: substituição staged do leitor pelo Moku oficial 0.17. Nenhuma alteração foi feita na branch estável.
- Upstream consultado: `moku-project/Moku`, release SHA `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Moku branch: `work/windows-desktop`. Tsunagu branch: mesma nomeação; nenhum arquivo funcional do Tsunagu foi alterado nesta fatia.

### Alterações
- Adicionado `src/lib/components/media/manga/lib/pageTurn.svelte.ts` com o conteúdo funcional do arquivo oficial upstream; blob `ceda2a213bf1aa8aadcd54bd6ccbcfa220d5f1e8`.
- Atualizado `src/lib/components/media/manga/PageView.svelte`: o estado de animação passou a ser propriedade da classe oficial `PageTurn`; Single chama `peelTo`, Double/boundary chamam `flip`; remoção dos loops RAF inline duplicados; cleanup por capítulo chama `turn.reset()`.
- Preservados: cálculo/ordem de spreads, URLs resolvidas do servidor, cache/decode, chave `pageGroupSourceKey` com identidade da obra/capítulo, guards de transição, e contratos do Tsunagu. Não foi feita troca de identidade de source/chapter nem alteração da API GraphQL.
- Arquivos de código: apenas `PageView.svelte` e o novo `pageTurn.svelte.ts`.

### Commits
- Moku port funcional: `475977f8d67fef446eac529a7cf3a1948f3d583e` (parent `93f18ea8db7b74210559a1a3ea8bafccb1c25ac0`).
- Moku limpeza de resets duplicados: `708ef8da0ff245aee0ff196a1644934a2cc5ca5c` (parent `475977f8d67fef446eac529a7cf3a1948f3d583e`). HEAD atual da fatia.
- PR Moku #2 permanece open/draft, base `work/windows-desktop`; sem merge.

### Validação automatizada no SHA exato `708ef8da0ff245aee0ff196a1644934a2cc5ca5c`
- Moku Desktop Validation run `52945154449` (#1568): completed/success. Diagnósticos Svelte/TypeScript, traduções, testes unitários e build frontend de produção passaram.
- Windows Rust Validation run `52945154458` (#467): completed/success. Testes Rust: `13 passed; 0 failed`.
- Os logs dos jobs foram consultados. Não foram executados testes locais, visuais ou runtime no computador do usuário nesta fatia.
- Falha intermediária: a primeira tentativa de gerar o diff via script não encontrou um bloco de import por diferença de indentação; nenhum blob/ref foi alterado por essa tentativa. Uma segunda validação do script também detectou variáveis de animação remanescentes; nenhum commit foi feito por essa tentativa. A terceira execução realizou o port; revisão do diff encontrou resets adjacentes redundantes, removidos no commit de limpeza. CI final passou após a limpeza.

### Resultado e limites
- Estado: **fatia PageTurn implementada e CI aprovada**, não leitor completo.
- Sem Setup 0.17.3 nesta etapa; versão não foi consumida por build. Sem teste manual ou aceite do usuário.
- Próximo trabalho: continuar comparação funcional do restante do reader tree (MangaReader, PageView, viewers, chapter/page loading, settings/controls, state, novels) e seus contratos de fonte/capítulo/progresso/retomada; preservar as adaptações source-scoped e guards do fork. Etapa 2 Biblioteca bloqueada até aceite manual do leitor.
- Nenhuma alteração em `main`, upstream, branch estável, banco real, backup, instalação normal, extensão de terceiros, nem merge de PR.


## 31/12/2026 — port de novels e alinhamento de progresso/proveniência do leitor

### Implementação do leitor de novels
- Moku commit `1972a74f2ee6b8f0866868ec899364b143d5fb66` (parent `836a82344cdc7d351da45f33f5781d5ba17c9120)): portou `src/lib/components/media/novel/lib/novelPages.svelte.ts` do upstream e integrou a API na `NovelReader.svelte`; substituiu os cálculos inline de página/coluna. Também adicionou retenção de segmentos até dois capítulos antes/depois do capítulo visível e compensação da posição visual durante trim.
- A primeira Desktop Validation run `52945786231` do SHA `1972a74f...` falhou em um erro TS: uma referência inline remanescente a `along()` ao calcular o fim da seção. O erro foi corrigido no commit `d3cf7fe0017cd1ce4b3057b6f749cb7af89da6d0` (parent `1972a74f...`), chamando `pages.along()`.
- Moku Desktop run `52945915806` e Windows Rust run `52945915846`, SHA `d3cf7fe...`: ambos success; diagnostics, traduções, testes, build e 13/13 Rust.
 
### Progresso e identidade exata
- Commit `9b9652aa09f47be6a57e2265df9800f6a33014c2`: acrescentou `readingProgress` ao modelo interno de Chapter e fez `series.mapChapter` preservar o progresso fornecido pelo DataLoader por capítulo. `NovelReader.loadInitial()` agora encontra o progresso pelo ID persistido exato do capítulo, removendo a consulta media-wide `tsunagu.readingProgress(mediaId)`.
- Commit `b77a47bf21bfddc6a801ef746bc99eb7b09e4932`: ao concluir a gravação shared de progresso, atualiza a cache source-scoped do capítulo correspondente.
- Commit `bfe81748dc5ff9fe52a856ed819fab2984c52982`: corrige a identificação de source/lang no overlay de erro do PageView; a seleção passa pelo `selectReaderMediaSource` e pelo `Chapter.sourceId` exato, em vez de assumir active/first source.
- Commit `6d2558c300ae863c0e923c92fc15da5ad405cd9a`: aplica a mesma atualização de cache no ProgressSaver do MangaReader.
- Commit `741cdcb4fa5fc1d697373cadd94524b84c4b0284`: adiciona source name/lang no header de NovelReader com resolver source-aware.
- Commit `e73832641f43f4521701d3c4deafca0c616896b0`: centraliza update exato em `applySavedChapterProgress`, chamado por manga e novel. Dois testes asseguram que só o mesmo ID de capítulo é alterado, inclusive quando duas variantes compartilham número, e que marcar read não interfere na outra variante.

### CI no HEAD exato `e73832641f43f4521701d3c4deafca0c616896b0`
- Moku Desktop Validation run `52949106575` (#1577): success. Diagnósticos Svelte/TypeScript: 0 erros, 41 warnings em 14 arquivos; traduções passaram; unit tests `624 passed; 0 failed`; build frontend de produção passou.
- Windows Rust Validation run `52949106795` (#476): success; `13 passed; 0 failed`.
- Foram consultados os logs dos dois jobs; os logs identificam os dois testes novos `applies a saved update only to the exact chapter ID` e `marks only the exact completed chapter as read`.

### Estado e limites
- HEAD Moku `e73832641f43f4521701d3c4deafca0c616896b0`; PR #2 continua open/draft, base `work/windows-desktop`, sem merge. Nenhuma alteração funcional em Tsunagu nesta fatia.
- O port de PageTurn e NovelPages está feito; a integração de progresso/source labels acima é uma camada de compatibilidade do fork, não troca de identidade ou API backend.
- A implementação do Long Strip continua mantendo chaves por `chapterId:localIndex`, decode antes de inserir, guards de geração/seek, anchor restore e rebase síncrono de trim. Não substituí-la por viewer upstream sem comprovação de equivalência; regressão de rollback segue gate separado.
- A revisão do page selector identificou que Double mode mapeia a página física para o início do spread; a reclamação sobre página vizinha no upstream ainda não tem modo/caminho suficientemente identificado. Nenhuma alteração de semântica foi feita por suposição.
- Sem Setup 0.17.3, sem teste visual/funcional do usuário, sem aceite de Etapa 1. Próximo PATCH permanece `0.17.3` (não consumido).
- Nenhuma alteração em `main`, upstream, stable, DB/backups reais, instalação normal ou extensões de terceiros.


## 31/12/2026 — correção do seek numérico em Double (páginas 18/40)

### Diagnóstico
- A comparação do fluxo do seletor mostrou que `ReaderControls.commitPage()` passa o número físico pedido para `MangaReader.primedJump()`, que chama `navigation.jumpToPage()` e `resolvePagedSeekTarget()`.
- Para Double com offset spreads, a função anterior encontrava o grupo da página, mas devolvia `group[0]`. Assim, page 18 no grupo `[17,18]` era alterada para 17, e page 40 no grupo `[39,40]` para 39. O viewer localiza o grupo por `includes(readerState.pageNumber)`, portanto era possível preservar o número físico solicitado sem alterar qual spread é exibido.
- A navegação normal e a barra inferior operam em grupos/spread slots; seu comportamento não foi mudado.

### Alteração
- Moku commit funcional `9ef9970c64c16f5af4acff09edd86a5f21965a62`: `resolvePagedSeekTarget()` passou a clamar o alvo ao inventário físico e, em Double, retornar o próprio alvo somente quando um grupo atual o contém. Removida a conversão para `group[0]` e o fallback para o último grupo anterior.
- Moku commit de teste `584356444f21452001d97ab0c631b835db163f8d`: atualizou a asserção antiga de URL/physical page para exigir que o número preservado seja exatamente o número solicitado e que o grupo visual contenha esse número.
- Arquivos de código/teste: `src/lib/components/media/manga/lib/seekActivation.ts` e `src/lib/components/media/manga/lib/seekActivation.test.ts`.

### Testes e CI no SHA exato `584356444f21452001d97ab0c631b835db163f8d`
- Novo teste cobre offset Double com 60 páginas e seleciona explicitamente 18 e 40; ambos permanecem o alvo numérico e pertencem ao spread correto.
- Moku Desktop Validation run `52949944103` (#1580): success. Svelte/TypeScript: 0 erros e 41 warnings em 14 arquivos; tradução passou; unit tests `625 passed; 0 failed`; build frontend de produção passou.
- Windows Rust Validation run `52949944183` (#479): success; `13 passed; 0 failed`.
- Log frontend confirmou os testes `page picker preserves the requested physical page inside its Double spread` e `offset Double spreads keep even page selections 18 and 40 instead of reverting to 17 and 39`.

### Resultado e limites
- A correção de código do page picker está CI-aprovada. Ainda não houve teste visual/manual no aplicativo Windows, logo não se declara aceite funcional.
- A barra inferior continua representando spreads, enquanto o campo numérico e seek por número mantêm a página física exata. O mapeamento Long Strip/source-aware não foi alterado.
- HEAD de código registrado: `584356444f21452001d97ab0c631b835db163f8d`; PR #2 continua open/draft, base `work/windows-desktop`, sem merge. Nenhum Setup 0.17.3 foi produzido; PATCH 0.17.3 permanece reservado e não consumido.
- A Etapa 1 continua aberta: resta completar a comparação funcional do reader/viewers/controls/loading/lifecycle e realizar teste manual antes de avançar à Biblioteca.


## 31/12/2026 — restauração das posições de início na navegação entre capítulos

### Diagnóstico
- Comparação com upstream 0.17 confirmou que navigation.goBack usa intenção last para Single/Long Strip e boundaryBack para Double. A transição Double também precisa tratar o último spread singleton do capítulo anterior, pois o spread correto pode incluir a página anterior.
- O upstream goForward Double usa boundaryForward quando o último grupo do capítulo atual é uma página singleton: o novo capítulo começa em page 2 se tiver mais de uma página, evitando uma página vazia na borda. Viradas animadas usam onCrossBoundary(dir,targetPage) para transmitir o alvo exato já calculado pelo viewer.
- O fork tinha reduzido StartPos a first/chapterFirst, ignorava targetPage em crossBoundary e abria capítulo anterior no início. A seleção manual e a navegação física estavam usando o mesmo default.

### Alteração
- Moku commit 4a9e831be97571f8553667944e3bb91a25e46963, parent 73c751cdfe08e460a2b0187074e3074e702f84f4.
- chapterStartPolicy.ts: adicionou ChapterNavigationStart e resolver puro para last, boundaryForward, boundaryBack e exact, mantendo first/chapterFirst.
- chapterLoader.ts: calcula grupos Double com o mesmo buildPageGroups do viewer e resolve a posição física inicial depois de receber a lista completa de páginas; o preloader usa o target resolvido.
- navigation.ts: Single/Long Strip backward chama last; Double backward sinaliza boundaryBack; Double forward sinaliza boundaryForward quando a última página/grupo é singleton; o fallback das animações mantém a mesma intenção.
- MangaReader.svelte: transmite os callbacks de início; crossBoundary preserva targetPage em exact; callback físico apaga apenas o marcador automático chapterFirst do novo capítulo. ChapterPicker e navegação manual permanecem first. As chamadas de loadChapter passam estilo e offset; o Long Strip monta na página física resolvida em readerState.pageNumber.
- A alteração não mexeu na API GraphQL, no backend Tsunagu nem no contrato de identidade de capítulo/source.

### Testes e CI no SHA exato 4a9e831be97571f8553667944e3bb91a25e46963
- Moku Desktop Validation run 52951181030 (#1582): success. Svelte/TypeScript: 0 erros, 41 warnings em 14 arquivos; traduções passaram; unit tests 629 passed; 0 failed; build de produção passou.
- Windows Rust Validation run 52951180999 (#481): success; 13 passed; 0 failed.
- Quatro testes novos confirmam last page para Single/Long Strip, boundaryForward Double, boundaryBack Double com offset e exact target clamp.

### Resultado e limites
- Código e CI aprovados; não houve Setup 0.17.3 nem teste manual/visual no Windows. Não declarar aceite.
- O leitor oficial 0.17 continua sendo Etapa 1 parcial até concluir a paridade de viewers/controles/loading/lifecycle e receber confirmação manual. PR #2 continua open/draft, base work/windows-desktop, sem merge.
- PATCH 0.17.3 permanece reservado/não consumido. Nenhum dado local, instalação normal, banco real, backup, branch estável, main, upstream ou extensão de terceiros foi alterado.


## 31/12/2026 — progresso atual de novel prevalece sobre snapshot antigo

### Diagnóstico
- O primeiro ajuste de novels escolhia chaptersFor(mediaId).find(chapterId)?.readingProgress ?? activeChapter.readingProgress. Esse fallback nullish era ambíguo: se a linha atual existia e dizia null, um activeChapter antigo podia recuperar um valor obsoleto.
- A cache source-scoped de chaptersFor(mediaId) é o estado atual quando há uma linha com o mesmo ID. Seu null explícito significa que não há progresso atual.

### Alteração
- Moku commit 8582b32f233442347651f5d21c4b5ecc1780d778, parent a9c85a7f9f938cce93be59af96f5dc8f98905f0c.
- chapterProgress.ts: novo helper readingProgressForChapter(chapters, activeChapter). Encontra o ID exato; se a linha existe retorna readingProgress ou null, e só recorre ao activeChapter quando a linha está ausente.
- NovelReader.svelte: loadInitial usa o helper em vez do nullish fallback direto.
- chapterProgress.test.ts: três testes cobrem cache null autoritativo, variantes com o mesmo número/IDs diferentes e fallback sem linha cacheada.

### CI no SHA exato 8582b32f233442347651f5d21c4b5ecc1780d778
- Moku Desktop Validation run 52951799153 (#1583): success. Svelte/TypeScript: 0 erros e 41 warnings em 14 arquivos; traduções passaram; unit tests 632 passed; 0 failed; build de produção passou.
- Windows Rust Validation run 52951799167 (#482): success; 13 passed; 0 failed.

### Resultado e limites
- A consistência de retomada/cache do novel está coberta por código e testes; ainda não houve Setup 0.17.3 nem teste manual/visual no Windows.
- Etapa 1 continua em andamento; PR #2 open/draft, base work/windows-desktop, sem merge. Sem alterações funcionais no Tsunagu ou dados locais.


## 31/12/2026 — restauração dos modos independentes Fit Width e Fit Height no DoubleViewer

### Diagnóstico
- Comparação com Moku upstream 0.17 mostrou que o helper spreadHeight upstream diferencia Width, Height e Screen. No fork, o cálculo antigo aplicava min(effectiveHeight, effectiveWidth / spreadAspect) a todos os modos, colapsando Width e Height no comportamento Screen.
- O container interno também usava justify-content:center; em overflow horizontal isso podia distribuir o excedente para os dois lados e esconder a borda inicial. O upstream usa safe center.
- Fit Original do fork é uma decisão própria, com sizing nativo por página e redução apenas quando excede limites. Foi preservado e não recebeu o cálculo upstream de alturas naturais por spread.

### Alteração
- Moku commit de implementação fdb35af9bbf20c31ab542a01d24d6feb04dcc3ee (parent ae7396657f0e3cf48aa51f4272c323b5b0d8c21f): adiciona resolveDoubleSpreadFit em readerZoomLayout.ts, aplica a função no DoubleViewer, permite max-height:none no Fit Width e usa justify-content:safe center.
- Moku commit de teste cdab6171e0a28a2eff4da8783a1a0c3906ea45b2 (parent fdb35af9bbf20c31ab542a01d24d6feb04dcc3ee): corrige expectativa Fill width-limited e acrescenta teste Fill limited by width.
- Cinco novos testes para Width, Height, Screen/Fill, Original e falta de geometria mensurável.

### CI no SHA exato cdab6171e0a28a2eff4da8783a1a0c3906ea45b2
- Moku Desktop Validation run 52952538579 (#1587): success. Svelte/TypeScript: 0 erros e 41 warnings em 14 arquivos; traduções passaram; unit tests 637 passed; 0 failed; build frontend de produção passou.
- Windows Rust Validation run 52952538660 (#486): success; 13 passed; 0 failed.

### Resultado e limites
- Fit Width/Height/Screen/Fill e alinhamento seguro foram corrigidos no código e CI. Fit Original do fork permaneceu intacto.
- Não houve Setup 0.17.3 nem teste visual/manual no Windows. Não declarar aceite do leitor ou da Etapa 1.
- Moku branch segue work/windows-desktop; PR #2 permanece open/draft, base work/windows-desktop, sem merge. PATCH 0.17.3 continua reservado/não consumido.
- Nenhum backend Tsunagu, main, upstream, stable, dado local, banco, backup, instalação normal ou extensão de terceiros foi alterado.

## 31/12/2026 — conclusão do candidato leitor 0.17.3 e verificação do Setup

### Revisão final do port
- Branch Moku: work/windows-desktop; SHA do candidato/Setup 2b4887617fafa06d715d9c2603bb64db6d939f99.
- Último SHA funcional do leitor, antes dos metadados de versão: 4b98c55772c1a8b4938e3af406e36258009de1c3.
- Portadas as dependências oficiais PageTurn e NovelPages; leitores manga/novel e viewers receberam mapeamentos explícitos para APIs oficiais.
- O Long Strip mantém key source/chapter-aware, cache LRU do fork, pré-decode e correção de anchor, guards de seek/transição e rebase síncrono no trim. Esses extras foram preservados por protegerem a sequência física e os contratos do fork; não foram declarados como correção manual da regressão antiga.
- Tree audit recursiva do reader: 36 arquivos upstream em src/lib/components/media/manga, src/lib/components/media/novel e estado compartilhado; nenhum path upstream ausente na branch de integração. Diferenças compartilhadas foram comparadas e classificadas; páginas extremas não são removidas no loader do fork para não mudar índices físicos.
- Seek Double corrigido para manter páginas físicas pares selecionadas (exemplos 18/40) mesmo em spreads deslocados.
- Navegação de borda, retomada por chapter ID exato, progresso cache-aware e Fit Width/Height/Screen foram integrados; Fit Original do fork foi preservado.
- Fechamento nativo: TitleBar trocou win.listen('tauri://close-requested', ...) por win.onCloseRequested(event => { event.preventDefault(); void handleCloseRequested() }), garantindo que a janela espere o fluxo de confirmação/flush.

### CI exata do candidato
- Desktop Validation run 52954520607, SHA 2b4887617fafa06d715d9c2603bb64db6d939f99: success; Svelte/TypeScript 0 erros e 41 warnings em 14 arquivos; traduções passaram; unit tests 640/640; production frontend build passou.
- Windows Rust Validation run 52954520609, mesmo SHA: success; 13 passed; 0 failed.
- Tsunagu branch work/windows-desktop SHA 296015172b9d55404c51c20244ed03c43e743aa2; CI run 52856369118 success.

### Versão e empacotamento
- Moku commit de versão 2b4887617fafa06d715d9c2603bb64db6d939f99 (parent 4b98c55772c1a8b4938e3af406e36258009de1c3); alterou somente metadados de versão 0.17.2 → 0.17.3 nos sete arquivos de versão/workflow. Nenhuma lógica funcional foi alterada no commit de versão.
- Windows Test Installer run 52954513964: completed/success.
- Artifact id 18326740761, nome Moku-Test-Windows-x64-2b4887617fafa06d715d9c2603bb64db6d939f99, size 124820508 bytes, retenção até 2027-01-14T11:29:39Z.
- Setup Moku-Test_0.17.3_x64-setup.exe, size 125083787 bytes.
- Manifest/sidecar SHA-256 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e; extração independente e sha256sum deram o mesmo resultado.
- ZIP artifact SHA-256 independente facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29.
- unzip -l e unzip -Z1 confirmaram exatamente três arquivos: Setup .exe, sidecar .sha256 e BUILD-MANIFEST.txt.
- Versão 0.17.3 consumida porque o Setup foi produzido. Próximo PATCH: 0.17.4.

### Limites e próximo gate
- Setup entregue para teste manual; leitor não declarado funcionalmente aceito. Testar: seek 18/40 Single/Double offset; navegação next/previous/bordas/ChapterPicker page 1; Long Strip com mais de quatro capítulos, auto-append, trim, scroll reverso/frente durante carregamento, sequência sem replay; retomada do mesmo capítulo; novels em scroll/paginado; barra inferior com janela redimensionada/restaurada e readerContainerized; fechamento Alt+F4/fluxo normal com persistência de progresso/history.
- Não limpar AppData, banco, backups ou extensões para testar. Nenhum teste manual foi realizado nesta execução.
- PR #2 permanece open/draft com base work/windows-desktop; sem merge. Sem tag/release. Nenhuma alteração funcional em Tsunagu, main, upstream, instalações normais ou dados locais.


## 31/12/2026 — decisão e planejamento da reconstrução limpa

- O usuário decidiu preparar uma nova linhagem dos forks a partir dos snapshots oficiais Moku v0.17.0 e Tsunagu v0.10.0, preservando os forks antigos como referência. Esta direção substitui a prioridade anterior de continuar o port do leitor na linhagem antiga.
- SHAs oficiais fixados e conferidos no GitHub: Moku 6f758488e7a35f3d4c73833fbff3936e0e3f180b; Tsunagu d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- O usuário informou que o Setup Moku Test 0.17.3 ainda apresenta rollback. CI aprovada e checksum verificado não equivalem a aceite funcional; o leitor da linhagem antiga permanece não aceito.
- Criados os documentos CLEAN_REBUILD_MASTER_PLAN.md, CLEAN_REBUILD_FEATURE_CATALOG.md e CLEAN_BASE_ACCEPTANCE_MATRIX.md. Eles organizam fases, recursos próprios, correções 0.17, perdas candidatas e futuro.
- A preferência global de idiomas na aba Extensions e a semântica de filtro ALL (todas as linguagens disponíveis, não limitada à preferência global) foram registradas como requisito explícito.
- Atualizados índice, handoff, matriz de prontidão, contexto, feedback ativo e prompt de continuidade. O antigo plano de port seletivo foi marcado como histórico/supersedido.
- Arquivadas as versões imediatamente anteriores do handoff e da readiness matrix antes de substituí-las. Nenhuma alteração de código funcional, nenhum Setup novo e nenhum novo repositório foram criados nesta etapa.
- Próximo passo: revisar a completude do catálogo e fechar a preparação da Fase 0 antes de decidir nomes e criar novos repositórios.


## 01/01/2027 — correção do significado de funcionalidades perdidas e abertura da auditoria de rollback

### Clarificação do usuário
- "Funcionalidades perdidas" significa recursos implementados em versões posteriores do próprio fork e que desapareceram ao voltar para um baseline anterior aprovado.
- "Funcionalidades futuras" significa recursos desejados que nunca chegaram a ser implementados em qualquer versão histórica do fork.
- A comparação com o upstream oficial não define perdas do rollback; ela é uma checagem independente para evitar duplicar recursos na base de implementação.
- O usuário explicou o ciclo como: desenvolver o fork, chegar a um estado mais avançado, voltar à versão anterior aprovada/mais estável e recuperar posteriormente parte do que foi adicionado depois.

### Marcos Git preliminares encontrados
- Baseline de código registrado como Moku Test #28: Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837`; Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`.
- Heads históricos disponíveis consultados: Moku `986db9536f0320a7607a74112d44a56511a82cec`; Tsunagu `296015172b9d55404c51c20244ed03c43e743aa2`.
- Compare estrutural Moku: 910 commits posteriores e 193 paths/arquivos alterados.
- Compare estrutural Tsunagu: 820 commits posteriores e 167 paths/arquivos alterados.
- Esses números incluem código, testes, documentação, workflows, correções e refatorações; não representam funcionalidades nem perdas. O endpoint comparativo retornou até 250 commits por chamada; o intervalo inteiro ainda precisa ser paginado e analisado.
- O arquivo CHAT_HISTORY_REVIEW registra #28 como baseline comportamental, mas não identifica com segurança o Setup exato que foi testado. Confirmar se os SHAs acima correspondem ao estado restaurado e escolher o snapshot avançado correto.

### Documentação criada/revisada
- Criado `docs/FORK_ROLLBACK_FEATURE_AUDIT.md` com os marcos Git, áreas candidatas, tarefas ROL-AUD-01…08 e critério de comprovação.
- Reescrito `docs/LOST_FEATURES_RECOVERY.md` para perdas do rollback no próprio fork.
- Reescrito `docs/FUTURE_FEATURES_BACKLOG.md` para itens nunca implementados, deixando os candidatos em aberto até busca completa de commits.
- Atualizados o plano de execução, readiness, handoff, catálogo, inventário, plano mestre, matriz de aceite, índice e prompt curto de continuidade.
- O plano agora bloqueia qualquer implementação até a Fase 0 estar concluída.
- A escolha da base de código da nova linhagem permanece pendente de confirmação: os documentos anteriores registraram Moku 0.17.0/Tsunagu 0.10.0, enquanto a explicação atual menciona o baseline aprovado do próprio fork. Não criar repositórios nem começar código até resolver essa diferença.

### Estado e limites
- Apenas documentação foi alterada. Nenhum código funcional, dados, bancos, AppData, backups, instalação ou Setup foi alterado/gerado.
- Nenhum novo repositório foi criado.
- Fase 0: EM ANÁLISE. A auditoria não está completa; ainda não existe lista final comprovada de perdas ou de funcionalidades futuras.
- Próxima ação: confirmar baseline restaurado e snapshot avançado; paginar todo o intervalo de commits Moku/Tsunagu e reconciliar funcionalidades individualmente.

## 01/01/2027 — reconciliação do Moku 0.17 e roteiro de lotes

### Solicitação e decisões do usuário
- O usuário confirmou a base Moku 0.17 + Tsunagu 0.10 para a nova linhagem.
- Recursos que já existem na base devem ser preservados, não reconstruídos como trabalho novo.
- A prioridade máxima é idioma/variantes corretos (EN como idioma de primeira classe, PT-BR equivalente e ALL agregado conforme a preferência global) e importação integral do backup Suwayomi.
- Essas duas frentes devem formar juntas o primeiro lote, com uma única entrega integrada e checklist manual completo.
- O usuário não quer builds/testes intermediários por cada pequeno detalhe; lotes seguintes também devem ser entregues em grupos grandes.
- A única melhoria de capa solicitada é reutilizar a capa/thumb já disponível ao abrir ficha ou prévia flutuante. Não criar novos caches, workers, CoverWarmup ou pré-carga de todas as capas.

### Bases consultadas e confirmação
- Moku upstream 0.17.0: `6f758488e7a35f3d4c73833fbff3936e0e3f180b`, confirmado por fetch_commit.
- Tsunagu upstream 0.10.0: `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`, confirmado por fetch_commit.
- Os dois SHAs existem. O baseline próprio Moku Test #28 permanece uma referência histórica dos forks antigos, não a base escolhida.

### Reconciliação nativa do 0.17
- Foram inspecionados os registros de aceite manual do usuário e componentes reais da base: SeriesDetail, SeriesHeader, MediaPreview, Thumbnail, ChapterList, SourceTab, Home/Hero, BackupSection e adaptadores/serviços de backup.
- Recursos nativos a preservar incluem variantes/entradas independentes na Biblioteca, navegação por Source e menu de contexto, agrupamento de versões de capítulos, Biblioteca e carregamento de capas, Popular básico, ficha/leitor/novels, Hero/descrição/atividade, Discord Rich Presence e backup/snapshot básico.
- A lista mestra de 217 itens foi mantida para expressar o produto, mas agora avisa que itens nativos não são trabalho de reconstrução. Foi criada uma matriz por faixas de IDs e lotes no documento de reconciliação.
- A semântica vigente de ALL foi harmonizada com a aceitação 0.17 de 30/12/2026: ALL é uma visão agregada dos idiomas dentro do escopo habilitado pela preferência global; PT-BR e EN são filtros específicos; EN é idioma de primeira classe. Essa aceitação mais recente prevalece sobre formulações internas antigas que descreviam ALL de modo diferente.

### Defeito confirmado no importador Suwayomi
- Arquivos examinados em Tsunagu 0.10: backend/internal/backup/mihonfile.go, backend/internal/backup/import.go, restore.go e snapshot.go.
- O leitor .tachibk já decodifica protobuf/GZIP. Quando a Source está instalada e identificada, o importador já transfere vários dados: metadados, categorias/pastas, capítulos, estado lido, bookmark, última página e histórico/duração quando correspondidos.
- Defeito confirmado: em import.go, se o Source ID da obra não existir no mapa de extensões instaladas, a obra incrementa MangaSkipped, registra warning e retorna sem criar uma entrada preservada. O requisito correto do usuário é não perder essa obra: importar como origem indisponível/não associada e permitir vínculo explícito futuro.
- A UI nativa apresenta contagem agregada/warnings depois da operação; o lote deverá adicionar prévia antes, relatório individual, melhor isolamento de falhas e prova de idempotência. Não reescrever o importador do zero.

### Documentos criados/atualizados
- Criado docs/MOKU_017_BASELINE_RECONCILIATION.md e ampliado com uma tabela de reconciliação dos 217 itens.
- Criado docs/MOKU_TSUNAGU_BATCH_ROADMAP.md com 11 lotes e mapa item→lote.
- Atualizados docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md (217 itens mantidos; idioma e capa corrigidos), docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md, docs/USER_APPROVED_PRODUCT_SCOPE.md e docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md.
- Reescritos docs/PROJECT_EXECUTION_PLAN.md, CURRENT_HANDOFF.md e docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md para retomada autossuficiente e entrega por lote.
- Atualizado PROJECT_READINESS_MATRIX.md e DOCUMENTATION_INDEX.md.
- Marcados docs/CLEAN_REBUILD_MASTER_PLAN.md e docs/CLEAN_REBUILD_FEATURE_CATALOG.md como documentos históricos supersedidos para impedir que a antiga ordem conflitante seja seguida.

### SHAs dos commits documentais desta rodada
- Reconciliação base / mapeamento de funcionalidades: `b5ee597d0a68d23175402cbdd8d91e774a443c9e`.
- Roadmap por lotes: `3893fe91bb8ab88259929330450480949b3d79af2`.
- Lista mestra: `0be7d988122f933e8b9548f680be9aae480e7715`.
- Especificação funcional: `033778b7b3861a4e0766e10f426caab4f22dd452`.
- Plano operacional: `4629d3ea38d9b6262653633f3556838eae6bb962`.
- Handoff: `d791f745e124986a6a9322f78a1bd2bc602296b6`.
- Prompt de continuidade: `cec5197d89487915f4f8be3d7c84afe9b46c3bcb`.
- Índice: `b50a51937611769a16a95efc9237b31777c76284`.
- Matriz de prontidão: `87de4eba77f263847e028651e3b9dba10dd6361c`.
- Matriz de aceite da base: `01b34b14359ead1ae8e5885768913b7a255b2fe4`.
- Escopo resumido: `c7df45a4d911c28e5931e7945adc9336d26c4674`.
- Plano mestre antigo marcado como supersedido: `e2588d325b0cd78b5c10012cf5ef6531dfad7150`.
- Catálogo antigo marcado como histórico: `d961fd152df970e1f00752f1d1a211b38f2c9548`.

### Validação e limites
- Todos os documentos alterados foram gravados no branch `work/windows-desktop`; a verificação final de links, contagens e coerência entre documentos ainda é necessária nesta rodada.
- Nenhum código funcional foi alterado; nenhum Setup foi gerado; nenhum novo repositório foi criado; nenhum dado, banco, AppData ou backup real foi modificado.
- O plano está **AGUARDANDO PARECER DO USUÁRIO**. O Lote 1 é P0 e reúne idioma/variantes, importação integral .tachibk e capa imediata na ficha/prévia. Os demais lotes só começam após o aceite do lote anterior.


### Conferência final de documentos e ajustes posteriores — 01/01/2027

- Revisão da semântica de idioma confirmada contra o aceite manual de 30/12/2026: preferência global ordena idiomas; Language=ALL agrega as variantes dentro do escopo habilitado; PT-BR/EN retornam somente a variante específica. EN é idioma de primeira classe. O produto resumido e a lista mestra foram harmonizados.
- Revisão da capa: itens 71/72 da lista mestra foram convertidos em regra de preservação da capacidade nativa e proibição de nova pré-carga/cache. A roadmap declara explicitamente que não haverá CoverWarmup/worker/varredura de startup adicional.
- A tabela de rastreabilidade da roadmap foi ajustada: o item 61 de descoberta por metadados ficou no Lote 5; itens 62–86 permanecem no Lote 2.
- A matriz de aceite foi corrigida para remover suposições de integração/tracking AniList/MAL e Sync obrigatório. Metadados legados de tracking, se presentes no arquivo, são preservados passivamente.
- O plano mestre e o catálogo antigos foram marcados como históricos/supersedidos; a ordem atual é somente a roadmap de 11 lotes.
- A validação do branch confirmou 217 itens numerados na lista mestra, 11 lotes e links dos documentos ativos no índice. Nenhum código funcional foi modificado.


### DOC-2027-01-01-003 — Correção da regra de equivalência upstream vs. forks antigos

**Data:** 01/01/2027  
**Tipo:** feedback do usuário; refinamento da classificação de funcionalidades e delimitação dos lotes 2 e 3.

**Solicitação e esclarecimento do usuário**
- A existência de uma funcionalidade no Moku 0.17 não significa que a solução seja equivalente à versão própria previamente desenvolvida/aprovada.
- O Popular Right Now dos forks antigos é muito superior ao Popular simples do upstream; há controles e granularidade de escolha de Sources que não podem ser descartados.
- A Pesquisa Global do upstream também é considerada inferior; a versão própria dos forks deve ser recuperada.
- Hero, descrição e atividade da Home nativos podem ser mantidos, mas a ambiência só será considerada atendida depois de comparar os modos/efeitos reais do 0.17 com a especificação aprovada.
- Discord Rich Presence permanece no escopo, mas a integração presente no código precisa de teste de runtime, ciclo de vida e reconexão.
- O usuário pediu esclarecimento sobre os termos do Lote 3 e a finalidade do Lote 2.

**Decisões documentais registradas**
- A classificação por lote distingue: nativo equivalente/melhor; nativo parcial; nativo porém inferior ao fork aprovado; nativo com regressão; ausente; incerto/não auditado.
- “Existe no upstream” não será usado como critério suficiente de conclusão. Comparar opções, controle/granularidade, comportamento, qualidade, velocidade, estabilidade e preservação de dados/estado com código e feedback dos forks antigos.
- Lote 2 foi delimitado à gestão/apresentação da ficha, associação de múltiplas Sources, inventário de capítulos, gaps, filtros/ordenação, atualização e progresso operacional. O fundamento técnico de idioma/variante e importação permanece no Lote 1.
- Lote 3 define configurações como opções expostas pelas extensões; credenciais como autenticação/sessões por Source; coexistência como múltiplos repositórios/extensões simultâneos sem colisão de pacote/Source ID, sobrescrita de configuração/credencial ou perda de associação de obras.
- Lote 5 recuperará Popular Right Now e Pesquisa Global próprios, sem aceitar versões upstream inferiores como substitutas.
- Lote 7 comparará e completará a ambiência se os modos aprovados não estiverem presentes no 0.17.
- Discord terá smoke test antecipado e validação completa de ciclo de vida/reconexão no Lote 11.

**Arquivos documentais modificados nesta atualização**
- docs/MOKU_TSUNAGU_BATCH_ROADMAP.md
- docs/MOKU_017_BASELINE_RECONCILIATION.md
- docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md
- CURRENT_HANDOFF.md
- docs/PROJECT_EXECUTION_PLAN.md
- PROJECT_READINESS_MATRIX.md
- DOCUMENTATION_INDEX.md
- docs/EXECUTION_LOG.md

**Estado funcional e segurança**
- Alteração exclusivamente documental. Nenhum código funcional, branch upstream, instalação, AppData, banco real, backup, extensão ou Setup foi alterado/gerado.
- Nenhum teste de runtime/build foi executado nesta atividade.
- As versões do Popular e Pesquisa Global dos forks antigos ainda devem ser localizadas e comparadas no checkout real; a roadmap registra o requisito, não afirma que a implementação já foi portada.
- A ambiência do 0.17 e o Discord Rich Presence continuam pendentes de verificação comportamental.

**Próxima ação**
- Aguardar o parecer do usuário sobre o roteiro refinado. Ao iniciar os lotes, comparar cada capacidade no código exato da base e dos forks antigos; não presumir equivalência apenas pela presença no 0.17.


### DOC-2027-01-01-004 — Precisão da associação de Sources e retificação do aceite do Popular

**Data:** 01/01/2027  
**Tipo:** complemento documental à revisão anterior.

- A associação de múltiplas Sources no Lote 2 é uma relação de gestão/apresentação e não pode fundir entradas independentes PT-BR/EN da Biblioteca nem compartilhar progresso quando a identidade de variante exige estado separado.
- O documento UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md recebeu uma retificação: o carregamento inicial do Popular 0.17 foi elogiado como referência de velocidade, mas isso não aprova sua profundidade de controles; a implementação própria dos forks antigos é a referência funcional superior.
- A retificação também deixa explícita a necessidade de comparar a ambiência da Home e validar Discord Rich Presence em runtime.

**Arquivos complementares:** docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md, docs/MOKU_TSUNAGU_BATCH_ROADMAP.md, docs/MOKU_017_BASELINE_RECONCILIATION.md, docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md, CURRENT_HANDOFF.md e docs/PROJECT_EXECUTION_PLAN.md.

**Estado:** documentação apenas; nenhum código funcional ou Setup produzido.


### DOC-2027-01-01-005 — Nova linhagem Moku-Next/Tsunagu-Next e preservação de provedores existentes

- Os antigos repositórios foram transferidos para FujiKrieg/Moku e FujiKrieg/Tsunagu e permanecem como referência somente; não fazer push/commit/workflow neles.
- Criados e verificados os novos forks oficiais: mYagoSec/Moku-Next (origem moku-project/Moku) e mYagoSec/Tsunagu-Next (origem moku-project/Tsunagu).
- Criada a branch `work/windows-desktop` em ambos diretamente dos SHAs fixados: Moku `6f758488e7a35f3d4c73833fbff3936e0e3f180b`; Tsunagu `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`. `main` não foi alterada.
- O usuário esclareceu que não quer desenvolver novos recursos em cima de AniList/MyAnimeList, mas também não quer remover ou alterar o que o upstream já oferece. Enriquecimentos de metadados e provedores existentes (descrições, gêneros, tags, relações/alternativas, AniList/MangaBaka etc.) devem permanecer intactos como comportamento herdado e alvo de não regressão.
- Documentação central migrada para Moku-Next; criado prompt curto de entrada em `docs/START_HERE_CONTINUATION_PROMPT.md`.
- Nenhuma alteração funcional, migration, instalação ou Setup foi produzido nesta preparação.

Próxima ação: auditar o código real nas duas branches novas e iniciar o Lote 1 conforme a roadmap.


## Regra de preservação de provedores herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sincronização de status, score ou estatísticas externas para AniList/MyAnimeList. Preservar sem alteração tudo o que já vier do upstream, incluindo integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. É comportamento herdado congelado para não regressão, não um objetivo de desenvolvimento.


### DOC-2027-01-01-006 — Auditoria integral e prompt global de continuidade

- Comparada a árvore Markdown do repositório de referência FujiKrieg/Moku na branch `integration/upstream-017-reader-port-20261230` com a árvore ativa de `mYagoSec/Moku-Next` na branch `work/windows-desktop`.
- Resultado: os 50 arquivos Markdown da origem estão presentes no novo repositório; o novo prompt `docs/START_HERE_CONTINUATION_PROMPT.md` totaliza 51 Markdown. Os dois planos antigos de clean rebuild foram preservados com aviso de superseded.
- Os 16 assets não-Markdown sob `docs/` (banners/screenshots) também estão presentes.
- DOCUMENTATION_INDEX foi ampliado com todos os documentos técnicos complementares, ADR, auditorias e arquivos históricos. Verificação automática confirmou 52 links locais no índice e zero destinos ausentes.
- Prompt curto reescrito como prompt global e independente de lote. Ele orienta descobrir a tarefa ativa consultando handoff, roadmap, plano, log, branches, commits, código e testes; não fixa Lote 1. Inclui trabalho substancial de 30–60 minutos quando o ambiente permitir, sem updates triviais ou promessa de background.
- MASTER_CONTINUITY_PROMPT alinhado com o mesmo comportamento global. Handoff atualizado para registrar a localização e a integridade do acervo.
- AniList/MyAnimeList/MangaBaka: documentação ajustada para não desenvolver novas funcionalidades e preservar integralmente o enriquecimento/integrations upstream já existentes.
- Nenhum código funcional, instalação, AppData, banco, backup real ou Setup foi alterado/produzido.

**Próxima ação:** novo chat deve colar o prompt global em `docs/START_HERE_CONTINUATION_PROMPT.md`, ler DOCUMENTATION_INDEX e descobrir o lote/tarefa pendente pelo estado real; o handoff atual informa Lote 1 pronto para iniciar, mas o prompt não fica preso a esse lote.


### DOC-2027-01-01-007 — Implementação funcional inicial do Lote 1

**Data:** 01/01/2027
**Tipo:** implementação, testes, CI e preparação de Setup.

**Estado inicial**
- Moku-Next work/windows-desktop: ea1037aac47fe162346cda418c10975ac79bf3ba.
- Tsunagu-Next work/windows-desktop: 68e7ea845af8c6d4240c75576dd8343938a1daeb.
- Bases fixadas preservadas: Moku 0.17.0 6f758488e7a35f3d4c73833fbff3936e0e3f180b; Tsunagu 0.10.0 d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- A documentação ativa, roadmap, handoff, plano e matriz confirmaram Lote 1 como próximo lote. Os repositórios FujiKrieg foram usados somente para leitura comparativa.

**Moku-Next — variantes e identidade da Source**
- Comparação com a implementação aprovada em FujiKrieg/Moku mostrou a necessidade de preservar Source variants na lista e na navegação. A implementação 0.17 deduplicava fontes com o mesmo nome em ALL e aplicava preferência de idioma para escolher uma única variante.
- Commits: 433f07a3b0f8829a3fcdfc4c5dbce2115933cdfa (ALL preserva variantes; helper/testes), cf23a0a14c5d777129c5089af4291d71ccc34963 (Sources fixadas/ativas respeitam filtro), c46457b69da301ab1334f489077cf6dda4d61ee1 (navegação explícita alinha filtro ao destino).
- A clarificação posterior elimina preferência global/fallback. ALL preserva todas as variantes, mesmo com nomes iguais; PT-BR/EN usam language code normalizado.
- Commit fd5efcb1466ca1dabd2b0bf4773076d29b7fbc04 adiciona reuso de capa imediata: SeriesDetail semeia o cabeçalho com a linha exata já carregada na Biblioteca antes de aguardar loadSeries, validando media ID, extension ID e sourceEntryId. Não há busca por título, fallback para outra variante ou novo cache/preload.
- Novos testes em sourceLanguageScope.test.ts cobrem ALL/PT-BR/EN; seriesRouteCache.test.ts cobre identidade exata, variante divergente, ausência de registro e rota sem Source.

**Tsunagu-Next — importação .tachibk**
- Comparação com FujiKrieg/Tsunagu SHA 2b49df858754d14a38e9929ca5cd04e9eaa09d40 confirmou que a implementação aprovada preservava obra e capítulos de uma Source ausente, ao contrário do baseline Tsunagu 0.10.0, que incrementava MangaSkipped.
- Commits: 83649708c2c1df44f67ae61d8c786d91d1ff48a9 (preservação de Sources ausentes e estado de leitura), a0214ec351cb8e0964906c0fd470bd4a39dd8071 (remoção/reinstalação), 480254f3c89f438e4b01603ab20078e8e2d547fc (teste de ciclo repetido). HEAD atual nesta anotação: 7e6315c5ca4ae0db4f0a7b415874364c66b213d6.
- Migrations 0045_mihon_unavailable_sources.sql e 0046_imported_chapter_fetch_date.sql. Arquivos funcionais: backend/internal/backup/import.go, backend/internal/backup/importdb_test.go, backend/internal/db/queries/mihon_import.sql e backend/internal/db/sqlcgen/mihon_import.sql.go.
- Importação inclui extensão conhecida não instalada sem baixar binário; Source ausente/ambígua é preservada com legacy_source_id e sem associação aleatória; IDs ambíguos entre registros persistidos falham fechados. Reimport idempotente; Source pode ser reassociada quando Source ID passa a ser único.
- Preserva DateAdded, metadados por Source, gêneros, categorias/pastas, capítulos, bookmarks, read, LastPageRead, DateFetch, histórico e tracking legado quando há conta. A descrição por Source permanece em MediaSource; media.description enriquecida por provedores herdados não é substituída.
- SQLC gerado foi atualizado manualmente e ainda necessita validação por build/Go tests. O exportador de .tachibk continua sem last_page_read, date_fetch e BackupHistory; round-trip completo ainda não está concluído.

**CI e Setup**
- Moku Desktop Validation run 53139660694 no SHA f7268dc1d1fe766817fad7cadb178ec84ff30917 concluiu success; Windows Rust Validation run 53139660732 no mesmo SHA também concluiu success.
- O commit 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d atualizou o gatilho de Setup para mudanças coerentes do Lote 1. Na última consulta, Moku Desktop Validation run 53140151192, Windows Rust Validation run 53140151180 e Windows Test Installer run 53140151222 estavam pending/queued.
- Tsunagu Actions ainda não expôs run/check-run para o HEAD. O Setup tenta CI remoto exato; caso nenhum run seja visível após a janela de tolerância, executa Go build/vet/test, seis cross-compilações e Gradle test no checkout Tsunagu fixado. Ausência de run remoto não será registrada como CI remoto success.
- O Setup de teste usa Tauri identifier io.github.MokuProject.Moku.Test, NSIS hooks vazios e upload-artifact, sem GitHub Release, sem taskkill de aplicativo normal e sem mudança de Firewall.
- Nenhum Setup foi gerado/baixado/entregue nesta anotação.

**Limitações, segurança e próxima ação**
- Nenhuma instalação normal, AppData, banco real, backup original do Suwayomi ou perfil de usuário foi alterado; nenhuma migration foi executada contra banco real.
- Testes de extensões reais PT-BR/EN/ALL e teste funcional Windows da capa ainda aguardam o Setup consolidado.
- Próximo passo: concluir CI exata e build/manifest/checksum; se Go/SQLC/Gradle/Rust/frontend falhar, corrigir no mesmo Lote 1 e repetir os gates. Entregar Setup único e aguardar review; não avançar ao Lote 2 sem aceite explícito.

### DOC-2027-01-01-008 — Remoção da preferência global residual e revisão da rodada final

**Data:** 01/01/2027
**Tipo:** compatibilidade de configurações, não regressão de idioma e CI.

- A revisão encontrou que GeneralSettings.svelte ainda expunha o campo global preferredExtensionLang, apesar da correção do filtro por Source. O controle foi removido. O campo permanece no tipo/default apenas para desserializar perfis antigos; não há UI nem código de runtime que o use como preferência/fallback.
- O seletor Language por Source permanece o único filtro de idioma: ALL inclui todas as variantes, PT-BR/EN filtram códigos normalizados; Source ID conserva a identidade técnica.
- A capa da ficha é semeada da linha da Biblioteca somente quando media ID, extension ID e sourceEntryId correspondem exatamente. O preview flutuante já mantinha o objeto focal enquanto loadSeries completava.
- Testes de série adicionados em src/lib/core/seriesRouteCache.test.ts cobrem rota exata, variante divergente, item ausente e rota sem Source. O CI no SHA 80f917ac8d1a2a80bbceafd43ae07d312a56ab82 executou Moku Desktop Validation run 53140286571 e Windows Rust Validation run 53140286585; ambos success.
- A última consolidação incorpora o seletor global removido, o campo legado inerte, os testes, atualização do handoff/matriz/log e o gatilho do Setup. O commit final desta entrada é o HEAD da branch work/windows-desktop no momento da gravação; a validação correspondente será reportada pelos runs disparados pelo push.
- O Setup run 53140151222 não é válido para entrega: foi iniciado no SHA 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d, anterior ao reuso imediato da capa, e ficou à espera de um Windows Rust check depois cancelado por um push posterior. Nenhum Setup foi entregue.
- Tsunagu-Next continua no HEAD d135abc84bbd86aa2e7754f1f9cf65ae60fa4123, com atualização documental apenas sobre o commit funcional 7e6315c5ca4ae0db4f0a7b415874364c66b213d6. GitHub Actions ainda não expôs check/run remoto; o workflow Setup deve executar Go e Gradle no SHA fixado se não houver run remoto.
- Nenhuma instalação normal, AppData, banco real, perfil ou backup original foi alterado. Não foi executada migration contra dados reais.

### DOC-2027-01-01-009 — Preservação do estado real de carga ao reutilizar capa

- Revisão do ciclo de abertura confirmou que a navegação zera manga e activeManga antes de chamar open(). A linha de Biblioteca é colocada somente em seriesState.activeManga para que SeriesHeader pinte a capa/título em cache.
- O estado manga permanece null até loadSeries retornar sucesso. Assim loadingManga e o caminho de errorToast continuam indicando falha real se a resposta remota não concluir; a linha em cache não é tratada como resposta de detalhes concluída.
- O ajuste mantém a mesma validação exata de media ID + extension ID + sourceEntryId e não altera o leitor, capítulos, progresso ou a escolha da Source.

### DOC-2027-01-01-010 — Isolamento de AppData do Setup Windows x64

- Revisão do artefato de configuração identificou que o primeiro identificador proposto para Moku Test coincidia com o perfil de teste anterior conhecido. Não foi instalado nem executado nenhum instalador.
- Antes da entrega, Tauri config e workflow foram alterados para o produto `Moku Next Test` e identifier exclusivo `io.github.MokuProject.Moku.Next.Test`; arquivo e artifact names usam prefixo `Moku-Next-Test`.
- `installMode=currentUser` e `installer-hooks-test.nsh` permanecem; os hooks não encerram Moku/Tsunagu, não alteram Firewall e não limpam AppData.
- Qualquer Setup construído com o identifier anterior `io.github.MokuProject.Moku.Test` está explicitamente descartado e não deve ser enviado ao usuário.
- Nenhuma instalação, AppData, banco ou backup real foi modificado. Nova CI/build deve validar o SHA resultante desta alteração.


### DOC-2027-01-01-011 — Gate Go no runner correto e correção do importador

**Data:** 01/01/2027  
**Tipo:** diagnóstico de CI, correção de teste/importador e reestruturação de validação.

- Moku Desktop Validation run `53141034819` e Windows Rust Validation run `53141035059` passaram no SHA `555dfb8dda378d1b2ab397d901a3636c73c12006`.
- Windows Test Installer run `53141034804` falhou durante `go test ./...`. O log mostrou que `go build ./...` e `go vet ./...` passaram. O teste novo do DateAdded fazia CAST via `strftime('%s', added_at)` e recebeu NULL do parser SQLite; substituído por scan de `sql.NullTime` e comparação `UnixMilli`.
- O mesmo `go test ./...` no runner Windows também atingiu dois testes preexistentes dependentes de POSIX: `TestCallerDataDirReplacesSavedPaths` (caminhos Unix) e `TestDescribeExit` (códigos de sinais). A CI oficial do Tsunagu roda em Ubuntu dentro de Nix. Portanto o conjunto completo deve ser executado no mesmo ambiente Linux, não no runner de empacotamento Windows.
- Tsunagu-Next commit funcional `4dcacc6be569beccda455225e92c127353739d60`: testa DateAdded via sql.NullTime; importa extensões conhecidas mas não instaladas sem alterar seu estado enabled; adiciona triggers para reassociar Source ID que passa a único após remoção/mudança do registro conflitante; teste cobre preservação enquanto ambíguo e reassociação apenas depois de ficar único. HEAD documental do Tsunagu: `6b3f0bcaaecfbb4c1b22192cb11888d5f6583ec5`.
- Workflow Moku atualizado neste commit: job `validate-tsunagu` no Ubuntu resolve uma única vez o SHA de `Tsunagu-Next/work/windows-desktop`, busca exatamente esse commit sem depender do token cross-repo, instala Nix + Magic Nix Cache e roda o mesmo `nix develop`/build/vet/test da CI oficial, mais seis cross-compilações. Job Windows depende do job Linux, consome o mesmo SHA e apenas compila o servidor Windows que entra no Setup; os testes Gradle continuam antes da embalagem.
- O primeiro Setup falhou e não criou artefato elegível. Não houve download, instalação, execução de Setup, alteração de AppData, banco real ou backup original. O próximo Setup só pode ser entregue depois dos gates Linux/frontend/Rust/Windows/Gradle + verificação de identificador, manifesto e SHA-256.


### DOC-2027-01-01-012 — Round-trip .tachibk: proveniência e DateFetch no exportador

**Data:** 01/01/2027  
**Tsunagu-Next HEAD:** `ea229080587964e9a968d66510c597fc638ed37e`.

- Revisão do exportador confirmou que `LastPageRead` já era exportado como `page - 1` e `BackupHistory` já era exportado por `ListChapterHistoryByMedia`; documentos antigos que classificavam esses campos como ausentes foram corrigidos.
- Lacuna real adicionada: exportar `DateFetch` de `chapters.date_fetched_at` através da query `ListChapterFetchDatesByIDs`.
- Corrigido risco de perda de identidade: antes Export usava somente `media.extension_id`; uma obra importada enquanto a extensão estivesse ausente (extension_id NULL) podia ser exportada como Source ID 0/Local. Agora Export consulta as MediaSources ativas, seleciona a de menor priority/id, usa o Source ID runtime da extensão se presente e cai para `legacy_source_id` se a extensão estiver ausente. Se nenhum ID seguro existir, retorna erro claro em vez de fabricar identidade Local.
- Export usa ExternalID, título, descrição, status, autor, artista, capa e gêneros da MediaSource ativa. Isso mantém o backup representando a Source e não serializa metadados compartilhados enriquecidos pelos provedores (AniList/MangaBaka) como se fossem campos da Source.
- Queries novas em `backend/internal/db/queries/mihon_import.sql`: `ListMediaSourcesForBackup` (proveniência + campos source-specific) e `ListChapterFetchDatesByIDs`; adicionada também `ListSourceGenresByIDs`. Métodos SQLC gerados foram atualizados manualmente em `backend/internal/db/sqlcgen/mihon_import.sql.go` com placeholders dinâmicos no padrão SQLC atual.
- Teste de regressão no `TestImportPreservesUnavailableMihonEntryAndReattachesWhenSourceReturns` agora chama Export antes da extensão retornar e verifica Source ID/nome, título, descrição, autoria, artista, capa, gêneros, read, bookmark, LastPageRead, DateFetch e histórico.
- A fixture não substitui validação real do .tachibk do Suwayomi; essa comparação continua pendente. Nenhuma alteração foi feita no backup ou banco original.
- O Setup iniciado anteriormente fixou SHA Tsunagu anterior aos commits de preservação de provedores e round-trip; não é elegível. É obrigatória nova execução do workflow após o estado consolidado atual.


### DOC-2027-01-01-013 — Export source-aware fields and validation round starting

**Data:** 01/01/2027  
**Tsunagu implementation:** `ea229080587964e9a968d66510c597fc638ed37e`; continuity documentation HEAD `4e7f7436ad3376e618152724eb640f8e8ad82a9c).  
**Moku Setup run:** `53150971603`; Moku SHA `87329bd1a9751b694c032be28104bed08266d9b7`.

- Export queries use `ListMediaSourcesForBackup` (active Source ID, legacy_source_id and source-specific title/cover/description/status/author/artist) and `ListSourceGenresByIDs`; export no longer uses merged `media.description`/`media_genres` values for a Source-specific Mihon payload.
- Export maps local MediaSource to Source ID 0, an installed extension to its current numeric Source ID, and an unavailable extension to its retained legacy Source ID. It fails explicitly when an extension source has neither current nor retained numeric ID, rather than misclassifying the entry as Local.
- `DateFetch` is exported through `ListChapterFetchDatesByIDs`. Existing `LastPageRead` and `BackupHistory` export are retained. The regression test verifies source identity/fields/genres plus read/bookmark/page/fetch-date/history before the extension returns.
- Latest Moku Setup run `53150971603` resolves the Tsunagu branch SHA at workflow start and has fetched it; Nix and magic cache have completed. At this log point the job is running `go build ./...`, `go vet ./...` and `go test ./...`. Six cross-compilations, Windows backend, Gradle, Tauri/NSIS and manifest/checksum still pending. Moku Desktop `53150971564` and Windows Rust `53150971753` are also in progress.
- No artifact has been produced or delivered yet. No real Suwayomi backup, real DB, normal AppData, normal install or firewall/process state was modified. Real backup comparison remains a user acceptance gate after CI.


### DOC-2027-01-01-014 — Correção do go vet no teste de Source local

- Moku Setup run `53151850065` resolveu e validou Tsunagu branch anterior a `0efb392`.
- O Go backend `go build ./...` passou em Nix; `go vet ./...` falhou no teste `TestImportLocalEntryPreservesProviderEnrichment`, pois `backupDescription` estava como constante e havia sido endereçada no proto backup.
- Tsunagu commit `0efb392aed4aee53a69014d6be85f557c45197e6` troca a constante por variável local. A correção afeta apenas o teste e mantém o cenário de metadados por Source/Provider.
- `go test ./...` e seis cross-compilações foram skipped devido à falha anterior do vet; nenhum artefato Windows foi produzido.
- O cache Nix opcional foi removido do workflow e Go build/vet/test foram separados em passos distintos. Grupo de concorrência v2 permite que o novo workflow não fique preso ao pós-job da execução antiga. Nova execução deve validar o SHA após 0efb392.


### DOC-2027-01-01-015 — Asserções de tag com o vocabulário canônico

- Moku Setup run `53152878922` no SHA `b0fb75be7148368058ed53e2de9cb797dcd3b081`: frontend success, Rust success, Go build success, Go vet success; a suíte Go falhou em dois testes do backup por consultas que buscavam o alias `Food`.
- O módulo `tagvocab` mapeia `Food` para `Cooking` (Theme). O resolvedor produziu o nome canônico esperado; as asserções do fixture eram que estavam incorretas.
- Tsunagu commit `4f93a99f7e51e4d6aee64c37bf2f04bdbd06e25e` altera as consultas de ambas as regressões para `Cooking`, preservando a entrada do provider como `Food`.
- O run parou antes das seis cross-compilações; Windows backend/Gradle e NSIS não foram executados. Nenhum Setup válido/artifact produzido.
- Nova rodada deve resolver o branch após `4f93a99`; o manifesto agora identifica explicitamente esse ajuste de vocabulário no fixture.


### DOC-2027-01-01-016 — Reinstalação repetida com package_name anterior

- Moku Setup run `53153778883` fixou Tsunagu `b25865429169b1afae80750e6a87de1871660104`. Frontend/Rust Moku, Go build e vet passaram; `go test ./...` falhou em `TestImportPreservesUnavailableMihonEntryAndReattachesWhenSourceReturns`.
- Log: após o segundo retorno com package name `com.example.returned.again`, a MediaSource ainda tinha `extension_id=NULL`, `package_name=com.example.returned`, `legacy_source_id=999`, `extension_removed_at` preenchido.
- Causa: triggers de fallback legacy exigiam package_name vazio, mas o primeiro relink numérico grava package_name. Corrigido em migration `0047_relink_legacy_sources_after_package_change.sql`, preservando migration 0045 sem alteração. Package match continua sendo a primeira escolha; fallback Source ID continua condicionado a unicidade e guardas contra duplicidade.
- Tsunagu funcional atual: `1eb56ae6af658783da1b79688c1c25fe585d59a1`; o teste existente cobre segunda remoção/reinstalação com package distinto. O próximo Setup deve validar essa migration antes de qualquer cross-build.
- Nenhum Setup/artifact foi produzido; nenhuma instalação real, AppData, firewall, processo, database ou backup Suwayomi original foi modificado.


### DOC-2027-01-01-017 — Portabilidade de UriTest e TextLayoutTest no runner Windows

- Run Setup `53154663060`: Linux/Nix Go build, vet, testes completos e seis cross-compilações passaram; Moku frontend e Rust passaram; backend Windows passou. Gradle test falhou em dois testes de sandbox: `UriTest > builds on an existing url` e `TextLayoutTest > long text wraps and draws within the layout's height`. Outros 74 testes passaram.
- `UriTest` esperava literalmente `file:///tmp/a%20b`, dependente de POSIX. Corrigido em Tsunagu `2d06365895cb854fc3e41e661266d18a3403363a`: agora valida scheme `file` e que o path decodificado corresponda a `File.absolutePath` no host.
- `TextLayoutTest` fazia comparação exata de float entre avanço AWT e largura 900px. Agora calcula maior linha e permite até +1px de tolerância de arredondamento, mantendo verificação de wrap dentro da largura (sem ignorar teste ou mudar layout de produção).
- O workflow do Moku registra estes ajustes no manifest. Novo Setup deve resolver Tsunagu após 2d063658 e passar Gradle test/shadowJar, jlink, Tauri/NSIS e verificação do Setup isolado antes da entrega.
- Nenhum artifact válido foi criado/entregue; nenhum AppData, banco, backup ou instalação normal foi tocado.


### DOC-2027-01-01-018 — URI Windows e limites reais de desenho no sandbox

**Data:** 01/01/2027  
**Moku commit:** `6f4cac3c9f50454b026573a61642b4d6adc0b79b`  
**Tsunagu implementation HEAD:** `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`  
**Moku Desktop Validation:** run `53204318397` — success.  
**Windows Rust Validation:** run `53204317964` — success.  
**Windows Test Installer:** run `53204317968` — em execução na última verificação.

- A análise do log anterior confirmou que a alteração de teste de URI feita em `2d06365895cb854fc3e41e661266d18a3403363a` ainda falhava na linha que comparava diretamente `File.absolutePath` com `Uri.path`. No Windows, esses formatos têm separadores diferentes e o URI deve usar barras `/`.
- Tsunagu commit `1249c58c60218b6c04b3c2736589168e8a42fb50` corrige a implementação `Uri.fromFile()`: normaliza `File.separatorChar` para `/` antes de codificar o path. Commit `0542f701b8867871ba0ca40cba496e9d3d71bb1e` faz o teste comparar o sufixo do caminho absoluto normalizado e confirmar que espaços são codificados como `%20`.
- A falha de `TextLayoutTest` ocorria na comparação de `TextLayout.advance` com a largura solicitada. A asserção media avanço lógico, que pode incluir espaços finais e variar com métricas AWT do host, não os pixels de texto realmente desenhados. Tsunagu commit `f549b90240e43f0d778ba2b90b22c1067a582f60` troca a verificação pela caixa de pixels rasterizados, mantendo a exigência de que a tinta visível não ultrapasse o conteúdo. Nenhum teste foi desativado.
- Commit Tsunagu `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5` configura Gradle para imprimir detalhes completos de testes falhos no runner.
- A execução Setup `53204317968` validou Go build, vet e toda a suíte Go; na última consulta executava as seis cross-compilações. A validação frontend `53204318397` e Rust `53204317964` do Moku passou. Windows/Gradle/jlink/Tauri/NSIS e artefato ainda não estavam confirmados.
- Nenhum Setup/artifact foi produzido ou entregue até esse estado; nenhum AppData, banco real, instalação normal, firewall ou backup original foi alterado. A comparação com um `.tachibk` real e o teste integrado do usuário permanecem gates do Lote 1.


### DOC-2027-01-01-019 — Source identity in reader UI and isolated .tachibk imports

**Data:** 01/01/2027  
**Branches:** `work/windows-desktop` in Moku-Next and Tsunagu-Next only.

**Initial revisions**
- Moku: `df5bdd2d84c21c6c0c4466caf37dc8b7888ad902`.
- Tsunagu: `4c0d3c82535885e7d2a3fb46c6e71cc30efd95c5`.

**Investigation**
- Confirmed the GraphQL source converter already sends the extension's real `lang`, but Moku's `mapEntryToManga` previously discarded it and the series header preferred the raw name over the language-aware display name. Manga and novel reader chrome also omitted the active Source identity; alternate chapter-source rows had no provenance label.
- Compared the route and source-tab behavior with the old read-only fork. The main browse source filter still preserves variant identity. The migration-only `SourcePicker` continues to use legacy `preferredExtensionLang` and name-based de-duplication in ALL; that component is only used by the migration modal and belongs to Lote 6, so it was not changed early.
- Audited current vs old Mihon import/export. The current exporter preserves Source ID provenance, source-specific metadata, DateFetch, LastPageRead, bookmarks/read state, history, folders and tracker links. Current import keeps unavailable/ambiguous Source identities without fuzzy title association and preserves provider-enriched fields. The old importer discarded unavailable-source entries and did not restore the same state.
- Found a remaining import isolation gap: the importer previously wrapped 25 titles in one transaction, so one title error rolled back every other entry in that batch and stopped the import.

**Changes**
- Moku commit `868ff280d0a1b1aa5a1941d04f46eed79bcbb223`: add the source language to the client Manga model and adapter mapping; introduce `formatSourceLabel` with normalized per-Source language and a six-case test; display exact source identity on the series page, manga reader, novel reader and alternate chapter-version rows; expand the Windows Setup workflow's path filters to include these changed UI/test files.
- Tsunagu commit `388a0efdd3d26dae12c15b9ca0d21ed252be375f`: adjust the Windows AWT text-layout test to tolerate one rasterized antialias edge pixel while retaining the clipping checks. This is a test-boundary correction, not a production layout change.
- Tsunagu commit `3c2dd670e7a2f891cf3194d4a897a6491212235e`: run each Mihon title in its own transaction; a failed title is rolled back and counted/warned while subsequent entries continue. Transaction-begin/commit failures and context cancellation remain fatal. Added a database-trigger fault-injection test proving adjacent titles survive and the failed title leaves no partial media/chapter rows.

**Validation**
- Moku Desktop Validation run `53206568937` passed on exact Moku SHA `868ff280d0a1b1aa5a1941d04f46eed79bcbb223` (frontend check, tests and static build).
- Windows Rust Validation run `53206568931` was still in progress at the latest check.
- Integrated Windows Test Installer run `53206568956` started on Moku SHA `868ff280d0a1b1aa5a1941d04f46eed79bcbb223`. Its Linux job had passed Go build and vet and was still running `go test ./...` at the last observation. It was triggered before Tsunagu commit `3c2dd67`; do not assume it validates the isolated-import code. The exact Tsunagu SHA pinned by that run was not yet confirmed because job logs were not available.
- No local checkout execution, Setup artifact, jlink runtime, Tauri/NSIS package or SHA-256 manifest has been verified for these new changes.
- No real installation, AppData, database or Suwayomi backup was opened or modified.

**Open Lote 1 gates**
- A read-only preview/reconciliation step before import is still absent. The current file and stored-backup UI paths can mutate the library immediately; a preview must show all source resolution states, existing/new titles and unassociable/conflicting entries before explicit confirmation.
- The updated per-title isolation and its fault-injection test require a new exact-SHA Go test run.
- Validate source identity through browse → detail → chapter alternatives → reader → resume/progress, not only rendered labels.
- Compare against a real user-provided Suwayomi backup only in a protected test profile/copy; that comparison and manual acceptance remain pending.
- Re-run frontend/Rust/Go/Windows backend/Gradle/jlink/Tauri/NSIS and verify the isolated Setup plus SHA-256 before delivering the single Lote 1 installer.

**Status:** Lote 1 remains implementation/technical validation. No Setup or user acceptance. No AniList/MAL/MangaBaka integration or metadata-provider code was changed.


### DOC-2027-01-01-020 — Prévia read-only e confirmação antes de importar .tachibk

**Data:** 01/01/2027. **Escopo:** Lote 1. **Branches:** exclusivamente `work/windows-desktop`.

**Estado inicial e final**
- Moku inicial: `ba06dedcbf1c0171e1354892c96389414134120c`; continua como HEAD ao encerrar esta etapa.
- Tsunagu inicial: `43093e05aa4ca0caf78c45433403d5ee85326df6`; final: `bf59c4111009bf2bf71ded22ef2ba5966e1202da`.
- Repositórios FujiKrieg e upstream não receberam alterações.

**Implementação**
- Tsunagu `cd1e9efd881cb4d040a2bc829af20e924856aee6`: nova operação REST `POST /api/backups/preview`, parser .tachibk em memória e reconciliação read-only. Itens são classificados como new/existing/conflict/invalid/unassociable e Source como local/resolved/unavailable/ambiguous, sempre por Source ID exato.
- Tsunagu `7a44eeb4dad74c8b65170f66132f2d66a20c79f0`: limites de leitura/descompressão, dedupe de categorias e correção para não mutar o cache `extBySourceID` antes do commit da transação.
- Tsunagu `4b225c6b9ccf98782208e6b5e58b461a2e3a4dc3`: leitura do backup guardado por stat + leitura limitada.
- Tsunagu `e12dcbbdc518e61e7dc735449c5081e367fe986a`: import-file limitado, timestamp com nanossegundos e `O_EXCL`/modo privado para impedir overwrite de backups existentes.
- Tsunagu `b99c34d0dd54cd5aaac87bc46eb970aa505f1539`: limpeza de temporários multipart e omissão de SourceStatus ausente.
- Tsunagu `4b699b9a99950f353fc609b97070833ecbe6f624`: teste de entrada nil/invalid e categoria duplicada.
- Tsunagu `43093e05aa4ca0caf78c45433403d5ee85326df6`: duplicatas Source ID + ExternalID e entradas sem URL são puladas com warning, alinhando a mutação à prévia.
- Tsunagu `bf59c4111009bf2bf71ded22ef2ba5966e1202da`: asserções do teste passam a contar Source ambígua preservável como nova MediaSource; reimportação com proveniência duplicada valida recusa isolada + warning, preservando o lote e evitando associação arbitrária.
- Moku `29634d539211e634847171f416cc4f6b5615a86f`: estado de prévia, apresentação por item e confirmação explícita na tela Backup.
- Moku `ba06dedcbf1c0171e1354892c96389414134120c`: rótulos da prévia ligados ao catálogo i18n e bloqueio de requests concorrentes.

**Testes e CI**
- Moku Desktop Validation `53208087065`: success em `ba06ded`.
- Moku Windows Rust Validation `53208087041`: success em `ba06ded`.
- Moku integrated Setup `53208087125`: failure no job Ubuntu/Nix. Logs mostram Tsunagu checkout em `7a44eeb`, portanto não validou `bf59c41`. `go build ./...` e `go vet ./...` passaram; `go test ./...` falhou em:
  1. `TestPreviewImportReconcilesEntriesWithoutMutatingDatabase`: esperado `NewEntries=2`, real = 3 porque a Source ID ambígua também será preservada como uma nova MediaSource, sem vínculo automático;
  2. `TestGetImportedUnavailableSourceRefusesDuplicateProvenance`: esperava erro fatal para todo o arquivo, mas a política por obra devolve uma obra pulada com warning.
- Correções de teste em `bf59c41`: esperado NewEntries=3; teste renomeado e verifica uma falha isolada com warning explícito e sem nova obra. A execução antiga não passou por cross-compilações, Windows, Gradle, jlink ou NSIS. Artefatos: nenhum.
- Nenhuma execução CI remota comprovou ainda a suíte Go no HEAD `bf59c41`. Disparar nova rodada integrada após este registro e confirmar no log qual SHA foi resolvido.

**Limites e pendências**
- Prévia e confirmação implementadas, mas não testadas manualmente pelo usuário.
- Verificar equivalência de classificação preview/import em todos os casos, especialmente Sources ambíguas e já persistidas.
- Validar o reuso imediato da capa existente na ficha/prévia sem adicionar cache/preload.
- Comparar import/export com cópia descartável de backup real e verificar capítulos, status, bookmarks, página, histórico, pastas, Source ID e metadados herdados.
- Preservar integração/enriquecimento AniList/MAL/MangaBaka; nenhum desses caminhos foi alterado.
- Sem Setup, sem artefato, sem AppData/DB/backup real alterado e sem aceite manual.


### DOC-2027-01-01-021 — Segurança da prévia, escopo do handler e validação de cover reuse

**Data:** 01/01/2027. **Lote:** 1. **Branches:** somente `work/windows-desktop`.

**Commits**
- Moku `cecc3bdc59685f5247fa2d7eb2fd14ca39f54d22` — bloqueia restauração de DB, delete de backup e importação AppData enquanto preview está pendente/em execução; protege handlers e botões e evita invalidar a reconciliação antes do Confirm.
- Tsunagu `c5ee3b9ee28f69d3743fa6e417f5028bc3f4afcc` — declara `err` no escopo comum ao fluxo de leitura de backup armazenado/upload em `BackupPreviewHandler`.
- Tsunagu docs-only HEAD `f332219eaee5ce0632db0f123bd339a5884b52b1` atualiza continuidade após a correção.

**CI**
- Moku Desktop Validation `53209085365`: success em Moku `c6583a4`.
- Windows Rust Validation `53209085337`: success em Moku `c6583a4`.
- Integrated Setup `53209085452`: failure no job Linux/Nix. O log confirmou checkout exato em Tsunagu `c0dc3792f4a1a64fd1c42accafa8e8cbb4d62d29`. `go build ./...` parou com `undefined: err` em `internal/api/rest/backup.go:155-157`; vet/test/cross-compile e job Windows foram skipped. Sem artifact.
- A correção está em Tsunagu `c5ee3b9`, posterior ao run; nenhuma CI ainda a validou. Moku `cecc3bd` também é posterior aos runs Desktop/Rust listados. É obrigatória nova rodada integrada.

**Auditoria de capa**
- `SeriesDetail` procura o registro já carregado da Biblioteca na cache route por id + extension + Source identity, inicializa o estado ativo com essa mídia antes do fetch da ficha, e o header usa a thumbnail já presente.
- `seriesRouteCache.test.ts` valida identidade da chave; comparação da estrutura de `Thumbnail.svelte` com o fork antigo mostra reaproveitamento da imagem existente. Nenhum cache/preload extra foi criado.
- A auditoria é de código/teste; navegação visual em Setup continua pendente.

**Pendências**
- CI exata nos HEADs Moku `cecc3bd` + Tsunagu `f332219` (código `c5ee3b9`).
- Testar Source PT-BR/EN/ALL, reader/progress/resume, preview/cancel/confirm e bloqueio de restore/delete/AppData concorrentes.
- Comparar round-trip do backup apenas com cópia descartável.
- Sem Setup/artefato, sem mutação de instalação/AppData/DB/backup real, sem aceite.


### DOC-2027-01-02-022 — CI integrada aprovada e Setup Windows x64 extraído/verificado

**Data:** 02/01/2027 (fuso America/Sao_Paulo).  
**Escopo:** Lote 1. **Branches alteradas até aqui:** exclusivamente `work/windows-desktop` em Moku-Next e Tsunagu-Next. **Bases upstream/main/FujiKrieg:** somente leitura.

**Estado inicial e SHAs**
- Moku code SHA testado: `4e95e591a107602e042feaace5aa8b1287bcf5df`.
- Tsunagu code SHA resolvido/testado no workflow Linux e Windows: `f332219eaee5ce0632db0f123bd339a5884b52b1`.
- O log Linux confirmou `HEAD is now at f332219`; o job Windows também fez checkout do mesmo SHA. O manifesto do Setup repete o SHA validado.
- Os HEADs atuais no começo desta atualização eram Moku `4e95e591a107602e042feaace5aa8b1287bcf5df` e Tsunagu `f332219eaee5ce0632db0f123bd339a5884b52b1`.

**CI**
- Integrated Windows Test Installer run `53209540262`: conclusion success.
- Linux/Nix job `164775076893`: Go build, `go vet ./...`, `go test ./...` e cross-compilações Windows amd64/arm64, Darwin amd64/arm64 e Linux amd64/arm64, todos success.
- Windows job `164777632633`: checkout exato Moku/Tsunagu; backend Go Windows compilado; Gradle 9.3.1 `test` e `shadowJar` concluíram BUILD SUCCESSFUL; jlink gerou o runtime Java e verificou `java.exe`, `lib/modules`, módulos requeridos e inicialização; componentes foram staged; Tauri build x86_64-pc-windows-msvc e NSIS Target x64 concluíram success; manifesto e SHA-256 conferidos; upload concluído.
- Moku Desktop Validation run `53209540332`: success no SHA `4e95e59`.
- Windows Rust Validation run `53209540276`: success no SHA `4e95e59`.
- O job NSIS emitiu três warnings 6040: LangString `choowHowToInstall` ausente na tabela English. Não interrompeu o build ou verificação do Setup; registrado como warning não bloqueador, sem alteração de dependências/installer template neste lote.

**Artefato remoto e verificação local**
- Artifact ID `18430680923`; nome `Moku-Next-Test-Windows-x64-4e95e591a107602e042feaace5aa8b1287bcf5df`; ZIP 127,699,429 bytes; digest ZIP `def79ab62df9f4377367ea4550af621650d1274b7a870dce899c215bcd44fde5`.
- Conteúdo do ZIP: apenas `BUILD-MANIFEST.txt`, `Moku-Next-Test_0.17.0_x64-setup.exe.sha256` e `Moku-Next-Test_0.17.0_x64-setup.exe`.
- Setup extraído: `Moku-Next-Test_0.17.0_x64-setup.exe`, 127,961,267 bytes (~122.03 MiB).
- SHA-256 recalculado no arquivo extraído: `3e2c344e49de80f240b03f19efd8e596fc0467ded9e627a84e4bae9ee0aa5bff`; corresponde exatamente ao sidecar .sha256 e à linha SHA256 do manifesto.
- Manifesto: Moku `4e95e59`, Desktop CI `53209540332`, Rust CI `53209540276`, Tsunagu `f332219`, build/test mode Go Linux, seis cross-compilações, validação Windows/Gradle, import resilience, marker `MOKU_NEXT_TEST_BUILD: 1`.
- O config de teste usa produto/janela `Moku Next Test`, Tauri identifier `io.github.MokuProject.Moku.Next.Test`, `installMode=currentUser` e `installer-hooks-test.nsh` com macros vazios. Não encerra processos Moku/Tsunagu normais e não altera firewall. Não é um instalador de atualização da instalação normal.
- O arquivo foi baixado e extraído ao ambiente de trabalho, e o hash foi recalculado localmente. Não foi executado: teste de instalação/boot real cabe ao usuário em seu Windows.

**Status**
- Lote 1 muda de EM IMPLEMENTAÇÃO/VALIDAÇÃO TÉCNICA para **AGUARDANDO TESTE DO USUÁRIO**.
- Ainda pendentes: instalação e boot, backend/runtime, Source PT-BR/EN/ALL, ficha/capítulos/versões/leitores, progresso/retomada, preview/cancel/confirm .tachibk e round-trip com cópia descartável de backup real no perfil Moku Next Test.
- Não importar no perfil Moku normal nem abrir/alterar o backup Suwayomi original. Nenhuma instalação real, AppData normal, banco real ou backup real foi tocado nesta sessão.
- Não avançar ao Lote 2 até review e aceite explícito. Corrigir no mesmo lote e gerar novo Setup consolidado somente se o review apontar falhas.


### DOC-2027-01-02-023 — Seleção central de idiomas nas configurações de extensões (02/01/2027)

**Solicitação confirmada pelo usuário**

- O usuário deseja uma opção na aba Extensions para selecionar vários idiomas de conteúdo (por exemplo, português brasileiro e inglês) e aplicar automaticamente a seleção às configurações nativas de idioma de todas as extensões/Sources que ofereçam controles compatíveis.
- O requisito já aparecia na lista mestra como item 6 e na especificação funcional, mas havia divergência: a roadmap o associava ao Lote 1, enquanto uma clarificação anterior removeu o antigo seletor global de Source language e o handoff passou a dizer que não existiria preferência global.
- A nova clarificação separa os conceitos: o antigo seletor/fallback global não deve controlar navegação nem ocultar variantes; a nova configuração é um mecanismo de aplicação em massa de valores a controles nativos de idioma das extensões.

**Contrato funcional registrado**

- A opção fica na aba Extensions e permite selecionar vários idiomas, incluindo PT-BR e EN e outros que sejam realmente oferecidos.
- Aplicar a seleção somente a configurações nativas capazes de aceitar múltiplos valores (multi-select ou toggles independentes), em todas as extensões/Sources instaladas compatíveis; reconhecer códigos/valores conforme o schema real de cada extensão.
- Não inventar parâmetros. Controles single-select, ausentes ou incompatíveis não devem ser forçados nem sobrescritos silenciosamente; informar a limitação.
- Não alterar credenciais, opções não relacionadas a idioma, identidade da Source, progresso ou retomada. Não filtrar/ocultar variantes, não mudar Source ID e não restringir Language=ALL.
- Reaplicar/reconciliar a preferência quando extensões compatíveis forem instaladas ou atualizadas, mantendo persistência após reiniciar.

**Planejamento e estado**

- O requisito é item 6 da lista mestra, executado junto das configurações nativas por extensão/Source do item 9 no **Lote 3**. O mapeamento dos lotes foi corrigido para remover item 6 do Lote 1 e alocá-lo ao Lote 3.
- O Lote 1 não foi reaberto: permanece **AGUARDANDO TESTE DO USUÁRIO**. O Setup Windows x64 já entregue não contém essa opção.
- Esta entrada é documental; nenhum código, build, Setup, banco, AppData ou backup foi alterado nesta atualização.

**Documentos atualizados**

- docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md
- docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md
- docs/MOKU_TSUNAGU_BATCH_ROADMAP.md
- CURRENT_HANDOFF.md
- PROJECT_READINESS_MATRIX.md
- docs/PROJECT_EXECUTION_PLAN.md
- docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md
- DOCUMENTATION_INDEX.md



### DOC-2027-01-02-024 — Isolamento Tsunagu, identidade de releases e refinamentos da Home

**Data:** 02/01/2027 (America/Sao_Paulo).  
**Estado:** Lote 1.5 — CORREÇÕES NECESSÁRIAS; Lote 1 não aceito; Lote 2 bloqueado.

**Correção técnica de isolamento**
- Causa comprovada em Moku `src-tauri/src/backend.rs`: a função de resolução do data dir usava `dirs::config_dir()/Tsunagu` em Windows, ignorando o bundle identifier do produto de teste. Logs do Moku Next Test confirmaram `C:\\Users\\Yago\\AppData\\Roaming\\Tsunagu`, logo backend e perfil estavam compartilhados com a instalação normal.
- Moku commit `af193b49a4bfad332a26427f6d50cb4a1f758624`: resolver pelo `app.path().app_data_dir()`, fallback `app_config_dir()`, subpasta estável `Tsunagu`; falha de forma fechada se não resolver/criar; remove fallback global `%APPDATA%\\Tsunagu`; loga nome/identifier/versão/data_dir/config; adiciona dois testes unitários para garantir separação.
- Moku Desktop Validation run `53280665944`: success. Windows Rust Validation run `53280665943`: success.
- Windows Test Installer run `53280665954` foi desencadeado pelo trigger automático de push ainda presente no workflow naquele evento. No último check, o job Linux/Nix executava Go tests. Essa execução não tinha release ID e não é release/artefato elegível para entrega. O runtime Windows do novo caminho ainda precisa ser validado.
- Não apagar, mover, limpar ou migrar automaticamente `%APPDATA%\\Tsunagu`; não reutilizar o Setup retirado.

**Release e atualização**
- Moku commit `1af9e632bb883a551650adf8395379177a01c8af` adicionou política de versão por lote, reserva `BUILD-RELEASE.json`, About com rótulo humano e workflow manual de Setup. Workflow escaping foi corrigido em Moku commit `75ad5fee64f224d77e9bfcaedd4c87321fab9c37`.
- `L1-v1.0.0`/app `0.17.0` está WITHDRAWN e consumida por compartilhamento indevido de perfil. Próximo candidato `L1-v1.0.1`/app `0.17.1` está PLANNED; ainda não atualizar package/Tauri/Cargo nem gerar Setup até os gates L1.5.
- O identificador fixo para todos os lotes é `io.github.MokuProject.Moku.Next.Test`; productName `Moku Next Test`; installMode `currentUser`; Setup seguinte deve atualizar a mesma instalação e perfil, sem AppData por lote/build.
- Release inicial do futuro Lote 2: `L2-v1.0.0`, com versão técnica global crescente, apenas quando o Lote 2 realmente começar após aceite.
- Todo Setup deve ter versão humana e técnica, changelog, hashes Moku/Tsunagu, workflow/CI run IDs, artifact ID, manifesto e SHA-256; não gerar build por cada commit. O workflow foi passado para dispatch manual exigindo release ID e estado `ready`.

**Idioma e variantes**
- Documentação passa a separar variante publicada de extensão/Sources (ALL/EN/PT-BR), opções nativas de idioma de conteúdo dentro de uma extensão ALL e idioma individual por scan.
- O relato do usuário sobre variantes visíveis/enabled será reproduzido contra a cadeia UI → estado → adapter → backend/catalog antes de alterar o comportamento; `Extensions.svelte` inicia com `langFilter=null` e precisa ser auditado.
- Não tratar ALL como agregador/fallback universal; não inferir idioma de scan; manter mecanismo nativo Moku de variantes limitado à Source selecionada.

**Importação**
- Importador técnico pode continuar com fixtures e bancos descartáveis. A importação real do backup pessoal Suwayomi foi adiada para o início do Lote 2 depois do aceite do Lote 1. Não importar nessa fase.

**Home — demanda alocada ao Lote 7**
- Preferência de zoom 125% como cenário principal; comparar 100%/tamanhos de janela.
- Hero/área superior mais compacta para reduzir scroll e aproveitar espaços vazios, sem descaracterizar.
- Descrição da obra visível separada da ambiência.
- Recent Activity aproveitando melhor espaço livre.
- Nomes de meses do heatmap sem corte, com fonte/alinhamento/distribuição corretos.
- Preservar clique por dia, tooltip/detalhe diário, seletor/navegação mês/ano, histórico e estatísticas. Nenhuma mudança de Home foi implementada no Lote 1.5.


### DOC-2027-01-02-025 — Auditoria da seleção de idioma e Sources adicionais

**Data:** 02/01/2027. **Ciclo:** Lote 1.5.

**Evidência do catálogo Moku**
- `src/lib/components/extensions/Extensions.svelte`: `langFilter` inicial é `null`; consulta `tsunagu.extensions()` sem `lang`; o estado de UI é “All”. `availableLangs` exclui o código `LANG_ALL` das chips específicas.
- Adapter Moku `src/lib/server-adapters/tsunagu/extensions.ts` envia `lang` apenas quando existe filtro explícito.
- Tsunagu `backend/internal/db/queries/extensions.sql`: `QueryExtensions`, `ListExtensionLanguages` e `CountExtensions` tratam apenas extensões base (excluem package names que contêm `#`); o filtro `lang` opera no campo `extensions.lang` da entrada base.
- Consequência: sem filtro de catálogo, a chamada significa All/sem restrição; não corresponde a “nenhuma língua habilitada, então nada aparece”.

**Sources adicionais dentro de uma extensão**
- `ListExtensionSources` retorna a Source principal mais registros adicionais com package name `base#sourceId`.
- `UpsertExtensionLanguage` cria Sources adicionais com `enabled=false`; `ListInstalledExtensions` lista somente `installed=true AND enabled=true`.
- Moku `ExtensionSettingsPanel.svelte` identifica os packages `#`, apresenta toggle “browse language” e executa `setExtensionEnabled`/refresh.
- Tsunagu test `backend/internal/sync/extension_languages_test.go::TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` confirma que, antes de habilitar uma língua adicional, somente a Source principal está disponível para navegação; depois do toggle, a Source adicional passa a ser listada. A desativação oculta navegação nova; títulos já salvos devem permanecer válidos conforme contrato do backend.

**Quatro camadas não intercambiáveis**
1. Campo `lang` da extensão no catálogo (filtro de catálogo; null = All no fluxo atual).
2. Sources adicionais descobertas dentro da extensão (`package#sourceId`, começam disabled e têm toggle individual de browse).
3. Opções nativas de idioma de conteúdo configuradas na própria Source (ex. ALL configurada para PT-BR/EN).
4. Idioma individual de cada scan, somente se extensão/backend o fornecer; não existe no tipo Chapter/CHAPTER_FIELDS atual.

**Interpretação ainda não resolvida:** o relato do usuário de que “sem escolher idioma, as extensões não aparecem/carregam” não corresponde ao filtro de catálogo que começa em null/All. Pode se referir às Sources adicionais e seus toggles. Antes de alterar, reproduzir a tela e a ação exatas para determinar o mecanismo pretendido. Nenhuma alteração de código de idioma foi feita nesta investigação.

### DOC-2027-01-02-026 — Confirmação textual do controle de idiomas e correção de roadmap

**Data:** 02/01/2027. **Ciclo:** Lote 1.5.

- O locale inglês `src/lib/i18n/locales/en.json` define `extensions.sourceSettings.languagesHint` como “Switch on the languages you want to browse. Titles you already have work either way.” e `browseLanguage` como “Browse {{name}}”.
- Isso confirma que a UI dos filhos `package#sourceId` pretende habilitar/desabilitar navegação por idioma e informa que títulos já salvos permanecem utilizáveis. Não prova, sozinho, que essa é a tela mencionada no relato “sem selecionar idioma, extensões não aparecem/carregam”.
- Mantida a pendência de reproduzir a tela/controle exato antes de corrigir o comportamento. Sem alterações de código de idioma.
- Corrigida duplicação do heading de catálogo na especificação (§2.6 único).
- Roadmap §10 e estado inicial atualizados; removida instrução obsoleta de aguardar review do Setup `L1-v1.0.0`.
- Workflow run antigo `53280665954`: Linux/Nix validou com success; build Windows ainda em andamento e sem artifacts na última checagem. Por ter sido disparado automaticamente sem release ID, não pode ser distribuído. O workflow de release atual é manual e verifica status `ready`.

### DOC-2027-01-02-027 — Primary variant obedecendo o filtro de idioma (02/01/2027)

**Causa comprovada**
- `Extensions.svelte` mantinha um grupo se qualquer variante correspondia ao filtro.
- `groupExtensions()` escolhia `primary` apenas por `preferredExtensionLang` legado e fallback ALL/EN/primeira variante, sem receber o filtro atual.
- `ExtensionCard.svelte` usa `primary.packageName` para abrir Biblioteca, Configurações e executar instalar/remover. Um grupo visível em PT-BR podia operar sobre o package ALL/EN; não era apenas um rótulo errado.

**Correção**
- Moku commit `a1acfe06fdedbddf6e16eeab324603204ea139ca`.
- Novo helper `src/lib/core/extensionVariant.ts::choosePrimaryExtensionVariant()`; `groupExtensions()` recebe `selectedLang`; `Extensions.svelte` passa `langFilter` e compara variantes com `sameLang()`.
- Filtro explícito tem prioridade. Preferência antiga só é usada em All. All sem preferência preserva ALL, depois EN e fallback nativo.
- Testes em `src/lib/core/extensionVariant.test.ts`: PT-BR com preferência ALL, EN com preferência PT-BR, All com preferência, All sem preferência e aliases `pt_BR`/`pt-BR`.
- Desktop Validation `53283148561` e Windows Rust Validation `53283148585` foram iniciados no SHA exato; ainda não haviam concluído na hora do registro.

**Escopo preservado**
- Não altera Sources adicionais `package#sourceId`, opções nativas de idioma, expansor/variantes de capítulo ou leitor.
- Não altera dados pessoais nem importa o backup Suwayomi.


### DOC-2027-01-02-028 — Fechamento CI e classificação do Setup automático (02/01/2027)

- Moku Desktop Validation run `53283148561`: success no commit de código `a1acfe06fdedbddf6e16eeab324603204ea139ca`.
- Moku Windows Rust Validation run `53283148585`: success no mesmo commit.
- Setup workflow antigo `53280665954`: ambos jobs concluíram success (Linux/Nix backend + Windows installer), artifact `18458753842` produzido. Artifact: `Moku-Next-Test-Windows-x64-af193b49a4bfad332a26427f6d50cb4a1f758624`, SHA-256 ZIP `1a12b3531616df72f990825683e9649e1a5b22bebd6cf8bb113bb99bad8f4884`.
- Esse artifact foi disparado pelo antigo evento push, não contém release ID/manifesto de release, e foi construído em versão técnica `0.17.0` já consumida pela release retirada `L1-v1.0.0`. Classificação: `built-non-release-non-distributable`. Não entregar, não solicitar teste e não reutilizar versão.
- Release reservada `L1-v1.0.1`/app `0.17.1` permanece PLANNED; workflow atual de Setup é manual e exige estado `ready` + release ID.
- Isso fecha os gates de CI do fix de seleção primária, mas não fecha o Lote 1.5: continua pendente validar em runtime Windows o caminho real do Tsunagu e concluir a reprodução/validação do fluxo ALL/EN/PT-BR, Source e capa.


## DOC-2027-01-02-029 — Identidade de grupos de extensões e filtro exato (02/01/2027)

**Classificação:** correção de regressão de identidade no escopo de revalidação do Lote 1.5; a expansão de coexistência/gerenciamento entre repositórios continua no Lote 3.

- Comparação com o fork antigo aprovado: `FujiKrieg/Moku/src/lib/components/extensions/lib/extensionGrouping.ts` agrupava por `repositoryId + contentType + baseName`. Na nova base, `groupExtensions()` agrupava apenas por `contentType + baseName`, permitindo que extensões homônimas de repositórios diferentes compartilhassem o mesmo cartão. O cartão opera sobre o package da variante primária; portanto, não era apenas um problema visual.
- A implementação antiga também restringia a lista de variantes entregue ao cartão ao idioma filtrado. A nova implementação corrigia o package primário (DOC-027), mas ainda mantinha variantes EN/ALL no cartão PT-BR expandido.
- Correção Moku: novo helper puro `src/lib/core/extensionGrouping.ts` usa chave composta serializada de repositório, tipo e nome-base; um filtro concreto restringe os membros do grupo antes de ele chegar ao cartão. A visão sem filtro mantém as variantes da mesma extensão/repositório.
- `Extensions.svelte` passa a usar a chave completa em lista keyed e estado de expansão; `ExtensionCard.svelte` usa essa chave para alternar expansão. `extensionHelpers.ts` mantém exports compatíveis.
- Testes novos em `src/lib/core/extensionGrouping.test.ts`: (1) mesmo nome em repositórios distintos nunca compartilha grupo; (2) filtro PT-BR remove irmãos EN/ALL; (3) visão irrestrita preserva as variantes do mesmo repositório. O alias `pt_BR` é validado contra o filtro `pt-BR`.
- Moku código: commit inicial `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288`; CI Desktop run `53288200645` falhou no passo de diagnóstico por cinco propriedades duplicadas no fixture de teste (não em código de produção). O fixture foi corrigido por commit `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`; nova validação no SHA atual ainda pendente no momento deste registro.
- Tsunagu permaneceu sem alterações no SHA `42247c388b6f1007a274da41b9c86417cf6cf86d`. Nenhum dado, perfil, migration, backup ou integração de provedores de metadados foi tocado. AniList/MAL/MangaBaka permanecem intactos.
- Limitações/gates ainda abertos: runtime Windows deve confirmar o perfil Tsunagu isolado fora de `%APPDATA%\\Tsunagu`; o relato “sem selecionar idioma as extensões não aparecem” precisa ser reproduzido no controle/tela exatos; capa imediata e regressão completa do importador seguem a matriz de aceite. Não criar Setup enquanto esses gates não fecharem.


## DOC-2027-01-02-030 — Fechamento de CI e auditorias de cache/importação (02/01/2027)

### CI Moku — SHA exato
- Moku Desktop Validation run `53288414256`: **success** no SHA `7cccd9df1b1691e3eacfe35670cb86a7a55da1f4`. Passaram `pnpm check` (diagnósticos Svelte/TypeScript), validação de traduções, suite `pnpm test` e build estático de produção.
- Windows Rust Validation run `53288414224`: **success** no mesmo SHA. O job Windows Tauri library tests concluiu com sucesso.
- O SHA inclui o código `9e1b7fbaa8db6fbd6fc38f2ecbd3352620275288` e a correção de fixture `3b46b7be8b8cb873463d6f1cd94ca8b929ae12bc`. A falha intermediária de Desktop run `53288200645` foi corrigida; o fixture agora separa campos obrigatórios antes de espalhar propriedades opcionais.
- Estes workflows validam o código de frontend/Tauri. Eles não representam o runtime Windows do diretório real do backend Tsunagu nem o aceite manual do Lote 1.

### Reuso imediato da capa — auditoria de código/testes
- `findCachedMangaForSeriesRoute()` em `src/lib/core/seriesRouteCache.ts` só reutiliza a linha com o mesmo media ID; em rota com Source também exige igualdade exata de `extensionId` e `sourceEntryId`. Quatro testes em `seriesRouteCache.test.ts` cobrem correspondência exata, recusa de variante diferente, recusa de inferência por título/extension e rota sem Source por ID exato.
- `SeriesDetail.svelte` coloca a linha cacheada em `seriesState.activeManga`; `SeriesHeader.svelte` usa o thumbnail ativo como fallback até `manga` detalhado chegar. `Thumbnail.svelte` conserva carregamento de imagem cacheada, sem mecanismo novo de preload/cache. O caminho de código é coerente com o comportamento aprovado; a verificação final ainda é visual/manual no Windows, com dados de teste.
- Comparação antiga: o fork aprovado colocava o snapshot da Biblioteca também em `manga`; a nova base conserva o skeleton de metadados/loading e alimenta a capa via `activeManga`. Não alterar sem evidência de falha observada; manter o gate runtime/manual aberto.

### Importação .tachibk — auditoria estática, sem dados pessoais
- Tsunagu `import.go` atual agrupa extensões por Source ID em slices, preserva a origem indisponível via `legacy_source_id`, não escolhe entre matches ambíguos, evita duplicatas por `Source ID + URL`, faz lotes transacionais de 25 obras e guarda Source descriptions separadas da descrição compartilhada enriquecida.
- O código restaura capítulos/Source ID, DateFetch, bookmarks, conclusão, LastPageRead com conversão Mihon 0-based → Moku 1-based, histórico/duração, categorias, data de adição e tracking quando há conta disponível. A suite atual contém 12 testes de importação/preview, incluindo preview sem mutação, source ausente/ambígua, relink seguro, extensão conhecida mas não instalada e variantes multilíngues.
- `TestImportLocalEntryPreservesProviderEnrichment` verifica que a descrição/provider author e tag enriquecidas permanecem, enquanto a descrição e gênero do backup ficam associados à Source. Nenhum código ou configuração de AniList, MAL, MangaBaka ou demais provedores foi alterado. A análise desta sessão foi leitura de código/testes; não afirma uma execução nova do Go suite no SHA Tsunagu atual.
- Tsunagu HEAD continua `42247c388b6f1007a274da41b9c86417cf6cf86d`; nenhum workflow Actions aparece para esse branch/SHA na consulta atual. Não houve mudança no backend nesta rodada.

### Estado e próxima ação
- Lote 1.5 permanece ativo; Lote 1 não aceito e Lote 2 bloqueado. `L1-v1.0.1`/app `0.17.1` continua PLANNED; nenhum Setup foi produzido ou distribuído.
- Pendências que ainda exigem Windows real/teste manual: confirmar que o backend resolve e grava apenas no diretório app-specific do Moku Next Test e nunca em `%APPDATA%\\Tsunagu`; reproduzir a reclamação “sem selecionar idioma as extensões não aparecem” na tela/controle exatos; testar a ficha/capa a partir de uma entrada da Biblioteca com a mesma identidade; executar fixtures .tachibk em DB temporário e completar a matriz de aceite do Lote 1.
- Nenhuma instalação, AppData, banco real ou backup pessoal foi aberta, alterada ou apagada. Não iniciar Lote 2 nem criar Setup até fechar os gates e receber o aceite explícito.


## DOC-2027-01-02-031 — Reexecução da CI no HEAD documental (02/01/2027)

- Após o registro DOC-030, Moku Desktop Validation `53288750186` e Windows Rust Validation `53288750221` também concluíram **success** no HEAD `fa476e9d7d50bc0545e15e0de34815e0c2783c16`.
- A validação frontend passou diagnósticos, traduções, testes unitários e build estático; a validação Rust passou os testes da biblioteca Tauri no Windows.
- O HEAD `fa476e9` acrescentou somente documentação ao tree funcional testado em `7cccd9d`; os commits documentais seguintes `ea4e4fb4ceb7b99691c7839419c4d72f0c33936b` e `e3395a4bb0d84e2713950d74066af73d8770a4c2` também alteraram somente handoff/roadmap. Não houve alteração de código executável após os testes verdes.
- O estado do release permanece PLANNED e Lote 1.5 aberto pelos gates de runtime Windows e reprodução funcional/manual; nenhum Setup foi criado.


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


## DOC-2027-01-02-033 — Fechamento da correção Source-exata e validação cruzada (02/01/2027)

- Fixture Tsunagu fortalecido no commit `7fa4ab884e339a93de466ef2245fcf4f21e01854`: a Source alternativa `src.b` é explicitamente PT-BR enquanto a Source do capítulo selecionado é EN; o teste força `titles.Try` genérico a lembrar B e então prova que `Serving.Own` ainda devolve A. Isso reproduz a condição de mistura de idioma que a query nova permitia.
- Tsunagu continuity foi atualizado em `099a273344e4d2dd8c5bb333dd8b35abd372571a`. HEAD atual de código antes do documento: `7fa4ab884e339a93de466ef2245fcf4f21e01854`; HEAD documental após o registro: `099a273344e4d2dd8c5bb333dd8b35abd372571a`.
- Não há workflow run nem commit status exposto para o SHA Tsunagu `7fa4ab8`; a suíte Go/CI não foi executada nesta sessão e o clone local foi bloqueado por falha de resolução DNS de github.com. O teste foi adicionado, mas permanece **não executado**.
- Moku Desktop Validation `53289833389` e Windows Rust Validation `53289833385` concluíram **success** no HEAD `6fb50927f9250c3cd692a2ffa2b446c67569af12`.
- Escopo exato da correção Tsunagu: Graph `Chapter.Pages`, REST páginas/imagens, prefetch e texto de novels agora resolvem o Source associado ao capítulo. Dados baixados locais permanecem prioritários. `titles.Try` genérico e a rota de vídeo não foram alterados; não declarar fallback multimídia inteiro resolvido.
- Nenhum Setup, release, migration, acesso a instalação/AppData, alteração de banco real ou operação em backup pessoal ocorreu. O Lote 1.5 continua ativo e Lote 1 ainda precisa de gates manuais/runtime e aceite.


## DOC-2027-01-02-034 — Pipeline de Setup e isolamento de perfil (02/01/2027)

- Auditoria de `.github/workflows/windows-test-build.yml`: antes de compilar, `validate-release` exige `BUILD-RELEASE.json.status == ready`, release ID pedido exato, versão igual em `package.json`, `tauri.conf.json`, `Cargo.toml` e `Cargo.lock`, identidade fixa `Moku Next Test` / `io.github.MokuProject.Moku.Next.Test` e NSIS `currentUser`. O estado atual está `planned`, e os arquivos de versão ainda estão em `0.17.0` enquanto o próximo release reservado pede `0.17.1`; não fazer bump nem marcar ready antes dos gates.
- O job `validate-tsunagu` resolve com `git ls-remote` o HEAD exato de `mYagoSec/Tsunagu-Next:work/windows-desktop`, baixa esse SHA, executa Go build/vet/test e seis cross-compilações. O job Windows posterior faz checkout do mesmo SHA e o manifesto registra SHA e execução. Portanto o Setup integrado futuro não depende do pin upstream em `flake.lock`; esse flake ainda aponta para `moku-project/Tsunagu` para o dev shell genérico, mas o pipeline de Setup usa explicitamente o fork Next.
- O build usa `src-tauri/tauri.windows.test.conf.json`, com productName e identifier Test, e valida que a instalação permanece current-user. `backend.rs` resolve `app_data_dir()` do identifier do app (fallback para `app_config_dir()`), acrescenta `Tsunagu` e não usa o antigo fallback global `dirs::config_dir()/Tsunagu`. O log do backend inclui nome, identifier, versão e caminho efetivo; o comando `backend_data_dir` expõe o caminho para diagnóstico.
- Isso é evidência estática da configuração e do gate do instalador, não prova runtime Windows. Ainda é obrigatório instalar/testar em ambiente de teste e conferir o caminho real no log antes do aceite; nenhum diretório de AppData foi acessado nesta sessão.
- Moku Desktop Validation `53290151615` passou no HEAD `1a13fe2356af96e61c82aed4b54a4601c305e636`; Windows Rust Validation `53290151645` estava em execução no momento inicial do registro. Acompanhamento deve atualizar o estado final antes de declarar a CI completa.
- Tsunagu código `7fa4ab884e339a93de466ef2245fcf4f21e01854`; continuidade `099a273344e4d2dd8c5bb333dd8b35abd372571a`. Nenhum run/status independente foi exposto para o SHA Tsunagu; o teste de fallback cruzado EN/PT-BR continua não executado até a validação do pipeline integrado.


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


## DOC-2027-01-02-038 — preservar LastPageRead de capítulos concluídos (02/01/2027)

- Correção no Tsunagu-Next, branch `work/windows-desktop`, commit `41c315e6d9789fe5e911754c1e7a99f0eafd0292` (pai `0160c7cbbfb08f74e044182415ed58e7b41c0aad`).
- Antes, a importação .tachibk só restaurava `LastPageRead` quando `Read=false`; para capítulos concluídos, mantinha o estado lido, mas descartava a página física. A exportação também omitia a página salva quando `Read=true`.
- Agora o import restaura separadamente `Read/Completed` e `LastPageRead`; a conversão permanece Mihon 0-based para Moku 1-based. O export grava a página persistida independentemente de `Read`.
- O fixture `TestARestoredBackupExportsTheSameReadingState` agora inclui um capítulo concluído com `LastPageRead=8`, exigindo round-trip sem perda. Não houve alteração de schema/migration e nenhum banco ou backup real foi usado.
- Validação integrada: rerun do job `165056128579` na execução Moku `53297662062`, tentativa 2, criou job `165068054123`. Checkout e verificação de SHA foram concluídos; Go build/vet/test/cross-compile ainda estava **in progress** e Gradle Sandbox pendente na última consulta. O commit funcional Tsunagu desta correção é `41c315e6d9789fe5e911754c1e7a99f0eafd0292`; depois, o registro de continuidade gerou o HEAD documental `621a95c68da4c5ed5e41c60dd393558024233715`, sem mudanças de código. Falta confirmar nos logs que o job pinou o commit funcional 41c315e e o resultado final.
- Release `L1-v1.0.1` / app `0.17.1` permanece **planned**. A correção não fecha gates manuais nem autoriza Setup ou aceite.

## DOC-2027-01-02-039 — Preservação de entradas órfãs e reconciliação de duplicatas Suwayomi (02/01/2027)

### Objetivo e decisão

O usuário reiterou que nenhuma obra do backup Suwayomi/Tachiyomi pode desaparecer, em especial obras já lidas ou terminadas. A retomada exata do capítulo é desejável, mas opcional quando não houver identidade/URL confiável. A prioridade é conservar cada obra e o seu estado verificável, sem associação aproximada por título.

### Estado inicial e comparação com a implementação aprovada

- Moku-Next branch `work/windows-desktop`: HEAD `5428e2e37f2cba10fd9fb67841adf25eac30e025`.
- Tsunagu-Next branch `work/windows-desktop`: HEAD inicial `621a95c68da4c5ed5e41c60dd393558024233715`.
- Fork antigo FujiKrieg/Tsunagu foi consultado somente para leitura; nenhum arquivo, branch ou workflow antigo foi alterado.
- O importador ativo já tinha transações por obra, associação por identidade exata, Source indisponível, capítulos, bookmarks, progresso, página, histórico e DateFetch. A comparação mostrou que o importador antigo descartava URLs locais inválidas, não restaurava LastPageRead/DateFetch e limpava gêneros globais da obra; a implementação ativa é superior nesses pontos e foi mantida. A correção de duplicatas completa esse comportamento sem copiar regressões do fork antigo.

### Alterações no Tsunagu-Next

Commits sequenciais em `work/windows-desktop`:
- `8dcf71c526d8c95bc349846becc3111ca7298e8b` — implementação inicial de preservação sem URL, IDs internos para capítulos sem URL, export round-trip e migration 0048.
- `6015446df09c0508b2dc7bb595a1e4577e12205e` — correção de prévia/import local inválido.
- `f3f9c162a2f7643cb841035f39836502bcb59500` — conversão nullable do status.
- `39927a2b1b0e05ae028986f23eb6d6b3994e1b0b` e `5dd78a133479f92e1f401bfe1488ed51826bd749` — separar estado do registro de Source não associável e corrigir os totais da prévia.
- `b457346f8927f44e8c0e0099ffa4fa2f69642da0` — mesclar metadados incompletos sem apagar dados mais ricos e manter a maior página salva entre linhas duplicadas.
- `cf5d4766ea255a11d94f38aeb03d5a65808a7f51` — não rebaixar progresso concluído quando duplicata posterior indica estado parcial.
- `1d3e6f4361eda8ef662f90b6e28cf00e980cd3c0` — mesma proteção para metadados de Sources locais; export não emite histórico sem URL de capítulo confiável.

Arquivos funcionais:
- `backend/internal/backup/import.go`: entradas sem URL externa ou com URL Local inválida passam a ser preservadas como registros de Biblioteca, com `extension_id=NULL`, `package_name=""` e o ID numérico legado retido. Não se atribui extensão por número ou título. IDs de sincronização determinísticos mantêm entradas órfãs distintas; a reimportação do mesmo backup permanece idempotente.
- Duplicatas com par exato `Source ID + URL` são reconciliadas na mesma obra, em vez de a segunda linha ser descartada. Pastas, capítulos, progresso concluído, bookmarks, gêneros e metadados disponíveis são unidos. Campos vazios de uma linha posterior não substituem título/descrição/capa/autor/artista/status existentes. Para o mesmo capítulo, conclusão é monotônica e a maior página salva prevalece entre duplicatas do mesmo backup.
- Capítulos sem URL recebem identificador interno reservado, distinto por entrada/capítulo; o identificador sintético nunca é exportado como URL. O backup exportado mantém URL vazia. Histórico que não pode ser ligado por URL não é exportado como se tivesse identidade confiável.
- O helper mantém a descrição compartilhada de metadados de provedor fora da escrita do backup; as rotas existentes `titles.Resolve` e o merge de gêneros por Source continuam ativos. Nenhum código de integração AniList/MyAnimeList/MangaBaka foi removido, desativado ou refatorado.
- `backend/internal/backup/preview.go`: a linha mostra `novo/existente` como estado do registro e `Source não associável` como condição distinta. Isso não transforma a obra preservável em item inválido nem bloqueia a importação.
- `backend/internal/backup/export.go`: IDs legados incluindo o reservado 0 são preservados quando a Source atual não existe; IDs sintéticos de capítulo são convertidos de volta para URL vazia.
- Migration `0048_keep_unaddressable_mihon_entries_unlinked.sql`: os quatro gatilhos de reassociação automática exigem `external_id != ''`; Source ID numérico sozinho não pode associar obra sem URL.
- `backend/internal/backup/identity.go`: identidade determinística local para entradas/capítulos não endereçáveis.
- `backend/internal/backup/importdb_test.go`: acrescentados testes de reconciliação de duplicatas com capítulos/pastas/estado concluído e metadados esparsos; preservação/idempotência de entradas sem URL; exportação round-trip e proteção contra relink por Source ID isolado. O teste de duplicata verifica página 1-based 16, progresso 1, descrição/título preservados e dois capítulos concluídos.

### Validação e limites

- O Tsunagu SHA anterior `41c315e6d9789fe5e911754c1e7a99f0eafd0292` foi validado pelo job integrado Moku run `53297662062`, job `165068054123`, que terminou `success` (Go build/vet/test, seis cross-compilações e Gradle Sandbox). Isso valida apenas aquele SHA anterior, não os commits deste registro.
- Para o código novo, foi reexecutado o job integrado Moku `53297662062`; job da tentativa atual `165081898258` estava `in_progress` na última consulta. A execução precisa comprovar o SHA exato pinado e terminar com `success` antes de considerar a validação técnica concluída.
- Não houve compilação/teste local nesta sessão; não declarar os testes novos aprovados até resultado efetivo da CI.
- Migration 0048 foi criada, mas não executada em banco. Nenhum backup pessoal, banco real, AppData, instalação, repositório de extensões, arquivo do usuário ou Setup foi alterado/usado.
- Sem URL de obra/capítulo não há identidade remota segura para abrir a Source nem para reconstituir histórico exato. O catálogo, metadados disponíveis, capítulos e estado lido/bookmark/página permanecem preservados como item não associável; não fabricar uma URL nem associação. A retomada de leitura desse item permanece uma limitação aceita nesta fase.

### Estado do lote e próximo passo

Lote 1.5 continua ativo; Lote 1 não foi aceito e Lote 2 continua bloqueado. Nenhum Setup foi gerado. Próximo passo: confirmar nos logs a pinagem e o resultado CI do Tsunagu HEAD `1d3e6f4361eda8ef662f90b6e28cf00e980cd3c0`; corrigir quaisquer falhas no mesmo lote; depois executar round-trip com fixture .tachibk descartável e gates manuais Windows. Só após a validação consolidada e os gates já definidos poderá ser considerada a entrega `L1-v1.0.1` / app `0.17.1`.


## DOC-2027-01-02-040 — Chaves estáveis, prévia de preservação e CI pendente (02/01/2027)

### Escopo e decisão

Continuação do DOC-039 dentro do Lote 1.5. Nenhuma obra do backup pode ser descartada por falta de URL/Source; status de leitura/conclusão deve permanecer. Retomada exata é opcional quando o capítulo não possui uma identidade externa confiável. Nunca associar por título aproximado.

### Estado exato antes desta revisão

- Moku-Next `work/windows-desktop` code HEAD: `5428e2e37f2cba10fd9fb67841adf25eac30e025`; neste ciclo só documentação canônica Moku foi atualizada, sem alteração funcional no Moku.
- Tsunagu-Next `work/windows-desktop` code HEAD atual: `d80bb60ccfe2229867c0ab8b721cbe53be4d689e`.
- Moku docs commit anterior: `c284f4397e74e2b16032722836879c19aa1d5eaf`.
- Tsunagu docs espelho anterior: `67e5ed54b40c17bfb73c8f0069095795143b8e6d`.
- Os repositórios FujiKrieg antigos foram somente leitura. Nenhum branch `main`, upstream, instalação, AppData, banco ou backup pessoal foi modificado.

### Alterações de backend após DOC-039

Commits adicionais no Tsunagu, sempre em `work/windows-desktop`:
- `46217199728f4fe7f63ca775a0b845842d694980` — torna as chaves locais de entradas/capítulos sem URL independentes de progresso, leitura, bookmark, fetch, categorias e outras propriedades mutáveis. A identidade local usa posição da obra/capítulo e campos estáveis (Source numérico legado, título, autor/artista; nome/número do capítulo). Isso evita que progresso atualizado reimporte como outra obra/capítulo. Sem URL, mudanças de posição/título/autor/artista ainda podem exigir um novo item: a implementação prefere uma possível duplicata visível a uma associação falsa.
- `d80bb60ccfe2229867c0ab8b721cbe53be4d689e` — a prévia volta a contabilizar uma obra cujo Source não é associável em `unassociableEntries`, sem mudar o status individual da obra (`new`/`existing`) nem somá-la como inválida. A UI Moku já apresenta `invalidEntries + unassociableEntries` e mantém a linha individual, portanto o contador agregado volta a refletir corretamente as entradas sem Source vinculável. Testes foram atualizados para o total 2 em fixtures com duas entradas órfãs.
- A proteção anterior de duplicatas exatas continua ativa: une capítulos/pastas/gêneros/progresso e não permite que uma linha esparsa posterior apague metadados melhores, conclusão anterior ou a página mais avançada.
- A migration `0048_keep_unaddressable_mihon_entries_unlinked.sql` continua limitando os quatro gatilhos de reassociação a registros com URL externa não vazia.
- Export não expõe as URIs internas sintéticas como URLs de Source/capítulo; histórico sem URL confiável não é exportado como se tivesse vínculo válido.
- AniList/MAL/MangaBaka e demais enriquecimentos herdados ficaram intocados.

### Testes adicionados/ajustados

- `TestImportDBMergesDuplicateIdentityAndPreservesUnaddressableEntry`: duas linhas do mesmo Source ID + URL devem unir duas pastas/capítulos, metadados e estado lido; uma linha posterior esparsa não pode apagar título/descrição, conclusão/progresso 1 ou página salva 16.
- `TestImportExportPreservesUnaddressableSourceAndChapterURLs`: mantém Source ID legado, URL vazia, capítulo concluído, página e bookmark no round-trip; prévia reconhece itens existentes e os conta como não associáveis.
- `TestPreviewImportReconcilesEntriesWithoutMutatingDatabase`: itens com Source indisponível, ID ambíguo e URL Local inválida continuam diferenciados; entradas preservadas sem URL aumentam a contagem de não associáveis, mas mantêm status individual novo/existente. Prévia não muta o banco.
- Reimportação com progresso alterado em entrada sem URL deve manter o mesmo item e capítulo (sem duplicar), atualizar a página e não rebaixar uma conclusão já registrada.

### Validação CI e limitação atual

- Tsunagu SHA `41c315e6d9789fe5e911754c1e7a99f0eafd0292` continua tendo validação anterior aprovada: Moku run `53297662062`, job anterior `165068054123`, com Go build/vet/test, seis cross-compilações e Gradle Sandbox.
- A tentativa posterior desse mesmo run, attempt 3/job `165081898258`, iniciou em `2027-01-02T13:46:30Z`. Pin/checkout/verificação de SHA concluíram, porém **Go build/vet/test/cross-compilation terminou em failure** e Gradle foi skipped. O job ficou em `in_progress` nas etapas pós-execução de Nix/cache; tentativa de rerun foi recusada porque o workflow ainda estava running. Download do log retornou `404 BlobNotFound`, portanto não foi possível inspecionar a mensagem específica nem extrair o SHA pinado. Essa execução necessariamente precede o Tsunagu HEAD final `d80bb60` e **não valida** esse SHA.
- A execução local foi tentada via `git clone --single-branch --branch work/windows-desktop` de Tsunagu-Next, mas o container não resolveu `github.com` (DNS), logo não houve build/test local. Não declarar aprovação do novo código.
- O SHA final `d80bb60` ainda precisa de validação Go build/vet/test, seis cross-compilações e Gradle Sandbox no SHA exato. Corrigir falhas no mesmo Lote 1.5.
- Nenhuma migration executada em banco real; nenhum fixture derivado do backup pessoal foi utilizado.

### Estado e próximo passo

Lote 1.5 continua ativo; Lote 1 não aceito; Lote 2 bloqueado; nenhum Setup foi gerado. Próximo passo obrigatório: liberar/concluir a tentativa CI em andamento e executar CI para o Tsunagu exato `d80bb60ccfe2229867c0ab8b721cbe53be4d689e`; identificar a falha anterior nos logs quando disponíveis; corrigir no mesmo lote. Depois disso, rodar round-trip com fixture .tachibk descartável, confirmar catálogo total e estados (read/completed/bookmarks/pages/folders/metadata), reexportar/reimportar e executar os gates manuais de Windows. Só após validação consolidada e review/aceite poderá ser considerado o Setup `L1-v1.0.1` / app `0.17.1`.


## DOC-2027-01-02-041 — Isolamento de Source IDs ambíguos (02/01/2027)

### Decisão de segurança

Um ID numérico Mihon não é identidade suficiente quando corresponde a mais de uma extensão/origem. Isto é especialmente importante para fontes/idiomas distintos. Nesses casos, preservar cada linha separadamente e sem Source vinculada é preferível a mesclar ou associar à extensão errada. A retomada por capítulo pode ficar indisponível enquanto não existir identidade externa segura; nenhuma obra ou conclusão deve desaparecer.

### Estado e commits

- Tsunagu-Next, branch `work/windows-desktop`, código atual: `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`.
- Moku-Next, branch `work/windows-desktop`, HEAD de documentação/workflow atual: `1cd01f9494c09f0d87e500b3b94d777bbaf05baf`; código funcional Moku continua no SHA previamente aprovado `5428e2e37f2cba10fd9fb67841adf25eac30e025` (nenhuma lógica funcional Moku alterada nesta rodada).
- A execução integrada mais recente consultada: run `53308846704`, status `in_progress`, conclusão `pendente`, attempt `1`. Job(s): 165091192992:in_progress/pending. SHA Tsunagu pinado nos logs: `ainda não recuperado`. A validação só conta para o código atual se o SHA pinado for exatamente `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d` e Go/cross-compile/Gradle concluírem com sucesso.

### Mudanças no Tsunagu

- `lookups.ambiguousSourceIDs` marca IDs com mais de uma extensão instalada e IDs descritos por nomes conflitantes no cabeçalho Sources do backup.
- A deduplicação `Source ID + URL` é desativada para esses IDs. As entradas são importadas em registros individuais com proveniência local `mihon-ambiguous-source:`, URL original e Source ID legado conservados, mas `extension_id=NULL` e `package_name=""`. Não se usa título ou semelhança textual para escolher a origem.
- A chave de proveniência é estável para progresso/metadados mutáveis e inclui a ocorrência da entrada no backup. Na reimportação, o marcador persistido é consultado antes de resolver a Source; o registro continua sem vínculo mesmo depois da remoção de uma das extensões que causou a colisão.
- Nova migration `0049_keep_ambiguous_mihon_source_ids_unlinked.sql` substitui os quatro gatilhos de reassociação numérica e impede que registros marcados como ambíguos sejam religados automaticamente, mesmo que o ID passe a ser único.
- `preview.go` separa `SourceStatus=ambiguous`, mantém o estado individual `new/existing` e conta cada entrada como não associável. O motivo explica que várias identidades de extensão compartilham o Source ID.
- Testes existentes foram atualizados para exigir que a remoção de uma extensão não religue uma entrada antes ambígua. Novo teste `TestImportKeepsAmbiguousSourceEntriesSeparateAndUnlinked` usa duas extensões com mesmo ID e duas obras com a mesma URL: espera duas obras, dois capítulos, dois progressos concluídos, duas Sources não vinculadas, preview com dois itens ambíguos, nenhuma mesclagem e nenhuma reassociação após remover uma extensão e reimportar.

### Preservação já coberta neste lote

- Obras sem URL e URLs locais inválidas continuam na Biblioteca sem associação inventada.
- Duplicatas com identidade realmente exata são reconciliadas, unindo pastas, capítulos, gêneros, bookmarks e progresso. Linhas esparsas posteriores não removem dados melhores, conclusão já registrada ou página mais avançada.
- IDs internos de capítulos sem URL nunca são exportados como URLs externas; estado conhecido é preservado mesmo sem retomada remota exata.
- Enriquecimento AniList/MyAnimeList/MangaBaka e `titles.Resolve` permanecem intocados.

### Validação e limites

- A tentativa anterior (run `53297662062`, attempt 3/job `165081898258`) falhou no teste de pastas porque o fixture omitia `BackupCategory.Order`; o importador corretamente usa esse campo. O fixture foi corrigido para `Order: 0` e `Order: 1`.
- A tentativa posterior do run 53297662062 (job `165086013432`) ainda precisa ser confirmada por logs/resultado; ela antecede a proteção de IDs ambíguos.
- CI para o HEAD atual permanece obrigatória. Não houve build local porque o ambiente não resolveu github.com; não declarar os testes aprovados sem resultado da CI exata.
- Migration 0049 não foi executada em banco real. Nenhuma instalação, AppData, banco pessoal ou backup real foi aberto/alterado.
- O workflow integrado Moku ganhou acionamento manual `workflow_dispatch` e passou a incluir seu próprio YAML no filtro de paths, para permitir uma nova validação sem commit funcional artificial. Isso é alteração de automação apenas; não altera comportamento Moku.

### Estado do lote

Lote 1.5 ativo; Lote 1 não aceito; Lote 2 bloqueado; nenhum Setup gerado. Próximo passo: aguardar/confirmar CI que pinte exatamente `109c3ae5498a9016e1061f15fed5d0b5fa6dbe6d`, corrigir qualquer falha no mesmo lote; depois validar com fixture .tachibk descartável, conferir total de obras/obras concluídas, pastas, capítulos, bookmarks e progresso, exportar/reimportar e executar os gates de Windows/runtime. Setup `L1-v1.0.1` só após validação integral e aceite.
