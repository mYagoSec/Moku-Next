# Auditoria técnica integral: Moku + Tsunagu

**Tarefa 2 de 3.** Auditoria somente de leitura. Os dois clones ficaram intactos. Os testes rodaram em cópias descartáveis, sem commit, build de instalador, migration em banco real ou alteração de perfil.

---

# 1. Identificação dos repositórios, branches e SHAs

| Repositório | Branch | HEAD analisado | Data | Em relação a `main` |
|---|---|---|---|---|
| Moku | `work/windows-desktop` | `88aca502827c69aa66b9cee63e10be5029d90616` | 2026-12-28 01:30:59 -0300 | 1389 commits à frente, 0 atrás |
| Tsunagu | `work/windows-desktop` | `f802c12980a154e85db7d29f50b3def7905be10f` | 2026-12-28 01:31:06 -0300 | 1247 commits à frente, 0 atrás |

- **Branches auxiliares:** o Moku tem só `main` e `work/windows-desktop`. **[C]**
- **Alterações não commitadas:** o que foi analisado é o conteúdo publicado no GitHub. Mudanças que existam apenas no seu computador não aparecem aqui. **[N]**
- **Código do último Setup × HEAD:** depois de `bd2415e9` (Moku) e `1221c4ec` (Tsunagu), que o handoff aponta como o código do Setup atual, só mudaram arquivos `.md`. O código auditado é, portanto, o mesmo do Setup Moku Test 0.16.0. **[C]** (`git diff --stat`)
- **CI:** `CURRENT_HANDOFF.md` registra como aprovados os runs `52209405588` (Moku Desktop), `52209405626` (Rust) e `52209012253` (Tsunagu). A API do GitHub não estava liberada nesta sessão, então isso é **afirmação da documentação**. **[D]**

## Classificação da evidência

| Marca | Significado |
|---|---|
| **[C]** | Confirmado pela leitura do código |
| **[T]** | Coberto por teste existente no repositório |
| **[X]** | Comprovado por experimento isolado desta auditoria (seção 18.4) |
| **[D]** | Afirmado pela documentação |
| **[U]** | Requisito ou decisão aprovada pelo usuário, segundo a documentação ou o pedido |
| **[P]** | Planejado, sem código |
| **[I]** | Inferência ou hipótese |
| **[N]** | Não comprovado |

**Prefixos de caminho**

| Prefixo | Caminho |
|---|---|
| `MO/` | Moku `src/lib/` |
| `MR/` | Moku `src-tauri/src/` |
| `TB/` | Tsunagu `backend/internal/` |
| `TM/` | Tsunagu `backend/internal/db/migrations/` |
| `TS/` | Tsunagu `sandbox/src/main/kotlin/tsunagu/` |

---

# 2. Resumo executivo

## 2.1 O que é o sistema

O Moku é a interface (Svelte 5 + Tauri/Rust). O Tsunagu é o servidor local (Go + SQLite). As extensões rodam em um **terceiro processo**, uma JVM separada que o Tsunagu supervisiona por gRPC. O Moku nunca fala com a JVM.

## 2.2 O que funciona bem no desenho

- **Uma obra pode ter várias fontes**, com prioridade entre elas (`media_sources`), e cada capítulo pertence a uma fonte exata. **[C]**
- **O runtime usa um ID local por extensão** (`ext-<id>`), com `@<sourceId>` para a variante. Arquivos, locks e classloaders são separados por esse ID. **[C][T]**
- **Uma falha ao buscar o índice não apaga nem altera o catálogo existente.** **[C]**
- **A origem é gravada na obra** (pacote, ID da fonte, chave e nome do repositório) e sobrevive à remoção da extensão. **[C][T]**
- **O leitor não troca de idioma no fallback:** uma fonte alternativa só é usada se tiver o mesmo idioma conhecido. **[C][T]**
- **O backup `.mokubackup` v3** leva repositórios, extensões, variantes, proveniência, capas e hashes. **[C][T]**

## 2.3 Problemas encontrados

Os quatro primeiros são defeitos novos: não os encontrei descritos na documentação dos forks.

| # | Problema | Prova | Efeito |
|---|---|---|---|
| **F1** | **"Atualizar capítulos" na ficha não consulta a fonte.** Relê o SQLite e mostra sucesso | **[X]** | Capítulos novos não aparecem. É uma regressão do commit `ecea92de`, de 26/12 |
| **F2** | **Um trigger antigo ainda religa obras só pelo `packageName`**, ignorando o repositório | **[X]** em schema emulado | Uma obra do repositório A pode passar a ser lida pela extensão do repositório B |
| **F3** | **Abrir pela Biblioteca uma obra só em PT-BR consulta antes a variante preferida da extensão, que é EN** | **[X]** na consulta, **[C]** no restante | Rede desnecessária e uma fonte EN anexada à obra sem pedido |
| **F4** | **Quem lê uma variante que não é a ativa fica pela metade:** a retomada só carrega a fonte ativa e as leituras não contam na Biblioteca | **[C]** | "Chapter not found" ao retomar, contador de não lidos parado, leituras fora do `.tachibk` |
| **F5** | **Dois repositórios com o mesmo `packageName` não coexistem.** O segundo é ignorado sem aviso | **[X]** **[C]** | Limitação conhecida. A ADR-0001 está parcial |
| **F6** | **A variante preferida no backend é EN**, não PT-BR | **[C]** | Toda rota sem `@sourceId` cai em EN |
| **F7** | **O servidor só responde depois de inspecionar todas as extensões e aquecer as capas** (até 3 minutos nesta etapa) | **[C]** | Abertura lenta com muitas extensões ou hosts de capa ruins |
| **F8** | **Extensões que saem do índice nunca são marcadas como obsoletas** | **[C]** | O usuário não é avisado |
| **F9** | **Preferências e cookies não são isolados por repositório** | **[C]** | Bloqueia a coexistência real |
| **F10** | **O Moku Sync V2 está pronto só em peças.** O protocolo ativo continua V1, sem repositório nem idioma na chave | **[C][T]** | Variantes da mesma obra são indistinguíveis entre dispositivos |

## 2.4 PT-BR → EN → ALL

A preferência **altera de fato quais fontes são consultadas e em que ordem** na busca global e no Popular. **Não** existe fallback sequencial ("só consulte EN se PT-BR não trouxer nada"): todas as fontes habilitadas são consultadas, até quatro por vez. Na ficha vale o idioma da fonte aberta, e a preferência não troca esse idioma. Detalhes na seção 8.

## 2.5 O que não pôde ser comprovado

- Nenhuma execução no Windows ou no WebView2.
- Nenhuma fonte real foi acessada. **Manga Ball PT-BR e Xcomic PT-BR não foram validados até a imagem.**
- Boa parte dos testes Go não pôde rodar: a rede deste ambiente bloqueia o download dos módulos.

---

# 3. Arquitetura geral

## 3.1 Processos e fronteiras

| Processo | Tecnologia | Inicia | Comunicação |
|---|---|---|---|
| Moku | Tauri/Rust + WebView2 | Usuário | IPC do Tauri com o frontend, porta 47823 para instância única (`MR/lib.rs:13-66`) |
| Tsunagu | Go, binário `tsunagu.exe` | Moku (`MR/backend.rs:463`) | HTTP em `127.0.0.1`, porta padrão 6007 |
| Sandbox | JVM/Kotlin | Tsunagu, sob demanda (`TB/sandbox/lifecycle.go:123`) | gRPC com token (`sandbox.v1`) |
| FlareSolverr | Processo gerenciado ou externo | Tsunagu | HTTP local, por `/internal/flaresolverr` |

## 3.2 O que atravessa cada fronteira

| Fronteira | Formato | Identificadores |
|---|---|---|
| Frontend → Tsunagu | GraphQL `/api/graphql` | `mediaId`, `chapterId`, `extensionId` (`"5"` ou `"5@77"`), `externalId` |
| Frontend → Tsunagu | REST: `/content/`, `/proxy/cover/`, `/proxy/icon/`, `/proxy/img/`, `/api/backups/*`, `/api/sync/v1/` | IDs locais, URL em Base64 para imagens remotas |
| Tsunagu → Sandbox | gRPC | `ext-5@77`, `sourceEntryId`, `sourceChapterId`, URL da página |
| Tsunagu → SQLite | SQL (sqlc) | IDs locais e proveniência |
| Tsunagu → outro Tsunagu | HTTP, porta de sync 6008 | Chaves V1: `pacote ␟ externalId [␟ capítulo]` |

## 3.3 Quem decide o quê

| Decisão | Responsável |
|---|---|
| Quais idiomas e fontes participam da busca, e em que ordem | **Moku** |
| Qual variante a ficha usa | **Moku** (`MO/core/sourceVariantSelection.ts`, `chapterSourceSelection.ts`) |
| Qual fonte é a ativa da obra | **Tsunagu** (`priority = 0` em `media_sources`) |
| Variante preferida da extensão | **Tsunagu** (`PersistExtensionVariants`: EN, senão a primeira) |
| De qual fonte vem a página | **Tsunagu** (`TB/titles/serving.go`) |
| Executar o código da extensão, cookies, cabeçalhos | **Sandbox** |

---

# 4. Mapa de módulos e responsabilidades

## 4.1 Moku

| Área | Local | Responsabilidade |
|---|---|---|
| Processo do servidor | `MR/backend.rs` | Localiza o binário, define o perfil, inicia, espera `TSUNAGU_READY`, detecta queda, encerra |
| Isolamento do Moku Test | `MR/backend.rs:182-235` | Recusa um diretório que se sobreponha ao perfil normal |
| Comandos nativos | `MR/commands/*` | Armazenamento, backup, sistema, atualização, Windows Hello, credenciais |
| Inicialização | `MO/state/boot.svelte.ts` | Escuta eventos, sonda o servidor, carrega histórico e biblioteca |
| Adaptador do servidor | `MO/server-adapters/tsunagu/*` | Todas as chamadas GraphQL/REST, com recuo para servidores antigos |
| Estado global | `MO/state/*.svelte.ts` | Biblioteca, série, leitor, downloads, histórico, extensões, configurações |
| Regras puras | `MO/core/*` | Idioma, variantes, inventário, cache, capas, backup, migração |
| Persistência local | `MO/core/persistence/persist.ts` | `settings`, `bookmarks`, `library` (legado), `backups` |
| Telas | `MO/components/**` | Home, Biblioteca, Busca, Extensões, Ficha, Leitor, Configurações |
| Diagnóstico | `MO/core/performance/*` | Métricas, rolagem da biblioteca, relatório exportável |

## 4.2 Tsunagu

| Pacote | Responsabilidade |
|---|---|
| `TB/server` | Composição de tudo, ordem de inicialização, rotas e encerramento |
| `TB/api/graph`, `TB/api/rest` | APIs |
| `TB/repository` | Identidade do repositório, leitura de índices, download de artefatos |
| `TB/sync` | **Sincronização com as fontes** (repositórios, extensões, obras, capítulos). Não é o Moku Sync |
| `TB/titles` | Obras com várias fontes: anexar, separar, unir, ordenar, servir com alternativa |
| `TB/sandbox` | Cliente gRPC e supervisão da JVM |
| `TB/mokusync` | Sync entre dispositivos (CRDT) |
| `TB/backup` | `.tachibk`, `.mokubackup`, snapshots |
| `TB/db` | Migrations, consultas, tipos gerados |
| `TB/download`, `TB/automation` | Fila de downloads e regras automáticas |
| `TB/tracker`, `TB/metadata`, `TB/anilistrl` | Trackers, metadados externos, limite de requisições |
| `TB/localsource`, `TB/epub`, `TB/library` | Mídia local e pastas |
| `TB/flaresolverr`, `TB/netguard`, `TB/outbound` | Cloudflare e proteção contra acesso à rede interna |
| `TB/history` | Sessões e estatísticas de leitura |
| `TB/streamresolve`, `TB/aniskip` | Vídeo (o anime foi retirado da experiência do fork) |
| `TB/contentfilter` | **Desativado de forma permanente.** A API foi mantida por compatibilidade **[C]** |
| `TB/config`, `TB/auth`, `TB/webui`, `TB/logfile`, `TB/fsmove` | Configuração, autenticação, WebUI servida, log rotativo, mover pastas |

## 4.3 Entidade × tabela × API × componente

| Entidade | Tabela | API | Moku |
|---|---|---|---|
| Repositório | `repositories` | `repositories`, `addRepository`, `syncRepositories` | `Extensions.svelte` |
| Extensão | `extensions` | `extensions`, `installExtension`, `updateExtension`, `uninstallExtension` | `Extensions.svelte`, `ExtensionCard.svelte` |
| Variante | `extension_source_variants` | `installedExtensions` (um item por variante) | `installedExtensions.svelte.ts` |
| Obra | `media` | `library`, `media`, `resolveMedia` | `library.svelte.ts`, `SeriesDetail.svelte` |
| Fonte da obra | `media_sources` | `media.sources`, `addMediaSource`, `setActiveMediaSource` | `SourcesPanel.svelte` |
| Capítulo | `chapters` | `chapters`, `syncChapters` | `series.svelte.ts` |
| Página | `manga_pages` (só baixadas) | `chapter.pages`, `/content/...` | `chapterLoader.ts`, `pageCache.ts` |
| Progresso | `reading_progress` | `readingProgress`, `resumePoint` | `series.svelte.ts` |
| Histórico | `reading_sessions` | `history` | `history.svelte.ts` |
| Pasta | `folders`, `media_folders` | `folders` | `library.svelte.ts` |
| Favorito de capítulo | `chapters.bookmarked` | `bookmarkedCount` | Usado na lista |
| **Favorito de página** | **não existe no servidor** | — | Local: `bookmarks` em `persist.ts:146` |
| **Preferências por obra** | **não existe no servidor** | — | Local: `settings.mangaPrefs` |
| Capa | `media.cover_*`, `media_sources.cover_url` | `/proxy/cover/{id}` | `Thumbnail.svelte` |
| Sync | `sync_*` | `/api/sync/v1/`, `syncStatus` | `SyncSettings.svelte` |
| Migração em lote | `migration_job_state` | `startMigration`, `migrationJob` | `SourceMigrateModal.svelte` |

**Dados que existem só no Moku:** configurações, favoritos de página, preferências por obra, ordem e idiomas habilitados, fontes desativadas, destaques da Home, presets do leitor, vínculos entre séries. Eles não entram no `.tachibk` nem no snapshot SQLite. O `.mokubackup` leva as configurações.

---

# 5. Sistema de repositórios e extensões

## 5.1 Cadastro

1. `Extensions.svelte:366-388` valida a URL e chama `addRepository`, depois `syncRepository`.
2. `ensureRepository` (`TB/sync/sync.go:347`) calcula a `repository_key`. Se ela já existir, inclusive arquivada, a mesma linha é reativada.
3. `FetchIndexContext` (`TB/repository/client.go:202`) procura o `repo.json` vizinho e o campo `index_v2`. Sem eles, usa a URL informada.
4. `applyRepoIndexForSnapshot` (`TB/sync/sync.go:452`) grava o catálogo. Se a URL mudou ou o repositório foi arquivado durante a busca, o resultado é descartado.

**Canonicalização** (`RepositoryIdentityKey`, `TB/repository/identity.go:21`): esquema e host em minúsculas, sem porta padrão, credenciais ou fragmento. Caminho e query são mantidos, então um espelho em outro endereço é outro repositório, de propósito.

| Situação | Resultado |
|---|---|
| Índice JSON, protobuf ou gzip | Aceito, até 32 MB |
| Repositório de novels (LNReader) | Aceito |
| `extensionListUrl` externo | **Erro explícito, não suportado** (`client.go:299-302`) |
| Chave de assinatura do repositório | Lida, **nunca verificada** |
| `versionCode` | **Ignorado** |
| Nome de pacote inválido | Entrada descartada |

## 5.2 Sincronização

- `SyncAllRepositories` (`TB/sync/sync.go:562`) busca quatro índices por vez e aplica em ordem.
- **Falha de rede:** o catálogo anterior permanece. É mais seguro do que o Suwayomi. **[C]**
- **Extensão que saiu do índice:** a linha continua como estava. Não existe estado "obsoleta" (F8). **[C]**
- **Atualização:** `needs_update` é uma coluna gerada, `installed_version != version` (`TM/0001`). Compara texto, então um **rebaixamento** no índice também aparece como atualização. **[C]**
- O Moku só atualiza repositórios quando a tela de Extensões abre (`boot.svelte.ts:212-213`, `Extensions.svelte:346`).

## 5.3 Mesmo `packageName` em dois repositórios

`extensions.package_name` é `UNIQUE` global. O `UPSERT` só atualiza se a linha for do mesmo repositório ou de sideload. Caso contrário a entrada é pulada sem erro. **O primeiro repositório vence.** **[X][C]**

Consequências:

- O catálogo nunca mostra a segunda extensão, e não há aviso.
- O dono não muda por acidente: não ocorre tomada de posse entre repositórios remotos.
- **Exceção:** instalar um arquivo local (`UpsertSideloadedExtension`) assume uma linha existente.
- Arquivar o repositório A não libera o pacote para o repositório B.

## 5.4 Instalação

| Etapa | Código |
|---|---|
| Clique | `Extensions.svelte:424` (`mutate`) |
| Resolver o ID | `resolveExtension` (`TB/api/graph/convert.go:722-765`): `"5"`, `"5@77"` ou pacote, este último só se for único |
| Bloquear por extensão | `lockFor("extension:<id>")` (`sync.go:936`) |
| Baixar | `<cache>/ext-<id>-<versão>.<jar\|apk>`. Se o arquivo já existe, é reutilizado |
| Marcar como instalada | `MarkExtensionInstalled`, **antes** do carregamento |
| Carregar na JVM | `LoadExtensions` → `ExtensionRegistry.installAndUse` (`TS/registry/ExtensionRegistry.kt:396`) |
| Gravar variantes | `PersistExtensionVariants` (`sync.go:1171`) |
| Avisar o Moku Sync | `ExtensionsChanged()` |

**Falhas e lacunas:**

- Se o carregamento falha, o erro volta à interface, mas **o banco continua dizendo "instalada"**. **[C]**
- Não há verificação de hash ou assinatura do artefato. **[C]**
- Não se confere se o pacote dentro do artefato é o anunciado no índice. **[C]** A restauração de backup faz essa conferência (`TB/api/rest/portable_backup.go:736-739`).
- Uma recompilação publicada com a mesma versão não é baixada de novo. **[C]**

## 5.5 Atualização, desinstalação, repositório removido

| Operação | Comportamento |
|---|---|
| Atualizar | Baixa primeiro e só então substitui em uso (`sync.go:1285`) |
| Desinstalar | Descarrega, marca `installed = FALSE`, apaga o JAR (`sync.go:996-1025`). Obras, fontes e variantes ficam |
| Arquivar repositório | `archived_at` preenchido, some das listagens. As extensões instaladas continuam ligadas a ele (`sync.go:786`) |
| Cadastrar de novo | Reativa a mesma linha pela `repository_key` |

---

# 6. Modelo de identidade

## 6.1 Identificadores

| Conceito | Quem cria | Escopo | Onde fica | Quando a origem some |
|---|---|---|---|---|
| `repository_id` | SQLite | Local | `repositories.id` | Linha fica arquivada |
| `repository_key` | Go, SHA-256 da URL canônica (`repo:v1:…`) ou `local:sideload:v1` | **Global e estável** | `repositories`, `media_sources`, `extension_source_variants` | Permanece na obra |
| `packageName` | APK/índice | Global, **único no banco** | `extensions.package_name` | Permanece na obra |
| `Extension.id` | SQLite; na API, `"5"` ou `"5@77"` | Local | `extensions.id` | Linha fica com `installed = FALSE` |
| `runtime_id` | Derivado: `ext-<id>` (`TB/sync/runtime_identity.go:12`) | Local | **Não há coluna em produção** | — |
| `sourceId` | Calculado pela extensão (inteiro de 64 bits do ecossistema Mihon) | Global por convenção | `extensions.source_id`, `variants.source_id`, `media_sources.legacy_source_id` | Permanece na obra |
| Variante | `(package_name, source_id)` | Global, **sem repositório** | PK de `extension_source_variants` | `available = FALSE` |
| Obra | SQLite | Local | `media.id` | Permanece |
| `externalId` | Extensão (URL ou caminho) | Por fonte | `media_sources.external_id` | Permanece |
| Capítulo | SQLite, único por `(source_id, external_id)` | Local | `chapters` | Permanece |
| `sync_key` V1 | Trigger/Go: `pacote ␟ externalId` | Entre dispositivos | `media.sync_key` | Permanece |
| Chave V2 | Go (`TB/mokusync/key_v2.go`) | Entre dispositivos | **Não é gravada nem enviada** | — |

**No GraphQL**, `MediaSource` expõe `extensionId`, `sourceId`, idioma, pacote e disponibilidade, **mas não a `repository_key` nem o nome do repositório**. Os dados estão no banco e o Moku não consegue mostrá-los. **[C]**

## 6.2 Colisão de `packageName`: situação por camada

| Pergunta | Resposta |
|---|---|
| O banco guarda as duas? | **Não** **[X]** |
| O catálogo do Moku diferencia? | O código do Moku está pronto (`Extensions.svelte:218`: chave repositório + pacote + idioma), mas nunca recebe a segunda |
| As APIs endereçam a certa? | Sim, por ID local. O nome dos argumentos ainda é `packageName` |
| Artefatos separados? | Sim, `ext-<id>` |
| Locks separados? | Sim |
| O registry carrega as duas? | Sim, há teste **[T]** (`ExtensionRegistryTest.kt`) |
| Classloaders isolados? | Sim **[T]** (`ChildFirstURLClassLoaderTest.kt`) |
| Preferências isoladas? | **Não**: `source_<id>` compartilhado (`TS/grpc/SourcePrefSerde.kt:33-37`) |
| Cookies isolados? | **Não**: um `cookies.json` para tudo (`TS/Bootstrap.kt:56`) |
| Caches da JVM isolados? | Sim, por ID de runtime |
| Sync preserva? | **Não**, a V1 não tem repositório |
| Backup preserva? | `.mokubackup` v3 sim. `.tachibk` não |

## 6.3 Estado da identidade composta (ADR-0001)

| Camada | Esperado | Implementado | Estado | Evidência |
|---|---|---|---|---|
| Chave do repositório | Hash versionado da URL | Igual | Implementada, sem validação integrada | `identity.go:21`, `0041` |
| Arquivamento | Não apagar | Igual | Implementada, sem validação integrada | `sync.go:786` |
| Tabela de extensões | `UNIQUE(repository_id, package_name)` | `UNIQUE(package_name)` | **Não implementada** | `0001`, teste T1 |
| Variantes | PK com `repository_key` | Coluna existe, fora da PK | **Parcial** | `0042`, teste T2 |
| Fonte da obra | Proveniência na identidade | Colunas existem. O índice único ignora o repositório | **Parcial** | `0033`, `0042`, teste T3 |
| Religação | Só no mesmo repositório | Triggers novos corretos, **trigger antigo contorna** | **Parcial, com defeito (F2)** | `0026:154-158` |
| `runtime_id` persistente | UUID local | Derivado do ID da linha | **Parcial** | `runtime_identity.go:12` |
| Código Go para schema composto | — | Detecta o schema em tempo de execução | Implementado, inativo | `TB/db/sqlcgen/extension_identity.go` |
| GraphQL | Endereçar por ID | Sim. Proveniência não exposta | **Parcial** | `convert.go:722` |
| Sandbox: registry, arquivos, locks | Por runtime | Igual | Implementada, testes unitários | `ExtensionRegistry.kt` |
| Sandbox: preferências e cookies | Por runtime | Globais | **Não implementada** | Seção 6.2 |
| Sync V2 | Codec, projeção, capacidade | Só codec e bloqueio | **Parcial** | Seção 15 |
| Backup | Proveniência | v3 | Implementada, sem validação integrada | Seção 14 |
| Restauração de extensões | Por ID de runtime | Ainda usa `packageName` na JVM | **Parcial** | `portable_backup.go:713, 784-787` |

## 6.4 F2: o trigger que contorna a proveniência

`TM/0026_title_sources.sql:154-158` criou `title_sources_relink`:

```sql
CREATE TRIGGER title_sources_relink AFTER INSERT ON extensions
BEGIN
    UPDATE media_sources SET extension_id = NEW.id, extension_removed_at = NULL
    WHERE kind = 'extension' AND package_name = NEW.package_name AND extension_id IS NULL;
END;
```

As migrations 0040 e 0042 criaram triggers novos, que respeitam `repository_key` e `legacy_source_id`. **Nenhuma remove o antigo.** O único `DROP` está no teste do schema sintético futuro (`repository_identity_v2_migration_test.go:593`).

**Experimento [X]** com o schema final 0001–0045:

| Passo | `extension_id` da fonte | `repository_key` |
|---|---|---|
| Obra do repositório A sem extensão vinculada | nulo | A |
| O índice do repositório B publica o mesmo pacote, **sem instalar nada** | **linha de B** | A |

Depois disso, `GetChapterDownloadContext` devolve o runtime de B (`ext-7@10`), ou seja, o leitor usaria a extensão de B. Já `GetMediaByExtensionID` respeita a chave e devolve zero linhas. O sistema fica **contraditório**: a ficha pode mostrar uma lista vazia enquanto o caminho da fonte ativa aponta para o repositório errado.

**Quando pode acontecer:** é preciso que não exista linha de `extensions` para o pacote e que a obra tenha pacote gravado. O caso realista é restaurar um `.mokubackup` cujo repositório A está fora do ar e depois cadastrar um repositório B com o mesmo pacote. O trigger também não confere o ID da fonte: uma obra PT-BR é ligada mesmo que B só tenha outra variante.

---

# 7. Sandbox e runtime

## 7.1 Ciclo de vida

- `SupervisedClient.Ensure` (`TB/sandbox/lifecycle.go:123`) inicia a JVM sob demanda e a reutiliza.
- A JVM encerra após 5 minutos ociosa por padrão (`TB/config/config.go:71-95`). `Hold` a mantém viva durante trabalhos longos.
- Mudar a configuração do Cloudflare ou de memória reinicia a JVM (`TB/server/server.go:373-387`).
- As extensões são carregadas **no primeiro uso**, pelo resolver que consulta o banco (`TB/server/server.go:278-304`).

## 7.2 Isolamento

| Recurso | Isolamento |
|---|---|
| Processo | Separado do servidor. Uma falha da JVM não derruba o Tsunagu |
| Entre extensões | Mesmo processo, um `ChildFirstURLClassLoader` por artefato |
| Uso × remoção | *Access gate* e *lease* por extensão: a remoção espera as chamadas em curso |
| Memória | Limite único da JVM (`sandbox_heap_mb`) |
| Arquivos, rede e sistema | **Sem restrição**: a extensão tem as permissões do usuário **[C]** |

"Sandbox" aqui significa isolamento de falhas e de classes, **não** uma barreira de segurança contra código malicioso.

## 7.3 Carregamento

`ExtensionLoader.load` (`TS/loader/ExtensionLoader.kt:83`) lê o manifesto, cria o classloader, instancia `Source` ou `SourceFactory` e guarda todas as fontes. A preferida é a de idioma `en`, ou a primeira (`ExtensionLoader.kt:54-55`). Uma chamada com `@77` seleciona a fonte pelo ID (`forSourceId`, linha 27). A versão da biblioteca de extensões não é validada.

---

# 8. Sistema de idiomas e variantes

Trata do idioma das **fontes**. A tradução da interface é outra coisa: hoje só há `en.json` e `zh-CN.json`. **Não existe `pt-BR.json`.** **[C]**

## 8.1 De onde vem o idioma

| Etapa | Valor | Observação |
|---|---|---|
| Índice do repositório | `extensions.lang` | Várias fontes → `all` |
| Inspeção do artefato | `extension_source_variants.lang` | **Fonte confiável**: `Source.lang` real |
| Fonte da obra | `legacy_source_id` → variante | O idioma é obtido pela variante |
| Moku | `canonicalLang` (`MO/core/lang.ts:59`) | `pt_BR` → `pt-br`, `multi` → `all`, "Português" → `pt-br` |

A inspeção (`HydrateInstalledExtensionVariants`, `TB/sync/sync.go:1035`) roda em toda inicialização, uma extensão por vez. Se falhar, as variantes ficam `available = FALSE` e **deixam de aparecer**, em vez de mostrar um idioma não verificado (`schema.resolvers.go:1729-1768`).

## 8.2 A preferência altera as consultas?

| Ponto | Efeito real | Evidência |
|---|---|---|
| **Quais** fontes são consultadas (busca e Popular) | **Sim**: só idiomas habilitados | `Search.svelte:279-291` |
| **Ordem** da busca global | **Sim**: fixadas, depois idioma, depois nome. As primeiras começam antes | `keywordRanking.ts:77-105` |
| Ordem do Popular | **Não**: a lista é embaralhada (requisito do usuário) | `Search.svelte:530` |
| "Consultar EN só se PT-BR falhar" | **Não existe** | `KeywordTab.svelte:426` |
| Idioma dos capítulos na ficha | **Não muda** o idioma da fonte aberta, de propósito | `SeriesDetail.svelte:275-291` |
| Rota sem `@sourceId` | Usa a preferida do backend: **EN** | `sync.go:1171-1271` |

Padrão: habilitados `all, en, pt-br`; ordem `pt-br, en, all` (`sourceParticipation.ts:79-81`). **Só esses três valores são aceitos.** Uma fonte `pt` ou `pt-pt` nunca entra na busca global. **[C]**

## 8.3 Casos pedidos

| Caso | Comportamento |
|---|---|
| PT-BR | Variante própria com ID `5@<sourceId>`. Busca e capítulos usam esse ID |
| EN | Igual. Costuma ser a preferida, então tem o ID curto `5` |
| ALL | Fonte cujo próprio idioma é `all`. Participa como última na ordem. Ao abrir, a ficha junta as fontes já anexadas à obra nos idiomas habilitados (`chapterSourceSelection.ts:137-172`) |
| Idioma desconhecido | `unknown`. Não autoriza fallback entre fontes |
| Várias variantes | Cada uma é um item. Tela de Extensões agrupa |
| Fontes com o mesmo nome | Distintas pelo ID |
| `sourceId` igual em dois repositórios com pacotes diferentes | Permitido no banco. **No `.tachibk` é ambíguo** e a obra fica sem vínculo (`TB/backup/import.go:125-137`) |
| Novel com `sourceId = 0` | Tratada à parte, usa o idioma do índice |

## 8.4 F3: a Biblioteca abre pela variante EN

1. A Biblioteca recebe `extensionId = "5"`, sem variante (`TB/api/graph/convert.go:398`).
2. A ficha chama `resolveMedia("5", …)` (`MO/state/series.svelte.ts:618-620`).
3. `resolveExtension("5")` devolve a variante preferida, normalmente EN.
4. `ResolveMediaForExtension` procura a obra **com a fonte EN**. Se a obra só tem PT-BR, não acha **[X]**.
5. O servidor consulta os detalhes na fonte EN pela rede e **anexa uma fonte EN** à obra, com prioridade menor (`TB/titles/titles.go:137-170`).
6. O Moku escolhe corretamente a fonte ativa e pede os capítulos PT-BR.

**O que não quebra:** título, capa e capítulos continuam PT-BR, porque só a fonte ativa altera a obra (`sync.go:1736-1738`). **O que piora:** uma ida à rede na primeira abertura, espera maior se o site estiver lento e uma fonte que o usuário não pediu. Se a consulta EN falhar, o Moku recorre a `libraryEntry`.

## 8.5 Manga Ball e Xcomic (PT-BR)

- **Não há código especial** para nenhum dos dois. "xcomic" só aparece como dado fictício em `extensionHelpers.test.ts`. **[C]**
- A cadeia genérica está correta por leitura: item `5@<id PT-BR>` → busca → `media_sources` com esse ID → capítulos da fonte exata → páginas por `ext-5@<id PT-BR>`. **[C][T]**
- O handoff registra uma falha antiga da Manga Ball: variante `all`, ID `1448906013733277368`, "sql: no rows". Hoje, `syncResolvedMediaSourceChapters` recria o vínculo ausente (`sync.go:1428-1460`). **[D][C]**
- **Conteúdo real em PT-BR: não comprovado.** Se o site devolver inglês para a fonte PT-BR, nenhuma camada percebe.

---

# 9. Fontes e pesquisa

## 9.1 Busca global

| Passo | Comportamento | Evidência |
|---|---|---|
| 1 | Espera 220 ms após a digitação | `keywordSearchPolicy.ts:2` |
| 2 | Uma requisição por fonte, até 4 simultâneas | `keywordSearchPolicy.ts:52-55` |
| 3 | Cada resultado aparece assim que sua fonte responde | `KeywordTab.svelte:426-457` |
| 4 | O Tsunagu resolve `5@77` e chama a fonte exata | `convert.go:722-743` |
| 5 | **Cada resultado é gravado** como obra e fonte, em uma transação por página | `convert.go:916-942` |
| 6 | A identidade da fonte consultada é imposta ao resultado | `applySearchSourceIdentity`, `convert.go:910` |
| 7 | O Moku reordena por semelhança do título, dentro de cada fonte | `keywordRanking.ts:10` |

- **Duplicatas:** resultados iguais em fontes diferentes continuam separados, de propósito. Dentro de uma fonte, são removidos por ID.
- **Mais páginas:** só depois que todas as fontes responderam.
- **Cancelamento:** uma nova busca aborta a anterior. Ao voltar da ficha, a sessão é restaurada da memória e só as fontes pendentes são consultadas.
- **Limpeza:** obras apenas vistas são apagadas após 30 dias, se não houver leitura, pasta, tracker, download ou marcador (`PruneBrowsedMedia`, `media.sql:179-200`).

**Variantes da mesma obra:** se PT-BR e EN da mesma extensão devolvem o mesmo `externalId`, as duas viram fontes de **uma só obra**. O resultado mantém o título e a rota da variante consultada, mas a **capa e o `mediaId` são os da obra**. **[C]**

## 9.2 Filtros nativos e tags

- Na aba Fonte, o Moku lê os filtros da extensão e os envia na busca.
- Na aba Tags, tenta o filtro nativo. Se a fonte não tiver, busca pelo texto da tag ou percorre os populares e confere os gêneros (`TagTab.svelte`, `tagSearch.ts`).

## 9.3 Popular Right Now

| Requisito aprovado **[U]** | Código |
|---|---|
| Fontes embaralhadas | `shuffleItems` ao montar a lista (`Search.svelte:530`) |
| Diversidade | Uma página por fonte, intercalada (`popularPagination.ts:83`) |
| Sem obras repetidas | Por ID e por título normalizado |
| Congelado na sessão | Uma única rodada; depois, `popular_exhausted = true` (`Search.svelte:455-458`) |
| Botão Shuffle | Reordena **o que já foi carregado**, sem nova consulta (`KeywordTab.svelte:591`) |
| Voltar mantém posição | Snapshot em memória (`searchTabSessions.ts`) |

O comentário em `Search.svelte:455-456` diz que uma nova amostra exige reinício "ou Shuffle", mas o Shuffle não busca nada novo. Alterar fontes ou idiomas refaz a amostra. Se uma fonte falha, ela não é tentada de novo na mesma sessão.

---

# 10. Obras e fichas

## 10.1 Modelo

- `media` é a obra. `media_sources` são suas origens, com `priority` única por obra. **A de prioridade 0 é a ativa.**
- Triggers espelham a fonte ativa nas colunas `extension_id` e `external_id` da obra.
- "Na biblioteca" é `media.added_at` preenchido.

## 10.2 Abertura da ficha

1. Rota `/series/{extensionId}/{externalId}?mid={mediaId}`.
2. **A linha da Biblioteca aparece imediatamente** (`SeriesDetail.svelte:244-252`).
3. `loadSeriesMetadata` busca os metadados e os guarda por 5 minutos (ver F3).
4. `selectMediaSourceVariant` escolhe a fonte: a variante da rota ou, com `mid`, a ativa.
5. `applySelectedSourcePresentation` aplica título e descrição da fonte escolhida.
6. Os capítulos dessa fonte são carregados à parte. A ficha não espera por eles.

## 10.3 Obra com extensão ausente

| Situação | Biblioteca | Ficha | Capítulos guardados | Atualizar / ler online |
|---|---|---|---|---|
| Desinstalada | Aparece | Abre | Sim | Não |
| Repositório arquivado, extensão instalada | Aparece | Abre | Sim | **Sim** |
| Variante indisponível | Aparece | Abre com os dados locais | **Pode falhar** | Não |
| Importada sem pacote (`.tachibk`) | Aparece | Abre | Sim | Só após vínculo |

No terceiro caso, a lista pedida por fonte passa por `resolveExtension`, que recusa uma variante indisponível (`convert.go:735-752`). A ficha pode, então, mostrar erro **mesmo com os capítulos no banco**. Como a inspeção inicial marca variantes como indisponíveis quando falha, um problema temporário no artefato basta para isso. **[C]** O efeito visual não foi testado. **[N]**

## 10.4 Migração

| Item | Comportamento |
|---|---|
| Individual | Busca Global em modo de migração, volta à ficha para confirmar |
| Em lote | Trabalho **no servidor**, gravado no banco, até 3 minutos por título, cancelável e retomável (`TB/api/graph/migration.go`) |
| O que muda | A nova fonte é anexada e vira ativa. **A obra mantém o mesmo ID**, e a fonte antiga continua anexada |
| Progresso | Permanece no banco e é relacionado por número de capítulo |
| Favoritos de página | Remapeados pelo Moku (`migrateMedia.ts:28-37`) |

---

# 11. Capítulos e leitor

## 11.1 Lista de capítulos

- **Identidade:** `(source_id, external_id)`. A mesma obra em dois idiomas tem duas listas.
- **Consulta sem fonte:** devolve só a fonte ativa (`ListChaptersByMedia`, `chapters.sql:28-31`).
- **Consulta com fonte:** devolve a fonte exata (`schema.resolvers.go`, `Chapters`).
- **Ordem:** a da fonte. No modo ALL, as fontes são concatenadas pela ordem de idioma.
- **Capítulo que sumiu da fonte:** o estado de leitura passa para o equivalente por número. Baixados são mantidos. Uma lista com menos da metade do tamanho anterior é tratada como parcial.

## 11.2 F1: "Atualizar capítulos" não consulta a fonte

`refreshChapters` (`SeriesDetail.svelte:526-541`) chama `loadChapters(id, true, 'force')`. Desde o commit `ecea92de`, qualquer ficha aberta por uma fonte segue o ramo de `sourceRequests`, em que a rede só é usada nesta condição (`series.svelte.ts:256`):

```ts
if (source.available && syncMode === 'if-empty' && source.chaptersSyncedAt === null)
```

O modo `'force'` nunca a satisfaz.

**Experimento [X]**, com a classe real e um adaptador que registra as chamadas:

| Ação | Chamadas ao servidor |
|---|---|
| Abrir a ficha | `chapters`, `resumePoint` |
| **Atualizar capítulos** | `chapters`, `resumePoint`. **Nenhuma sincronização** |
| Controle: mesma ação sem fonte selecionada | `chapters`, **`syncChapters`**, `resumePoint` |

A tela mostra "capítulos atualizados". O teste existente cobre só a função auxiliar (`seriesChapterSync.test.ts`), que está correta.

**Alcance:** a atualização pela Biblioteca (`Library.svelte:107-108`) e a automática do servidor funcionam, mas **só para a fonte ativa**. Uma variante não ativa, depois da primeira sincronização, **não tem um botão que a atualize**. Ela só é renovada de forma indireta, quando um card da busca, o diagnóstico da Biblioteca ou a tela de migração verifica os capítulos daquela fonte (`mangaInfo(…, true)`). **[C]**

## 11.3 Abrir capítulo e páginas

1. `openReaderForChapter` abre `/media/{mediaId}/{chapterId}`.
2. Se `pageCount` já é conhecido, o Moku monta as URLs sem consultar o servidor (`chapterLoader.ts:36-50`). Senão, pede `chapter { pages }`.
3. As URLs são locais: `/content/{media}/{chapter}/pages/{n}`. **A URL do site nunca chega à interface.**
4. `servePage` (`TB/api/rest/content.go:168`): arquivo baixado, senão a lista de páginas da extensão, senão a imagem pela extensão.
5. A lista de páginas fica 15 minutos em memória (`TB/sandbox/pagecache.go:12`). As imagens ocupam até 128 MB (`segcache.go:120`).
6. Três páginas são adiantadas. Perto do fim, o próximo capítulo começa a carregar.

**Garantia de fonte:** `GetChapterDownloadContext` monta o runtime a partir da fonte **do próprio capítulo** (`chapters.sql:360-386`), não da ativa. **[C]**

**Fallback** (`TB/titles/serving.go`): se a fonte falha, tenta capítulos de mesmo número em outra fonte da obra, **só com idioma conhecido e igual**. `all` e desconhecido não autorizam. O desvio é lembrado por 30 minutos e revalidado. **[T]** (`titles_test.go:967-1063`)

**Cabeçalhos e cookies:** a imagem é pedida pelo cliente HTTP da própria fonte, com os cabeçalhos que ela definiu para cada página. Os cookies são globais (seção 6.2).

## 11.4 F4: retomar uma variante não ativa

A rota do leitor chama `loadSeries({ id })` sem fonte (`src/routes/media/[mediaId]/[chapterId]/+page.svelte`, linhas 30-48). Sem requisições lembradas em memória, só a lista da fonte ativa é carregada. Um capítulo de outra variante gera `Chapter … not found in chapter list`. A Home (`Home.svelte:224-261`) e Recentes (`Recent.svelte:165-180`) têm a mesma limitação.

**Exemplo:** EN ativa, leitura em PT-BR pela ficha, Moku reiniciado, "Continuar" na Home. **[C]** por leitura, não reproduzido em execução.

## 11.5 Progresso

- Gravado no servidor por capítulo, com página e posição.
- **A leitura vale para a fonte lida.** Concluir um capítulo grava só aquela linha (`RecordProgress`, `sync.go:2437-2472`). A cópia para outra fonte, por número, ocorre **apenas ao trocar ou reordenar a fonte ativa** (`carryReadState`, `TB/sync/sources.go:189-243`).
- **Consequência para uma variante não ativa [C]:** o contador de não lidos, que só olha a fonte ativa (`CountUnreadChaptersByMediaIDs`), não diminui, e o `.tachibk` não leva essas leituras. O comentário em `TB/backup/export.go:151` diz que as outras fontes são espelhadas, mas isso só vale depois de uma troca de fonte. O tracker considera todas as fontes (`TB/tracker/progress.go:11`).
- Seek e Chapter Picker estão encerrados pelo usuário e não foram reavaliados. **[U]**

---

# 12. Capas, arte e cache

## 12.1 Origem e ordem de busca

`/proxy/cover/{mediaId}` (`TB/api/rest/covers.go:201-368`):

| Ordem | Campo | Significado |
|---|---|---|
| 1 | `cover_local_path` | Arquivo já salvo |
| 2 | `cover_override` | Capa escolhida pelo usuário |
| 3 | `cover_path` | URL dada pela fonte ativa |
| 4 | `media_sources.cover_url` (ativa) | Reserva |
| 5 | `metadata_links.cover_url` | AniList e similares |

Tenta baixar direto. Se falhar, usa o cliente da extensão, com a variante exata da fonte ativa. Endereços internos são bloqueados. Uma falha é lembrada por 10 minutos.

## 12.2 Proteção contra capa errada

- O arquivo usa o ID da obra, nunca o título. **[C]**
- Um lock por obra evita downloads concorrentes.
- O caminho só é gravado se a origem **não mudou** durante o download (`updateCoverLocalPathIfUnchanged`, `covers.go:149`).
- Mudar a URL na fonte invalida a cópia local, exceto quando há capa personalizada. **[T]** (`cover_cache_invalidation_test.go`)

## 12.3 Requisito: capa imediata na ficha **[U]**

**Implementado no código.** A ficha usa a mesma linha em memória da Biblioteca, o mesmo componente `Thumbnail` e a mesma URL (`resolvedCover` + `id`), então o navegador pode reutilizar a imagem já carregada (`Cache-Control: max-age=86400`). Não há segunda busca à fonte. **[C]**

**Limites:** o reuso visual sem piscar não foi observado em WebView2 **[N]**. A resposta não tem `ETag`, então após 24 horas a imagem é transferida de novo, a partir do disco local.

## 12.4 Por tela

| Tela | Imagem | Observação |
|---|---|---|
| Biblioteca | `/proxy/cover/{id}` | As 12 primeiras têm prioridade |
| Ficha | A mesma | Seção 12.3 |
| Prévia | A mesma | |
| Busca e Popular | A mesma, por obra | Pode mostrar a capa da **variante ativa**, não da consultada |
| Home | A mesma, com ambiência | `CoverAmbience` só é usado em `HeroStage.svelte` **[C]** |
| Candidatas de capa | `/proxy/img/{base64}` | Cache próprio: novo por 7 dias, guardado por 30 |

**Ambiência exclusiva da Home [U]: respeitada.** É o único componente que a importa, e modos antigos são convertidos (`homeHighlights.ts:89-90`).

## 12.5 Pré-aquecimento

Toda obra salva com capa conhecida entra em uma fila de 4 trabalhadores ao iniciar (`cover_warmup.go`). Também entram obras adicionadas, importadas ou recebidas por sync. A inicialização espera essa fila por até 3 minutos (F7).

**Diagnóstico:** `cover_source_perf` e `cover_candidate_perf` registram qual campo forneceu a imagem, sem expor a URL.

---

# 13. Banco de dados e migrations

SQLite com 45 migrations embutidas, aplicadas ao abrir (`TB/db/db.go:47-75`). Até 16 conexões.

## 13.1 Restrições que definem a identidade

| Tabela | Restrição | Conferida no experimento |
|---|---|---|
| `repositories` | `index_url` único, `repository_key` única | T5 |
| `extensions` | `package_name` único global | T1 |
| `extension_source_variants` | PK `(package_name, source_id)` | T2 |
| `media_sources` | Única `(package_name, external_id, COALESCE(legacy_source_id, 0))`, se houver pacote | T3 |
| `media_sources` | Única `(media_id, priority)` | — |
| `media` | `UNIQUE(extension_id, external_id)`, `sync_key` única | T4 |
| `chapters` | `UNIQUE(source_id, external_id)` | — |

**Efeito de T3:** o banco aceita a mesma obra em dois idiomas, mas **não** aceita a mesma tupla vinda de dois repositórios.

## 13.2 Evolução

| Migrations | O que mudou | Risco para dados antigos |
|---|---|---|
| 0001–0022 | Base: repositórios, extensões, obras, capítulos, progresso, downloads, trackers | — |
| 0023–0025 | Moku Sync e sessões de leitura | — |
| **0026** | `media_sources`, capítulos por fonte, espelhamento. Reconstrói tabelas | Obras antigas ganham uma única fonte. **Origem de F2** |
| 0027–0031 | Nomes alternativos, duplicatas, scanlator, índices | — |
| **0032–0033** | `legacy_source_id`, identidade por idioma | Linhas antigas ficam com o ID nulo: idioma original incerto |
| **0034–0036, 0039** | Variantes, disponibilidade, religação | — |
| 0037–0038 | Migração em lote, ajuste do sync | — |
| **0040** | Fontes sem pacote deixam de ser religadas por número | Correto: não adivinha |
| **0041** | `repository_key`, `archived_at`. Duas URLs que viram a mesma chave **abortam com rollback** | Exigiria intervenção manual |
| **0042** | Proveniência em fontes e variantes, preenchida só quando o vínculo é comprovado | O resto fica nulo: "origem desconhecida" |
| 0043–0045 | Índices de desempenho | — |

**Não é possível afirmar quais migrations já rodaram em cada perfil seu.** O arquivo existir não prova que foi aplicado. **[N]**

**Triggers que alteram dados:** espelhamento da fonte ativa, captura para o sync, proveniência na inserção, religação (dois novos corretos e **um antigo indevido**).

---

# 14. Backup e restauração

## 14.1 Formatos

| Conteúdo | `.tachibk` | `.mokubackup` v3 | Snapshot `.db` | Zip de configurações |
|---|---|---|---|---|
| Obras da biblioteca | Sim | Sim (embute o `.tachibk`) | Sim | Não |
| Fontes por obra | **Só uma** | **Só uma** | Todas | Não |
| ID da fonte | Sim | Sim | Sim | Não |
| Pacote e repositório | **Não** | **Sim** | Sim | Não |
| Capítulos e lidos | Sim, **só da fonte ativa** (11.5) | Igual | Tudo | Não |
| Página em que parou | **Não** | **Não** | Sim | Não |
| Histórico de sessões | **Não** | **Não** | Sim | Não |
| Marcador de capítulo | Sim | Sim | Sim | Não |
| Favorito de página | Não | **Não** (ficam fora de `settings`) | Não | Não |
| Categorias | Sim | Sim | Sim | Não |
| Trackers | MAL e AniList | Igual | Sim | Não |
| Capas (arquivo) | Só a URL | **Sim, com SHA-256** | Não | Não |
| Artefatos das extensões | Não | **Sim, com SHA-256** | Não | Não |
| Configurações do Moku | Não | Sim | Não | Sim |

**Atenção:** o `.mokubackup` é chamado de backup completo, mas **não leva a página exata, o histórico nem os favoritos de página**. Conferido em `TB/backup/export.go:171-188`, em `MO/core/backup.ts:12-40` e na estrutura do manifesto (`mokuarchive.go:38-48`). **[C]**

**Limites do `.mokubackup`:** 512 MB, 2.000 capas, 250 extensões, 100 repositórios (`mokuarchive.go:20-36`).

## 14.2 Restauração de `.mokubackup`

1. Valida ZIP, tamanhos, hashes e coerência entre chave e URL.
2. Guarda uma cópia do `.tachibk` embutido.
3. Recria e tenta sincronizar os repositórios. Um repositório fora do ar gera aviso e não interrompe.
4. Instala as extensões do próprio arquivo. **Nunca reatribui um pacote que já é de outro repositório.**
5. Importa as obras em lotes de 25, cada lote em uma transação.
6. Aplica proveniência e variantes, só quando a correspondência é única.
7. Aplica capas, sem substituir as existentes.

## 14.3 Obras sem extensão

| O que se quer saber | Resposta |
|---|---|
| A obra é descartada? | **Não.** Com `.tachibk`, vira uma fonte indisponível, com nome e ID numérico (`import.go:248-301`) |
| Aparece na Biblioteca? | Sim |
| Capítulos, lidos e pastas? | Preservados |
| Capa? | `.mokubackup`: arquivo. `.tachibk`: URL, se o site responder |
| Atualizar ou ler online? | Só com a extensão |
| ID numérico compartilhado por duas extensões? | Tratado como ambíguo. A obra fica sem vínculo **[C]** |
| Entrada local irreconhecível | **Única obra descartada**, com aviso (`import.go:174-180`) |

## 14.4 Reassociação

| Origem | Como volta |
|---|---|
| Extensão desinstalada aqui | Nunca perdeu o vínculo. Basta reinstalar |
| `.mokubackup` v3 | Por pacote + repositório + fonte. **Sujeito a F2** |
| `.tachibk`, extensão já presente e única | Vinculada na importação pelo ID numérico |
| `.tachibk`, extensão instalada depois | **Não é automática.** Continua sem vínculo, de propósito |

No último caso, a saída é a migração manual. **Não há ação específica de "religar à origem"**, nem a tela mostra o ID ou o repositório de origem. **[C]**

O `.tachibk` não tem campo de repositório. O código reconhece isso e não o inventa.

## 14.5 Snapshots

`VACUUM INTO` periódico, com retenção. A restauração é agendada para a próxima inicialização, valida o arquivo, recusa um banco mais novo e guarda `pre-restore-*.db`. Configurações e extensões **deste** dispositivo são mantidas. O estado do sync é reiniciado. **[C][T]**

---

# 15. Moku Sync

## 15.1 Funcionamento

| Tema | Implementação |
|---|---|
| Dispositivo | ID próprio, com nome obrigatório antes de parear |
| Descoberta | mDNS na rede local. Porta 6008 |
| Pareamento | Código temporário trocado por token. O servidor guarda só o hash |
| Troca | HTTP, até 5.000 operações por rodada, espera longa de até 30 s |
| Ordem | Relógio lógico híbrido (`TB/mokusync/hlc.go`) |
| Conflitos | Valor único: vence o mais recente. Conjuntos: adição concorrente sobrevive à remoção |
| Compactação | Descarta remoções vistas por todos. Um dispositivo ausente por mais de 60 dias pode ressuscitar obras |

**Sincroniza:** biblioteca, pastas, progresso, marcador de capítulo, fontes por obra e sua ordem, título, extensão de origem, sessões de leitura.
**Não sincroniza:** configurações, preferências por obra, favoritos de página, downloads, capas.

## 15.2 Chaves V1 em uso

A chave da obra é `pacote ␟ externalId`. **Faltam repositório e idioma.** Consequências: **[C]**

- `mediaBySource` e `resolveChapter` consultam por pacote e `externalId`, sem ordenação (`TB/mokusync/sources.go:44-71`). Com PT-BR e EN na mesma obra, as duas fontes têm a **mesma** chave. A obra é a mesma, mas a leitura de um capítulo com `externalId` igual nos dois idiomas pode ser aplicada a qualquer uma das linhas.
- Uma obra nova recebida é resolvida pelo pacote, na **variante preferida (EN)** (`TB/server/mokusync.go:24-30`). Uma obra lida em PT-BR em um dispositivo pode chegar em inglês ao outro.
- Extensão ausente: a obra fica pendente, e o Moku mostra qual extensão e repositório instalar (`catalog.go:79`).

## 15.3 V2 e negociação

| Peça | Estado |
|---|---|
| Codec de fonte e capítulo | Implementado, com testes unitários |
| Obter a identidade V2 de uma fonte | Implementado, com testes |
| Leitura e escrita com V2 | **Não implementado** |
| Anúncio da capacidade | Lista **vazia de propósito** (`capabilities.go:44-46`) |
| Bloqueio de operações V2 | Implementado: antes de enviar, ao receber e ao responder, dentro da transação |

**Proteção contra versão antiga:** se houver operação V2 e o outro lado não anunciar a capacidade, a troca inteira é recusada, sem aplicação parcial. **[T]** Como nenhuma operação V2 é gerada, hoje isso é só prevenção.

Os testes de codec e de bloqueio **não provam um Sync V2**.

---

# 16. Recursos próprios do fork

| Recurso | Implementação | Estado |
|---|---|---|
| Destaques da Home | `homeHighlights.ts`: 6 origens, até 10 itens, 5 fixados, rotação configurável | Implementado, sem validação integrada |
| Ambiência da Home | `CoverAmbience.svelte`, cor dominante da capa | Implementado e restrito à Home |
| Popular Right Now | Seção 9.3 | Implementado, sem validação integrada |
| Heatmap e detalhe por dia e mês | `ActivityHeatmap.svelte`, `ActivityDayDetail.svelte`, dados no servidor | Implementado, sem validação integrada |
| Recent Activity e Histórico | `ActivityFeed.svelte`, `HistoryTab.svelte` | Implementado |
| Migração em lote com revisão | `SourceMigrateModal.svelte` + trabalho no servidor | Implementado, sem validação integrada |
| Presets do leitor | `ReaderPresetPanel.svelte`, `ReaderPreset` em `settings.ts:143` | Implementado |
| Normalização de páginas | `pageNormalization.ts`, desligada por padrão (`settings.ts:302`) | Implementado, com testes |
| Ajuste e preenchimento | `FitMode`: largura, altura, tela, original, preencher (`settings.ts:12`) | Implementado |
| Long Strip com janela limitada | `stripLoadWindow.ts`, `stripAppendGuard.ts` | Implementado, com testes |
| Lacunas de capítulos | `chapterGaps.ts`, por fonte e idioma | Implementado, com testes |
| Saúde das extensões | `ExtensionHealthPanel.svelte` | Implementado |
| Automação por obra | `TB/automation`, verifica a cada 10 minutos | Implementado |
| Tracking | AniList e MAL, com importação | Implementado |
| Discord Rich Presence | `discord.ts` | Implementado |
| FlareSolverr sempre pronto | `MOKU_AUTO_FLARESOLVERR=1` (`backend.rs:513`), decisão do usuário **[U]** | Implementado, validação pendente |
| Diagnóstico | Métricas, rolagem, escala do Windows, log do servidor | Implementado |
| Anime | Retirado da interface. Código do servidor mantido | Decisão do usuário **[U]** |
| Upscale de páginas, tradução, Preparar capítulos | Só plano. `upscaler.ts` é para vídeo | **Planejado [P]** |

---

# 17. Desempenho e confiabilidade

Leitura de código. **Não há medições novas.** Os números da documentação são históricos e não foram reproduzidos.

## 17.1 Inicialização

Ordem em `TB/server/server.go`: porta → restauração pendente → banco e migrations → ajustes de dados → **inspeção de todas as extensões, uma por vez** (354-371) → Sync → **capas, até 3 minutos** (591-593) → **só então o servidor responde** (616). O Moku espera sem prazo (`backend.rs:608-611`).

A inspeção inicia a JVM e abre cada artefato em toda inicialização, sem reaproveitar o resultado anterior quando o arquivo não mudou. É o melhor alvo para reduzir a abertura. **[I]**

## 17.2 Riscos

| Risco | Situação |
|---|---|
| N+1 na Biblioteca | Evitado: consulta única e DataLoaders |
| N+1 em extensões instaladas | **Presente**: uma consulta de variantes por extensão (`schema.resolvers.go:1736`). Impacto baixo |
| Escrita longa no SQLite | Lotes pequenos no sync (128) e na importação (25) |
| Busca escreve no banco | Uma transação por página, com atalho de leitura quando nada mudou |
| Concorrência com sites | Busca 4, Popular 4, capas 4, índices 4, imagens na JVM 8 |
| Respostas antigas | Tokens, gerações e cancelamento em busca, leitor, ficha e capas **[T]** |
| Trabalho de fundo × leitura | Atualização da biblioteca em sequência. Mídia local só após 20 s ociosos |
| Trabalho duplicado | `media(id)` dispara sincronização da fonte ativa. A prévia usa essa consulta só para listar fontes (`library.ts:200`) |
| Encerramento | Fecha a entrada padrão, espera 5 s, encerra. No Windows, um *job object* garante o fim (`backend.rs:264-305`) |

---

# 18. Testes e CI

## 18.1 Inventário

| Projeto | Arquivos | Testes |
|---|---|---|
| Moku (TypeScript) | 80 | 528 executados |
| Moku (Rust) | 2 | 13 |
| Tsunagu (Go) | 142 | 547 funções |
| Tsunagu (Kotlin) | 27 | 82 anotações `@Test` |

Não há testes de ponta a ponta, nem de interface renderizada.

## 18.2 Cobertura por área

| Área | Coberto | Não coberto |
|---|---|---|
| Repositórios | Canonicalização, reativação, corrida | Índices reais |
| Identidade | Upsert, proveniência, schema sintético composto | **Trigger 0026 no schema de produção** |
| Extensões | Registry, classloader, artefatos legados | Falha após marcar como instalada |
| Idiomas | Seleção de variante, capítulos por idioma, fallback | **Rota base com obra só em PT-BR** (F3) |
| Pesquisa | Ordenação, política, sessões, Popular | Componente completo |
| Ficha e capítulos | Funções puras | **`series.svelte.ts`** (F1), **rota do leitor** (F4) |
| Leitor | Janela, seek, zoom, normalização | Renderização |
| Capas | Invalidação, aquecimento, falhas | Reuso visual |
| Backup | v2, v3, restauração, snapshot | Repositório morto seguido de substituto (F2) |
| Sync | Motor, HTTP, bloqueio V2 | Duas variantes com a mesma chave V1 |
| Desempenho | Benchmarks sintéticos sob demanda | Hardware real |

## 18.3 Workflows

| Workflow | Função |
|---|---|
| Moku `ci.yml` | Tipos, traduções, testes, build do frontend |
| Moku `windows-rust-validation.yml` | Testes Rust no Windows |
| Moku `windows-test-build.yml` | Exige CI aprovado nos SHAs exatos dos dois projetos, compila tudo e gera Setup, SHA-256 e manifesto |
| Tsunagu `ci.yml` | Build, vet, testes, compilação cruzada, testes do sandbox |

CI aprovado **não** substitui a validação manual no Windows. A do Setup atual está pendente. **[D]**

## 18.4 O que foi executado nesta auditoria

| Execução | Resultado |
|---|---|
| Testes unitários do Moku, em cópia descartável | **528 aprovados, 0 falhas** |
| `go test ./...`, em cópia descartável | 14 pacotes aprovados. **Os demais não compilaram** por falta de módulos (rede bloqueada). Não são falhas de teste |
| **E1:** schema 0001–0045 em SQLite na memória, com dados sintéticos | T1–T5 da seção 13.1, F2 da 6.4 e a consulta de F3 |
| **E2:** classe real `SeriesStore`, com adaptador simulado | F1 |

**Limite do E1:** usei os arquivos `.sql` reais, mas refiz em Python a parte em Go da migration 0041, com um hash simplificado. Isso não afeta índices nem triggers.

**Não executados:** testes Kotlin, testes Rust, `svelte-check`, `check:i18n`, qualquer teste em Windows ou com fontes reais.

---

# 19. Matriz completa de funcionalidades

"Sem VI" = implementado, sem validação integrada.

| Área | Funcionalidade | Componentes | Estado | Testes | Evidência |
|---|---|---|---|---|---|
| Repositórios | Cadastrar, atualizar, arquivar, reativar | `Extensions.svelte`, `sync.go` | Sem VI | Sim | 5.1 |
| Repositórios | Mesmo pacote em dois repositórios | `extensions` | **Ausente** | Só schema futuro | 5.3 |
| Repositórios | Índice com lista externa | `client.go` | Ausente | — | 5.1 |
| Repositórios | Verificar assinatura | — | Ausente | — | 5.1 |
| Extensões | Instalar, atualizar, remover | `sync.go`, sandbox | Sem VI | Sim | 5.4 |
| Extensões | Aviso de extensão obsoleta | — | **Ausente** | — | 5.2 |
| Extensões | Instalar por arquivo | `extension_upload.go` | Sem VI | Parcial | 5.3 |
| Extensões | Preferências e login | `ExtensionSettingsPanel.svelte` | Sem VI | Sim | 6.2 |
| Identidade | Runtime por extensão | `runtime_identity.go` | Sem VI | Sim | 6.3 |
| Identidade | Proveniência na obra | `0042` | **Parcial** (F2) | Sim | 6.4 |
| Identidade | Mostrar o repositório de origem | GraphQL | **Ausente** | — | 6.1 |
| Idiomas | Habilitar e ordenar | `GeneralSettings.svelte` | Sem VI | Sim | 8.2 |
| Idiomas | Busca respeita a ordem | `keywordRanking.ts` | Sem VI | Sim | 8.2 |
| Idiomas | Ficha mantém a variante | `chapterSourceSelection.ts` | Sem VI | Sim | 8.3 |
| Idiomas | Padrão PT-BR no backend | `PersistExtensionVariants` | **Ausente** (EN) | — | F6 |
| Idiomas | Manga Ball e Xcomic PT-BR | Cadeia genérica | **Não comprovado** | — | 8.5 |
| Pesquisa | Global, por fonte, por tag | `browse/*` | Sem VI | Sim | 9 |
| Popular | Diversidade e congelamento | `Search.svelte` | Sem VI | Sim | 9.3 |
| Biblioteca | Pastas, filtros, ordenação, seleção | `library/*` | Sem VI | Parcial | 10 |
| Ficha | Abertura imediata | `SeriesDetail.svelte` | Sem VI | Parcial | 10.2 |
| Ficha | **Atualizar capítulos** | `series.svelte.ts` | **Regredido** (F1) | Não detecta | 11.2 |
| Ficha | Várias fontes por obra | `SourcesPanel.svelte`, `titles` | Sem VI | Sim | 10.1 |
| Ficha | Unir e separar obras | `titles/merge.go` | Sem VI | Sim | — |
| Leitor | Single, Double, Long Strip | `media/manga/*` | Sem VI | Parcial | 11.3 |
| Leitor | Seek e Chapter Picker | idem | Validado pelo usuário **[U]** | Sim | 11.5 |
| Leitor | Retomar variante não ativa | rota do leitor | **Parcial** (F4) | Não | 11.4 |
| Leitor | Progresso de variante não ativa na Biblioteca | `chapters.sql`, `sources.go` | **Parcial** (F4) | Não | 11.5 |
| Leitor | Novels | `NovelReader.svelte` | Sem VI | Parcial | — |
| Capas | Proxy, cache, personalização | `covers.go` | Sem VI | Sim | 12 |
| Capas | Capa imediata na ficha | `Thumbnail.svelte` | Sem VI | Não | 12.3 |
| Downloads | Fila, histórico, CBZ | `TB/download` | Sem VI | Sim | — |
| Automação | Atualizar, baixar, apagar | `TB/automation` | Sem VI | Sim | 16 |
| Migração | Individual e em lote | `migration.go` | Sem VI | Sim | 10.4 |
| Backup | `.tachibk` | `TB/backup` | Sem VI | Sim | 14 |
| Backup | `.mokubackup` v3 | idem | Sem VI | Sim | 14 |
| Backup | Página exata e histórico no arquivo portátil | — | **Ausente** | — | 14.1 |
| Backup | Religar à origem pela interface | — | **Ausente** | — | 14.4 |
| Sync | V1 | `TB/mokusync` | Sem VI | Sim | 15 |
| Sync | V2 com repositório | idem | **Parcial** | Só peças | 15.3 |
| Tracking | AniList, MAL | `TB/tracker` | Sem VI | Sim | 16 |
| Home | Destaques, ambiência, heatmap | `home/*` | Sem VI | Sim | 16 |
| Interface | Tradução PT-BR | `i18n/locales` | **Ausente** | — | 8 |
| Futuro | Upscale, tradução, Preparar capítulos | — | Planejado | — | 16 |

---

# 20. Divergências entre código e documentação

| Documento | Afirma | Código atual |
|---|---|---|
| ADR-0001, cópia do Tsunagu | "Nenhuma migration ou mudança funcional iniciada" | 0041 e 0042 existem, e o próprio texto as descreve adiante |
| ADR-0001 × ADR-0001 | Readiness diz que são idênticas | **São diferentes**: 250 e 406 linhas. A do Moku tem a auditoria de 26/12; a do Tsunagu, as de 23/12 |
| ADR-0001 (Moku) | Schema até 0044 | Vai até **0045** |
| ADR-0001 | Religação só pelo mesmo repositório | **F2** |
| `PROJECT_READINESS_MATRIX.md` | Seek e Chapter Picker são P0 | Encerrados, segundo o handoff mais recente |
| `PROJECT_CONTEXT_ARCHIVE` (linha 3431) | A atualização da ficha faz uma sincronização por clique | Não faz nenhuma (F1) |
| `Search.svelte:455-456` | Shuffle traz nova amostra | Só reordena |
| `PROJECT_CONTEXT.md` | Idêntico nos dois forks | **Confirmado** |

---

# 21. Lacunas, riscos e questões não comprovadas

## 21.1 Por gravidade

| Nível | Item |
|---|---|
| **Afeta a leitura agora** | F1, F4 |
| **Pode afetar a leitura** | F3, F6, variante indisponível (10.3), conteúdo real em PT-BR |
| **Integridade** | F2, F5, F9, F10 |
| **Experiência** | F7, F8, origem não exibida, interface sem PT-BR |

## 21.2 Não comprovado

1. Qualquer comportamento em Windows e WebView2.
2. Conteúdo real da Manga Ball e do Xcomic em PT-BR.
3. Resultado dos CIs citados.
4. Reuso visual da capa sem piscar.
5. Tempo real de inicialização com o seu número de extensões.
6. Quais migrations já foram aplicadas nos seus perfis.
7. Se F2 já ocorreu no seu banco. Dá para verificar em uma **cópia**, comparando `media_sources.repository_key` com a chave do repositório da extensão vinculada.

---

# 22. Diagramas

Refletem o código encontrado, não a arquitetura desejada.

### 22.1 Arquitetura geral

```mermaid
flowchart LR
  subgraph PC["Computador do usuário"]
    UI["Moku: Svelte 5 no WebView2"] -->|IPC| RS["Moku: Rust/Tauri"]
    RS -->|"inicia, espera READY"| GO["Tsunagu: Go"]
    UI -->|"GraphQL e REST em 127.0.0.1"| GO
    GO --> DB[("SQLite")]
    GO --> FS["Capas, downloads, artefatos"]
    GO -->|"gRPC com token"| JVM["Sandbox JVM"]
    GO --> FLARE["FlareSolverr"]
    JVM -->|"desafios Cloudflare"| GO
  end
  GO -->|índices e APK/JAR| REPO["Repositórios"]
  JVM -->|páginas e imagens| SITE["Sites das fontes"]
  GO <-->|"Moku Sync, porta 6008"| PEER["Outro Tsunagu"]
```

### 22.2 Inicialização

```mermaid
sequenceDiagram
  participant UI as Moku (UI)
  participant R as Moku (Rust)
  participant T as Tsunagu
  participant J as Sandbox
  UI->>R: start_backend
  R->>T: processo com --data-dir
  T->>T: porta, restauração pendente, migrations
  T->>J: inicia
  loop cada extensão instalada
    T->>J: carrega, lê Source.id e Source.lang, descarrega
  end
  T->>T: Moku Sync
  T->>T: capas salvas (até 3 min)
  T-->>R: TSUNAGU_READY url version
  R->>T: /healthz
  R-->>UI: evento ready
  UI->>T: about
  UI->>T: histórico e biblioteca
```

### 22.3 Cadastro e sincronização de repositório

```mermaid
flowchart TD
  A["Usuário informa a URL"] --> B["RepositoryIdentityKey"]
  B --> C{"Chave já existe?"}
  C -->|Sim| D["Reativa a mesma linha"]
  C -->|Não| E["Cria a linha"]
  D --> F["Busca repo.json, index_v2 ou URL direta"]
  E --> F
  F -->|Falhou| G["Catálogo anterior intacto"]
  F -->|Recebido| H{"Repositório ainda ativo e com a mesma URL?"}
  H -->|Não| I["Descarta o resultado"]
  H -->|Sim| J{"Pacote já pertence a outro repositório?"}
  J -->|Sim| K["Ignorado sem aviso"]
  J -->|Não| L["Insere ou atualiza"]
```

### 22.4 Instalação e carregamento

```mermaid
sequenceDiagram
  participant U as Extensions.svelte
  participant G as GraphQL
  participant S as Syncer
  participant D as SQLite
  participant J as ExtensionRegistry
  U->>G: installExtension("5")
  G->>S: InstallExtensionByID(5)
  S->>S: lock extension:5
  S->>S: baixa ext-5-versão.jar
  S->>D: installed = TRUE
  G->>J: LoadExtensions(ext-5)
  alt carregou
    J-->>G: lista de Sources
    G->>D: grava variantes, preferida EN
    G-->>U: extensão
  else falhou
    J-->>G: erro
    G-->>U: erro
    Note over D: continua marcada como instalada
  end
```

### 22.5 Identidade da extensão em cada camada

```mermaid
flowchart TD
  RK["repository_key<br/>global"] --> EXT
  PK["packageName<br/>único global"] --> EXT["extensions.id = 5<br/>local"]
  EXT --> GQL["GraphQL: 5 ou 5@77"]
  EXT --> RT["Runtime: ext-5 ou ext-5@77"]
  SID["sourceId = 77<br/>global"] --> GQL
  SID --> RT
  RT --> FILE["Arquivo ext-5-versão.jar"]
  RT --> CL["Classloader, locks, caches"]
  SID --> PREF["Preferências source_77<br/>sem repositório"]
  RT -.->|não separa| CK["cookies.json global"]
  RK --> PROV["media_sources: pacote, sourceId,<br/>repository_key, externalId"]
  PK --> SYNC["Sync V1: pacote + externalId<br/>sem repositório nem sourceId"]
```

### 22.6 Execução e isolamento no sandbox

```mermaid
flowchart LR
  REQ["gRPC: ext-5@77"] --> SPLIT["Separa runtime e sourceId"]
  SPLIT --> GATE["Access gate de ext-5"]
  GATE --> LOADED{"Carregada?"}
  LOADED -->|Não| RES["Go informa o artefato"] --> CL["ChildFirstURLClassLoader"]
  LOADED -->|Sim| SEL
  CL --> SEL["Source com id 77"]
  SEL --> HTTP["Cliente HTTP e cabeçalhos da fonte"]
  HTTP --> SHARED["Cookies e preferências compartilhados"]
```

### 22.7 Seleção de variante de idioma

```mermaid
flowchart TD
  A["Variantes disponíveis"] --> B["Remove idiomas não habilitados"]
  B --> C["Ordena: fixadas, PT-BR, EN, ALL, nome"]
  C --> D["Consulta todas, 4 por vez"]
  D --> E["Resultado guarda 5@sourceId"]
  E --> F["Ficha"]
  F --> G{"Rota tem @sourceId?"}
  G -->|Sim| H["Usa exatamente essa variante"]
  G -->|"Não, e tem mid"| I["Usa a fonte ativa da obra"]
  I --> J["Metadados: backend tenta antes a preferida, EN (F3)"]
  H --> K{"Idioma é ALL?"}
  I --> K
  K -->|Não| L["Só os capítulos dessa fonte"]
  K -->|Sim| M["Junta as fontes anexadas nos idiomas habilitados"]
```

### 22.8 Pesquisa e resolução da fonte

```mermaid
sequenceDiagram
  participant K as KeywordTab
  participant G as Tsunagu
  participant D as SQLite
  participant J as Sandbox
  K->>K: 220 ms de espera
  par até 4 fontes
    K->>G: search("5@77", texto, página 1)
    G->>D: resolve linha 5 e variante 77
    G->>J: Search(ext-5@77)
    J-->>G: resultados
    G->>D: grava media e media_sources
    G-->>K: resultados com a origem 5@77
    K->>K: ordena por semelhança e mostra
  end
```

### 22.9 Abertura da ficha e capa

```mermaid
sequenceDiagram
  participant B as Biblioteca
  participant F as Ficha
  participant W as WebView
  participant G as Tsunagu
  B->>W: /proxy/cover/42?id=42
  W->>G: primeira vez
  G-->>W: arquivo local, válido por 24 h
  B->>F: abre a obra 42
  F->>F: usa a linha em memória
  F->>W: mesma URL
  W-->>F: imagem já carregada
  F->>G: resolveMedia e capítulos, sem bloquear
```

### 22.10 Capítulo e páginas

```mermaid
sequenceDiagram
  actor U as Usuário
  participant L as Leitor
  participant G as Tsunagu
  participant D as SQLite
  participant J as Sandbox
  participant S as Site
  U->>L: clica no capítulo 900
  L->>G: chapter(900) pages
  G->>D: fonte do próprio capítulo
  D-->>G: ext-5@77, externalId, capítulo
  G->>J: GetPageURLs
  J->>S: página do capítulo
  J-->>G: lista (15 min em memória)
  G-->>L: /content/42/900/pages/1..n
  L->>G: página 1
  alt baixada
    G-->>L: arquivo local
  else online
    G->>J: GetImageBytes
    J->>S: cabeçalhos e cookies da fonte
    S-->>J: imagem
    J-->>G: bytes
    G-->>L: imagem
    G->>J: adianta 3 páginas
  end
  opt a fonte falhou
    G->>D: outra fonte, mesmo número e mesmo idioma
  end
```

### 22.11 Persistência e proveniência

```mermaid
erDiagram
  repositories ||--o{ extensions : "repository_id"
  extensions ||--o{ extension_source_variants : "extension_id, anulável"
  extensions |o--o{ media_sources : "extension_id, anulável"
  media ||--|{ media_sources : "priority 0 é a ativa"
  media_sources ||--o{ chapters : "source_id"
  chapters ||--o| reading_progress : "chapter_id"
  repositories {
    int id
    text index_url UK
    text repository_key UK
    time archived_at
  }
  extensions {
    int id
    text package_name UK
    int source_id
    bool installed
  }
  extension_source_variants {
    text package_name PK
    int source_id PK
    text repository_key
    text lang
    bool available
  }
  media_sources {
    int id
    text package_name
    text external_id
    int legacy_source_id
    text repository_key
    text repository_name
  }
  media {
    int id
    text sync_key UK
    time added_at
  }
```

### 22.12 Backup e restauração com fonte ausente

```mermaid
flowchart TD
  A["Arquivo"] --> B{"Formato"}
  B -->|.mokubackup v3| C["Valida hashes"]
  C --> D["Repositórios e extensões"]
  D --> E["Obras"]
  E --> P["Proveniência e capas"]
  B -->|.tachibk| F{"ID da fonte é único aqui?"}
  F -->|Sim| G["Vincula"]
  F -->|"Não ou ausente"| H["Obra preservada, fonte indisponível"]
  P --> I{"Extensão disponível?"}
  I -->|Sim| G
  I -->|Não| J["Obra preservada, repository_key guardada"]
  J --> K["Depois surge o mesmo pacote"]
  K -->|"Trigger de 0042: mesmo repositório"| G
  K -->|"Trigger de 0026: qualquer repositório"| X["Vínculo indevido (F2)"]
```

### 22.13 Moku Sync e capacidades

```mermaid
sequenceDiagram
  participant A as Dispositivo A
  participant B as Dispositivo B
  A->>B: pareamento com código
  B-->>A: token
  A->>A: triggers registram mudanças, viram operações
  opt existe operação V2 (hoje nunca)
    A->>B: Hello
    B-->>A: capacidades = lista vazia
    A->>A: interrompe, pede atualização
  end
  A->>B: operações V1 e vetor de versão
  B->>B: verifica, aplica e projeta em uma transação
  B-->>A: o que falta em A
  opt extensão ausente em B
    B->>B: fica pendente e mostra o que instalar
  end
```

---

# 23. Mapa de arquivos, símbolos e referências

## 23.1 Moku

| Assunto | Arquivo | Símbolos |
|---|---|---|
| Processo do servidor | `MR/backend.rs:463-660` | `start`, `clear_stale_server`, `shutdown_child` |
| Perfil isolado | `MR/backend.rs:182-262` | `resolve_tsunagu_data_dir` |
| Inicialização | `MO/state/boot.svelte.ts:152-211` | `onServerConnected`, `handleProbeSuccess` |
| Idioma | `MO/core/lang.ts:59` | `canonicalLang` |
| Escolha da variante | `MO/core/sourceVariantSelection.ts:11-36` | `selectMediaSourceVariant` |
| Fontes dos capítulos | `MO/core/chapterSourceSelection.ts:137-172` | `buildChapterSourceRequests` |
| Participação e ordem | `MO/components/browse/lib/sourceParticipation.ts:79-148` | `orderSourcesByGlobalLanguage` |
| Busca | `MO/components/browse/KeywordTab.svelte:380-467` | `kwDoSearch` |
| Popular | `MO/components/browse/Search.svelte:367-545` | `popular_fanOut`, `popular_run` |
| Ficha | `MO/components/series/SeriesDetail.svelte:232-374` | `open`, `refreshChapters` |
| Capítulos | `MO/state/series.svelte.ts:189-382` | `loadChapters` |
| Metadados | `MO/state/series.svelte.ts:607-641` | `loadSeriesMetadata` |
| Páginas | `MO/components/media/manga/lib/chapterLoader.ts:29-53` | `getPagesForChapter` |
| Imagens | `MO/core/cache/imageCache.ts:119` | `getBlobUrl`, até 48 em memória |
| Capa | `MO/components/shared/manga/Thumbnail.svelte` | `withBust` |
| Extensões | `MO/components/extensions/Extensions.svelte:366-430` | `addRepo`, `mutate` |
| Migração | `MO/components/shared/manga/lib/migrateMedia.ts:44` | `migrateMedia` |
| Backup | `MO/core/backup.ts:12-77` | `exportPortableMokuBackup` |

## 23.2 Tsunagu

| Assunto | Arquivo | Símbolos |
|---|---|---|
| Composição | `TB/server/server.go:105-625` | `Start` |
| Identidade do repositório | `TB/repository/identity.go:21` | `RepositoryIdentityKey` |
| Índices | `TB/repository/client.go:162-302` | `FetchIndexContext` |
| Repositórios | `TB/sync/sync.go:347-600` | `ensureRepository`, `applyRepoIndexForSnapshot` |
| Extensões | `TB/sync/sync.go:936-1330` | `InstallExtensionByID`, `HydrateInstalledExtensionVariants`, `PersistExtensionVariants` |
| ID de runtime | `TB/sync/runtime_identity.go:12-30` | `RuntimeExtensionIDForExtension` |
| Endereçamento | `TB/api/graph/convert.go:706-765` | `resolveExtension`, `graphExtensionVariantID` |
| Resultado da busca | `TB/api/graph/convert.go:910-942` | `toSearchResponse` |
| Obra por fonte exata | `TB/sync/sync.go:1428-1551` | `ResolveMediaForExtension` |
| Fontes da obra | `TB/titles/titles.go:44-190` | `ForSource`, `create` |
| Fonte que serve a página | `TB/titles/serving.go:117-266` | `Candidates`, `Try` |
| Alternativas por idioma | `TB/db/queries/chapters.sql:115-170` | `ListChapterAlternates` |
| Páginas | `TB/api/rest/content.go:168-300` | `servePage` |
| Capas | `TB/api/rest/covers.go:201-405` | `CoverProxyHandler` |
| Aquecimento | `TB/api/rest/cover_warmup.go` | `CoverWarmup` |
| Migração | `TB/api/graph/migration.go:17-400` | `migrateOne`, `runMigration` |
| `.tachibk` | `TB/backup/export.go:44`, `import.go:59-417` | `Export`, `ImportDB` |
| `.mokubackup` | `TB/backup/mokuarchive.go`, `TB/api/rest/portable_backup.go:593-1075` | `ReadMokuArchive`, `restorePortable…` |
| Snapshot | `TB/backup/restore.go:27-316` | `Inspect`, `ApplyPending`, `adopt` |
| Sync | `TB/mokusync/exchange.go:55-140`, `sources.go`, `capabilities.go`, `key_v2.go` | `Serve`, `mediaBySource` |
| Trigger de F2 | `TM/0026_title_sources.sql:154-158` | `title_sources_relink` |

## 23.3 Sandbox

| Assunto | Arquivo | Símbolos |
|---|---|---|
| Carregamento | `TS/loader/ExtensionLoader.kt:27-160` | `load`, `forSourceId`, `preferredLang` |
| Isolamento de classes | `TS/loader/ChildFirstURLClassLoader.kt` | — |
| Registro | `TS/registry/ExtensionRegistry.kt:53-474` | `acquire`, `installAndUse`, `uninstall` |
| Preferências | `TS/grpc/SourcePrefSerde.kt:27-37` | `prefsFor` |
| Páginas e imagens | `TS/grpc/ExtensionServiceImpl.kt`, `PageResolution.kt:17` | — |
| Cookies | `TS/Bootstrap.kt:56` | `NetworkHelper` |

## 23.4 Documentação consultada

Integral ou nos trechos relevantes: `DOCUMENTATION_INDEX.md`, `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `PROJECT_READINESS_MATRIX.md`, ADR-0001 (as duas cópias), `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `PROJECT_CONTEXT_ARCHIVE_2026-12-20.md`, `docs/TRANSLATING.md`, `README.md`. Os arquivos longos de histórico **não foram lidos de ponta a ponta**: usei buscas dirigidas.

## 23.5 Perguntas da seção 20 do pedido

| Pergunta | Onde |
|---|---|
| Como o Moku inicia e fala com o Tsunagu? | 3, 17.1, 22.2 |
| Como os repositórios são cadastrados? | 5.1 |
| Como as extensões são identificadas e instaladas? | 5.4, 6 |
| Como a identidade atravessa as camadas? | 6, 22.5 |
| Como os idiomas são separados e selecionados? | 8 |
| Como cada obra mantém sua origem? | 6.1, 10.1, 13 |
| Como a pesquisa chega à fonte correta? | 9.1 |
| Como a ficha recebe metadados e capa? | 10.2, 12 |
| Como capítulos e páginas são recuperados? | 11 |
| Como o backup preserva obras e proveniência? | 14 |
| Como a obra funciona sem a extensão? | 10.3, 14.3 |
| Como Sync e migrations preservam relações? | 13.2, 15 |
| Que recursos próprios existem? | 16 |
| O que falta implementar ou validar? | 19, 21 |
