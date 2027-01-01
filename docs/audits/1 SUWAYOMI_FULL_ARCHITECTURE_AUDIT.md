# Auditoria técnica do Suwayomi: extensões, identidade, idiomas, obras e entrega de conteúdo

**Tarefa 1 de 3.** Auditoria somente de leitura. Nenhum código, banco ou extensão foi alterado e nenhum teste do Suwayomi foi executado. As conclusões vêm da leitura do código e dos testes existentes.

## 0. Versões analisadas e convenções

| Repositório | Branch | Commit | Data do commit | Referência |
|---|---|---|---|---|
| Suwayomi-Server | `master` | `5e35b798c08547df74faa56e717eb557100d3595` | 2026-12-28 | 174 commits após `v2.4.2366` |
| Suwayomi-WebUI | `master` | `c975a2d604df2e260f13b241a44b213ea81951c8` | 2026-12-28 | 104 commits após `v20260929.01` |

O `master` está à frente da última tag. Uma instalação estável pode não ter tudo o que está descrito aqui, em especial as migrations mais recentes.

**Classificação da evidência**

| Marca | Significado |
|---|---|
| **[C]** | Confirmado pelo código |
| **[T]** | Confirmado por teste existente no repositório (lido, não executado) |
| **[D]** | Descrito em documentação ou changelog oficial |
| **[I]** | Inferência técnica a partir do código |
| **[N]** | Não foi possível comprovar |

**Prefixos de caminho**

| Prefixo | Caminho |
|---|---|
| `S/` | `server/src/main/kotlin/suwayomi/tachidesk/` |
| `M/` | `server/src/main/kotlin/suwayomi/tachidesk/manga/` |
| `K/` | `server/src/main/kotlin/eu/kanade/tachiyomi/` |
| `MIG/` | `server/src/main/kotlin/suwayomi/tachidesk/server/database/migration/` |
| `TST/` | `server/src/test/kotlin/suwayomi/tachidesk/` |
| `W/` | `src/` do Suwayomi-WebUI |

`Arquivo.kt:120-140` indica as linhas no commit acima.

---

## Resumo: as respostas principais

1. **O repositório é identificado pela URL do índice.** O código atual chama o repositório de *Extension Store*. A chave é `ExtensionStoreTable.indexUrl`, única e comparada como texto exato. Não há normalização geral de URL. **[C]**
2. **A extensão é identificada só por `pkgName`, em escopo global.** Desde a migration M0060 há `UNIQUE(pkg_name)` no banco. O repositório é um atributo da linha, não parte da identidade. **[C]**
3. **Dois repositórios com o mesmo `pkgName` não coexistem.** Na atualização do catálogo sobra a entrada de maior `versionCode`; em empate, a primeira encontrada. O usuário não escolhe e não é avisado. **[C]**
4. **A fonte é identificada por um `Long` global.** Por padrão ele é derivado de nome, idioma e `versionId`. Não inclui pacote nem repositório. **[C]**
5. **A obra é localizada pelo par (`source`, `url`)** e recebe um `id` inteiro local. O par é usado em consultas, mas não tem restrição única no banco. **[C]**
6. **A obra não depende da extensão no banco.** `MangaTable.source` não é chave estrangeira. Desinstalar a extensão preserva obra, capítulos, progresso e downloads. **[C]**
7. **A religação é automática e por ID de fonte.** Qualquer extensão instalada que registre o mesmo `Long` passa a atender a obra, venha do repositório que vier. **[C]**
8. **Não há prioridade de idiomas nem fallback para `ALL`.** Existe apenas um conjunto de idiomas habilitados, usado como filtro na WebUI. `all` é um valor comum desse conjunto. **[C]**
9. **A capa é ligada ao `id` local da obra**, nunca ao título. O servidor a guarda em arquivo com esse nome. **[C]**
10. **O backup guarda `source`, `url` e nome da fonte.** Não guarda `pkgName` nem repositório. **[C]**
11. **A migração entre fontes roda na WebUI**, não no servidor. O servidor só fornece as operações elementares. **[C]**

**Pontos frágeis relevantes para um fork** (detalhes na parte K):

- Uma falha temporária ao buscar um repositório é indistinguível de "o repositório não publica mais nada": as extensões instaladas viram obsoletas e as não instaladas somem da lista.
- A assinatura do repositório é guardada, mas nunca verificada.
- O cache de páginas usa nomes de fonte, obra e capítulo como caminho, e nomes podem colidir.
- A URL de página usa a posição do capítulo na lista, que muda quando a lista muda.

---

# A. Visão geral da arquitetura

## A.1 Divisão de responsabilidades

| Camada | Responsabilidade | Onde |
|---|---|---|
| WebUI (React) | Filtros por idioma, fontes fixadas e habilitadas, pesquisa global (uma requisição por fonte), migração, leitor, cache de imagens no navegador | `W/features/*`, `W/lib/requests/RequestManager.ts` |
| API GraphQL | Consultas e mutações sobre extensões, stores, fontes, obras, capítulos, backup | `S/graphql/**` |
| API REST | Ícone de extensão, capa, página, CBZ | `M/MangaAPI.kt:17-35` |
| Serviços | Catálogo, instalação, pesquisa, obra, capítulo, página, download, backup, sync | `M/impl/**` |
| Runtime de extensões | Conversão DEX→JAR, classloader, instanciação, cache de fontes, na **mesma JVM do servidor** | `M/impl/util/PackageTools.kt`, `ChildFirstURLClassLoader.kt`, `source/GetSource.kt` |
| Contrato de fontes | `Source`, `CatalogueSource`, `HttpSource`, `ConfigurableSource`, mantidos no namespace `eu.kanade.tachiyomi` para compatibilidade binária | `K/source/**` |
| AndroidCompat | Implementa as classes Android de que as extensões precisam | módulo `AndroidCompat/` |
| Persistência | H2 em arquivo ou PostgreSQL, via Exposed | `S/server/database/DBManager.kt:41-130` |

## A.2 O que é próprio e o que é compatibilidade

- **Formato Tachiyomi/Mihon:** o APK, o manifesto (`tachiyomi.extension`, `tachiyomi.extension.class`, `tachiyomi.extension.nsfw`), a interface de fontes e o algoritmo do ID de fonte. **[C]** `PackageTools.kt:45-55`, `HttpSource.kt:68-104`
- **Formato *Extension Store*, API 1.6:** o changelog o descreve como o sistema do Mihon. As chaves novas são `tachiyomix.name`, `tachiyomix.extensionLib` e `tachiyomix.contentWarning`. **[C][D]**
- **Próprio do Suwayomi:** o banco, a API, o catálogo em `ExtensionTable`, a conversão para JAR, o cache de fontes, a tabela de fontes "stub", os usuários e a sincronização.
- Bibliotecas do intervalo **1.3 a 1.6** são aceitas. **[C]** `PackageTools.kt:54-55`, verificação em `Extension.kt:403-409`

## A.3 Isolamento

As extensões **não** rodam em processo separado. Cada JAR tem seu próprio classloader, mas compartilha com o servidor a memória, o cliente HTTP base, o armazenamento de cookies e as permissões do processo. **[C]**

---

# B. Modelo de identidade

## B.1 Tabela de identificadores

| Identificador | Onde nasce | Escopo | Persistência | Estável? | Duplicidade |
|---|---|---|---|---|---|
| `indexUrl` | URL do usuário, possivelmente trocada pelo servidor ao resolver o índice | Global na instalação | `ExtensionStoreTable.index_url`, coluna `Extension.store_index_url`, configuração `extensionStores` | Sim, até o repositório apontar para `index_v2` | Bloqueada por índice único |
| `signingKey` | Índice do repositório | Atributo do repositório | `ExtensionStoreTable.signing_key` | Pode mudar a cada atualização | Permitida; não identifica nada |
| `pkgName` | Índice e, na instalação, o manifesto do pacote | **Global** | `ExtensionTable.pkg_name` | Sim, enquanto o autor não renomear | `UNIQUE` desde M0060 |
| `ExtensionTable.id` | Banco | Local | Chave primária; referenciada por `SourceTable.extension` | Não entre instalações | Não se aplica |
| `apkName` | Nome do arquivo da URL, com versão | Local | `ExtensionTable.apk_name` | Muda a cada versão; `null` se não instalada | Sem restrição |
| `classFQName` | Manifesto | Extensão | `ExtensionTable.class_name` | Pode mudar | Sem restrição |
| `name` | Índice ou manifesto | Apresentação | `ExtensionTable.name` | Pode mudar | Permitida |
| `versionCode` | Índice ou manifesto | Extensão | `ExtensionTable.version_code` | Muda por definição | Permitida; decide atualização |
| `Source.id` | Código da extensão, via `generateId` ou valor fixo | **Global** | `SourceTable.id`, `StubSourceTable.id`, `Manga.source`, `SourceMeta.source_ref`, nome do arquivo de preferências | Sim, enquanto nome, idioma e `versionId` não mudarem | `UNIQUE` desde M0066 |
| `Manga.url` | Extensão | Dentro da fonte | `MangaTable.url` | Depende do site e da extensão | Sem restrição única com `source` |
| `Manga.id` | Banco | Local | Chave primária; usado em capa, API e WebUI | Não entre instalações | Não se aplica |
| `Chapter.url` | Extensão | Dentro da obra | `ChapterTable.url` | Depende da fonte | `UNIQUE(url, manga)` desde M0040 |
| `Chapter.id` | Banco | Local | Chave primária | Muda se a URL do capítulo mudar | Não se aplica |
| `Chapter.sourceOrder` | Posição na lista | Dentro da obra | `ChapterTable.source_order` | **Não** | Sem restrição |
| `Page.index` | Posição | Dentro do capítulo | `PageTable.index` | Recriado a cada busca de páginas | `UNIQUE(index, chapter)` desde M0050 |

Fontes: `M/model/table/*.kt`; restrições em `MIG/M0040:16-17`, `M0050:26`, `M0058:17`, `M0060:17-19`, `M0066:575`.

## B.2 Como o ID de fonte é calculado

`HttpSource.kt:68` define `id = generateId(name, lang, versionId)`. O método (`:97-104`) calcula MD5 de `nome em minúsculas/idioma/versionId`, usa os 8 primeiros bytes e zera o bit de sinal. **[C]**

Consequências:

- Nome e idioma iguais em extensões diferentes geram **o mesmo ID**. O pacote não entra no cálculo.
- `Foo` em `pt-BR` e `Foo` em `en` têm IDs diferentes.
- Renomear a fonte ou mudar o código de idioma muda o ID, a menos que a extensão fixe um valor.
- `id` é `open`: uma extensão pode declarar qualquer número.

## B.3 Identidade interna × apresentação

| Identifica de fato | Apenas apresentação |
|---|---|
| `indexUrl`, `pkgName`, `Source.id`, (`source`, `url`), (`manga`, `chapter.url`), IDs locais | Nome da extensão, nome da fonte, `displayName`, `badgeLabel`, título, nome do capítulo, scanlator, idioma |

**Exceção importante:** os caminhos em disco de downloads e do cache de páginas são montados com os valores da coluna da direita. Ver G.6. **[C]**

---

# C. Sistema de extensões

## C.1 Repositórios

### Cadastro

`ExtensionStoreMutation.addExtensionStore` (`S/graphql/mutations/ExtensionStoreMutation.kt:36-51`) chama `ExtensionStoreService.fetch`, depois `upsert`, depois `syncDbToPrefs`. Exige a permissão `MANAGE_EXTENSION_STORES`. **[C]**

`fetch` (`M/impl/extension/ExtensionStoreService.kt:47-92`) detecta o formato pelo primeiro byte, após descompactar gzip se necessário:

| Primeiro byte | Interpretação | Resultado |
|---|---|---|
| `[` | Índice legado | A URL precisa terminar em `/index.min.json`; o servidor a troca por `/repo.json` e lê os metadados |
| `{` | `repo.json` legado ou *store* JSON | Tenta o legado e depois o formato novo |
| Outro | Protobuf | Decodifica como `NetworkExtensionStore` |

Se o `repo.json` tiver `index_v2`, a função chama a si mesma com essa URL (`:81-83`). A identidade gravada passa a ser a URL nova.

### Validação e normalização

- A única reescrita é `index.min.json` → `repo.json`. **[C]** `:57-60`
- Não há remoção de espaços, barra final, `http`/`https`, maiúsculas ou parâmetros. Duas URLs que servem o mesmo conteúdo viram dois repositórios. **[C]**
- A validação é implícita: se baixar e decodificar funcionar, a URL é aceita.

### Dados do repositório × dados da extensão

| Repositório (`ExtensionStoreTable`) | Extensão (`ExtensionTable`) |
|---|---|
| `index_url`, `name`, `badge_label`, `signing_key`, contatos, `is_legacy`, `extension_list_url` | `pkg_name`, `name`, versões, `lang`, `content_warning`, `apk_url`, `jar_url`, `icon_url`, estados, `store_index_url` |

`Extension.store_index_url` é texto indexado, **não** chave estrangeira (`ExtensionTable.kt:14`). Remover o repositório não remove extensões em cascata.

### Dupla persistência

A lista também existe na configuração `serverConfig.extensionStores`. `syncDbToPrefs` e `syncPrefsToDb` (`ExtensionStoreService.kt:156-214`) mantêm os dois lados. Mudanças na configuração disparam `syncPrefsToDb` (`ServerSetup.kt:497-499`).

### Remoção e nova adição

1. `removeExtensionStore` apaga só a linha do repositório (`ExtensionStoreMutation.kt:70-88`). As extensões ficam intactas naquele momento. **[C]**
2. Na próxima busca do catálogo, os pacotes ausentes de todos os repositórios são tratados assim (`ExtensionsList.kt:121-124` e `:224-241`):
   - **não instalados:** a linha é apagada;
   - **instalados:** `isObsolete = true`; continuam funcionando.
3. Ao readicionar, as linhas voltam a ser criadas ou atualizadas. `isObsolete` volta a `false` se o `versionCode` oferecido for maior ou igual ao instalado (`:161-165`). **[C]**

## C.2 Catálogo

`ExtensionsList.fetchExtensions` (`M/impl/extension/ExtensionsList.kt:40-54`):

1. `getAndRefresh` busca de novo os metadados de cada repositório.
2. `getExtensions` obtém a lista de cada um, por `extensionListUrl`, pela lista embutida ou por `index.min.json` (`ExtensionStoreService.kt:216-255`).
3. Junta tudo e chama `updateExtensionDatabase`.

`updateExtensionDatabase` (`:96-241`) roda sob mutex e em uma transação:

- **Deduplica por pacote:** `groupBy { pkgName }` e `maxBy { versionCode }` (`:99-104`).
- Grava nome e idioma de todas as fontes anunciadas em `StubSourceTable` (`:105-111`).
- **Instaladas:** atualiza ícone, repositório e URLs; recalcula `hasUpdate`.
- **Não instaladas:** sobrescreve todos os campos.
- **Novas:** insere. **Ausentes:** apaga ou marca como obsoletas.

### Falhas de rede

`getAndRefresh` captura a exceção, escreve no log e devolve `null` para o repositório com falha (`ExtensionStoreService.kt:147-150`). `fetchExtensions` faz o mesmo com a lista (`ExtensionsList.kt:47-51`). A lista final segue para `updateExtensionDatabase` **sem distinguir falha de ausência**. **[C]**

Resultado, com um repositório fora do ar:

- extensões instaladas dele ficam marcadas como obsoletas;
- extensões não instaladas dele são apagadas do catálogo;
- a próxima busca bem-sucedida desfaz as duas coisas;
- a API não expõe um estado "repositório indisponível"; há apenas log. **[C]**

### Estados

| Estado | Representação |
|---|---|
| Disponível | Linha com `isInstalled = false` |
| Instalada | `isInstalled = true`, `apkName` preenchido, linhas em `SourceTable` |
| Com atualização | `hasUpdate = true` **e** entrada em `ExtensionsList.updateMap`, que só existe em memória |
| Obsoleta | `isObsolete = true` |
| Carregada | Sem coluna; entrada em `PackageTools.jarLoaderMap` e em `GetSource.sourceCache` |

`updateExtension` exige a entrada em `updateMap` (`Extension.kt:772-776`). Após reiniciar, `hasUpdate` pode estar verdadeiro no banco, mas a atualização só funciona depois de buscar o catálogo de novo. **[C]**

## C.3 Mesmo `pkgName` em dois repositórios

| Pergunta | Resposta | Prova |
|---|---|---|
| Aceita as duas? | Não | `ExtensionsList.kt:99-104` |
| Uma substitui a outra? | Sim, a de maior `versionCode` | mesma linha |
| Alguma é ignorada? | Sim, em silêncio; empate fica com a primeira | `maxBy` retorna o primeiro máximo |
| Há seleção explícita? | Não | Nenhuma API recebe repositório ao instalar: `installExtension(pkgName)` |
| O banco diferencia? | Não | `UNIQUE(pkg_name)`, `MIG/M0060:17-19` |
| Instaladas ao mesmo tempo? | Não | `upsert(keys = pkgName)`, `Extension.kt:536` |
| Como evita misturar estado? | Não precisa evitar, pois só uma existe. Mas a substituta **herda** o estado | Preferências por `source_<id>`, `ConfigurableSource.kt:21` |
| Como escolhe quem executa? | Pelo `Source.id`, que aponta para uma única extensão | `GetSource.kt:39-55` |

**Troca silenciosa de repositório.** Uma extensão instalada pelo repositório A é atualizada para o arquivo do repositório B se B publicar o mesmo pacote com `versionCode` maior. `store_index_url`, `apk_url` e `jar_url` são sobrescritos sempre (`ExtensionsList.kt:146-150`). Nenhuma assinatura é comparada. **[C]**

**Exibição na WebUI.** Cada extensão mostra o repositório quando há mais de um em uso (`W/features/browse/extensions/Extensions.tsx:165-173`), mas a chave da lista e da mutação continua sendo `pkgName` (`:178`, `:92-93`).

## C.4 Instalação

`Extension.installExtension(pkgName)` (`M/impl/extension/Extension.kt:104-140`) lê as URLs da linha. Prefere `jarUrl`; se não houver, usa `apkUrl`. O fluxo comum está em `:371-504`:

1. Baixa para `<temp>/Tachidesk/extensions/<último segmento da URL>`.
2. Lê o manifesto e obtém `packageName`, versão e classe principal.
3. Recusa se já estiver instalada e não for atualização (`:393-395`).
4. Exige o recurso `tachiyomi.extension` e versão de biblioteca de 1.3 a 1.6 (`:398-409`).
5. APK: converte com dex2jar, corrige bytecode com `BytecodeEditor` e copia `assets/`. JAR: copia direto.
6. Trava os arquivos antigo e novo com `blockJarUsageWhile`, em ordem de lista.
7. Em transação: descarrega o antigo, carrega o novo, instancia as fontes e grava em `setupJar`.
8. Em caso de erro: descarrega, apaga o JAR novo e relança (`:495-500`). A transação é revertida.

### Validações ausentes

- **Assinatura:** `PackageTools.getSignatureHash` existe, mas não tem chamador no código principal. `signingKey` só é armazenada e exposta. **[C]**
- **Integridade:** não há hash esperado do arquivo. **[C]**
- **Pacote esperado:** não se compara o `packageName` do manifesto com o solicitado. Se o índice apontar para um arquivo de outro pacote, é esse outro que será registrado. **[C]**

### Nome dos arquivos

O JAR fica em `<dados>/extensions/<nome>-v<versão>.jar`, derivado do nome do arquivo baixado (`getApkName`, `:195-203`). Não inclui pacote nem repositório de forma garantida. Dois pacotes distintos com arquivos de mesmo nome disputariam o mesmo caminho, pois o destino é apagado antes de gravar (`:221`, `:248`). Na prática os nomes costumam conter o pacote. **[I]**

O ícone usa `<dados>/extensions/icon/<pkgName>` (`:627-634`).

## C.5 Carregamento e runtime

| Etapa | Método |
|---|---|
| Localizar a fonte | `GetSource.getSource` (`GetSource.kt:33-64`): cache → `SourceTable` → `ExtensionTable` → caminho do JAR |
| Travar o JAR | `lockByJar`, um mutex por caminho (`PackageTools.kt:156-160`) |
| Classloader | `jarLoaderMap[caminho]` ou novo `ChildFirstURLClassLoader` (`:189-194`) |
| Instanciar | `Class.forName(className, false, loader)` e construtor sem argumentos (`:192-196`) |
| Registrar | Todas as fontes da extensão vão para `sourceCache` (`GetSource.kt:57-62`) |

**Sobre o classloader:** apesar do nome, a ordem é classes já carregadas → **classloader do sistema** → JAR da extensão → pai (`ChildFirstURLClassLoader.kt:21-47`). As bibliotecas do servidor prevalecem sobre cópias dentro do JAR. Duas extensões com classes de mesmo nome não se enxergam, porque cada uma tem o seu carregador. **[C]**

**Carregamento preguiçoso:** a extensão é carregada na primeira vez em que uma de suas fontes é pedida. Listar fontes força o carregamento de todas, porque `SourceType(row)` instancia cada uma (`S/graphql/types/SourceType.kt:90-105`). **[C]**

**Falhas:** `getSourceOrNull` captura qualquer erro, registra no log e devolve `null` (`GetSource.kt:67-73`). Na listagem, a fonte com falha simplesmente desaparece (`mapNotNull`, `SourceQuery.kt:216`). O usuário não vê o motivo. **[C]**

**Descarregamento:** remove as fontes do cache e fecha o classloader (`Extension.kt:324-335`). Mudar uma preferência também retira a fonte do cache, para recriá-la (`Source.kt:159-160`), e trocar o *User-Agent* retira todas (`NetworkHelper.kt:60-66`).

## C.6 Atualização e remoção

**Atualização:** reutiliza a instalação. Em `setupJar` (`Extension.kt:558-599`), os IDs de fonte são comparados:

- presentes nos dois lados → atualiza nome e idioma;
- novos → insere;
- ausentes na versão nova → apaga de `SourceTable`. A obra continua, mas fica órfã.

Preferências, cookies e metadados sobrevivem porque não são tocados.

**Remoção** (`uninstallExtension`, `:745-768`):

- apaga as linhas de `SourceTable`;
- apaga a linha da extensão se estiver obsoleta ou sem `apkUrl`; caso contrário, só marca `isInstalled = false`;
- descarrega e apaga o JAR; se o Windows bloquear o arquivo, agenda a exclusão para a próxima inicialização (`:719-737`);
- **não** apaga preferências, cookies, `SourceMeta`, `StubSource`, obras, capítulos ou downloads. **[C]**

---

# D. Sistema de idiomas

## D.1 De onde vem o idioma

| Momento | Idioma da extensão | Prova |
|---|---|---|
| Catálogo legado | Campo `lang` do índice, sem alteração | `NetworkLegacyExtension.kt:52` |
| Catálogo novo | Calculado: um único idioma entre as fontes → esse idioma; qualquer outro caso → `all` | `NetworkExtensionStore.kt:108-119` |
| Após instalar | Recalculado a partir das fontes instanciadas: nenhuma → `""`; uma → o idioma; várias → `all` | `Extension.kt:527-533` |

O idioma da **fonte** vem de `Source.lang`, definido no código da extensão e gravado em `SourceTable.lang` (`Extension.kt:571-577`).

Não existe enumeração no servidor. O idioma é texto livre de até 32 caracteres, sem validação. **[C]**

## D.2 Valores especiais

| Valor | Origem | Tratamento |
|---|---|---|
| `all` | Extensão ou cálculo | Exibido como "Multi"; vem primeiro na ordenação da WebUI |
| `other` | Extensão ou `StubSource` sem registro | Exibido como "Other"; vem por último |
| `localsourcelang` | Fonte local | Tratado como `other` |
| `pinned`, `last_used_source` | Só WebUI | Grupos visuais, não idiomas |
| Desconhecido | Qualquer texto | "Language with code: …", `W/base/utils/Languages.ts:31-43` |

## D.3 Seleção e filtro

- A preferência é `browseLanguages`, uma lista guardada nos metadados do usuário no servidor. Extensões e fontes compartilham a mesma lista; versões antigas tinham duas (`W/features/metadata/Metadata.constants.ts:727-743`).
- O valor inicial são os idiomas do navegador mais `all` (`Languages.ts:68-70`).
- Cada fonte também tem `isEnabled` e `isPinned` em `SourceMetaTable`.
- **O filtro é da WebUI.** `Sources.filter` (`W/features/source/services/Sources.ts:119-160`) aplica conteúdo adulto, idioma, fixada e habilitada. O servidor aceita filtro por `lang`, mas a WebUI busca a lista completa e filtra localmente. **[C]**
- Os códigos são normalizados para comparação: exato, minúsculas, troca de `-` e `_`, e por fim só a parte antes do separador (`W/lib/ISOLanguageUtil.ts:98-107`). `pt-BR` e `pt-br` são o mesmo; `pt` é outro.
- Extensões **instaladas** aparecem sempre, mesmo fora dos idiomas escolhidos (`W/features/extension/Extensions.utils.ts:130-136`).

## D.4 Situações pedidas

| Situação | Comportamento real |
|---|---|
| **A.** Uma fonte PT-BR | Extensão com `lang = pt-BR`. A fonte participa se `pt-BR` estiver em `browseLanguages` e ela estiver habilitada |
| **B.** Uma fonte em inglês | Idêntico, com `en` |
| **C.** Uma fonte `ALL` | `lang = all`. Só participa se `all` estiver habilitado. É um idioma como outro qualquer |
| **D.** Várias fontes de idiomas diferentes | Extensão aparece como `all`; cada fonte mantém seu idioma, seu ID e seu grupo. O filtro age sobre a fonte |
| **E.** Extensões diferentes, fontes com o mesmo nome | Idiomas diferentes → IDs diferentes, convivem. Mesmo idioma e `versionId` → **mesmo ID**, cai no caso F |
| **F.** Mesmo idioma e mesmo ID | A segunda instalação falha: `batchInsert` viola `UC_SOURCE_ID`, a transação é revertida e o JAR é apagado. Antes de M0066 não havia essa restrição e linhas repetidas eram possíveis; a migration apaga as repetidas |
| **G.** Idioma ausente | Fonte sem registro vira `StubSource` com `other`. Extensão sem fontes recebe `""` ao instalar. Códigos desconhecidos são exibidos como estão |

Provas de F: `Extension.kt:567-577`, `:495-500`; `MIG/M0066_AddUsers.kt:446-472` e `:575`. **[C]** Não há teste automatizado desse conflito.

## D.5 Preferência e fallback

| Conceito | Existe? | Observação |
|---|---|---|
| Filtrar a extensão inteira | Sim | Só na tela de catálogo, pelo `lang` da extensão |
| Filtrar uma fonte | Sim | `browseLanguages` + `isEnabled` |
| Ordenar idiomas por preferência | **Não** | A ordem é alfabética, com `all` primeiro |
| Usar `ALL` como fallback | **Não** | Se `all` estiver habilitado, essas fontes são consultadas junto com as demais |
| Consultar várias variantes da mesma obra | Só manualmente | Cada fonte devolve sua própria obra; o sistema não as une |

Fontes fixadas são o único mecanismo de prioridade: a pesquisa global mostra só as fixadas quando existe alguma (`W/features/global-search/screens/SearchAll.tsx:309`).

**Idioma declarado não garante conteúdo.** O servidor nunca verifica se os resultados estão no idioma anunciado. Isso depende só da extensão. **[C]**

---

# E. Sistema de fontes

## E.1 Relação extensão → fontes

A classe principal pode ser uma `Source` ou uma `SourceFactory` com `createSources()` (`Extension.kt:520-525`). Todas as fontes compartilham o classloader da extensão. Cada uma vira uma linha em `SourceTable`, com chave estrangeira para `ExtensionTable.id`.

Uma extensão que não registre `HttpSource` falha em `GetSource`, por causa do cast em `:62`. A fonte local é registrada à parte. **[C]**

## E.2 Cadeia de relações

```
ExtensionStore ··(texto store_index_url)·· Extension ──FK── Source ··(Long, sem FK)·· Manga ──FK── Chapter ──FK── Page
```

| Relação | Onde é armazenada | Onde é resolvida |
|---|---|---|
| Store → Extension | `Extension.store_index_url` | `ExtensionStoreDataLoader` |
| Extension → Source | `Source.extension` (FK) | `GetSource.kt:44-47`, `ExtensionForSourceDataLoader` |
| Source → Manga | `Manga.source` (**sem** FK) | `GetSource.getSourceOrNull(manga.source)` |
| Manga → Chapter | `Chapter.manga` (FK com cascata) | `Chapter.kt` |
| Chapter → Page | `Page.chapter` (FK com cascata) | `Page.kt:92-100` |

As duas ligações pontilhadas são o que permite a obra sobreviver à extensão, e a extensão ao repositório.

## E.3 Fontes ausentes: `StubSource`

`getSourceOrStub` (`GetSource.kt:75-82`) devolve a fonte real ou um substituto com nome e idioma vindos de `StubSourceTable`. O substituto lança `SourceNotInstalledException` em qualquer operação de rede (`StubSource.kt:29-78`).

`StubSourceTable` (M0069) guarda nome e idioma de toda fonte já vista no catálogo ou instalada, e nunca é limpa na desinstalação. Serve para:

- manter o caminho dos downloads, que depende de `Source.toString()`;
- baixar a capa pela URL salva, sem a extensão (`Manga.kt:450-457`).

A tabela **não guarda** pacote nem repositório. O sistema sabe o nome da fonte ausente, mas não qual extensão instalar para recuperá-la. **[C]**

Uma fonte ausente não aparece em `sources`. No GraphQL, `manga.source` fica nulo e `manga.sourceId` continua disponível.

---

# F. Pesquisa e resolução de obras

## F.1 Caminho completo

1. **WebUI** lê a lista de fontes e aplica os filtros de D.3.
2. **Pesquisa global:** renderiza um `SourceSearchPreview` por fonte; cada um dispara sua própria mutação (`SearchAll.tsx:125-161`). `Search.sourceGlobalSearch` no servidor é apenas um `TODO` (`M/impl/Search.kt:192-193`). **[C]**
3. **Mutação** `fetchSourceManga(source, type, page, query, filters)` (`S/graphql/mutations/SourceMutation.kt:291-352`).
4. **Resolução:** `GetSource.getSourceOrNull(sourceId)!!`. Fonte ausente vira erro de ponteiro nulo, não uma mensagem específica (`:315`).
5. **Execução:** `getSearchManga`, `getPopularManga` ou `getLatestUpdates`.
6. **Persistência:** `insertOrUpdate(sourceId)` grava **todos** os resultados em `MangaTable`, mesmo os que nunca irão para a biblioteca.
7. **Resposta:** obras com `id` local e `sourceId`, na ordem devolvida pela fonte (`:345-347`).

## F.2 Resultado temporário × obra

Não há um modelo separado de "resultado de pesquisa". Todo resultado vira uma linha de `MangaTable`. O que distingue uma obra da biblioteca é `MangaUserTable.inLibrary`, por usuário. **[C]**

## F.3 Regras de `insertOrUpdate` (`M/impl/MangaList.kt:53-134`)

- Procura existentes por `source = X` e `url` na lista.
- Obras fora da biblioteca de **todos** os usuários são atualizadas com os dados novos.
- Obras na biblioteca de **qualquer** usuário não são tocadas pela navegação, exceto na fonte local. **[T]** `TST/manga/impl/MangaListTest.kt`
- Capa alterada em obra atualizável limpa o cache da imagem.

**Lacuna:** se a mesma página da fonte trouxer duas entradas com a mesma `url` ainda não gravada, as duas são inseridas. Não há `distinct` antes do `batchInsert` nem restrição única (`source`, `url`) no banco. As consultas usam `.first()`, então a segunda linha fica inacessível pela navegação normal. **[C]**

## F.4 Demais comportamentos

| Tema | Comportamento |
|---|---|
| Agrupamento | Por fonte; nunca há fusão entre fontes |
| Paginação | Número de página, a partir de 1; `hasNextPage` vem da fonte |
| Ordenação | Dentro da fonte: ordem original. Entre fontes: com resultado, sem erro, fixadas, nome (`SearchAll.tsx:74-122`) |
| Duplicados | A WebUI remove repetidos por `id` local entre páginas (`SourceMangas.tsx:88-101`) |
| Mesmo título | São obras diferentes, com `id` diferentes |
| Fonte lenta | Cada fonte tem carregamento e erro próprios; não bloqueia as demais |
| Cancelamento | A pesquisa anterior é abortada ao mudar o texto (`SearchAll.tsx:152-156`) |
| Filtros nativos | Lista posicional: posição + novo estado; grupos usam posição aninhada (`Search.kt:119-166`) **[T]** `SearchTest.kt` |
| Cache | A WebUI reaproveita a primeira página por 5 minutos antes de revalidar (`RequestManager.ts:629-637`) |

Filtros posicionais dependem de a extensão manter a mesma ordem. Uma atualização da extensão entre montar e enviar o filtro pode aplicá-lo ao campo errado. **[I]**

**Normalização de título:** não há nenhuma na pesquisa. Ela só existe na migração (H.4) e em caminhos de arquivo (G.6).

---

# G. Capas e conteúdo

## G.1 Abertura da obra

A WebUI navega com o `id` local. `useGetManga` lê o banco. Se `initialized = false`, dispara uma única atualização (`W/features/manga/screens/Manga.tsx:53-65`).

`Manga.updateMangaAndChapters` (`M/impl/Manga.kt:162-192`):

1. Trava por obra.
2. Lê a linha e resolve a fonte por `manga.source`. Ausente → "Missing source".
3. Monta um `SManga` com a `url` salva e chama `source.getMangaUpdate`.
4. Grava detalhes e capítulos.

O `id`, o `source` e a `url` da obra **nunca** são alterados por essa atualização. O título pode mudar, desde que a pasta de downloads possa ser renomeada (`:209-217`).

## G.2 Como a capa é registrada

| Item | Onde |
|---|---|
| URL original | `MangaTable.thumbnail_url` |
| Momento da última obtenção | `MangaTable.thumbnail_url_last_fetched` |
| Imagem temporária | `<temp>/Tachidesk/thumbnails/<mangaId>.<ext>` |
| Imagem permanente (biblioteca) | `<downloads>/thumbnails/<mangaId>.<ext>` |
| URL pública | `/api/v1/manga/<mangaId>/thumbnail` |

A API entrega à WebUI a URL do servidor, nunca a original (`MangaType.kt:90`). O vínculo com a obra é sempre o `id`, portanto títulos parecidos não se misturam. **[C]**

## G.3 Entrega da capa

`Manga.getMangaThumbnail` (`Manga.kt:507-536`):

- **Na biblioteca de alguém:** renova se estiver velha, lê a cópia permanente e a baixa se faltar.
- **Fora da biblioteca:** usa a cópia temporária.

A cópia é "velha" quando a data do arquivo é anterior a `thumbnail_url_last_fetched`. Se a renovação falhar, a imagem antiga é mantida (`ImageResponse.kt:64-93`). **[T]** `ImageResponseTest.kt`, `ThumbnailFileProviderTest.kt`

Se a URL responder 404, 410, 301, 522 ou 523, ou se o host estiver inacessível, o servidor busca os detalhes da obra outra vez para obter uma URL nova e tenta mais uma vez (`Manga.kt:411-438`). O download usa o cliente e os cabeçalhos da própria fonte.

## G.4 Capa por tela

| Tela | Caminho |
|---|---|
| Pesquisa | `Mangas.getThumbnailUrl` → `/thumbnail?fetchedAt=…&sourceId=…` |
| Biblioteca | O mesmo |
| Detalhes | O mesmo (`Thumbnail.tsx:41`), inclusive no fundo da tela |
| Histórico, atualizações, migração | O mesmo |

Todas usam **a mesma função e a mesma URL** (`W/features/manga/services/Mangas.ts:145-152`). O reaproveitamento entre telas vem do cache HTTP do navegador (`max-age` de um dia, `MangaController.kt:56-57`). `fetchedAt` muda quando a capa é renovada e força nova leitura. `sourceId` serve para organizar a fila de imagens por fonte no cliente; o servidor o ignora. **[C]**

Ao abrir os detalhes, a tela não recebe a imagem já decodificada: cria outro componente com a mesma URL, que costuma vir do cache. Se `fetchedAt` mudar após a atualização dos detalhes, há nova requisição. **[C]** O tempo percebido não foi medido. **[N]**

## G.5 Capa sem a extensão

- Já baixada: continua sendo servida do disco.
- Não baixada: o servidor tenta a URL salva com o cliente comum, sem os cabeçalhos da fonte (`Manga.kt:450-457`). Pode falhar em sites que exigem `Referer`. **[C]**

## G.6 Capítulos

`Chapter.updateChapterListDatabase` (`M/impl/Chapter.kt:122-448`):

- Remove duplicados por `url`. Lista vazia gera erro e não apaga nada.
- Associa por `url` dentro da obra. Mesma URL → mesma linha; progresso intacto.
- `sourceOrder` é recalculado: posição na lista invertida, a partir de 1.
- Capítulos que sumiram da fonte são **apagados**. Se um capítulo novo tiver o mesmo número reconhecido, herda leitura, marcador, página e, se o scanlator for igual, o download (`:299-361`). **[T]** `ChapterTest.kt`
- Capítulo sem número reconhecido perde esse estado ao mudar de URL. **[T]**

## G.7 Páginas

1. `fetchChapterPages(chapterId)` (`ChapterMutation.kt:459-534`).
2. Se houver download, usa a contagem local. Senão, `refreshChapterPageList` (`M/impl/chapter/ChapterForDownload.kt:87-133`) resolve a fonte pela obra, chama `getPageList` e **substitui** as linhas de `PageTable`.
3. Devolve URLs `/api/v1/manga/{mangaId}/chapter/{sourceOrder}/page/{index}`.
4. Para cada imagem, `Page.getPageImage` (`M/impl/Page.kt:60-142`):
   - download local, se existir;
   - senão lê a linha de `PageTable`;
   - resolve a fonte por `manga.source`;
   - obtém `imageUrl` se ainda não houver;
   - responde do cache em disco ou chama `source.getImage(page)`.

A cadeia de identidade é: `chapterId` → `manga` → `source` (Long) → extensão → `chapter.url` → `page.url`/`imageUrl`.

### Cabeçalhos, cookies e sessão

- Cabeçalhos: os da fonte (`HttpSource.headers`).
- Cliente: `network.client` ou o que a extensão definir.
- **Cookies:** um único armazenamento para todo o servidor, por domínio, persistido em disco (`NetworkHelper.kt:42-47`, `PersistentCookieStore.kt`). Extensões que acessam o mesmo domínio compartilham a sessão. **[C]**
- Cloudflare: interceptador comum, com FlareSolverr opcional (`CloudflareInterceptor.kt:44-71`).

### Riscos de mistura de páginas

1. **Caminho do cache por nome.** O diretório é `<temp>/manga-cache/<fonte (IDIOMA)>/<título>/<scanlator_capítulo>` (`M/impl/util/DirName.kt:33-64`, usado em `Page.kt:137`). Duas obras da mesma fonte com o mesmo título, ou dois capítulos da mesma obra com mesmo nome e scanlator, compartilham o diretório. Como o arquivo é o número da página, a segunda leitura recebe a imagem da primeira. O mesmo vale para downloads. **[C]** quanto ao caminho; **[I]** quanto à frequência.
2. **URL por posição.** `sourceOrder` muda quando a lista muda e a página é servida com `max-age` de um dia. Uma URL guardada pelo navegador pode passar a representar outro capítulo. **[I]**

### Falhas

Erro da fonte ao servir imagem → HTTP 424 (`JavalinSetup.kt:426-429`). Se o download local falhar, tenta a fonte. A WebUI limita imagens a 90 segundos e usa uma fila por fonte.

### Progresso

`ChapterUserTable`, única por (`chapter`, `user`): lido, marcador, última página, data. O endpoint de página atualiza o progresso só quando recebe `updateProgress=true`.

## G.8 Cenários

| Cenário | Efeito |
|---|---|
| Extensão desinstalada | Obra, capítulos, progresso e downloads permanecem. Atualizar e abrir capítulo não baixado falham |
| Repositório indisponível | Leitura não é afetada. A extensão instalada aparece como obsoleta |
| Fonte muda de ID | A linha antiga some de `SourceTable`; a obra aponta para um ID sem executor. Não há correção automática; é preciso migrar |
| Obra migrada | Passa a existir outra obra; ver H.4 |
| Restaurada de backup | Ver H.2 |

---

# H. Biblioteca, backup e migração

## H.1 Biblioteca

| Dado | Tabela | Depende da extensão? |
|---|---|---|
| Metadados, URL, ID da fonte | `Manga` | Não |
| Na biblioteca, data | `MangaUser` | Não |
| Capítulos | `Chapter` | Não |
| Progresso, marcadores, histórico | `ChapterUser` | Não |
| Categorias | `CategoryManga` | Não |
| Rastreadores | `TrackRecord` | Não |
| Preferências por obra, capítulo e fonte | `*Meta` | Não |
| Preferências da extensão | `<dados>/settings/source_<id>.xml` | Não; ficam no disco |
| Atualizar, pesquisar, abrir página não baixada | — | **Sim** |

Tirar da biblioteca apenas define `inLibrary = false`; a linha e o progresso ficam. Nenhuma rotina remove a obra por falta de extensão. **[C]**

O único mecanismo de recuperação é implícito: reinstalar algo que registre o mesmo `Source.id`. Não há tela ou API de *relink*. **[C]**

## H.2 Backup

Formato: Protobuf comprimido, extensão `.tachibk`, compatível com Tachiyomi/Mihon. Modelos em `M/impl/backup/proto/models/`.

| Pergunta | Resposta |
|---|---|
| Como identifica a obra? | `BackupManga.source` (Long) + `url` |
| Registra `packageName`? | **Não** |
| Registra o ID da fonte? | Sim, em `BackupManga.source` e `BackupSource.sourceId` |
| Registra o repositório por obra? | **Não**. As configurações do servidor (campo 9001) podem levar a lista de repositórios, sem ligação com as obras **[I]** |
| Registra a URL da fonte? | Não a URL-base; só a URL relativa da obra |
| Registra a capa? | Só `thumbnailUrl`. A imagem não vai no arquivo |
| Capítulos, progresso, categorias, marcadores, histórico, rastreadores? | Sim |
| Só biblioteca? | Sim, `inLibrary = true` (`BackupMangaHandler.kt:94-99`) |

O nome da fonte em `BackupSource` vem de `SourceTable`. Se a extensão estiver desinstalada no momento da exportação, o nome sai **vazio**, embora `StubSourceTable` o tenha (`BackupSourceHandler.kt:33-46`). A obra é exportada normalmente. **[C]**

## H.3 Restauração

- `ProtoBackupValidator.validate` lista fontes ausentes e rastreadores sem login. É só um aviso: **não impede** a restauração (`ProtoBackupImport.kt:253`).
- A obra é procurada por `url` + `source`. Existente → mescla; nova → insere (`BackupMangaHandler.kt:255-322`).
- **Sem extensão ou repositório:** a obra é inserida do mesmo jeito, com capítulos e progresso. **[C]**
- **Reinstalação:** a ligação volta sozinha quando a fonte de mesmo ID é registrada.
- **Duas candidatas:** não é possível, porque o ID é único em `SourceTable`. Vale a que estiver instalada. O sistema não detecta que ela pode ter outra origem. **[C]**
- **Ambiguidade:** não há tratamento explícito.
- Progresso na mescla: lido = OU lógico; página = maior; marcador = OU. **[C]**
- Erros por obra são acumulados no log e a restauração continua. O estado final é `Success` mesmo com falhas individuais (`:306-346`). **[C]**

A sincronização SyncYomi usa o mesmo formato e a mesma chave (`source`, `url`) (`S/global/impl/sync/SyncManager.kt:640-641`).

## H.4 Migração entre fontes

Implementada em `W/features/migration/`. O estado fica no navegador e pode ser retomado nele.

**Busca do destino** (`MigrationManager.ts:803-897`):

1. O usuário escolhe as fontes de destino **em ordem de prioridade**.
2. Pesquisa o título; opcionalmente, também cada palavra com 3 letras ou mais.
3. Aceita só títulos **iguais** após `enhancedCleanup`, que padroniza Unicode e remove pontuação (`W/base/utils/Strings.ts:11-15`).
4. Atualiza cada candidata para conhecer seus capítulos.
5. Entre candidatas da mesma fonte, fica a de capítulo mais alto. Entre fontes, vale a prioridade ou, se configurado, o maior capítulo.
6. O usuário pode trocar a escolha ou pesquisar manualmente.

Autor e artista são exibidos, mas **não** entram na decisão. Obras homônimas podem ser escolhidas por engano. **[C]**

**Cópia** (`MangaMigration.ts`): primeiro `copy`, depois `cleanup`, só se a cópia der certo.

| Dado | Regra |
|---|---|
| Lidos | Todo capítulo do destino com número **menor ou igual** ao maior lido na origem (`:182-199`) |
| Marcadores e metadados | Capítulo com número exatamente igual |
| Última página | Não é copiada |
| Categorias, rastreadores | Copiados se a opção estiver ativa |
| Origem | No modo "migrar", sai da biblioteca; no modo "copiar", permanece |

A migração **não** altera `source` da obra. Ela adiciona outra obra à biblioteca e transfere o estado. A antiga continua no banco. **[C]**

---

# I. Banco, APIs e testes

## I.1 Entidades

| Entidade | Identificador | Origem do dado | Persistência | Utilização |
|---|---|---|---|---|
| Repositório | `indexUrl` | Usuário / índice | `ExtensionStore` + configuração | Catálogo |
| Extensão | `pkgName` | Índice / manifesto | `Extension` + JAR | Instalação, ícone |
| Fonte | `id: Long` | Código da extensão | `Source` | Execução |
| Fonte ausente | `id: Long` | Catálogo / instalação | `StubSource` | Nome, idioma, caminhos |
| Variante de idioma | Não é entidade própria | — | É outra linha de `Source` | — |
| Obra | (`source`, `url`) / `id` | Fonte | `Manga` | Tudo |
| Vínculo com usuário | (`manga`, `user`) | Usuário | `MangaUser` | Biblioteca |
| Capítulo | (`manga`, `url`) / `id` | Fonte | `Chapter` | Leitura |
| Progresso | (`chapter`, `user`) | Usuário | `ChapterUser` | Leitura |
| Página | (`chapter`, `index`) | Fonte | `Page` | Imagem |
| Capa | `mangaId` | Fonte | Arquivo + colunas em `Manga` | Imagem |
| Backup | (`source`, `url`) | Exportação | `.tachibk` | Restauração |

## I.2 Migrations relevantes

| Migration | Efeito |
|---|---|
| M0001 | Cria as tabelas. `Source` sem chave primária; nenhuma unicidade |
| M0031, M0032 | Adicionam `repo` à extensão e preenchem todas com o repositório oficial antigo |
| M0036 | `SourceMeta`, sem chave estrangeira |
| M0039, M0040 | Removem capítulos repetidos e criam `UNIQUE(url, manga)` |
| M0045, M0050 | Unicidade de página, primeiro com a URL e depois só `(index, chapter)` |
| M0057 | `repo` → `store_index_url`; `version_code` vira `BIGINT`; `apk_url`; `content_warning` |
| M0058 | Tabela de repositórios |
| M0059 | `jar_url` |
| M0060 | `UNIQUE(pkg_name)`. Não remove repetidos antes; falharia se existissem **[I]** |
| M0066 | Usuários; move estado para `*User`; remove fontes repetidas; `UNIQUE(source.id)` |
| M0069 | `StubSource`, preenchida a partir de `Source` |

**Onde o banco impede duplicidade:** repositório, pacote, fonte, capítulo, página, progresso, metadados. **Onde não impede:** obra (`source`, `url`) e `sourceOrder`.

## I.3 APIs

| Operação | Entrada | Resolve por | Serviço | Erro |
|---|---|---|---|---|
| `addExtensionStore` | `indexUrl` | URL | `ExtensionStoreService` | Exceção de rede ou formato |
| `removeExtensionStore` | `indexUrl` | URL | Direto na tabela | `null` se não existir |
| `fetchExtensions` | — | — | `ExtensionsList` | Falhas por repositório só no log |
| `updateExtension(s)` | `id` = `pkgName` | Pacote | `Extension` | Exceção; em lote, para no primeiro erro |
| `installExternalExtension` | Arquivo | Manifesto | `Extension` | Exceção |
| `sources` / `source` | Filtros / `id` | Long | `SourceQuery` | Fonte com falha é omitida |
| `fetchSourceManga` | `source`, tipo, página, filtros | Long | `Source` + `MangaList` | Ponteiro nulo se ausente |
| `updateSourcePreference` | `source`, posição | Long | `Source` | Exige ter lido as preferências antes |
| `manga` | `id` | ID local | Banco | — |
| `fetchMangaAndChapters` | `id` | ID local → `source` | `Manga` | Devolve dados locais junto com o erro |
| `fetchChapterPages` | `chapterId` | ID local → `source` | `ChapterForDownload` | Exceção |
| `GET /manga/{id}/thumbnail` | ID local | ID local | `Manga` | 404 / 424 |
| `GET /manga/{id}/chapter/{ordem}/page/{n}` | ID, **ordem**, índice | (`manga`, `sourceOrder`) | `Page` | 404 / 424 |
| `createBackup` / `restoreBackup` | Opções / arquivo | (`source`, `url`) | `ProtoBackup*` | Estado e log |

## I.4 Cobertura de testes

| Área | Coberto | Sem teste |
|---|---|---|
| Repositórios | Só paginação da consulta | Cadastro, formatos, `index_v2`, falha de rede, remoção |
| Instalação | — | Todo o fluxo. `masstest/TestExtensionCompatibility` instala extensões reais, mas fica fora da execução normal (`server/build.gradle.kts:202-203`) e a lista de repositórios está vazia |
| Carregamento | Indireto: fonte simulada em `SearchTest` | Classloader, conversão, falha de JAR |
| Identidade | Obras na navegação (`MangaListTest`) | Colisão de `pkgName`, de `Source.id`, URL repetida na página |
| Idiomas | — | Nenhum teste no servidor; a WebUI não tem testes (`package.json`, script `test` de fachada) |
| Fontes | Metadados (`SourceMutationTest`) | `StubSource`, troca de ID |
| Pesquisa | Filtros e chamada (`SearchTest`) | Paginação, erro, fonte ausente |
| Detalhes e capa | Regras de URL e cache (`MangaTest`, `ImageResponseTest`, `ThumbnailFileProviderTest`) | Entrega sem extensão |
| Capítulos | Troca de URL, estado, downloads (`ChapterTest`, 16 casos) | Mudança de ordem × URL de página |
| Conteúdo | Nome do arquivo (`PageTest`) | Entrega real, cookies, colisão de cache |
| Backup | Capas, histórico, categorias, usuários, compatibilidade Protobuf | Restaurar sem extensão e religar |
| Sync | Ampla (`TST/global/impl/sync/*`) | — |
| Migração entre fontes | — | Tudo |

Todo comportamento **[C]** das áreas "sem teste" está *confirmado pela implementação, porém sem cobertura automatizada*.

---

# J. Diagramas

### J.1 Cadastro e atualização de repositório

```mermaid
sequenceDiagram
  participant UI as WebUI
  participant M as ExtensionStoreMutation
  participant S as ExtensionStoreService
  participant R as Servidor do repositório
  participant DB as ExtensionStoreTable
  UI->>M: addExtensionStore(indexUrl)
  M->>S: fetch(indexUrl)
  S->>R: GET indexUrl
  alt resposta começa com "["
    S->>R: GET .../repo.json
  end
  opt repo.json traz index_v2
    S->>S: fetch(index_v2)
  end
  S-->>M: ExtensionStore (indexUrl final)
  M->>S: upsert por indexUrl
  S->>DB: insert ou update
  M->>S: syncDbToPrefs()
```

### J.2 Descoberta e instalação

```mermaid
flowchart TD
  A[fetchExtensions] --> B[getAndRefresh: cada repositório]
  B -->|falha: log e null| C
  B -->|sucesso| D[getExtensions]
  D --> C[Lista conjunta]
  C --> E["groupBy pkgName, maxBy versionCode"]
  E --> F[(StubSource: nome e idioma)]
  E --> G{Pacote já no banco?}
  G -->|não| H[Insere]
  G -->|instalado| I[Atualiza URLs, repositório e hasUpdate]
  G -->|não instalado| J[Sobrescreve]
  C --> K[Pacotes ausentes]
  K -->|instalados| L[isObsolete = true]
  K -->|não instalados| M[Apaga a linha]
  H --> N["installExtension(pkgName)"]
  J --> N
  N --> O{jarUrl existe?}
  O -->|sim| P[Baixa JAR]
  O -->|não| Q[Baixa APK, dex2jar, BytecodeEditor]
  P --> R[Verifica recurso e versão da biblioteca]
  Q --> R
  R --> S[Carrega classe e cria fontes]
  S --> T[(Extension + Source + StubSource)]
  S -->|erro| U[Reverte e apaga JAR]
```

### J.3 Carregamento e execução

```mermaid
sequenceDiagram
  participant C as Chamador
  participant G as GetSource
  participant DB as Source/Extension
  participant P as PackageTools
  participant L as ChildFirstURLClassLoader
  C->>G: getSourceOrNull(id)
  alt em sourceCache
    G-->>C: Source
  else
    G->>DB: Source por id, Extension por FK
    alt sem linha
      G-->>C: null
    else
      G->>P: loadExtensionSources(jar, classe)
      P->>P: mutex por caminho do JAR
      P->>L: reutiliza ou cria
      L-->>P: instância
      P-->>G: Source ou SourceFactory
      G->>G: guarda todas as fontes da extensão
      G-->>C: Source
    end
  end
```

### J.4 Registro e identificação das fontes

```mermaid
flowchart LR
  A[Classe principal] -->|Source| B[1 fonte]
  A -->|SourceFactory| C[N fontes]
  B --> D["id = MD5(nome/idioma/versionId) ou valor fixo"]
  C --> D
  D --> E{ID já existe em Source?}
  E -->|desta extensão| F[Atualiza nome e idioma]
  E -->|não existe| G[Insere]
  E -->|de outra extensão| H[Violação de UC_SOURCE_ID: instalação falha]
  D --> I[(StubSource)]
```

### J.5 Seleção de idioma

```mermaid
flowchart TD
  A[sources: lista completa] --> B{Conteúdo adulto permitido?}
  B --> C{lang normalizado em browseLanguages?}
  C -->|não| X[Excluída]
  C -->|sim| D{isEnabled?}
  D -->|não| X
  D -->|sim| E{Há fixadas e modo Fixadas?}
  E -->|sim| F[Só fixadas]
  E -->|não| G[Todas]
  F --> H[Consulta cada fonte em paralelo]
  G --> H
  N["Não há etapa de prioridade nem fallback ALL"]
```

### J.6 Pesquisa

```mermaid
sequenceDiagram
  participant UI as WebUI
  participant M as SourceMutation
  participant G as GetSource
  participant E as Extensão
  participant W as Site
  participant DB as MangaTable
  loop cada fonte elegível
    UI->>M: fetchSourceManga(source, SEARCH, page, query)
    M->>G: getSourceOrNull(source)
    G-->>M: Source
    M->>E: getSearchManga
    E->>W: HTTP
    W-->>E: resposta
    E-->>M: MangasPage
    M->>DB: insertOrUpdate por (source, url)
    DB-->>M: ids locais
    M-->>UI: obras com id e sourceId
  end
```

### J.7 Abertura da obra e capa

```mermaid
sequenceDiagram
  participant UI as WebUI
  participant API as API
  participant MG as Manga
  participant D as Disco
  participant S as Source ou StubSource
  UI->>API: manga(id)
  API-->>UI: dados locais
  opt initialized = false
    UI->>API: fetchMangaAndChapters(id)
    API->>MG: updateMangaAndChapters
    MG->>S: getMangaUpdate(url salva)
  end
  UI->>API: GET /manga/{id}/thumbnail?fetchedAt
  API->>MG: getMangaThumbnail(id)
  MG->>D: procura {id}.*
  alt existe e não está velha
    D-->>UI: imagem
  else
    MG->>S: baixa thumbnail_url
    S-->>MG: imagem
    MG->>D: grava {id}.ext
    MG-->>UI: imagem
  end
```

### J.8 Capítulo e páginas

```mermaid
sequenceDiagram
  participant UI as Leitor
  participant CM as ChapterMutation
  participant CD as ChapterForDownload
  participant S as Source
  participant DB as PageTable
  participant P as Page
  UI->>CM: fetchChapterPages(chapterId)
  CM->>CD: getChapterDownloadReadyById
  alt baixado
    CD-->>CM: contagem local
  else
    CD->>S: getPageList(chapter.url)
    S-->>CD: páginas
    CD->>DB: substitui as páginas
  end
  CM-->>UI: /manga/{id}/chapter/{sourceOrder}/page/{n}
  loop cada página
    UI->>P: GET página
    alt download
      P-->>UI: arquivo local
    else
      P->>DB: página n
      P->>S: getImage(página), se não estiver em cache
      S-->>P: imagem
      P-->>UI: imagem
    end
  end
```

### J.9 Backup e restauração sem extensão

```mermaid
flowchart TD
  A[(Manga na biblioteca)] --> B["BackupManga: source, url, capítulos..."]
  B --> C[.tachibk]
  C --> D[validate: lista fontes ausentes]
  D --> E{"(url, source) existe?"}
  E -->|não| F[Insere obra e capítulos]
  E -->|sim| G[Mescla]
  F --> H[Fonte ausente: StubSource]
  H --> I[Obra visível; rede indisponível]
  I --> J[Usuário instala extensão com o mesmo Source.id]
  J --> K[Obra volta a funcionar sem relink]
```

### J.10 Migração entre fontes

```mermaid
sequenceDiagram
  participant U as Usuário
  participant MM as MigrationManager (WebUI)
  participant API as Servidor
  U->>MM: obras e fontes de destino em ordem
  loop cada obra e fonte
    MM->>API: fetchSourceManga(título)
    MM->>MM: título igual após enhancedCleanup
    MM->>API: fetchMangaAndChapters(candidata)
  end
  MM->>U: sugestão
  U->>MM: confirma
  MM->>API: copia lidos, marcadores, categorias, rastreadores
  MM->>API: destino inLibrary = true
  opt modo migrar
    MM->>API: origem inLibrary = false
  end
```

---

# K. Conclusões técnicas

## K.1 Invariantes a preservar em um sistema compatível

1. Tratar `Source.id` como `Long` opaco. Nunca recalculá-lo fora da extensão.
2. Localizar a obra por (`source`, `url`), jamais por título.
3. Manter a obra sem dependência obrigatória da fonte instalada.
4. Resolver capítulo e página **a partir da obra**, para que a fonte seja sempre a dela.
5. Preservar o ID local do capítulo enquanto a URL não mudar.
6. Transferir o estado de leitura quando a URL do capítulo muda, mas o número continua igual.
7. Ligar a capa ao ID da obra.
8. Manter a capa antiga até a nova estar pronta.
9. Usar cliente e cabeçalhos da fonte para capa e página.
10. Guardar nome e idioma de fontes ausentes.
11. Instalar com reversão completa em caso de erro.
12. A falta da extensão nunca deve impedir a restauração; no máximo gera um aviso.

## K.2 Limitações

| # | Limitação | Impacto | Evidência |
|---|---|---|---|
| L1 | Sem coexistência de `pkgName` entre repositórios | Não dá para manter duas versões | C.3 |
| L2 | Troca de repositório na atualização, sem assinatura | Integridade e segurança | C.3, C.4 |
| L3 | Falha de rede tratada como remoção | Extensões marcadas como obsoletas | C.2 |
| L4 | `Source.id` igual impede instalar a segunda | Instalação falha com erro de banco | D.4 F |
| L5 | Preferências e metadados presos ao `Source.id` | Outra extensão com o mesmo ID herda o estado | B.1 |
| L6 | Cookies globais | Sessão compartilhada por domínio | G.7 |
| L7 | Cache e downloads com caminho por nome | Páginas de outra obra homônima | G.7 |
| L8 | URL de página por posição | Imagem errada após mudança da lista | G.7 |
| L9 | Sem unicidade (`source`, `url`) | Obras repetidas | F.3 |
| L10 | Sem proveniência de pacote e repositório na obra e no backup | O sistema não sabe o que reinstalar | E.3, H.2 |
| L11 | Sem prioridade de idioma | O usuário decide fonte a fonte | D.5 |
| L12 | Fonte com falha some da lista | Difícil de diagnosticar | C.5 |
| L13 | Migração só por título | Obra homônima errada | H.4 |

## K.3 O que não foi comprovado

- Comportamento em execução: nada foi rodado.
- Frequência real das colisões de nome em L7.
- Tempo de exibição da capa ao trocar de tela.
- Funcionamento de extensões específicas, inclusive as que oferecem PT-BR.
- Conteúdo dos repositórios reais de extensões; não foram consultados.

## K.4 Respostas à seção 18

| Pergunta | Resposta | Parte |
|---|---|---|
| Registro de repositório | Por `indexUrl`, após baixar e decodificar | C.1 |
| Identificação da extensão | `pkgName` global | B, C.3 |
| Extensões com identificador igual | Não diferencia; mantém a de maior versão | C.3 |
| Separação de fontes | `Source.id` | E |
| Variantes de idioma | Fontes distintas, com IDs distintos | D |
| Escolha PT-BR, inglês, ALL | Conjunto habilitado, sem ordem | D.5 |
| Fonte correta ao abrir | `Manga.source` | G.1 |
| Capa correta | Arquivo e URL por `mangaId` | G.2 |
| Capítulos corretos | (`manga`, `url`) | G.6 |
| Páginas corretas | Obra → fonte → `chapter.url`, com as ressalvas L7 e L8 | G.7 |
| Obras sem extensão | Linhas independentes + `StubSource` | E.3, H.1 |
| Backup, restauração, migração | (`source`, `url`); religação por ID; migração na WebUI | H |

---

# L. Mapa de evidências

## Servidor

| Arquivo | Símbolos | Sustenta |
|---|---|---|
| `M/impl/extension/ExtensionStoreService.kt` | `fetch`, `upsert`, `getAndRefresh`, `syncDbToPrefs`, `syncPrefsToDb`, `getExtensions` | C.1, C.2 |
| `M/impl/extension/ExtensionsList.kt` | `fetchExtensions`, `updateExtensionDatabase`, `updateMap` | C.2, C.3 |
| `M/impl/extension/Extension.kt` | `installExtension`, `setupJar`, `unload`, `uninstallExtension`, `updateExtension`, `cleanupExtensionFiles`, `getApkName` | C.4 a C.6, D.1 |
| `M/impl/extension/github/*.kt` | `NetworkExtensionStore`, `NetworkLegacyExtension`, `NetworkLegacyExtensionRepo` | C.1, D.1 |
| `M/impl/util/PackageTools.kt` | `dex2jar`, `getPackageInfo`, `getSignatureHash`, `jarLoaderMap`, `blockJarUsageWhile`, `loadExtensionSources` | C.4, C.5 |
| `M/impl/util/ChildFirstURLClassLoader.kt` | `loadClass` | C.5 |
| `M/impl/util/source/GetSource.kt` | `getSourceOrNull`, `getSourceOrStub`, `sourceCache` | C.5, E |
| `M/impl/util/source/StubSource.kt` | `StubSource`, `SourceNotInstalledException` | E.3 |
| `K/source/online/HttpSource.kt` | `id`, `generateId`, `headers`, `client` | B.2, G.7 |
| `K/source/ConfigurableSource.kt` | `preferenceKey` | B.1, C.3 |
| `AndroidCompat/.../JavaSharedPreferences.kt` | `file` | H.1 |
| `K/network/NetworkHelper.kt`, `PersistentCookieStore.kt` | `cookieStore`, `client`, `addAll`, `get` | G.7 |
| `K/network/interceptor/CloudflareInterceptor.kt` | `intercept` | G.7 |
| `M/impl/MangaList.kt` | `insertOrUpdate`, `processEntries`, `proxyThumbnailUrl` | F.3, G.2 |
| `M/impl/Search.kt` | `updateFilterList`, `sourceGlobalSearch` | F |
| `M/impl/Manga.kt` | `updateMangaAndChapters`, `updateMangaDatabase`, `getMangaThumbnail`, `fetchHttpSourceMangaThumbnail`, `clearThumbnail` | G.1 a G.5 |
| `M/impl/util/storage/ImageResponse.kt` | `getImageResponse`, `refreshCachedImage`, `saveImage` | G.3 |
| `M/impl/download/fileProvider/impl/ThumbnailFileProvider.kt` | `refreshIfStale`, `downloadImpl` | G.3 |
| `M/impl/Chapter.kt` | `updateChapterListDatabase` | G.6 |
| `M/impl/chapter/ChapterForDownload.kt` | `refreshChapterPageList` | G.7 |
| `M/impl/Page.kt` | `getPageImage`, `getPageName` | G.7 |
| `M/impl/util/DirName.kt` | `getMangaDir`, `getChapterDir`, `getChapterCachePath` | G.7 |
| `M/impl/Library.kt` | `addMangaToLibrary`, `removeMangaFromLibrary` | H.1 |
| `M/impl/backup/proto/**` | `BackupManga`, `BackupSource`, `ProtoBackupValidator`, `BackupMangaHandler`, `BackupSourceHandler` | H.2, H.3 |
| `S/graphql/mutations/*.kt` | `ExtensionStoreMutation`, `ExtensionMutation`, `SourceMutation`, `ChapterMutation`, `MangaMutation` | I.3 |
| `S/graphql/types/{SourceType,MangaType,ExtensionType}.kt` | Construtores | C.5, G.2 |
| `MIG/M0001`, `M0031`, `M0040`, `M0045`, `M0050`, `M0057` a `M0060`, `M0066`, `M0069` | SQL | I.2 |

## WebUI

| Arquivo | Símbolos | Sustenta |
|---|---|---|
| `W/features/source/services/Sources.ts` | `filter`, `groupByLanguage`, `isEnabled`, `useLanguages` | D.3 |
| `W/base/utils/Languages.ts`, `W/lib/ISOLanguageUtil.ts` | `getDefaultLanguages`, `languageSortComparator`, `getISOLanguage` | D.2, D.3 |
| `W/features/extension/Extensions.utils.ts` | `filterExtensions`, `groupExtensionsByLanguage` | D.3 |
| `W/features/browse/extensions/Extensions.tsx` | `areMultipleReposInUse`, `computeItemKey` | C.3 |
| `W/features/global-search/screens/SearchAll.tsx` | `SourceSearchPreview`, `compareSourcesBySearchResult` | D.5, F |
| `W/features/source/browse/screens/SourceMangas.tsx` | `getUniqueMangas`, `useSourceManga` | F.4 |
| `W/features/manga/services/Mangas.ts` | `getThumbnailUrl` | G.4 |
| `W/features/manga/screens/Manga.tsx` | Atualização inicial | G.1 |
| `W/features/migration/{MigrationManager,MangaMigration}.ts` | `findMatchesForMangaInSource`, `updateEntrySearchState`, `migrateChapters`, `migrateManga` | H.4 |
| `W/lib/requests/RequestManager.ts` | Revalidação, `requestImage`, `maybeEnqueueImageRequest` | F.4, G.4 |

## Testes

`TST/manga/impl/{MangaListTest,MangaTest,ChapterTest,PageTest,SearchTest}.kt`; `TST/manga/impl/util/storage/{ImageResponseTest,ImageResponseLookupTest}.kt`; `TST/manga/impl/download/fileProvider/impl/ThumbnailFileProviderTest.kt`; `TST/manga/impl/backup/**`; `TST/global/impl/sync/**`; `TST/graphql/{SourceMutationTest,BackupMutationTest,MangaMutationTest,PaginationInfoQueryTest}.kt`; `server/src/test/kotlin/masstest/TestExtensionCompatibility.kt`.
