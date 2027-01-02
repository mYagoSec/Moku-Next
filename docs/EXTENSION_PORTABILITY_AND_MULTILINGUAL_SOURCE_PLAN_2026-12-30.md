# Plano — portabilidade de repositórios/extensões e identidade de variantes multilíngues (30/12/2026)

## Objetivo

Preparar uma migração segura Suwayomi → Moku e corrigir a resolução de obras associadas a variantes de idioma de extensões multilíngues, sem perder repositórios, binários, fontes, capítulos, progresso ou histórico.

São duas frentes relacionadas, mas com contratos diferentes:

1. Portabilidade de repositórios/extensões: exportar e restaurar os repositórios remotos e binários das extensões instaladas, sem misturar o pacote com a biblioteca.
2. Identidade das obras/fontes multilíngues: manter cada obra, capítulo, páginas, cabeçalho, retomada e progresso vinculados à variante exata de origem (PT-BR, EN, ALL etc.).

Não assumir que todas as extensões estão afetadas. A primeira investigação deve priorizar extensões que publicam mais de uma variante/source ID, começando pelos casos observados pelo usuário e pelos registros PT-BR de Manga Ball e XCOMIC encontrados na sessão.

**Delimitação importante:** este documento trata de variantes de idioma/Source ID da própria extensão e da identidade de obras ligadas a essas variantes. Isso não define o agrupamento de scans alternativos de capítulo. Variantes de scan são exclusivamente as versões fornecidas pela mesma extensão/Source que o usuário abriu; não agregar capítulos ou scans de outras Sources. Para o contrato de UI e agrupamento de scan, consultar [ADR-0002](adr/0002-chapter-scan-variant-scope.md).

## 1. Estado já implementado e limites conhecidos

### 1.1 Pacote independente .mokuext

No baseline Moku 31125c76e63970a8bc4ab2563f03472fde8286d9 / Tsunagu 00b7b1fc8d5cf8bf1901c71072fc43201659e752 já existe a interface em Configurações → Armazenamento → Backup, com Exportar extensões instaladas e Importar pacote de extensões.

O endpoint POST /api/extensions/export-pack constrói um ZIP .mokuext com:
- metadados de repositórios remotos e repository_key verificável;
- extensões instaladas associadas a esses repositórios;
- versão, idioma, Source ID preferido, tipo de binário e estado enabled/disabled;
- APK/JAR/JS e SHA-256 no manifesto.

O importador valida formato, caminho, identidade do repositório e SHA-256 antes de restaurar. A importação pede confirmação porque o pacote contém código executável. O restore já usa runtime ID local para gravar/carregar os artefatos e conserva extensões desativadas sem carregá-las na JVM.

Limites atuais:
- O pacote independente inclui os repositórios associados às extensões instaladas exportadas; ainda não garante todos os repositórios remotos configurados que não tenham extensão instalada.
- Extensões Sideloaded sem origem remota comprovada não entram no pacote.
- Se uma extensão marcada como instalada não tiver APK/JAR/JS legível no diretório ou cache esperado, a exportação falha em vez de gerar um pacote silenciosamente incompleto. O estado de Kagane observado no startup pode ser relevante para essa pré-verificação, mas não se deve removê-la nem ignorar o erro automaticamente.
- O formato .mokuext é separado de .tachibk: não contém biblioteca, capítulos, progresso, capas, histórico ou configurações.
- O manifesto independente armazena a identidade principal da extensão. É necessário validar que, depois de restaurar o binário e carregar a extensão, todas as variantes de idioma são novamente enumeradas/persistidas pelo sandbox; não presumir que o Source ID preferido seja a lista completa de variantes.
- O banco ainda tem UNIQUE(package_name) em extensions e PK histórica (package_name, source_id) em extension_source_variants. A identidade por repositório foi parcialmente adicionada, mas o suporte completo a dois registros de extensão com o mesmo packageName em repositórios diferentes continua gated.

### 1.2 .tachibk e backup completo

O .tachibk é o backup Mihon/Suwayomi da biblioteca. Ele não contém a identidade do repositório nem o package name da extensão em cada obra; a relação legada usa um Source ID numérico.

**Diferença confirmada no baseline Tsunagu 0.10.0:** o importador inicial consultava somente extensões instaladas e incrementava MangaSkipped quando a Source não existia; a obra e seus capítulos eram descartados.

**Correção implementada em mYagoSec/Tsunagu-Next, branch work/windows-desktop:**
- a consulta inclui extensões conhecidas com Source ID mesmo quando não instaladas, sem instalar ou baixar binário para isso;
- se houver exatamente uma extensão correspondente, associa a MediaSource exata; se não houver extensão ou o Source ID for ambíguo, preserva a obra como MediaSource não atribuída com legacy_source_id;
- uma Source ambígua nunca é escolhida pelo título, nome, idioma preferido ou primeira linha; se o mesmo par Source ID/External ID tiver mais de um registro persistido, a importação falha explicitamente;
- triggers após INSERT/UPDATE de source_id reassociam apenas quando o Source ID identifica uma extensão única. A migration preserva a proveniência durante remoções e reinstalações repetidas;
- a descrição do backup fica na MediaSource correspondente, sem sobrescrever media.description, que pode conter enriquecimento por provedores herdados (AniList/MangaBaka etc.);
- o importador preserva DataAdded, gêneros, categorias/pastas por BackupCategory.Order, capítulos, bookmarks, read, LastPageRead (Mihon 0-based para Moku 1-based), DateFetch, histórico e tracking legado quando já existe conta, com reimportação idempotente.

Migrations novas: 0045_mihon_unavailable_sources.sql e 0046_imported_chapter_fetch_date.sql. Os testes adicionados cobrem Source ausente, extensão conhecida mas não instalada, Source ID ambíguo, reimportação, reassociação, nova remoção/reinstalação, página, data de fetch, histórico e preservação de descrição enriquecida.

**Round-trip de exportação — estado atualizado (01/01/2027):**
- O exportador já escrevia `last_page_read` (convertendo página Moku 1-based para Mihon 0-based) e `BackupHistory` com timestamp/duração; esses campos não eram uma lacuna do baseline.
- A lacuna real era `date_fetch`, agora exportada a partir de `chapters.date_fetched_at`.
- Havia também perda de identidade: o exportador usava apenas `media.extension_id`, então uma obra preservada com Source ausente (`extension_id=NULL`) podia sair como Source ID 0/Local. Agora usa a MediaSource ativa e o `legacy_source_id` retido; quando não há Source ID seguro, falha explicitamente em vez de gerar um backup incorreto.
- O exportador agora usa metadados e gêneros próprios da MediaSource ativa (título, URL, descrição, status, autor, artista, capa e gêneros), não a descrição/gêneros compartilhados que podem conter enriquecimento por AniList/MangaBaka. Os dados de provedores permanecem intactos no banco Moku.
- Teste de regressão de ida/volta cobre Source ID ausente, nome da Source, campos da Source, página lida, data de fetch, bookmark, read e histórico. O teste é fixture descartável; ainda falta comparar um .tachibk real do Suwayomi com o export reimportado em ambiente isolado.


O pacote completo .mokubackup é outro formato: agrega biblioteca, capas, repositórios, extensões, variantes/proveniência de fonte e configurações. Não confundir esse formato com o pacote somente de extensões ou com .tachibk.

## 2. Hipótese de trabalho para obras que abrem na variante errada ou não carregam capítulos/páginas

O problema pode estar concentrado em extensões que publicam várias variantes de idioma dentro do mesmo APK/JAR, mas isso ainda não foi demonstrado para todas as extensões ou para todas as obras.

Causas a distinguir por evidência:
1. obra adicionada pela variante PT-BR, mas a obra persistida aponta para outro Source ID ou MediaSource;
2. obra importada de .tachibk, cujo Source ID não pôde ser relacionado de forma unívoca ao repositório/extensão atual;
3. metadata de variante ausente/desatualizada ou não reidratada depois de reinstalar/restaurar a extensão;
4. URL/ID de obra ou capítulo legado que não corresponde ao identificador usado pela fonte atual;
5. extensão realmente indisponível, removida, sem binário ou com falha de rede;
6. colisão de identidade entre repositórios que compartilham packageName/Source ID.

Uma lista GraphQL vazia não prova erro HTTP: o Tsunagu pode esgotar candidatos permitidos e retornar zero páginas como resultado vazio normal. O diagnóstico deve registrar a fonte/variante efetivamente tentada e a contagem de páginas.

## 3. Plano de execução

### Fase A — inventário somente leitura e proteção dos dados

1. Capturar estado atual dos repositórios: URL canônica, repository_key, nome, conteúdo, archived/active.
2. Capturar estado de extensões: packageName, repositório proprietário, runtime ID local, versão instalada/disponível, installed, enabled, binário legível e tipos presentes.
3. Para cada extensão multilíngue, inventariar todas as variantes publicadas/persistidas: source ID, idioma, nome, preferred, available, repository_key e owner extension_id.
4. Para as obras afetadas, inventariar cada MediaSource: media_id, source row ID, extension_id, package, repository_key, legacy/source ID, external ID e número de capítulos associados. Usar fingerprints no relatório compartilhável; não exportar credenciais nem URLs completas.
5. Separar obras adicionadas diretamente no Moku de obras importadas do Suwayomi; nunca inferir origem apenas pelo título.
6. Gerar e preservar cópias verificadas dos artefatos existentes antes de qualquer teste: .mokuext, .tachibk e, quando necessário, .mokubackup. Validar manifesto, SHA-256, conteúdo e tamanho. Não limpar AppData, não resetar biblioteca e não modificar a instalação original do Suwayomi.

Saída: tabela de proveniência por extensão/variante/obra, com itens resolvidos, ambíguos e sem binário destacados.

### Fase B — fechar a portabilidade de repositórios e extensões

1. Definir o contrato do .mokuext para incluir todos os repositórios remotos configurados que o usuário deseja transportar, inclusive os que ainda não tenham extensão instalada; manter a associação exata de cada extensão ao repositório proprietário.
2. Fazer uma pré-verificação antes de gerar o arquivo: repositórios sem identidade verificável, extensões instaladas sem binário, Sideloaded sem proveniência, colisão de package e artefatos ausentes devem aparecer como avisos explícitos. Não criar um pacote parcialmente válido sem informar o que ficou de fora.
3. Confirmar que extensões instaladas e desativadas são preservadas como estados distintos. Verificar se binários restaurados para extensões desativadas permanecem no caminho runtime correto e não são carregados na JVM.
4. Confirmar a reidratação de todas as variantes source ID/language quando o binário é carregado; não depender apenas do source ID preferido do manifesto.
5. Testar repositório removido/fora do ar, extensão removida do índice, binário embutido, binário ausente, checksum inválido, arquivo adulterado e pacote antigo. Falhar fechado e manter a instalação atual intacta em caso de erro.
6. Fazer round-trip em fixtures descartáveis: export → validar arquivo/manifest/SHA → importar → comparar repositórios, extensão, estado enabled/disabled, runtime IDs, variantes e disponibilidade.
7. Manter .mokuext independente do backup da biblioteca. Não incluir capítulos, leitura ou progresso nesse pacote.

Saída: pacote verificável de repositórios/extensões, com relatório explícito de qualquer item não transportável e teste automatizado de ida e volta.

### Fase C — mapear as extensões multilíngues e reproduzir a falha

1. Começar apenas por extensões que realmente publicam múltiplas variantes e pelos casos já observados pelo usuário. Não generalizar a todas as extensões.
2. Em cada extensão selecionada, testar separadamente cada variante que a extensão oferece: PT-BR, EN, ALL ou outra língua real.
3. Para uma mesma obra disponível em duas variantes, registrar os resultados separados e verificar o Source ID exato retornado na busca.
4. Executar a cadeia completa: pesquisa na variante → adicionar à biblioteca → fechar/reabrir ficha → listar capítulos → abrir capítulo → receber URLs/imagens reais → progresso → retomar em Home/Recentes.
5. Repetir com três origens: obra nova adicionada diretamente, obra antiga importada e, quando possível, a mesma obra adicionada novamente após a extensão/restauração correta.
6. Fazer comparação controlada com Suwayomi usando a mesma extensão, mesma variante, mesma obra e mesmo capítulo. Uma fonte funcionando no Suwayomi não prova, por si só, que a identidade persistida no Moku esteja correta.

Saída: reprodução determinística e tabela que mostra em qual transição o Source ID, idioma, MediaSource, external ID ou chapter ID diverge.

### Fase D — corrigir a identidade da variante em toda a cadeia

1. Usar a identidade composta da origem: repository_key + packageName + Source ID; associar o runtime ID apenas à linha local da extensão que realmente a possui.
2. Ao adicionar uma obra pela busca, persistir a variante/source ID exatos, não somente a extensão-base ou idioma preferido do pacote.
3. Ao abrir uma obra da biblioteca, resolver a MediaSource persistida exata. A escolha não pode ser alterada pelo idioma global, pela variante preferida do APK ou pela primeira fonte da lista.
4. Ao abrir capítulo por Home/Recentes/leitor, resolver a origem do capítulo/progresso salvo, mesmo se ela não for a variante ativa na ficha.
5. O cabeçalho do leitor, nome/ícone/idioma da fonte, inventário de capítulos, páginas, retomada e progresso devem se referir à mesma MediaSource.
6. Fallback só pode seguir candidatos comprovados e permitidos da mesma língua/repositório. Registrar cada candidato, resultado vazio/erro, quantidade de páginas e motivo da troca.
7. Para .tachibk, associar automaticamente apenas quando Source ID e proveniência permitirem uma relação inequívoca. Quando o backup não contém repositório/package e há mais de um candidato, preservar a obra como não atribuída e apresentar aviso; nunca selecionar por nome/título.
8. Obras antigas só podem ser reparadas automaticamente quando houver evidência exata (legacy source ID, repository_key, package e external ID compatíveis). Casos ambíguos ficam preservados para revisão explícita; não mover capítulos/progresso entre fontes apenas porque os títulos coincidem.

### Fase E — identidade composta e migração de banco, somente se necessária

O código já persiste repository_key em extension_source_variants e media_sources e usa essa proveniência em parte das consultas/religações. Porém, extensions ainda mantém UNIQUE(package_name), e extension_source_variants mantém PK package_name/source_id. Isso limita a coexistência completa de pacotes iguais vindos de repositórios distintos.

1. Primeiro provar se os casos observados são variantes diferentes dentro de uma mesma extensão ou colisões do mesmo packageName em repositórios distintos.
2. Se for necessária identidade multi-repositório completa, desenhar a mudança de schema/queries/triggers/runtime/backup em um único bloco arquitetural.
3. Testar rebuild/upgrade/downgrade em bases SQLite sintéticas com duplicatas, variantes, títulos, capítulos, progresso, downloads e FKs.
4. Demonstrar que provenance ambígua nunca é reassociada automaticamente e que o rollback restaura o estado original.
5. Nenhuma migration será aplicada ao banco real do usuário nesta etapa de investigação.

### Fase F — round-trip .tachibk implementado em fixture; validação com backup real pendente

**Implementação em Tsunagu-Next `work/windows-desktop`:**
1. Export/import mantém Source ID exato pela MediaSource ativa; Source ausente usa `legacy_source_id`, sem conversão para Local/0.
2. LastPageRead (Mihon 0-based), DateFetch e BackupHistory com timestamps/duração são preservados. LastPageRead e BackupHistory já eram exportados no baseline; DateFetch e proveniência da extensão ausente foram adicionados.
3. Export usa metadados e gêneros source-specific (título, ExternalID, descrição, status, autor/artista, capa e gêneros da MediaSource) sem achatar enriquecimento compartilhado de AniList/MangaBaka nos campos da Source.
4. Teste de regressão fixture verifica ID/nome da Source, campos source-specific, gêneros, read/bookmark, página, fetch date e histórico. Reimportação mantém proveniência e estado de leitura.
5. **Gate pendente:** comparar um backup real exportado pelo Suwayomi em fixture/perfil descartável e reimportar o arquivo exportado, registrando campos preservados/omitidos/ambíguos. Não tocar no backup original nem na instalação do usuário.
6. Não usar .mokuext como substituto de .tachibk: cada arquivo tem seu payload específico.

### Fase G — validação integrada no Windows e migração limpa

Somente depois das fases anteriores:
1. CI verde para os SHAs exatos de Moku e Tsunagu, incluindo Moku Desktop, Windows Rust, Go/backend e Gradle/sandbox.
2. Gerar um único Setup Windows x64 .exe; verificar manifesto, SHAs, checksum e que o artefato local foi realmente baixado e testado.
3. No perfil Moku Test isolado, importar primeiro .mokuext (repositórios e extensões) e confirmar variantes; depois importar .tachibk e verificar as obras/progresso. Não apagar a biblioteca antes de comparar os resultados.
4. Validar PT-BR/EN/ALL em cada extensão multilíngue selecionada; verificar busca, biblioteca, ficha, capítulos, páginas reais, cabeçalho, progresso e retomada.
5. Somente após aceite e artefatos verificados considerar qualquer migração limpa. A instalação normal do Suwayomi e seus dados originais permanecem intactos durante todos os testes.

## 4. Matriz de aceitação

| Caso | Resultado exigido |
|---|---|
| .mokuext com repositórios remotos usados e não usados | Todos os repositórios incluídos conforme o contrato acordado; sem owner inventado |
| Extensão habilitada | Binário instalado/carregado e owner/repositório preservados |
| Extensão desabilitada | Binário preservado no runtime ID correto, sem carregar na JVM |
| Extensão multilíngue | Todas as variantes disponíveis são enumeradas e mantêm Source ID + idioma |
| Busca PT-BR | Resultados e obra persistida vinculados ao Source ID PT-BR |
| Busca EN | Resultados e obra persistida vinculados ao Source ID EN |
| Busca ALL | Mantém o escopo ALL, sem substituir PT-BR/EN silenciosamente |
| Obra importada com Source ID único | Só é ligada à variante cujo Source ID exato corresponde |
| Obra importada com Source ID ambíguo/sem proveniência | Permanece preservada e não atribuída; nenhum vínculo aleatório |
| Reabrir Biblioteca/Home/Recentes | Mesma fonte, capítulo e progresso salvos |
| Abrir capítulo | Recebe páginas reais da variante selecionada; vazio e erro são diferenciados |
| Falha/remoção temporária de extensão | Inventário/progresso persistidos não somem; operações remotas mostram indisponibilidade |
| Round-trip .tachibk | read, bookmark, lastPageRead, dateFetch e BackupHistory preservados conforme contrato |
| Reimportar o mesmo pacote | Sem duplicar repositórios, extensões, obras, capítulos ou histórico |

## 5. Guardrails

- Nunca tocar em main/upstream, nunca mergear Tsunagu PR #1 sem aprovação explícita.
- Não editar extensões de terceiros nem alterar o Suwayomi original.
- Não resetar AppData, remover extensão, apagar biblioteca, recriar perfil ou executar migration real como parte do diagnóstico.
- Não inferir associação por nome da obra, nome visível da extensão ou idioma preferido.
- Não trocar PT-BR por EN, EN por PT-BR ou ALL por outra variante como fallback global.
- Preservar dados ambíguos sem reassociar; preferir aviso claro a falsa recuperação.
- Não misturar o escopo do .mokuext, .tachibk e .mokubackup.
- Atualizar CURRENT_HANDOFF, PROJECT_CONTEXT, USER_FEEDBACK_AND_REMEDIATION_PLAN, PROJECT_READINESS_MATRIX e DOCUMENTATION_INDEX a cada marco real. Código/testes/CI devem ser a prova; documentação não significa implementação.

## 6. Estado nesta data

Este arquivo é um plano de execução, não uma declaração de aceite. Na branch work/windows-desktop há código e testes para preservar Sources ausentes, Source IDs históricos, capítulos e progresso. CI/Setup e validação manual continuam gates abertos. A seleção de origem e os filtros de idioma ainda precisam de validação end-to-end com extensões reais. O reuso imediato da capa na ficha/prévia foi implementado usando a linha exata já carregada na Biblioteca, mas aguarda CI e teste manual. O exportador .tachibk agora preserva Source ID legado e DateFetch; LastPageRead e BackupHistory já eram exportados. O teste fixture cobre proveniência/campos source-specific/progresso; validar ainda um backup real do Suwayomi.


## Retificação crítica de escopo — falha somente na leitura real do capítulo (30/12/2026)

O usuário esclareceu o sintoma e corrigiu a hipótese ampla anterior. **Busca, abertura da obra, ficha/detalhes, obtenção e exibição da lista de capítulos e abertura/seleção do capítulo estão funcionando.** Não tratar esses fluxos como defeituosos nem reimplementar/refatorar a integração geral das extensões.

O defeito relatado acontece somente em algumas obras/capítulos, depois que o usuário entra na leitura real: a ficha abre, os capítulos aparecem, o capítulo pode ser aberto/selecionado, mas ao carregar/mostrar as páginas do leitor a operação falha ou informa que não há páginas/capítulo disponível. A mensagem textual exata ainda precisa ser capturada; não inventar que o caso é sempre `ErrNoPages`, falha de imagem ou erro de rede.

### Ordem diagnóstica corrigida

1. Preservar a build e os fluxos funcionais atuais. Não alterar busca, adição de obras, cadastro de extensões, listagem de capítulos, source discovery ou leitor sem uma reprodução que aponte o ponto exato.
2. Obter o texto exato do erro e correlacionar a obra/capítulo com o diagnóstico backend: request ID, Source ID/MediaSource efetivamente usado, identidade repository/package/runtime, cache hit/miss, número de páginas/URLs devolvidas e classificação empty/error/cancelled/timeout. Diferenciar resposta vazia da extensão, URL de página inválida, falha ao buscar imagem e erro de resolução da origem.
3. Comparar o mesmo caso em quatro dimensões, quando disponíveis: capítulo que falha versus capítulo que funciona; obra adicionada diretamente versus obra importada antiga; variante/Source ID selecionado versus variante persistida; Moku versus Suwayomi standalone com a mesma extensão/obra/capítulo.
4. Focar em extensões que realmente publicam várias línguas, mas somente depois de confirmar que o caso afetado usa uma delas. A hipótese multilíngue é um possível fator, não uma conclusão nem autorização para reescrever o sistema de extensões.
5. Corrigir somente a transição comprovadamente defeituosa entre capítulo selecionado e obtenção/renderização de páginas. Manter invariantes os fluxos já funcionais e adicionar regressão positiva para busca → adicionar → ficha → capítulos, além da regressão do leitor.
6. Tratar a língua errada na Biblioteca como problema separado: o usuário suspeita que obras antigas foram vinculadas incorretamente por exportações/importações legadas problemáticas. Não atribuir automaticamente esse problema à implementação atual das extensões ou ao bug de páginas.

### Teste limpo controlado planejado pelo usuário

O usuário pretende, por conta própria, testar a build atual removendo as obras da biblioteca e começando somente com obras do Manga Ball/X-Men, verificando abertura e leitura; depois pretende adicionar várias obras para avaliar idioma persistido, rolagem da Biblioteca e se o volume de itens influencia falhas de leitura. Esse teste é uma comparação diagnóstica valiosa, mas ainda não foi executado nem teve resultado conhecido.

Antes de qualquer limpeza, preservar/exportar os backups necessários e não tocar nos dados originais do Suwayomi. Não orientar a apagar todos os dados do aplicativo como primeira ação. O teste deve distinguir:
- build atual com obras antigas/importadas;
- mesma build com biblioteca limpa e obras adicionadas novamente;
- leitura de capítulos que funcionam e que falham;
- idioma/Source ID exibido e efetivamente usado;
- biblioteca pequena e biblioteca com muitas obras.

**Gate de alteração funcional:** nenhum conserto amplo de extensão, migration, mudança de schema, troca automática de variante ou refatoração do leitor será iniciado apenas porque a obra é multilíngue ou foi importada. Primeiro reproduzir e localizar a falha específica; depois fazer a menor correção possível, com testes que protejam os fluxos atualmente funcionais.



## Atualização do plano após teste limpo executado (30/12/2026)


## Resultado do teste em instalação realmente limpa e nova ordem de prioridades (30/12/2026)

Este registro supersede o status anterior que dizia que o teste de biblioteca limpa ainda seria executado: o usuário já desinstalou o Moku Test e removeu os dados do perfil, reinstalou a mesma build e repetiu os fluxos.

### Resultado confirmado pelo usuário

- **Leitura de capítulos — prioridade máxima:** o erro continua em algumas obras mesmo no perfil limpo. A mensagem relatada é **`This chapter has no pages`**. A obra abre, detalhes aparecem, capítulos são listados e o capítulo pode ser aberto; a falha só aparece na leitura real, quando o leitor deveria receber/exibir páginas. O usuário confirmou que a mesma extensão/caso funciona no Suwayomi standalone. Isso mostra que dados antigos importados não são condição necessária para reproduzir o erro. Ainda não prova qual camada do Moku/Tsunagu falha.
- **Idioma das fontes:** no perfil limpo, as extensões estão retornando/apresentando corretamente os idiomas. Não reabrir uma correção geral de idioma/variantes sem nova evidência. A proveniência de obras antigas importadas continua sendo uma questão separada para a etapa de migração.
- **Adicionar pela busca da própria source:** ao tentar adicionar um resultado por esse fluxo, o usuário recebe **`The source returned a different title. Nothing was added.`**. Ocorre tanto escolhendo uma pasta quanto usando Saved All; nada é adicionado.
- **Adicionar pela ficha da obra:** abrir a página real da obra e usar Add to Library funciona e permite escolher uma pasta. Porém, essa rota não oferece a opção Saved All, diferentemente do fluxo que abre a janela de escolha.
- **Popular Right Now / preview:** pelo preview, Add to folder adiciona corretamente. Portanto, os caminhos de adição não falham todos da mesma forma; não refatorar o mecanismo comum sem identificar exatamente a diferença entre as rotas.
- **Adição lenta e janela bloqueante:** algumas adições, especialmente observadas pelo usuário no XComic, levam aproximadamente 10 segundos; Manga Ball foi rápido. Durante a espera, a janela/modal mantém o usuário preso e impede continuar usando o aplicativo. Separar o tempo de resposta da extensão do bloqueio da interface: a melhoria desejada é executar a operação sem congelar/bloquear o restante da UI, com estado de progresso/resultado e proteção contra duplicação. Não atribuir automaticamente a demora ao Moku, pois pode variar conforme a extensão.
- **Scroll da Biblioteca:** adicionar cerca de 30 obras não reproduziu o problema de scroll nesta sessão. O cenário anterior tinha aproximadamente 200 obras e não foi repetido; o resultado com 30 itens é inconclusivo para o caso de grande volume.
- **Preview longo:** textos extensos de source/autor/artista/scanlator no preview de Popular Right Now podem ocupar visualmente espaço excessivo. O usuário pediu truncamento com reticências, mas classificou isso como polimento futuro, fora do escopo atual.
- **Seleção múltipla para testes:** adicionar muitas obras uma a uma é demorado; seleção múltipla/bulk add poderia facilitar testes de volume, mas não é prioridade de implementação agora.

### Ordem de execução confirmada

1. **P0 — corrigir a falha real de páginas do capítulo.** Reproduzir um capítulo que falha no perfil limpo e no Suwayomi; traçar capítulo selecionado → MediaSource/Source ID efetivo → chamada de páginas da extensão → URLs retornadas → carregamento HTTP/decodificação das imagens. Distinguir zero URLs retornadas pela extensão, resolução da origem/capítulo incorreta, erro/cancelamento/timeout e falha ao obter imagens. A mensagem `This chapter has no pages` deve ser rastreada até o ponto que a produz; não tratar como simples erro de UI.
2. **P1 — corrigir o caminho de Add from Source/Search** que retorna `The source returned a different title. Nothing was added.`, preservando os caminhos que já funcionam. Comparar a identidade/título do objeto clicado com o objeto entregue ao comando de adição; proteger Saved All e seleção de pasta com testes separados.
3. **P1/P2 — corrigir a experiência de adição lenta.** Desacoplar a espera do trabalho da janela/modal quando isso puder ser feito sem perder estado/resultado, permitir navegação no restante do app e impedir adições duplicadas. Não esconder erros nem afirmar sucesso antes de a operação confirmar.
4. **P2 — retomar a validação de migração/portabilidade:** testar .mokuext e repositórios/extensões em fixture/perfil isolado; depois importar o .tachibk exportado do Suwayomi e comparar integralmente as obras, Source IDs/idiomas, capítulos, progresso e histórico, identificando ausências/ambiguidades sem alterar o Suwayomi original.
5. **Depois de estabilidade e migração aprovadas:** recuperar funcionalidades antigas perdidas no rollback e considerar melhorias solicitadas. Preview com reticências e seleção múltipla ficam no backlog, não entram na correção P0.

### Guardrails de não regressão

- O perfil limpo mostrou que o erro de páginas persiste sem depender da biblioteca antiga. Não usar isso como motivo para reset adicional, migration ou apagar os dados do Suwayomi.
- Não mexer genericamente nas extensões, descoberta de fontes, busca, listagem de capítulos, idioma das variantes ou fluxo de leitura que já funciona. A correção deve tocar somente a transição comprovadamente defeituosa.
- Os caminhos de adição por ficha e Popular Right Now que funcionam precisam continuar funcionando; corrigir a janela de busca sem quebrar os outros caminhos.
- O teste de 30 obras não autoriza marcar scroll como resolvido; o teste equivalente a aproximadamente 200 obras continua pendente.
- Nenhuma melhoria cosmética ou funcionalidade nova deve tomar prioridade antes de P0 e dos gates de migração definidos acima.



## Evidência dos logs da sessão de 30/12/2026

O JSON schemaVersion 3 registra 969 requisições e 18 falhas agregadas, mas as 18 correspondem exatamente aos cancelamentos de PopularManga (6 Manga Ball PT-BR, 7 Manga Ball EN, 3 XCOMIC EN, 2 XCOMIC); não são falhas de leitura. Chapters, Chapter e MediaSources têm zero falhas. O JSON contém 17 eventos seek e uma seleção de capítulo, mas não registra abertura do leitor, pedido/retorno de páginas nem falha de imagem. Portanto, ainda não há correlação que explique This chapter has no pages.

O Backend Log confirma resolução de variante para Manga Ball PT-BR (extension 103, Source ID 35546023386335815) e XCOMIC PT-BR (extension 198, Source ID 1660243857802336382). Registra também uma transação titles.ForSources status=body_error às 08:06:23.524 sem causa/request ID, relevante mas insuficiente para explicar The source returned a different title. A operação AddMediaToFolder teve 67 sucessos, zero falhas, média ~778 ms e pico ~11,25 s. O FlareSolverr falhou ao iniciar Chrome e encerrou com exit status 1; isso pode afetar fontes que dependem de challenge solving, mas ainda não está correlacionado ao capítulo que falha. O trecho de backend termina às 08:07:28 e o JSON foi gerado às 08:13:55 local, deixando um intervalo final sem log backend.

Próximo gate: telemetria sanitizada/correlacionada no caminho capítulo → resolver Pages → GetPageURLs → URLs → HTTP/decode de imagens, e telemetria da comparação de identidade/título na adição pela busca. Sem refatoração geral de extensões ou alteração de schema baseada apenas nesse snapshot. Detalhes completos em docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md.
