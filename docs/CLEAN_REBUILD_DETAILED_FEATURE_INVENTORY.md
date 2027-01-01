# Inventário detalhado de funcionalidades — forks antigos Moku + Tsunagu

**Revisão:** 31/12/2026  
**Fonte principal:** código dos forks antigos, três auditorias técnicas, histórico de commits, documentação de continuidade e feedbacks registrados.  
**Uso:** especificação de preservação/reconstrução para a nova linhagem. Os documentos anteriores propuseram Moku 0.17.0/Tsunagu 0.10.0; a confirmação dessa base está pendente diante da explicação posterior sobre o baseline aprovado do próprio fork. O baseline #28 é usado para medir as perdas do rollback, não determina sozinho a base da nova linhagem.

## Como ler este inventário

- **Implementado no código antigo:** há componente, helper, API ou serviço correspondente no fork antigo.
- **Integração a confirmar:** existem peças de código, mas a tela/caminho completo não está comprovadamente conectado.
- **Comparar com o oficial:** antes de reconstruir, confirmar se o 0.17 já oferece o mesmo comportamento.
- **Melhoria futura:** ideia registrada que não deve ser confundida com função já entregue.

A meta é preservar comportamentos, não necessariamente copiar a implementação antiga.

---

## Classificação cronológica obrigatória

Cada funcionalidade precisa ser classificada também pela evolução do próprio fork:

- **Preservada no baseline #28:** já existia em Moku `cf6d60f6fa3a2587f6b617ecace6433f65138837` / Tsunagu `2b49df858754d14a38e9929ca5cd04e9eaa09d40`.
- **Implementada depois do #28:** apareceu em commit posterior; ainda não significa que foi perdida.
- **Perdida no rollback:** existia no snapshot posterior e não existe no estado restaurado.
- **Parcial/não aceita:** não chegou a fluxo completo ou não foi validada/aceita.
- **Futura/nunca implementada:** não existiu funcionalmente em nenhuma versão histórica do fork.
- **Nativa da base inicial:** já existe na base de código escolhida para a nova linhagem; rótulo independente.

Não chame uma ideia de futura sem pesquisar todos os commits. Não chame uma correção/refatoração/teste de funcionalidade perdida. O baseline e os snapshots de comparação estão em [FORK_ROLLBACK_FEATURE_AUDIT.md](FORK_ROLLBACK_FEATURE_AUDIT.md). A reconciliação item a item ainda está aberta.

---

## 1. Idiomas, Source, repositórios e Extensions — primeira prioridade

### 1.1 Idiomas e variantes
- Preferência global de idiomas com ordem configurável.
- Ordem inicial desejada: PT-BR primeiro, EN em seguida.
- Ativar, desativar e reordenar idiomas sem desinstalar variantes.
- Filtro explícito PT-BR, EN e ALL nas áreas em que a seleção de idioma se aplica.
- PT-BR mostra somente variantes identificadas como PT-BR.
- EN mostra somente variantes identificadas como EN.
- ALL reúne todas as linguagens que a Source realmente oferece, inclusive as que não estão na preferência global.
- A preferência global prioriza e tenta configurar; não pode esconder variantes do catálogo nem restringir ALL.
- Metadado literal `lang=all` é diferente do filtro agregado ALL.
- Idioma acompanha a variante correta em catálogo, busca, ficha, biblioteca, capítulo, leitor, backup, restore e Sync.
- Variantes PT-BR e EN da mesma extensão permanecem independentes, quando a origem realmente oferece as duas.
- Não duplicar um resultado em dois idiomas sem evidência da variante.
- Fonte sem capacidade/configuração nativa de idioma deve ser identificada honestamente; não inventar controles.

**Evidência:** `src/lib/core/lang.ts`, `sourceParticipation.ts`, `Extensions.svelte`, `Search.svelte`, `SourceTab.svelte`, `extension_source_variants` e contratos de Tsunagu.

### 1.2 Catálogo e gerenciamento de extensões
- Abas/filtros para extensões instaladas, disponíveis e com atualização.
- Pesquisa textual do catálogo.
- Filtro local de idioma e tipo de conteúdo.
- Paginação de catálogo e carregamento progressivo.
- Listagem rápida das extensões instaladas, sem esperar contagens de obras.
- Ícones, nome, idioma, versão, estado instalado/habilitado e indicação de atualização.
- Instalar, atualizar, desinstalar e tentar novamente uma operação que falhou.
- Instalação por índice/repositório.
- Sideload/importação de arquivo local quando suportado pelo runtime.
- Gerenciamento de repositórios: adicionar URL, sincronizar, atualizar catálogo, arquivar e reativar.
- Manter catálogo válido em falha temporária de rede.
- Identificar separadamente extensões e variantes que compartilham packageName em repositórios diferentes.
- Cache do catálogo instalado compartilhado pelas telas, isolado por servidor.
- Ações longas com estado de progresso, sucesso e erro identificáveis.

**Evidência:** `Extensions.svelte`, `ExtensionCard.svelte`, `ExtensionFilters.svelte`, `extensionHelpers.ts`, `installedExtensionsCache.ts`, backend de repositórios e sandbox.

### 1.3 Configuração individual e credenciais
- Engrenagem/configuração individual ao lado de cada extensão.
- Se uma extensão expuser várias Sources, escolher a Source antes de editar suas preferências.
- Navegação entre Sources da mesma extensão.
- Controles compatíveis com as preferências expostas: toggle, lista, multisseleção e texto.
- Editar, salvar e restaurar valor padrão.
- Credenciais detectadas com heurísticas conservadoras: usuário, e-mail, login, senha, token, API key, client secret e cookie.
- Valores secretos mascarados; ao editar segredo existente, não revelar seu conteúdo.
- Aviso quando uma Source aparentar exigir configuração e distinção entre campo obrigatório confirmado e provável necessidade de setup.
- Não registrar segredo, cookie ou token nos diagnósticos.
- Não executar consultas a todas as extensões só para montar a tela de configurações.

**Evidência:** `ExtensionSettingsPanel.svelte`, `extensionCredentialHints.ts`.

### 1.4 Health das extensões
- Verificação individual por Source.
- Verificação em lote de todas as extensões instaladas e habilitadas elegíveis.
- Limite de concorrência para o lote.
- Preferir consulta de atualização recente quando suportada; caso contrário, usar consulta Popular.
- Guardar resultado, estado, timestamp, contagem de resposta e erro sanitizado.
- Resumo geral do estado de saúde.
- Permitir interromper uma varredura em lote.
- Não tratar health check como prova de que toda a leitura e todas as páginas funcionam.

**Evidência:** `ExtensionHealthPanel.svelte`, `extensionHealth.ts`.

### 1.5 Acervo por extensão/Source
- Abrir diretamente o acervo de uma extensão.
- Agrupar obras pela Source/variante real.
- Manter visíveis acervos de Sources removidas ou indisponíveis.
- Busca local por título dentro do acervo.
- Filtro de não lidas e baixadas.
- Contagem de obras e estado de carregamento.
- Abrir a obra e iniciar migração a partir do acervo.
- Acesso às obras salvas sem exigir abrir cada Source individualmente primeiro.
- Tela para conteúdo local, com importação por arquivo ou pasta quando suportado.
- Renomear e excluir entradas locais com confirmação explícita.

**Evidência:** `ExtensionLibrary.svelte`, `extensionLibrary.ts`, `extensionLibrarySnapshot.ts`, `SourceMigrateModal.svelte`.

### 1.6 Identidade e proveniência
- Identidade composta por repositório, extensão, Source/variante e obra externa.
- Mesmo packageName em repositórios distintos não pode misturar binário, cache, configuração, cookie, execução ou biblioteca.
- Source ID e nome são dados da origem, não uma chave suficiente para associação em qualquer contexto.
- Persistir proveniência por obra e por variante quando comprovada.
- Após arquivar/remover uma extensão, manter nome e origem histórica visíveis.
- Identidade antiga sem proveniência suficiente fica marcada como desconhecida.
- Uma obra de origem indisponível continua existindo na Biblioteca.
- Religar origem depois exige correspondência única verificável e confirmação.

**Evidência:** ADR de identidade por repositório, migrations Tsunagu, `media_sources`, `extension_source_variants`, backup e restore.

### 1.7 FlareSolverr
- Modalidade gerenciada e modalidade externa.
- Opção de manter o serviço gerenciado pronto conforme configuração.
- Inicialização sem bloquear a abertura do aplicativo.
- Estado de prontidão separado de download/instalação.
- Diagnóstico claro de dependência ausente, falha de inicialização e porta ocupada.
- Reutilizar serviço externo apenas depois de identificar que ele está saudável.
- Nunca encerrar processo externo que não pertença ao Moku/Tsunagu.
- Encerrar somente processos iniciados e possuídos pelo próprio ciclo de vida.

**Evidência:** integração de FlareSolverr no Tsunagu e logs/diagnósticos documentados.

---

## 2. Backup, restore e importação Suwayomi — segunda prioridade

### 2.1 Importar biblioteca Suwayomi/Mihon `.tachibk`
- Abrir o formato Protobuf comprimido em GZIP.
- Ler todas as entradas de obra presentes no backup da biblioteca.
- Importar cada obra mesmo que extensão/repositório não estejam instalados.
- Preservar título, URL externa, descrição, autor, artista, status, gêneros e data de adição.
- Preservar URL da capa e baixar/armazenar o arquivo quando disponível.
- Preservar categorias do backup como pastas do Moku.
- Preservar lista de capítulos da fonte incluída no backup.
- Preservar número/nome/URL/ordem/data/scanlator de cada capítulo.
- Preservar estado lido e marcador do capítulo.
- Importar a página exata por meio de `BackupChapter.last_page_read`.
- Importar histórico por meio de `BackupManga.history` (`url`, `last_read`, `read_duration`).
- Preservar dados de tracking que tenham conta compatível configurada.
- Produzir relatório por obra: importada, já existente/mesclada, origem indisponível, dados que não puderam ser associados e erro.
- Continuar o lote quando uma entrada isolada tiver erro, sem mascarar o resultado parcial.
- Executar em lotes transacionais, com estado de progresso.
- Reimportação idempotente: não duplicar obra/capítulos/pastas quando o mesmo backup for aplicado novamente.
- Apresentar prévia de contagens e conflitos antes de efetivar.
- Não apagar a biblioteca atual ou substituir dados sem escolha explícita.

**Evidência:** `backend/internal/backup/mihonfile.go`, `mihonpb/backup.proto`, `backend/internal/backup/import.go`.

### 2.2 Obras sem extensão ou repositório
- Criar uma entrada preservada para cada obra do backup cuja extensão não esteja disponível.
- Mostrar título, capa disponível, nome da Source e identificador legado.
- Manter capítulos, progresso concluído, marcadores, categorias e metadados disponíveis.
- Marcar claramente a Source como indisponível/não associada.
- Permitir abrir a ficha local e consultar os dados importados.
- Quando a extensão/repositório for instalado depois, oferecer associação explícita se a correspondência for única.
- Não vincular automaticamente apenas pelo número legado se houver mais de uma candidata.
- Não inventar packageName, repositório ou idioma que não existam no backup.

**Limitação real do formato:** `.tachibk` registra Source ID numérico e nome da Source, mas não packageName nem chave de repositório por obra. A associação exata depende de uma Source conhecida que corresponda unicamente ao ID/metadata disponível. Para idioma/origem não resolvidos, preservar a obra e apresentar uma etapa de associação, em vez de adivinhar.

### 2.3 Campos de página e histórico
- O protobuf consultado contém `last_page_read` em cada capítulo e `history` por obra.
- O código antigo já declara esses campos, mas o fluxo de import/export consultado ainda não os aplica integralmente.
- A reconstrução precisa implementar leitura e escrita dos campos, além de testes de ida e volta usando backups de fixture.
- A tela de histórico deve combinar com os dados preservados sem fabricar horário ou duração quando ausentes.

### 2.4 `.mokubackup` portátil
- Exportar/importar o arquivo portátil em versão identificável.
- Incluir biblioteca no formato compatível, covers locais, repositórios, extensões/binários suportados, variantes/proveniência e configurações do Moku.
- Verificar manifesto, hashes, tamanhos, caminhos e identidade dos repositórios.
- Não substituir um binário/repositório de outra origem por coincidência de packageName.
- Restaurar fontes e variantes apenas quando a relação de identidade estiver comprovada.
- Mostrar progresso e relatório de restauração.
- Não substituir capa personalizada ou estado existente sem regra explícita.

**Evidência:** `portable_backup.go`, `mokuarchive.go`, export/import/restore em `backend/internal/backup`.

### 2.5 `.mokuext` e pacote de extensões
- Exportar/importar repositórios e artefatos de extensão sem exigir exportar a biblioteca.
- Preservar versão, tipo de binário, packageName, origem, hash e metadados.
- Validar o arquivo antes de instalar/restaurar.
- Restaurar binários usando identidade local/runtime correta.
- Suportar repositórios que não estejam disponíveis no momento, deixando estado claro.
- Não instalar silenciosamente um artefato em repositório diferente.

**Evidência:** `extension_backup.go`, `extension_upload.go`, commits e testes do pacote separado de extensões.

### 2.6 Snapshots do banco e Sync
- Snapshot agendado/periódico com retenção configurável.
- Validação do banco antes de restaurar.
- Guardar cópia anterior antes de substituir o banco.
- Aplicar migrations compatíveis ao restaurar.
- Manter configurações e extensões do dispositivo conforme a modalidade de restore definida.
- Preservar Sync V1 existente.
- Evoluir Sync V2 para identidade por repositório/variante, com negociação de capabilities e conflito de estado bem definido.
- Testar duas instalações isoladas, com IDs locais diferentes.

**Evidência:** `backup/restore.go`, `backup/snapshot.go`, `mokusync` e documentação ADR.

---

## 3. Browse, busca e descoberta

### 3.1 Global Search por palavra-chave
- Pesquisa simultânea por várias Sources.
- Resultados separados em trilhos/grupos por Source.
- Apresentação progressiva conforme Sources respondem.
- Mostrar nome, idioma, capa e estado de cada Source.
- Primeira página completa da Source; não limitar visualmente a seis cartões.
- Classificação de resultados dentro de cada Source.
- Abrir o resultado diretamente na ficha.
- Estado por Source: carregando, com resultado, vazio, erro ou cancelado.
- Opção para mostrar somente Sources com resultados ou exibir também vazias/falhas.
- Fontes que participam da busca têm configuração própria, independente do Popular.
- Limite de concorrência e cancelamento de consultas antigas.
- Filtros locais por idioma.
- Histórico de pesquisas recentes, reutilização de termo e limpeza do histórico.
- Snapshot de consulta, resultados, filtros e scroll ao abrir uma obra e retornar.
- Trilhos horizontais independentes com trackpad, barra, teclado e arraste.
- Arrastar um trilho não deve disparar clique no cartão.

**Evidência:** `KeywordTab.svelte`, `Search.svelte`, `searchRails.ts`, `keywordSearchPolicy.ts`, `searchTabSessions.ts`.

### 3.2 Popular Right Now
- Área Popular própria, diferente da busca global.
- Participação de Sources configurável separadamente.
- Lista de Sources processada em lotes; implementação antiga usa lotes de 8.
- Paginação por Source com cursores próprios.
- Mistura/intercalação dos resultados entre Sources para distribuir a variedade.
- Deduplicação por identidade de obra e título normalizado.
- Continuação progressiva enquanto houver páginas e espaço na fila.
- Limite interno de segurança da implementação antiga: 3.000 resultados.
- Shuffle da ordem apresentada.
- Manter uma ordem estável enquanto novos resultados/páginas chegam.
- Priorizar capas dos cartões que serão renderizados.
- Não bloquear o início da interface esperando cada Source terminar.
- Exibir corretamente carregamento, Sources vazias, erro e ausência de Sources ativas.
- Snapshot da fila, fontes participantes, cursor, página por Source, itens pendentes e scroll.
- Ao voltar de uma ficha, restaurar a sessão sem recomeçar a navegação.

**Evidência:** `Search.svelte`, `KeywordTab.svelte`, `popularPagination.ts`, `searchTabSessions.ts`.

### 3.3 Busca por Source
- Escolher uma Source específica.
- Alternar entre Popular, Latest e Search quando a Source suportar cada modo.
- Usar filtros nativos expostos pela Source, incluindo grupos e campos recursivos.
- Guardar pesquisas/filtros nomeados: criar, aplicar, renomear e excluir.
- Histórico de pesquisas recentes por Source.
- Shuffle e ação explícita de retornar à ordem original.
- Paginação e restauração de resultados/scroll/filtros.
- Quick Add com seleção do destino Saved/All ou pasta.
- Validar extensão + Source entry + external ID antes de salvar.
- Cancelar ou fechar o seletor não deve salvar.
- Avisar quando o filtro/modo não for suportado pela Source.

**Evidência:** `SourceTab.svelte`, `SourceFilters.svelte`, `quickAdd.ts`, `searchTabSessions.ts`.

### 3.4 Tags e gêneros
- Descoberta por gêneros/tags comuns.
- Combinar tags em modo AND (todas) ou OR (qualquer).
- Filtrar por status da obra.
- Usar filtros nativos quando a Source os oferece.
- Fallback quando a Source não oferece filtros nativos, com verificação de metadados e indicação de resultados não verificados.
- Cache dos filtros/árvores por Source.
- Busca por tags em várias Sources com concorrência limitada.
- Paginação, deduplicação e restauração de estado/scroll.
- Mostrar erros de Source, falhas de metadados e resultados não verificados separadamente.
- Opção de repetir carregamento de filtros/metadados.

**Evidência:** `TagTab.svelte`, `searchFilter.ts`, `filterOptionsCache.ts`, `tagSearch.ts`.

---

## 4. Home e atividade de leitura

### 4.1 Hero da Home — implementação visível
- Composição atual com **4 slots**.
- Primeiro slot baseado na sessão de leitura mais recente/obra em continuação.
- Três slots adicionais que podem receber obras fixadas manualmente.
- Navegação anterior/próximo e indicadores de slot.
- Capa da obra em destaque.
- Título e acesso à ficha.
- Ações para continuar de onde parou, abrir detalhes, fixar e remover pin.
- Badges de leitura, fixado e quantidade de capítulos não lidos quando disponíveis.
- Até três tags/gêneros visíveis como chips clicáveis; clicar aplica a descoberta por gênero.
- Descrição/sinopse renderizada como Markdown, com tratamento para texto longo.
- Prévia de próximos capítulos da obra destacada, incluindo número, data quando disponível e estado do capítulo atual.
- Acesso para abrir capítulo diretamente e para ver todos os capítulos.
- Estado vazio e skeleton de carregamento.
- Layout adaptável a zoom e tamanho da janela.

**Evidência:** `Home.svelte`, `HeroStage.svelte`, `HeroSlotPicker.svelte`.

### 4.2 Ambiência da capa
- Fundo visual gerado a partir da capa da obra destacada.
- Extração da cor dominante da capa.
- Cache da cor por obra/capa.
- Imagem ampliada, blur, saturação e escurecimento para formar a ambiência.
- Overlay/gradiente para preservar contraste do texto.
- Transição de entrada.
- Respeito a `prefers-reduced-motion`.
- Ambiência aplicada na Home, não como wallpaper global.

**Evidência:** `CoverAmbience.svelte`, `coverDominantColor.ts`.

### 4.3 Highlights configuráveis — integração a confirmar
O fork antigo contém um segundo conjunto de configuração/helper para destaques:
- Fontes Last read, Latest added, Popular Now, Random, Most read e Library.
- Seleção das Sources participantes da origem Popular.
- Limite de até 10 itens.
- Até 5 obras fixadas.
- Rotação com opções de intervalo, inclusive desligada.
- Seleção de pasta quando a origem Library está habilitada.
- Configuração de ambiência Off/Home.

**Importante:** `homeHighlights.ts` e `HomeHighlightsSettings.svelte` existem, mas a Home visível consultada usa o Hero de 4 slots e não aparenta montar integralmente esse editor/builder. Tratar como implementação parcial a conectar ou adaptar, não como uma tela já comprovadamente funcional ponta a ponta.

### 4.4 Recent Activity
- Feed com até cinco obras distintas mais recentemente lidas.
- Capa/thumbnail de cada obra.
- Título.
- Último capítulo lido e página final quando existente.
- Tempo relativo, com horário completo no tooltip.
- Clique para retomar a sessão.
- Acesso para abrir histórico completo.
- Ação de iniciar leitura/abrir Biblioteca no estado vazio.
- Modo compacto configurável, com linha mais curta e metadados lado a lado.

**Evidência:** `ActivityFeed.svelte`, configuração `homeRecentActivityCompact`.

### 4.5 Heatmap e detalhes por dia/mês
- Heatmap de atividade no estilo GitHub.
- Células por dia com intensidade baseada na quantidade lida.
- Tooltip com data e quantidade.
- Rótulos de meses e dias da semana.
- Indicação do dia atual.
- Geometria recalculada conforme largura/zoom.
- Clique no dia abre o detalhe daquele dia.
- Visão mensal agrupando atividade por dia.
- Resumo com capítulos, obras e tempo total de leitura.
- Lista de obras lidas no período, com capa/título e quantidade de capítulos.
- Lista dos capítulos lidos por obra.
- Cada capítulo mostra horário HH:mm; quando registrado, mostra página final.
- Mostra duração da leitura por obra/dia quando disponível.
- Clique no capítulo abre a obra no capítulo correspondente.
- Mensagem separada para registros históricos antigos sem detalhe completo.

**Evidência:** `ActivityHeatmap.svelte`, `ActivityDayDetail.svelte`, `ActivityMonthDetail.svelte`, `activityDay.ts`.

**Descoberta confirmada:** o código antigo já contém a formatação de horário HH:mm nos detalhes diário e mensal. Preservar e verificar a disponibilidade dos timestamps no backend e nos registros importados.

### 4.6 Estatísticas da Home
- Total de capítulos lidos.
- Tempo total de leitura.
- Capítulos lidos na semana.
- Média de capítulos por dia.
- Quantidade de séries iniciadas.
- Sequência atual de dias lendo.
- Melhor sequência histórica.
- Momento da última leitura.
- Distribuição por categoria de conteúdo que permanecer no escopo final.

A nova interface deve nomear a unidade como **capítulos** e manter apenas as categorias de conteúdo definidas para o novo produto.

**Evidência:** `StatsGrid.svelte`, `history.svelte.ts`.

### 4.7 Histórico completo
- Aba/tela de histórico agrupada por data.
- Obras e capítulos lidos em cada período.
- Capa, nome da obra, capítulo, página e datas disponíveis.
- Horários de início/fim e duração quando registrados.
- Retomar a sessão/abrir o capítulo correspondente.
- Consultar sessões por dia e por mês pelo backend.
- Limpar histórico com confirmação.
- Ações por obra quando oferecidas pela tela.
- Dados de sessões persistidos no servidor, com fila local de sessões ainda não enviadas e repetição segura do envio.

**Evidência:** `HistoryTab.svelte`, `recentHistory.ts`, `history.svelte.ts`, resolvers/REST de history no Tsunagu.

---

## 5. Biblioteca e gerenciamento de obras

### 5.1 Abas e pastas
- Abas Saved/All e Downloaded.
- Pastas personalizadas.
- Contador por aba/pasta.
- Pasta concluída identificada separadamente.
- Seleção da pasta padrão.
- Ocultar/mostrar abas de pastas.
- Reordenar abas por arraste.
- Reordenar pastas no backend.
- Renomear e excluir pasta.
- Incluir/excluir pasta das atualizações automáticas.
- Incluir/excluir pasta dos downloads automáticos.
- Navegar com trackpad/scroll horizontal entre abas.

### 5.2 Modos de exibição, pesquisa, filtros e ordenação
- Grade e lista.
- Busca textual por título.
- Filtros de não lidas, iniciadas, baixadas e capítulos marcados.
- Filtros por status de publicação.
- Filtro por estado de tracking.
- Atalho para mostrar somente obras rastreadas.
- Ordenação alfabética.
- Ordenação por quantidade não lida.
- Ordenação por total de capítulos.
- Ordenação por data adicionada.
- Ordenação por última leitura.
- Ordenação por última sincronização bem-sucedida.
- Ordenação por último capítulo obtido.
- Direção ascendente/descendente.
- Preservação da seleção/filtro/ordem por pasta quando aplicável.

### 5.3 Ações de obra e ações em lote
- Seleção múltipla.
- Adicionar/remover da Biblioteca.
- Adicionar/remover de pastas.
- Criar pasta e associar obra.
- Remover do acervo com confirmação quando a obra também estiver em pastas.
- Apagar downloads da obra.
- Abrir pasta de download no gerenciador de arquivos.
- Atualizar capítulos individualmente.
- Atualizar a Biblioteca inteira.
- Atualizar uma pasta específica.
- Relatar falhas individuais sem ocultar o restante do lote.
- Menu de contexto com ações por obra e por pasta.
- Quick Add vindo da busca deve perguntar o destino antes de salvar; Cancelar/Escape não deve gravar.

**Evidência:** `Library.svelte`, `LibraryToolbar.svelte`, `LibraryFilters.svelte`, `LibraryFolderPicker.svelte`, `library.svelte.ts`.

### 5.4 Diagnóstico e performance
- Painel de diagnósticos da Biblioteca.
- Métricas para primeira carga, cache frio/quente, consultas principais/auxiliares, capas, thumbnails, scroll e atualização de pastas.
- Exportação de relatório sanitizado.
- Preservar a lista principal enquanto dados auxiliares carregam.
- Cache de capa persistente e reuso entre Biblioteca e detalhe.
- Limitar trabalho de fundo para não disputar leitura e navegação.

**Evidência:** `LibraryDiagnostics.svelte`, `libraryDiagnostics`, core de cache/performance e instrumentação Tsunagu.

---

## 6. Ficha, Sources, capítulos e capas

- Mostrar capa, título, sinopse, autor, artista, status e gêneros.
- Mostrar Sources/variantes associadas à obra.
- Adicionar outra Source/variante à mesma obra quando a identidade for validada.
- Distinguir adicionar Source, mesclar títulos e migrar a obra.
- Mostrar a variante efetiva e sua linguagem.
- Mostrar quantidade total de capítulos e estado de leitura.
- Inventário de capítulos com número, título, data, scanlator e Source.
- Identificar intervalos ausentes com primeiro/último capítulo e total faltante.
- Preservar número informado pela Source separado do número normalizado pelo título.
- Comparar alternativas de capítulo da mesma obra lógica.
- Permitir escolher a variante/Source exata do capítulo.
- Progresso da obra separado do progresso da variante/capítulo.
- Atualizar lista de capítulos no backend.
- Mostrar erro de sincronização e oferecer repetição.
- Carregar metadados básicos da ficha sem aguardar todo inventário de capítulos; inventário pode terminar em segundo plano.
- Edição/override de capa.
- Busca de capas alternativas e seleção explícita.
- Crop/ajuste da capa na Biblioteca.
- Reutilização de capa em cache na ficha, Home, Search e Popular.
- Falha na nova capa não deve apagar uma capa válida já exibida.
- Proxy de capas com validação de URL e bloqueio de destinos internos.

**Evidência:** `ChapterList.svelte`, `ChapterCompleteness.svelte`, `chapterGaps.ts`, `chapterInventory.ts`, `CoverPicker`, `coverResolver.ts` e resolvers Tsunagu.

---

## 7. Leitor e novels

### 7.1 Leitor de manga
- Modo Single.
- Modo Double.
- Modo Long Strip.
- Ajustes de encaixe Width, Height, Screen/Fill e Original.
- Presets de leitor e configurações salvas.
- Fit Original para respeitar tamanho/proporção nativa da página.
- Normalização opcional de dimensões, desligada por padrão.
- Zoom com mouse/trackpad e gesto de pinça quando suportado.
- Seek por barra/posição e seletor de capítulo/página.
- Atalhos de teclado.
- Navegação anterior/próximo capítulo.
- Indicador de progresso e posição.
- Controles/overlay do leitor.
- Preferência por Source/variante efetiva do capítulo.
- Retomada pelo capítulo e página associados à variante salva.

**Evidência:** `MangaReader.svelte`, `ReaderControls.svelte`, `ReaderOverlay.svelte`, `ReaderPresetPanel.svelte`, `readerKeybinds.ts`, `pageNormalization.ts`, `stripLoadWindow.ts`, `stripAppendGuard.ts`.

### 7.2 Novels
- Manter suporte a fontes de novels que a base/runtime oferecer.
- Tela de leitura própria para texto.
- Integração com origens locais suportadas.
- Preservar posição/progresso e retomada por identidade exata do capítulo/variante.
- Manter suporte às fontes em português que estiverem disponíveis.

**Evidência:** `NovelReader.svelte`, `novelReader.svelte.ts`, bridge de novels e `localsource` no Tsunagu.

### 7.3 Arquivos locais
- Suporte a fontes locais de arquivo/pasta conforme os formatos já implementados.
- Importar arquivos locais com metadados e identidade estável.
- Preservar capa, capítulo/arquivo, posição e progresso local.
- Não confundir mídia local com origem de extensão.
- Abrir a pasta do arquivo quando houver caminho disponível.

**Evidência:** `backend/internal/localsource` e importação local em `ExtensionLibrary.svelte`.

---

## 8. Migração de obras
- Ação de migração individual a partir da ficha.
- Busca de destino sem exigir escolher previamente uma extensão.
- Seleção de Sources de destino e prioridade.
- Exibir candidatas e seus metadados para revisão.
- Ação para abrir/inspecionar uma candidata e retornar preservando contexto.
- Escolher manualmente outra candidata.
- Distinguir Migrar de Mesclar/associar Source.
- Migração em lote com seleção de obras.
- Pesquisa de candidatas pela Global Search.
- Revisar resultado por obra antes de efetivar.
- Excluir uma obra do lote ou pular temporariamente sem perder elegibilidade.
- Guardar rascunho e estado do job para retomar depois.
- Transferir progresso/marcadores quando houver correspondência segura.
- Avisar sobre capítulos sem correspondência.
- Mostrar progresso e falha por item.
- Não migrar apenas por título sem confirmação.

**Evidência:** `SourceMigrateModal.svelte`, `sourceMigrationDraft.ts`, persistência de migração, GraphQL/worker de migration no Tsunagu.

---

## 9. Downloads, automação e integrações
- Fila de downloads.
- Estado por capítulo e progresso de cada tarefa.
- Pausar/retomar conforme suporte.
- Histórico de downloads.
- Apagar downloads individualmente e em lote.
- Abrir diretório de downloads.
- Exportar capítulos baixados em CBZ quando suportado.
- Automação por obra e por pasta para atualizar, baixar ou excluir conforme regras configuradas.
- Execução periódica da automação, configurável e com limites de concorrência.
- Integração de tracking com AniList e MyAnimeList, incluindo associação/importação disponível.
- Discord Rich Presence com estado da leitura e obra atual, configurável/desligável.

**Evidência:** componentes `downloads`, `automation`, `tracker`, `discord.ts` e serviços de Tsunagu.

---

## 10. Sync e serviços Tsunagu
- API GraphQL/REST para extensões, Sources, obras, capítulos, biblioteca, histórico, migração, downloads e backup.
- Runtime/sandbox para carregar extensões e suas chamadas.
- Gerenciamento de repositórios e variantes.
- Preferências e credenciais por Source.
- Persistência de obras mesmo sem extensão disponível.
- Sync V1 existente.
- Trabalho de Sync V2 com identidade por repositório/variante e proveniência.
- Tratamento de conflitos de progresso e metadados.
- Observabilidade de operações, loaders, SQLite, cache e inicialização.
- Diagnósticos sem expor tokens, cookies, URLs privadas ou termos de pesquisa.

**Evidência:** `backend/internal/api`, `backend/internal/sandbox`, `backend/internal/sync`, `backend/internal/db`, `backend/internal/history`, `backend/internal/backup`.

---

## 11. Ideias futuras registradas
Estas não devem ser apresentadas como funcionalidades já entregues:
- Tradução opcional de capítulos, com original preservado e possibilidade de comparar/alternar.
- Upscale local de páginas por obra, mantendo o original e a proveniência do derivado.
- Integração local com ferramenta de upscale, sem automatizar a interface gráfica do programa externo.
- Fila para preparar capítulos em segundo plano, com prioridade, limite de recursos, cancelamento e estado visível.
- Cache de páginas em disco para releitura/offline, após avaliar espaço e I/O.
- Melhorias opcionais na prévia flutuante.
- Novos formatos de Recent Activity, mediante protótipo.
- Melhorias adicionais de navegação/scroll na Biblioteca.
- Notificações nativas do Windows.
- Outros provedores de tracking.
- Refinamentos de menus de contexto após inventário das ações.

---

## 12. Evidências técnicas principais

### Moku
- Home: `src/lib/components/home/Home.svelte`, `HeroStage.svelte`, `HomeHighlightsSettings.svelte`, `ActivityFeed.svelte`, `ActivityHeatmap.svelte`, `ActivityDayDetail.svelte`, `ActivityMonthDetail.svelte`, `StatsGrid.svelte`.
- Busca: `src/lib/components/browse/Search.svelte`, `KeywordTab.svelte`, `SourceTab.svelte`, `TagTab.svelte`, `SourceFilters.svelte`.
- Biblioteca: `src/lib/components/library/Library.svelte`, `LibraryToolbar.svelte`, `LibraryFilters.svelte`.
- Extensões: `src/lib/components/extensions/Extensions.svelte`, `ExtensionLibrary.svelte`, `ExtensionSettingsPanel.svelte`, `ExtensionHealthPanel.svelte`.
- Reader: `src/lib/components/media/manga/MangaReader.svelte`, `src/lib/components/media/novel/NovelReader.svelte`.
- Core/state: `src/lib/core`, `src/lib/state`, `src/lib/types/history.ts`.

### Tsunagu
- Backup: `backend/internal/backup`, `backend/internal/api/rest/portable_backup.go`, `mihonpb/backup.proto`.
- Extensions: `backend/internal/sandbox`, `backend/internal/repository`.
- História, migração, Sync, automação, tracking, downloads e fontes locais: módulos correspondentes em `backend/internal`.

## 13. Regra para fechar cada item

Cada item recebe um registro: evidência no código antigo; arquivo/componente/API/banco; existência no upstream; estado da integração; decisão de preservar/adaptar/reconstruir; teste funcional; resultado do Setup Windows; aceite.

O inventário permanece aberto até a comparação de todas as áreas do Moku e do Tsunagu e dos históricos correspondentes. Não depender de lembranças do usuário para descobrir itens já registrados ou implementados.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.
