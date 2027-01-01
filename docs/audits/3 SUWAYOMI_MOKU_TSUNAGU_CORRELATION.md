# Auditoria comparativa: Suwayomi × Moku + Tsunagu

**Tarefa 3 de 3.** Somente análise e especificação. Nenhum código, banco, branch ou perfil foi alterado. As recomendações não autorizam implementação.

---

# 1. Identificação e versões das duas auditorias

| Projeto | Branch | Commit | Data | Relatório de origem |
|---|---|---|---|---|
| Suwayomi-Server | `master` | `5e35b798c08547df74faa56e717eb557100d3595` | 2026-12-28 | `SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md` (R1) |
| Suwayomi-WebUI | `master` | `c975a2d604df2e260f13b241a44b213ea81951c8` | 2026-12-28 | R1 |
| Moku | `work/windows-desktop` | `88aca502827c69aa66b9cee63e10be5029d90616` | 2026-12-28 | `MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md` (R2) |
| Tsunagu | `work/windows-desktop` | `f802c12980a154e85db7d29f50b3def7905be10f` | 2026-12-28 | R2 |

As duas auditorias usaram commits da mesma data, e os clones não mudaram desde então. Os pontos decisivos foram conferidos de novo no código.

**Limitações herdadas**

| Relatório | Limitação |
|---|---|
| R1 | Nada foi executado. A WebUI do Suwayomi não tem testes reais |
| R2 | Sem execução em Windows nem com fontes reais. Parte dos testes Go não rodou por bloqueio de rede. CI citado só pela documentação |

**Marcas:** **[C]** código, **[T]** teste existente, **[X]** experimento isolado, **[D]** documentação, **[U]** aprovado pelo usuário, **[I]** inferência, **[N]** não comprovado.

**Caminhos do Suwayomi:** `S/` = `server/src/main/kotlin/suwayomi/tachidesk/`, `M/` = `S/manga/`, `K/` = `eu/kanade/tachiyomi/`, `W/` = `src/` da WebUI.
**Caminhos do fork:** `MO/` = Moku `src/lib/`, `MR/` = Moku `src-tauri/src/`, `TB/` = Tsunagu `backend/internal/`, `TM/` = migrations, `TS/` = sandbox Kotlin.

---

# 2. Resumo executivo

## 2.1 Conclusão

**O fork não é uma cópia incompleta do Suwayomi. Em identidade de obra, idioma e origem, o desenho dele é mais avançado.** Os problemas que atrapalham a leitura hoje estão em **quatro ligações entre partes que já funcionam**, não na arquitetura. Eles pedem correções localizadas, não uma reescrita.

## 2.2 Onde o fork é melhor

| Tema | Suwayomi | Fork |
|---|---|---|
| Repositório fora do ar | Marca extensões como obsoletas e apaga as não instaladas | Mantém o catálogo |
| Origem da obra | Só o ID numérico da fonte | Pacote, fonte, repositório e nome |
| Idiomas da mesma obra | Obras separadas, sem vínculo | Uma obra, várias fontes, listas separadas |
| Prioridade de idioma | Não existe | PT-BR, EN, ALL, configurável |
| Fonte reserva ao ler | Não existe | Só no mesmo idioma |
| Migração | No navegador | No servidor, retomável, mantém o ID da obra |
| Cache de páginas | Pasta por nome, com risco de mistura | Chave por fonte e URL |
| URL da página | Posição do capítulo na lista, que muda | ID do capítulo |
| Isolamento | Extensões na JVM do servidor | Processo separado |

## 2.3 Onde o fork está pior

| # | Problema | No Suwayomi |
|---|---|---|
| **G1** | "Atualizar capítulos" na ficha não consulta a fonte **[X]** | Consulta sempre |
| **G2** | Ler uma variante não ativa: retomar pode falhar e a leitura não conta na Biblioteca **[C]** | Não acontece: cada idioma é outra obra |
| **G3** | Abrir pela Biblioteca uma obra só em PT-BR consulta a fonte EN **[X]** | Usa sempre `Manga.source` |
| **G4** | Com a variante indisponível, a ficha pode não listar capítulos já salvos **[C]** | Lista do banco, sem depender da extensão |
| **G5** | Importar `.tachibk` descarta a página em que o usuário parou e o histórico **[C]** | Restaura ambos |
| **G6** | Um trigger antigo religa a obra ao repositório errado **[X]** | Também religa por ID, sem saber a origem |
| **G7** | Sem aviso de extensão que saiu do repositório **[C]** | Marca como obsoleta |

## 2.4 Limitação igual nos dois

**Nenhum dos dois permite duas extensões com o mesmo `packageName`.** O Suwayomi troca de repositório em silêncio, pela maior versão. O fork mantém o primeiro e ignora o segundo, também em silêncio. O fork é mais seguro, mas nenhum resolve.

## 2.5 Ordem recomendada

1. **P0:** G1, G2, G3, G4 e a validação real em PT-BR.
2. **P1:** G6, G5, e só depois a identidade composta da ADR-0001 e o Sync V2.
3. **P2 e P3:** estado obsoleto, abertura mais rápida, paridade complementar.

A identidade composta é a maior obra, mas **não é ela que impede a leitura hoje**.

---

# 3. Mapa de arquitetura correspondente

| Responsabilidade | Suwayomi | Moku | Tsunagu | Relação |
|---|---|---|---|---|
| Interface | WebUI (React) | Svelte + Tauri | — | Implementação diferente com equivalência funcional |
| Servidor e regras | Servidor Kotlin | — | Go | Implementação diferente com equivalência funcional |
| Execução de extensões | Mesma JVM do servidor (`M/impl/util/PackageTools.kt`) | — | JVM separada por gRPC (`TB/sandbox`, `TS/`) | Divergência intencional |
| Conversão de APK | dex2jar no servidor | — | No sandbox | Equivalente |
| Catálogo | `ExtensionsList.kt` | `Extensions.svelte` | `TB/sync/sync.go` | Parcialmente equivalente |
| Escolher fontes da busca | WebUI (`Sources.ts`) | `sourceParticipation.ts` | — | Equivalente, com extensão própria |
| Resolver a fonte | `GetSource.kt` | — | `resolveExtension` + runtime | Implementação diferente com equivalência funcional |
| Fonte ausente | `StubSourceTable` | Mostra nome salvo | `media_sources` + variantes | Implementação diferente com equivalência funcional |
| Obra | `MangaTable` | — | `media` + `media_sources` | Divergência intencional |
| Capítulos | `Chapter.kt` | `series.svelte.ts` | `syncSourceChapters` | Parcialmente equivalente (G1) |
| Página | `Page.kt` | `chapterLoader.ts` | `content.go` + `serving.go` | Implementação diferente com equivalência funcional |
| Capa | `Manga.kt`, `ImageResponse.kt` | `Thumbnail.svelte` | `covers.go` | Implementação diferente com equivalência funcional |
| Migração entre fontes | WebUI (`MigrationManager.ts`) | Busca e revisão | `migration.go` | Divergência intencional |
| Backup | `ProtoBackup*` | Configurações | `TB/backup` | Parcialmente equivalente (G5) |
| Sync | SyncYomi, sobre o formato de backup | Tela | Moku Sync, entre dispositivos | Divergência intencional |
| Vários usuários | `*UserTable` | — | — | Ausente no fork. Não se aplica ao desktop |

---

# 4. Matriz de identidade

| Conceito | Suwayomi | Moku/Tsunagu | Correspondência | Risco |
|---|---|---|---|---|
| Repositório | `indexUrl`, texto exato | `repository_key`, hash da URL canônica | **Mesmo conceito, chave melhor** | Um espelho é outro repositório nos dois |
| Extensão | `pkgName`, único | `package_name`, único; ID local endereça a API | Equivalente na restrição | Colisão nos dois |
| Runtime | Caminho do JAR | `ext-<id>` | Fork melhor | ID muda entre bancos. Não pode ir para backup ou sync |
| Fonte | `Source.id`, **único** (M0066) | `source_id`, **não único** entre pacotes | **Diferente** | Suwayomi recusa a segunda extensão. O fork aceita, e o ID sozinho deixa de identificar |
| Variante de idioma | Outra linha de `Source` | `(package_name, source_id)` | Equivalente | Falta o repositório na chave |
| Obra | (`source`, `url`), sem restrição única | `(pacote, externalId, sourceId)`, única | **Diferente: o fork inclui o pacote** | Se o autor renomear o pacote, o Suwayomi religa pelo ID e o fork não |
| Obra agregada | Não existe | `media.id` com várias fontes | Só no fork | Estado por fonte (G2) |
| Capítulo | (`manga`, `url`) | `(source_id, external_id)` | Equivalente no escopo da fonte | — |
| URL da página | (`mangaId`, `sourceOrder`, índice) | (`chapterId`, número) | Fork melhor | — |
| Capa | `mangaId` | `mediaId` | Equivalente | — |
| Backup | (`source`, `url`) | `.tachibk`: igual. `.mokubackup`: com pacote e repositório | Equivalente + extensão | O `.tachibk` não traz a origem |
| Entre dispositivos | (`source`, `url`) | V1: pacote + `externalId`, **sem `sourceId`** | **Diferente** | **Perde o idioma.** O SyncYomi o mantém no ID da fonte |

**Chaves que perdem escopo no fork:** a de sync V1 (sem fonte e repositório), a de variantes (sem repositório), a de preferências (`source_<id>`).

**Relações por heurística:** estado de leitura por número de capítulo, nos dois. No fork, também a religação por pacote (G6).

```mermaid
flowchart LR
  subgraph SU["Suwayomi"]
    A1["indexUrl"] -.texto.- A2["pkgName único"]
    A2 --> A3["Source.id único"]
    A3 -.sem FK.- A4["Obra: source + url"]
    A4 --> A5["Capítulo: manga + url"]
  end
  subgraph FK["Moku + Tsunagu"]
    B1["repository_key"] --> B2["package_name único"]
    B2 --> B3["Variante: pacote + sourceId"]
    B3 --> B4["Fonte da obra: pacote + externalId + sourceId"]
    B1 -.gravada na fonte.- B4
    B4 --> B5["Obra com várias fontes"]
    B4 --> B6["Capítulo: fonte + externalId"]
  end
```

---

# 5. Correlação de extensões e repositórios

## 5.1 Operação por operação

| Operação | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Cadastrar | Baixa antes de gravar | Grava, depois sincroniza | Equivalente |
| Comparar URL | Texto exato | Canonicalizada | Melhoria do fork |
| Lista externa (`extensionListUrl`) | Aceita | **Erro explícito** | **Lacuna** |
| Falha de rede | Tratada como remoção | Catálogo intacto | Melhoria do fork |
| Saiu do índice | `isObsolete` ou apagada | Nada muda | **Lacuna (G7)** |
| Detectar atualização | `versionCode` maior | Texto da versão diferente | **Mais fraco no fork**: rebaixamento parece atualização |
| Instalar | Transação com reversão completa | Marca antes de carregar, sem reversão | **Mais fraco no fork** |
| Conferir versão da biblioteca | 1.3 a 1.6 | Não | Mais fraco no fork |
| Verificar assinatura | Não | Não | Igual |
| Conferir o pacote do artefato | Não | Só ao restaurar backup | Igual |
| Remover | Apaga linhas de fonte, mantém `StubSource` | Mantém tudo, apaga o arquivo | Equivalente |
| Remover repositório | Apaga não instaladas, marca instaladas | Arquiva | Melhoria do fork |
| Extensão com falha | Some da lista, sem motivo | Some da lista. Há painel de saúde | Melhoria do fork |

## 5.2 Mesmo `packageName` em dois repositórios

| Pergunta | Suwayomi | Fork |
|---|---|---|
| Coexistem? | Não | Não |
| Quem vence? | Maior `versionCode` | O primeiro cadastrado |
| O dono pode mudar sozinho? | **Sim, em uma atualização** | Não entre repositórios remotos |
| O usuário é avisado? | Não | Não |
| Arquivos separados? | Por nome de arquivo | Por `ext-<id>` |
| Preferências | `source_<id>` | `source_<id>` |
| Cookies | Globais por domínio | Globais por domínio |
| A obra guarda a origem? | Não | Sim |

**ADR-0001 × realidade.** Prontos: chave do repositório, arquivamento, proveniência, runtime por ID. Sem equivalente funcional completo: restrição composta, variantes por repositório, `runtime_id` persistente, isolamento de preferências e cookies, origem visível na interface, Sync V2.

## 5.3 G6: religação

| | Suwayomi | Fork |
|---|---|---|
| Critério | Mesmo `Source.id` | Triggers novos: repositório + pacote + fonte. **Trigger antigo: só o pacote** |
| Confere a origem? | Não consegue | Tem a informação, e o trigger antigo a ignora |
| Confere a fonte? | Sim | **Não** no trigger antigo |

No Suwayomi é uma limitação do modelo. No fork é uma **contradição com a própria ADR**, criada em `TM/0026_title_sources.sql:154-158` e nunca removida.

---

# 6. Correlação de idiomas e variantes

| Aspecto | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Idioma real da fonte | `Source.lang` ao instalar | `Source.lang`, conferido a cada inicialização | Equivalente |
| Idiomas aceitos na busca | Qualquer um | **Só `pt-br`, `en`, `all`** | Divergência a confirmar com você |
| `pt` e `pt-PT` | Habilitáveis | Nunca entram na busca global | Limitação do fork |
| Ordem por idioma | Não existe | Existe | Melhoria do fork |
| Restringir a fontes fixadas | Mostra só as fixadas | Fixadas primeiro | Escolha de UX |
| Fallback para ALL | Não existe | Não existe. ALL é consultado junto, por último | Ver 6.1 |
| Variantes da mesma obra | Obras separadas | Mesma obra | Divergência intencional |
| Preferida da extensão | Não existe | EN no backend | **Lacuna** |
| Conferir o idioma do conteúdo | Não | Não | Igual |

## 6.1 PT-BR → EN → ALL

| Pergunta | Resposta |
|---|---|
| O Moku escolhe a fonte correta? | **Na busca, sim.** Ao abrir pela Biblioteca, escolhe certo depois de o backend consultar a EN (G3) |
| O Tsunagu recebe a variante correta? | Sim, quando o ID vem como `5@77`. Com `5`, assume EN |
| O runtime encontra a extensão certa? | Sim, por `ext-<id>` **[T]** |
| O SourceID é do repositório esperado? | Sim, salvo G6 |
| Os resultados são do idioma escolhido? | A consulta vai à fonte certa. O conteúdo **não é verificado** |
| O fallback ALL ocorre corretamente? | Não há fallback: ALL sempre participa, se habilitado |
| Há resultados omitidos ou duplicados? | Omitidos: `pt`, `pt-pt` e outros. Duplicados entre fontes: de propósito |
| Duas extensões podem ser confundidas? | Não na busca. Sim na religação (G6) |

**Decisão que depende de você.** "PT-BR, depois EN, depois ALL" pode significar:

- **Ordem** (como está hoje): tudo é consultado, com PT-BR primeiro.
- **Fallback:** EN só é consultado se PT-BR não achar nada; ALL só se nenhum achar. Reduz a carga, mas atrasa os resultados em inglês e pode escondê-los.

Recomendo manter a ordem. Ela já respeita a prioridade e não esconde resultados.

---

# 7. Correlação de fontes e pesquisa

| Aspecto | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Uma requisição por fonte | Sim | Sim | Equivalente |
| Limite simultâneo | Fila por fonte | 4 | Equivalente |
| Falha de uma fonte | Isolada | Isolada | Equivalente |
| Cancelamento | Sim | Sim | Equivalente |
| Gravar resultados | Todos | Todos, com limpeza após 30 dias | Melhoria do fork |
| Origem do resultado | `sourceId` | `extensionId@sourceId` + `externalId` | Equivalente |
| Repetidos na mesma página | Podem ser gravados duas vezes | Bloqueados pelo banco | Melhoria do fork |
| Atualizar obra da biblioteca pela busca | Não atualiza | Atualiza título e capa da **fonte ativa** | Diferença a observar |
| Ordenar por semelhança | Não | Sim, dentro da fonte | Melhoria do fork |
| Filtros nativos | Por posição | Por nome | Melhoria do fork |
| Voltar à busca | Cache do navegador | Sessão em memória, com rolagem | Melhoria do fork |

**Perda de informação do resultado até o registro:** nenhuma quanto à identidade. A exceção é a **capa**: se a obra já existe com outra variante ativa, o card mostra a capa da ativa.

---

# 8. Correlação de obras e fichas

| Aspecto | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Rota | ID local | Fonte + `externalId` + ID local | Diferente |
| Abertura | Lê o banco, atualiza se nunca inicializada | Mostra a linha da Biblioteca e busca à parte | Melhoria do fork |
| Fonte usada para detalhes | Sempre `Manga.source` | Variante da rota. **Sem variante, a preferida (EN)** | **Lacuna (G3)** |
| Extensão ausente | Mostra tudo do banco | Mostra a obra. **Capítulos podem falhar** se a variante estiver indisponível | **Lacuna (G4)** |
| Botão atualizar | Consulta a fonte | **Não consulta** | **Regressão (G1)** |
| Adicionar à biblioteca | Marca por usuário | `added_at` + pasta | Equivalente |
| Remover | Mantém progresso | Mantém progresso | Equivalente |

**Referência a seguir em G3 e G4:** no Suwayomi, a obra decide a fonte, e a leitura do banco nunca depende da extensão. O fork já tem os dados para fazer o mesmo.

---

# 9. Correlação de capas

| Aspecto | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Vínculo | ID da obra | ID da obra | Equivalente |
| Cópia permanente | Biblioteca | Biblioteca | Equivalente |
| Mesma URL em todas as telas | Sim | Sim | Equivalente |
| Imagem velha até chegar a nova | Mantida | Local apagada ao mudar a URL | **Suwayomi melhor** |
| URL morta (404, 410…) | Busca os detalhes de novo e tenta outra vez | Tenta outras origens, **sem renovar a URL** | **Suwayomi melhor** |
| Cabeçalhos da fonte | Sempre | Só se o acesso direto falhar | Equivalente no resultado |
| Capa personalizada | Não encontrada em R1 | Sim, preservada | Melhoria do fork |
| Proteção contra gravação atrasada | Pela data | Confere a origem antes de gravar | Melhoria do fork |
| Pré-carga | Não | Sim, ao iniciar | Melhoria, com custo na abertura |

## Capa imediata ao abrir a ficha **[U]**

**Equivalência funcional, com melhoria do fork.** Nos dois, a segunda tela pede a mesma URL e o navegador reaproveita a imagem. No fork, a ficha também recebe a linha da obra que já está em memória, então não espera o servidor para saber qual é a capa. **Não encontrei pendência no código.** Falta observar no WebView2. **[N]**

---

# 10. Correlação de capítulos e conteúdo

| Aspecto | Suwayomi | Fork | Classificação |
|---|---|---|---|
| Chave | (`manga`, `url`) | (`source`, `external_id`) | Equivalente |
| Capítulo que sumiu | Apagado. Estado passa ao de mesmo número | Igual | Equivalente |
| Lista vazia | Erro, nada é apagado | Lista muito menor é tratada como parcial | Equivalente |
| Baixados que sumiram | Dependem do scanlator igual | Mantidos | Melhoria do fork |
| Fonte da página | A da obra | A do capítulo | Equivalente |
| Cache da página | Nome da fonte, título e capítulo | Fonte + URL, em memória | Melhoria do fork |
| Cache em disco de páginas online | Sim | Não encontrado | Diferença. Reler após reiniciar baixa de novo |
| Fonte reserva | Não | Mesmo idioma | Melhoria do fork |
| Cookies | Globais | Globais | Igual |
| Cabeçalhos | Da fonte | Da fonte, por página | Equivalente |
| Progresso | Por capítulo e usuário | Por capítulo | Equivalente |
| Vários idiomas | Estado separado por obra | Mesma obra, **estado por fonte** | **Lacuna (G2)** |

## Caminho completo comparado

```mermaid
sequenceDiagram
  actor U as Usuário
  participant WS as Suwayomi: WebUI
  participant SS as Suwayomi: servidor
  participant MO as Moku
  participant TS as Tsunagu
  participant JV as Sandbox
  U->>WS: pesquisa
  WS->>SS: fetchSourceManga(source)
  SS->>SS: executa na mesma JVM, grava Manga
  SS-->>WS: id local, sourceId
  U->>MO: pesquisa
  MO->>TS: search("5@77")
  TS->>JV: ext-5@77
  TS->>TS: grava media e media_sources
  TS-->>MO: mediaId, 5@77, externalId
  U->>WS: abre a obra
  WS->>SS: manga(id), fonte = Manga.source
  U->>MO: abre a obra
  Note over MO,TS: Pela busca: 5@77. Pela Biblioteca: 5, que vira EN (G3)
  MO->>TS: resolveMedia, depois capítulos da fonte
  U->>WS: atualizar
  WS->>SS: consulta a fonte
  U->>MO: atualizar
  Note over MO,TS: só relê o banco (G1)
  U->>WS: abre capítulo
  WS->>SS: página por mangaId + sourceOrder
  SS->>SS: obra, fonte, extensão
  U->>MO: abre capítulo
  MO->>TS: página por chapterId
  TS->>TS: capítulo, fonte, extensão
  TS->>JV: imagem por ext-5@77
  Note over MO,TS: Retomada sem fonte: só a lista ativa (G2)
```

**Onde o fork pode perder a identidade:** rota base (G3), retomada (G2), religação (G6) e sync V1 (seção 13).

---

# 11. Correlação do banco e das APIs

| Conceito | Suwayomi | Moku/Tsunagu | Correspondência | Risco |
|---|---|---|---|---|
| Repositórios | `ExtensionStore` + configuração | `repositories` | Equivalente | — |
| Extensões | `Extension` | `extensions` | Equivalente | Colisão nos dois |
| Fontes | `Source` | `extension_source_variants` | Equivalente | Unicidade diferente |
| Variantes de idioma | Linhas de `Source` | Linhas de variantes | Equivalente | — |
| Fontes ausentes | `StubSource` | `media_sources`, variantes indisponíveis | Fork guarda mais | — |
| Obras | `Manga` + `MangaUser` | `media` + `media_sources` | Diferente | G2 |
| Capítulos | `Chapter` | `chapters` | Equivalente | — |
| Páginas | `Page` | `manga_pages`, só baixadas | Diferente | — |
| Capas | Colunas + arquivo | Colunas + arquivo | Equivalente | — |
| Categorias | `Category`, `CategoryManga` | `folders`, `media_folders` | Equivalente | — |
| Histórico | Data na linha do capítulo | `reading_sessions` | **Fork mais rico** | Não sai no `.tachibk` |
| Progresso | `ChapterUser`: lido, página | `reading_progress`, `reading_pages` | Equivalente | G5 |
| Marcadores | Capítulo | Capítulo no servidor, **página só no Moku** | Diferente | Favorito de página sem backup |
| Preferências | `*Meta`, no servidor | Arquivo local do Moku | Diferente | Só no `.mokubackup` |
| Preferências da extensão | `source_<id>.xml` | `source_<id>` no sandbox | Equivalente | Fora dos backups |
| Downloads | Fila + arquivos por nome | `downloads` + arquivos | Equivalente | — |
| Backups | `.tachibk` | `.tachibk`, `.mokubackup`, snapshot | Fork mais amplo | — |
| Sync | SyncYomi | `sync_*` | Diferente | Chave V1 |

**Risco de migration:** ao chegar à identidade composta, é preciso reconstruir três tabelas centrais. As regras de preservação estão em P1.3.

## API

| Operação | Suwayomi | Fork |
|---|---|---|
| Instalar | por `pkgName` | por ID local |
| Buscar | `source` (Long) | `extensionId@sourceId` |
| Obra | `manga(id)`, sem efeito colateral | `media(id)` **marca como vista e dispara capítulos** |
| Capítulos | Por obra | Por obra e fonte |
| Página | Por posição | Por ID |

---

# 12. Correlação de backup e restore

## 12.1 O que cada formato leva

| Dado | Suwayomi `.tachibk` | Fork `.tachibk` | `.mokubackup` v3 | Snapshot |
|---|---|---|---|---|
| Obra, fonte, URL | Sim | Sim | Sim | Sim |
| Pacote e repositório | Não | Não | **Sim** | Sim |
| Capítulos e lidos | Sim | Fonte ativa | Fonte ativa | Tudo |
| Última página | **Sim** | **Não grava nem lê** | Não | Sim |
| Histórico | **Sim** | **Não grava nem lê** | Não | Sim |
| Categorias | Sim | Sim | Sim | Sim |
| Rastreadores | Sim | Só MAL e AniList | Igual | Sim |
| Imagem da capa | Não | Não | **Sim** | Não |
| Extensões | Não | Não | **Sim** | Não |
| Configurações | Do servidor | Não | Do Moku | Do servidor |

O formato `.tachibk` **tem** campos para última página e histórico (`mihonpb/backup.proto`: `last_page_read`, `history`). O fork os declara, mas `import.go` e `export.go` não os usam. Quem importa um backup do Suwayomi perde esses dados **sem aviso** (G5). **[C]**

## 12.2 Obras com origem ausente

| Situação | Suwayomi | Fork |
|---|---|---|
| Exportar sem a extensão | Exporta; o **nome da fonte sai vazio** | Exporta com nome e ID |
| Restaurar sem a extensão | Preserva | Preserva e avisa |
| Alguma obra é descartada? | Erros por obra vão ao log | Só entrada local irreconhecível, com aviso |
| Reinstalar depois | **Religa sozinho** pelo ID | `.mokubackup`: religa. `.tachibk`: **não religa**, de propósito |
| Duas candidatas | Impossível no banco | Fica sem vínculo |
| Saber o que reinstalar | Não | `.mokubackup`: sim, mas a tela não mostra |

**Este é o maior contraste de filosofia.** O Suwayomi é mais prático (religa e pode errar em silêncio). O fork é mais seguro (não adivinha), mas deixa o usuário **sem um caminho** para religar. A solução é oferecer uma ação explícita, não adivinhar (P1.5).

## 12.3 Preservar o registro × acessar a fonte

| | Registro local | Leitura online |
|---|---|---|
| Extensão desinstalada | Sim | Não, até reinstalar |
| Repositório removido, extensão instalada | Sim | Sim |
| `.tachibk` sem extensão | Sim | Não. Exige migração |
| `.mokubackup` com artefato incluído | Sim | Sim, se o site responder |

---

# 13. Correlação de Sync

| Aspecto | Suwayomi (SyncYomi) | Moku Sync | Classificação |
|---|---|---|---|
| Modelo | Servidor central, documento inteiro | Direto entre dispositivos, por operações | Divergência intencional |
| Chave da obra | (`source`, `url`) | pacote + `externalId` | **Diferente** |
| Idioma na chave | Implícito no ID da fonte | **Ausente** | Limitação do fork |
| Conflito | Mescla | Relógio lógico por campo | Melhoria do fork |
| Página exata | Sim | Sim | Equivalente |
| Repositório na chave | Não | Planejado na V2 | — |
| Versão antiga | Formato comum | Recusa operações que o outro não entende | Melhoria do fork |

**Consequência prática da V1:** uma obra lida em PT-BR pode chegar ao outro dispositivo pela variante preferida, EN. Se os dois idiomas têm o mesmo ID de capítulo, a leitura pode cair na linha do outro idioma. **[C]** Só afeta quem usa mais de um dispositivo.

---

# 14. Inventário de funcionalidades próprias

Todas devem ser preservadas.

| Recurso | Tipo | Cuidado nas correções |
|---|---|---|
| Interface desktop, perfil de teste isolado | Escolha de produto | — |
| Home, destaques, fixados | Melhoria exclusiva | G2 afeta a retomada |
| **Ambiência só na Home** | Escolha de UX **[U]** | Não estender a outras telas, mesmo que o Suwayomi use a capa no fundo dos detalhes |
| Popular Right Now | Melhoria exclusiva **[U]** | Manter mistura, diversidade e congelamento |
| Heatmap, Recent Activity, estatísticas | Melhoria exclusiva | Dependem de `reading_sessions` |
| Várias fontes por obra | Melhoria exclusiva | Não voltar a uma obra por idioma |
| Fallback no mesmo idioma | Melhoria exclusiva | Não relaxar para ALL |
| Sessões de busca em memória | Melhoria exclusiva | — |
| Migração individual e em lote | Adaptação técnica | Mantém o ID da obra |
| Presets, normalização, ajuste, Long Strip | Melhoria exclusiva | Seek e Chapter Picker encerrados **[U]** |
| `.mokubackup`, snapshots | Melhoria exclusiva | Formato v3 precisa continuar legível |
| Moku Sync | Melhoria exclusiva | V1 deve continuar funcionando |
| Novels | Melhoria exclusiva | `sourceId = 0`: atenção em P1.1 |
| Saúde das extensões, diagnóstico | Melhoria exclusiva | — |
| Discord, trackers, automação | Equivalentes ou próprios | — |
| Pré-carga de capas | Adaptação técnica | Custo na abertura |

---

# 15. Matriz de paridade funcional

## 15.1 Matriz principal

**VI** = validação integrada.

| ID | Área | Comportamento esperado | Evidência Suwayomi | Evidência Moku/Tsunagu | Equivalência | Lacuna | Impacto | Teste |
|---|---|---|---|---|---|---|---|---|
| C-01 | Repositório | Identidade estável | `ExtensionStoreService.kt` | `identity.go:21` | Equivalente, sem VI | — | Baixo | E-01 |
| C-02 | Repositório | Falha não altera o catálogo | `ExtensionsList.kt:47-51` (altera) | `sync.go:562` | Divergência intencional | — | Positivo | E-02 |
| C-03 | Repositório | Lista externa | `ExtensionStoreService.kt:216-255` | `client.go:299-302` | Ausente | Não suporta | Repositório inutilizável | E-03 |
| C-04 | Extensão | Mesmo pacote em dois repositórios | `ExtensionsList.kt:99-104` | `0001`, `0042` | Ausente nos dois | ADR incompleta | Segunda extensão invisível | E-04 |
| C-05 | Extensão | Avisar que saiu do índice | `Extension.kt:745-768` | Sem equivalente | Ausente | G7 | Médio | E-05 |
| C-06 | Extensão | Detectar atualização | `ExtensionsList.kt:146-165` | `0001_init.sql` | Parcialmente equivalente | Compara texto | Aviso falso | E-06 |
| C-07 | Extensão | Reverter instalação com erro | `Extension.kt:495-500` | `sync.go:936-982` | Parcialmente equivalente | Marca antes de carregar | Extensão fantasma | E-07 |
| C-08 | Extensão | Preservar obras ao remover | `Extension.kt:745-768` | `sync.go:996-1025` | Equivalente, sem VI | — | — | E-08 |
| C-09 | Identidade | Religar só à origem certa | `GetSource.kt:39-55` (por ID) | `0026_title_sources.sql:154` | Incompatível com a ADR | G6 | Leitura pela extensão errada | E-09 |
| C-10 | Idioma | Filtrar por idioma | `Sources.ts:119-160` | `sourceParticipation.ts:125` | Parcialmente equivalente | Só 3 idiomas | `pt` fica de fora | I-01 |
| C-11 | Idioma | Prioridade PT-BR, EN, ALL | Não existe | `keywordRanking.ts:77` | Divergência intencional | — | Positivo | I-02 |
| C-12 | Idioma | Abrir na variante da obra | `Manga.kt:162-192` | `convert.go:744-758` | Parcialmente equivalente | G3 | Espera e fonte EN extra | I-03 |
| C-13 | Idioma | Conteúdo no idioma escolhido | Não verificado | Não verificado | Não comprovado | Fontes reais | Alto | I-04 |
| C-14 | Fonte | Buscar na fonte exata | `SourceMutation.kt:291-352` | `convert.go:722-743` | Equivalente, sem VI | — | — | O-01 |
| C-15 | Pesquisa | Progressiva, falha isolada | `SearchAll.tsx:125-161` | `KeywordTab.svelte:426` | Equivalente, sem VI | — | — | O-02 |
| C-16 | Pesquisa | Filtros nativos | `Search.kt:119-166` | `searchFilter.ts:57` | Equivalente, sem VI | — | — | O-01 |
| C-17 | Obra | Origem preservada | (`source`, `url`) | `media_sources` | Equivalente, sem VI | — | Positivo | O-03 |
| C-18 | Capítulos | Atualizar consulta a fonte | `Manga.kt:162-192` | `series.svelte.ts:256` | **Regressão** | G1 | Capítulos novos não chegam | O-04 |
| C-19 | Capítulos | Ler lista salva sem extensão | Banco | `convert.go:735-752` | Parcialmente equivalente | G4 | Lista com erro | O-05 |
| C-20 | Leitura | Retomar de onde parou | `ChapterUser` | Rota do leitor, `Home.svelte:254` | Parcialmente equivalente | G2 | Capítulo não abre | O-06 |
| C-21 | Leitura | Lidos contam na Biblioteca | Por obra | `chapters.sql:409` | Parcialmente equivalente | G2 | Contador parado | O-06 |
| C-22 | Página | Fonte correta | `Page.kt:60-142` | `chapters.sql:360` | Equivalente, sem VI | — | — | O-07 |
| C-23 | Página | Cabeçalhos e cookies | `NetworkHelper.kt` | `ExtensionServiceImpl.kt` | Equivalente, sem VI | — | — | O-07 |
| C-24 | Capa | Ligada à obra certa | `Manga.kt:507-536` | `covers.go:201` | Equivalente, sem VI | — | — | K-01 |
| C-25 | Capa | Imediata na ficha | `Mangas.ts:145-152` | `SeriesDetail.svelte:244` | Equivalente, sem VI | Observar | — | K-02 |
| C-26 | Capa | Renovar URL morta | `Manga.kt:411-438` | Sem equivalente | Ausente | Não renova | Capa vazia | K-04 |
| C-27 | Backup | Posição e histórico | `BackupMangaHandler.kt` | `import.go:344-375` | Ausente | G5 | Perda silenciosa | B-05 |
| C-28 | Backup | Obra sem extensão | `BackupMangaHandler.kt:255-322` | `import.go:248-301` | Equivalente, sem VI | — | — | B-02 |
| C-29 | Backup | Religar depois | Automático | Só `.mokubackup` | Divergência intencional | Falta ação manual | Obra presa | B-07 |
| C-30 | Backup | Proveniência | Não existe | `mokuarchive.go:92` | Divergência intencional | — | Positivo | B-03 |
| C-31 | Sync | Distinguir idiomas | ID da fonte | `sources.go:44-71` | Parcialmente equivalente | V1 | Idioma trocado | S-02 |
| C-32 | Migração | Transferir leitura | Até o maior lido | Por número de capítulo | Divergência intencional | — | Mais preciso | O-08 |

**Nenhum item recebeu "Equivalente e validado"**, porque nenhuma das auditorias executou os sistemas completos.

## 15.2 Paridade complementar

| Recurso | Suwayomi | Fork | Recomendação |
|---|---|---|---|
| Categorias, ordenação, filtros | Sim | Sim, como pastas | Manter |
| Seleção múltipla e ações em lote | Sim | Sim | Manter |
| Atualização agendada | Sim | Sim, com regras por obra | Manter |
| Notificação do sistema | Não encontrada | Só avisos internos | P3, opcional |
| Fila de downloads, nova tentativa | Sim | Sim | Manter |
| Atalhos, temas | Sim | Sim | Manter |
| Estatísticas de leitura | Não encontradas | Sim | Manter |
| Rastreadores | MAL, AniList, Kitsu, MangaUpdates, Bangumi, Shikimori, MangaBaka | MAL e AniList | P3, só se você usar outro |
| KOReader Sync | Sim | Não | Não aplicável ao desktop |
| OPDS | Sim | Não | Não aplicável |
| Vários usuários | Sim | Não | Não aplicável |
| Atualizar a WebUI | Sim | Tem atualizador do app | Não aplicável |
| Cache de páginas em disco | Sim | Só memória | P3, avaliar em HD externo |

---

# 16. Bloqueios reais de leitura

| Sintoma | Causa no fork | Classificação |
|---|---|---|
| **Capítulos novos não aparecem** | G1 | **Bloqueio comprovado** |
| **"Continuar" não abre o capítulo** | G2, quando a variante lida não é a ativa | **Bloqueio condicional** |
| **Capítulos salvos dão erro** | G4, com variante indisponível | **Bloqueio condicional** |
| **Extensão lida é a de outro repositório** | G6 | **Bloqueio raro e grave** |
| Abertura lenta pela Biblioteca | G3 | Atraso, não impede |
| Extensão não encontrada | Segundo repositório com o mesmo pacote, ou lista externa | Bloqueio só para essas extensões |
| Resultado de outro idioma | O site devolve outro idioma | **Não comprovado** |
| Capa incorreta | Não encontrei caminho | — |
| Obra perdida ao remover a extensão | Não ocorre | — |
| Restaurar sem proveniência | Só no `.tachibk`, que não a tem | Limite do formato |

**Não são bloqueios de leitura:** identidade composta, Sync V2, estado obsoleto, tempo de abertura do app, tradução da interface.

---

# 17. Riscos de compatibilidade e integridade

| Risco | Quando | Proteção |
|---|---|---|
| Remover o trigger antigo sem substituto | Fontes sem `legacy_source_id`, como novels e obras antigas, deixariam de ser religadas | Substituir por um trigger que exija a mesma `repository_key` |
| Dados já religados errado | Se G6 já ocorreu | **Só diagnosticar e mostrar.** Não corrigir sozinho |
| Reconstruir tabelas na ADR | Identidade composta | Cópia do banco, contagens, `foreign_key_check`, reversão |
| Pacote renomeado pelo autor | O fork não religa | Ação manual (P1.5) |
| Anunciar V2 cedo demais | Peças incompletas | Manter a lista vazia até a projeção estar pronta |
| Contar leitura entre idiomas | Mudança em G2 | Decisão sua antes do código |
| Alterar o formato do backup | P1.2 | Continuar lendo v1 a v3 |

---

# 18. Plano de testes

Sempre com dados sintéticos ou cópias isoladas. **Nunca** com a sua biblioteca nem com os dados originais do Suwayomi.

## Extensões

| ID | Teste | Aprovação |
|---|---|---|
| E-01 | Cadastrar a mesma URL com variações de maiúsculas e porta | Uma só linha |
| E-02 | Atualizar com o repositório fora do ar | Catálogo igual, erro visível |
| E-03 | Índice com `extensionListUrl` | Lista carregada, ou erro claro |
| E-04 | Dois repositórios, mesmo pacote e mesmo `sourceId` | Hoje: a segunda é recusada **com aviso**. Após a ADR: as duas funcionam isoladas |
| E-05 | Remover uma extensão do índice | Instalada continua, marcada como não publicada |
| E-06 | Índice com versão menor | Sem aviso de atualização |
| E-07 | Artefato corrompido | Não fica como instalada |
| E-08 | Desinstalar e reinstalar | Obra, progresso e vínculo iguais |
| E-09 | Obra de A sem extensão; B publica o mesmo pacote | **Obra continua sem vínculo** |
| E-10 | Atualizar uma extensão | Mesmo ID local, preferências e variantes |
| E-11 | Fontes homônimas em pacotes diferentes | Resultados e capítulos separados |

## Idiomas

| ID | Teste | Aprovação |
|---|---|---|
| I-01 | Fontes `pt`, `pt-BR`, `en`, `all`, desconhecida | Participação conforme a regra escolhida |
| I-02 | Alterar a ordem | Primeiras consultas seguem a nova ordem |
| I-03 | Obra só em PT-BR aberta pela Biblioteca | **Nenhuma chamada à fonte EN**, nenhuma fonte nova |
| I-04 | Manga Ball e Xcomic PT-BR, busca até a última página | Texto da página em português, conferido por você |
| I-05 | Extensão com três variantes | Três rotas e três listas distintas |
| I-06 | Mesmo `sourceId` em dois pacotes | Busca separada. No `.tachibk`, sem vínculo |

## Obras e conteúdo

| ID | Teste | Aprovação |
|---|---|---|
| O-01 | Busca por fonte com filtro nativo | A chamada chega a `ext-N@fonte` com o filtro |
| O-02 | Busca global com uma fonte lenta e uma com erro | As demais aparecem |
| O-03 | Adicionar à Biblioteca a partir da busca | Pacote, fonte e repositório gravados |
| O-04 | **Atualizar capítulos** com um novo capítulo na fonte simulada | Uma chamada à fonte selecionada, capítulo aparece. Se a fonte falhar, mostra erro |
| O-05 | Variante indisponível com capítulos salvos | Lista aparece, baixados abrem |
| O-06 | EN ativa, ler PT-BR, reiniciar, "Continuar" | Abre o mesmo capítulo em PT-BR, na página certa |
| O-07 | Página que exige `Referer` e cookie | Imagem correta |
| O-08 | Migrar com capítulos lidos e parciais | Estado no capítulo de mesmo número |

## Capas

| ID | Teste | Aprovação |
|---|---|---|
| K-01 | Duas obras com o mesmo título | Capas distintas |
| K-02 | Biblioteca → ficha, cache quente | Sem quadro vazio, sem nova requisição ao site |
| K-03 | Cache frio | Reserva visual, depois a capa |
| K-04 | URL antiga devolve 404 | URL renovada, ou capa anterior mantida |
| K-05 | Capa personalizada e mudança na origem | Personalizada permanece |
| K-06 | Fonte ausente | Capa salva aparece |

## Backup

| ID | Teste | Aprovação |
|---|---|---|
| B-01 | Exportar com extensão instalada | Todos os campos conferem |
| B-02 | Exportar e restaurar sem extensão | Obra, capítulos e lidos presentes |
| B-03 | Exportar com o repositório arquivado | `repository_key` no manifesto |
| B-04 | Restaurar com origem única | Vínculo correto |
| B-05 | `.tachibk` do Suwayomi com página 12 e histórico | Página e histórico preservados |
| B-06 | Restaurar com origem ambígua | Sem vínculo e com aviso |
| B-07 | Reinstalar a extensão e religar | Só com confirmação |
| B-08 | Obra com EN e PT-BR lidos | As duas leituras sobrevivem |

## Sync

| ID | Teste | Aprovação |
|---|---|---|
| S-01 | Dispositivos com IDs locais diferentes, mesma `repository_key` | Mesma obra |
| S-02 | Obra em PT-BR no aparelho 1, extensão com EN preferida no 2 | PT-BR preservado |
| S-03 | Um lado só V1 | V1 funciona, V2 recusada sem aplicação parcial |
| S-04 | Progresso concorrente e retorno após ficar offline | Nenhuma leitura perdida |

---

# 19. Recomendações

## P0: impedimentos de leitura

### P0.1 Atualizar capítulos deve consultar a fonte (G1)

| | |
|---|---|
| **Causa** | `MO/state/series.svelte.ts:256` só aceita `'if-empty'` com data nula |
| **Solução** | Decidir com `shouldSyncRemoteChapterInventory`, a função que já trata `'force'`, usando a data da própria fonte. Falha de sincronização deve impedir o aviso de sucesso |
| **Cuidados** | No modo ALL, `force` atualiza todas as fontes anexadas: respeitar um limite. Depois de sincronizar, guardar a nova data, para não repetir a cada abertura |
| **Risco** | Baixo. Só frontend |
| **Aceitação** | O-04, com teste da classe `SeriesStore`, que hoje não existe |

### P0.2 Ler e retomar na variante correta (G2)

| | |
|---|---|
| **Causa** | A rota do leitor não leva a fonte. A lista e o contador olham só a ativa |
| **Solução (a)** | Ao abrir por `chapterId`, descobrir a fonte pelo próprio capítulo (`Chapter.sourceId` já existe) e carregar a lista **dela**. Usar o mesmo caminho na Home e em Recentes |
| **Solução (b)** | Definir o que é "não lido" com vários idiomas. **Decisão sua** |
| **Opções de (b)** | 1. Contar a fonte que o usuário lê por último. 2. Contar um número como lido se foi lido em qualquer fonte. 3. Manter por fonte ativa e oferecer "tornar esta a principal" ao começar a ler |
| **Recomendo** | A opção 3: não mistura idiomas e usa a cópia de estado que já existe |
| **Risco** | (a) baixo. (b) médio |
| **Aceitação** | O-06, B-08 |

### P0.3 A Biblioteca deve abrir na fonte da obra (G3)

| | |
|---|---|
| **Causa** | A Biblioteca envia `"5"`, que o backend entende como a variante preferida, EN |
| **Solução** | Com `mid` e rota sem `@`, buscar os metadados pela obra (`libraryEntry`), que o código já usa como reserva, ou montar a rota com a variante ativa |
| **Não fazer** | Trocar EN por PT-BR como preferida em todo o backend: só moveria o problema |
| **Dados existentes** | Fontes EN já anexadas não devem ser apagadas automaticamente |
| **Risco** | Baixo a médio. Conferir obras antigas sem `legacy_source_id` |
| **Aceitação** | I-03 |

### P0.4 Ler do banco sem exigir a variante (G4)

| | |
|---|---|
| **Causa** | A consulta `chapters` por fonte passa por `resolveExtension`, que recusa variante indisponível |
| **Solução** | Na **leitura**, localizar a fonte da obra sem exigir disponibilidade. Manter a exigência em buscar, sincronizar e baixar |
| **Risco** | Baixo |
| **Aceitação** | O-05 |

### P0.5 Validar o conteúdo real em PT-BR

Executar I-04 no Moku Test, **depois** de P0.1 a P0.4. Se o texto vier em inglês, registrar o ID da variante e conferir a mesma fonte em outro aplicativo, para separar defeito do fork de defeito da extensão. Sem código especial por nome.

## P1: integridade e preservação

### P1.1 Substituir o trigger antigo (G6)

| | |
|---|---|
| **Causa** | `title_sources_relink`, em `0026` |
| **Solução** | Nova migration que o remove e cria outro, exigindo a mesma `repository_key` e, quando houver, o mesmo `legacy_source_id`. Decidir explicitamente o que fazer com linhas de chave nula: hoje só o trigger antigo as religa quando também falta o ID da fonte |
| **Segunda barreira** | `GetChapterDownloadContext` deve conferir a chave, como `GetMediaByExtensionID` já faz |
| **Registros antigos** | Nenhum é alterado. Oferecer um diagnóstico que **lista** fontes cuja chave difere da do repositório da extensão |
| **Risco** | Médio: novels e linhas antigas sem ID de fonte |
| **Aceitação** | E-09, E-08, B-04 e uma novel |

Deve vir **antes** da ADR, porque a coexistência multiplicaria o efeito.

### P1.2 Não perder posição, histórico e leituras no backup (G5)

| | |
|---|---|
| **Solução (a)** | Ler e gravar `last_page_read` e `history` no `.tachibk`. Os campos já existem |
| **Solução (b)** | Em uma nova versão do `.mokubackup`: todas as fontes da obra, página exata, sessões e favoritos de página |
| **Enquanto isso** | Avisar na tela o que o arquivo não contém |
| **Risco** | Baixo em (a). Médio em (b): v1 a v3 precisam continuar legíveis |
| **Aceitação** | B-01, B-05, B-08 |

### P1.3 Identidade composta da ADR-0001

| | |
|---|---|
| **Problema** | O segundo repositório com o mesmo pacote é ignorado |
| **Agora** | **Avisar** quando uma entrada for ignorada por colisão. É barato e independe da migration |
| **Depois** | Seguir a ordem da ADR: `UNIQUE(repository_id, package_name)`, variantes com `repository_key`, índice de `media_sources` com `repository_key`, `runtime_id` persistente, preferências e cookies por runtime |
| **Preservação** | Manter todos os IDs locais. Chave desconhecida continua nula. Em cópia do banco, comparar contagens de cada tabela, rodar `foreign_key_check` e testar a reversão |
| **Dependências** | P1.1. Protótipo sintético atualizado para partir do schema 0045 |
| **Risco** | **Alto** |
| **Aceitação** | E-04 completo, E-10, B-03 |

### P1.4 Moku Sync

Fase 1: decidir a variante ao receber uma obra, em vez de assumir EN. Fase 2: projeção V2 com leitura dupla. Só então anunciar a capacidade. Depende de P1.3. **Aceitação:** S-01 a S-04.

### P1.5 Mostrar a origem e permitir religar

| | |
|---|---|
| **Solução** | Expor repositório e ID da fonte no GraphQL, mostrar na ficha, e oferecer "Religar à origem" com candidatas e **confirmação** |
| **Regra** | Nunca religar só por título ou ID numérico |
| **Risco** | Baixo a médio |
| **Aceitação** | B-06, B-07 |

### P1.6 Instalação consistente

Marcar como instalada **depois** de carregar, ou reverter no erro. Conferir o pacote do artefato. **Aceitação:** E-07.

## P2: paridade funcional

| Item | Solução | Risco | Aceitação |
|---|---|---|---|
| P2.1 Extensão fora do índice (G7) | Marcar "não publicada" só após uma busca **bem-sucedida** | Baixo | E-05, E-02 |
| P2.2 Abertura mais rápida | Reusar a inspeção de variantes se o artefato não mudou. Avaliar liberar a interface antes do fim das capas. **Medir antes** | Médio | Tempo até READY, com os mesmos dados |
| P2.3 Lista externa do índice | Suportar `extensionListUrl` | Baixo | E-03 |
| P2.4 Versão numérica | Guardar `versionCode` | Baixo | E-06 |
| P2.5 Capa com URL morta | Manter a imagem antiga e renovar os detalhes uma vez | Baixo | K-04 |
| P2.6 Português genérico | Permitir `pt` e `pt-PT`, desligados por padrão | Baixo | I-01 |

## P3: melhorias e diferenciais

| Item | Observação |
|---|---|
| Tradução PT-BR da interface | `docs/TRANSLATING.md` descreve como. Não depende de nada |
| Consulta leve para fontes da obra | A prévia usa `media(id)`, que tem efeitos colaterais |
| Cache de páginas em disco | Útil para reler. Medir no HD externo antes |
| Outros rastreadores, notificações do Windows | Só se você precisar |
| Upscale, tradução de páginas, Preparar capítulos | Seguem no plano, depois da leitura estável |
| Atualizar a documentação | ADR do Tsunagu, matriz de prontidão |

---

# 20. Sequência de implementação

```mermaid
flowchart TD
  A["P0.1 Atualizar capítulos"] --> V["P0.5 Validar PT-BR no Moku Test"]
  B["P0.3 Abrir na fonte da obra"] --> V
  C["P0.4 Ler do banco sem a variante"] --> V
  D["P0.2a Retomar na variante certa"] --> V
  Q["Sua decisão: contagem de lidos"] --> E["P0.2b"]
  D --> E
  V --> F["P1.1 Trigger antigo"]
  F --> G["P1.2 Backup: posição e histórico"]
  F --> H["P1.5 Origem e religação"]
  F --> I["P1.6 Instalação consistente"]
  G --> J["P1.3 Identidade composta"]
  H --> J
  I --> J
  J --> K["P1.4 Sync V2"]
  V --> L["P2 em paralelo, sem tocar no schema"]
```

| Etapa | Conteúdo | Por que nesta ordem |
|---|---|---|
| 1 | P0.1, P0.3, P0.4, P0.2a | Pequenas, sem migration, afetam a leitura já |
| 2 | P0.5 | Testar o PT-BR antes confundiria defeitos do fork com os das fontes |
| 3 | P0.2b | Depende da sua decisão |
| 4 | P1.1 | Primeira migration, pequena. Protege as seguintes |
| 5 | P1.2, P1.5, P1.6, aviso de colisão | Garantem recuperação antes da obra grande |
| 6 | P1.3 | A mais arriscada, só com backup confiável |
| 7 | P1.4 | Usa a identidade de P1.3 |
| Livre | P2 e P3 | Não bloqueiam nada |

**Relação com a sua lista de prioridades.** Você colocou identidade antes de ficha e capítulos. Mantive a direção, mas adiantei P0.1 a P0.4 porque são independentes do schema e corrigem o que falha hoje. A migration da ADR ficou depois do backup por segurança.

**O que já está pronto e não deve ser reaberto:** canonicalização, arquivamento, runtime por ID, proveniência gravada, fallback por idioma, capa imediata na ficha, bloqueio de V2, seek e Chapter Picker.

---

# 21. Referências de código e diagramas

## 21.1 Provas dos itens G

| Item | Fork | Referência no Suwayomi |
|---|---|---|
| G1 | `MO/state/series.svelte.ts:253-266`, `MO/components/series/SeriesDetail.svelte:526-541`, commit `ecea92de` | `M/impl/Manga.kt:162-192` |
| G2 | `src/routes/media/[mediaId]/[chapterId]/+page.svelte:30-51`, `MO/components/home/Home.svelte:224-261`, `TB/sync/sources.go:189-243`, `TB/db/queries/chapters.sql:409-423` | `M/impl/Chapter.kt` |
| G3 | `TB/api/graph/convert.go:744-758`, `TB/sync/sync.go:1465-1551`, `TB/titles/titles.go:137-170`, `MO/state/series.svelte.ts:618-623` | `M/impl/Manga.kt:162-192` |
| G4 | `TB/api/graph/convert.go:735-752`, `TB/sync/sync.go:1052-1062` | `M/impl/util/source/GetSource.kt:75-82` |
| G5 | `TB/backup/import.go:344-375`, `TB/backup/export.go:171-188`, `backup.proto:35-51` | `M/impl/backup/proto/**` |
| G6 | `TM/0026_title_sources.sql:154-158`, `TB/db/queries/chapters.sql:360-386` | `GetSource.kt:39-55` |
| G7 | `TB/sync/sync.go:452-545` | `M/impl/extension/ExtensionsList.kt:96-241` |

## 21.2 Experimentos

| Prova | Descrição | Relatório |
|---|---|---|
| G1 | Classe real `SeriesStore` com adaptador simulado | R2, 11.2 |
| G3 | Consulta SQL real sobre schema 0001–0045 com dados sintéticos | R2, 8.4 |
| G6 | O mesmo schema, inserindo a extensão do segundo repositório | R2, 6.4 |

G2, G4, G5 e G7 foram confirmados **por leitura**, sem reprodução em execução.

## 21.3 Diagramas

Neste relatório: identidade (4), caminho completo comparado (10), sequência de implementação (20). Os 10 diagramas do Suwayomi estão em R1, parte J. Os 13 do fork estão em R2, seção 22.

## 21.4 Divergências encontradas entre R1, R2 e o código

Nenhuma conclusão de R1 ou R2 precisou ser corrigida. Esta etapa **acrescentou** G5: R2 registrava que o `.tachibk` do fork não leva página nem histórico, e aqui verifiquei que o formato tem esses campos e o Suwayomi os usa.
