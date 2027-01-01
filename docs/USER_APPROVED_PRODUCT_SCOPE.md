# Escopo completo aprovado pelo usuário — Moku + Tsunagu

**Finalidade:** reunir em uma única lista o que o usuário pediu, aprovou ou definiu como parte do produto Moku + Tsunagu. A lista não classifica itens por versão ou estado de implementação. Não importa se algo já existiu, se foi retirado numa revisão ou se ainda está no roadmap: o requisito continua nesta especificação.

## 1. Identidade do produto e princípios

- Aplicativo desktop pessoal para Windows, com interface Moku e backend Tsunagu; distribuição Windows x64 por Setup `.exe`.
- Interface mantida em português brasileiro e inglês. Idioma da interface é independente dos idiomas das obras.
- Escopo principal: manga, manhwa, HQs e comics; manter novels onde as Sources/fontes suportarem, especialmente fontes em português.
- Anime não pertence à experiência principal. Não usar “episodes/episódios” em filtros, contadores ou estatísticas.
- Aplicativo permanentemente irrestrito quanto a conteúdo: não ocultar obras por gênero/NSFW/Source nem reintroduzir Strict/Moderate/Unrestricted ou a aba Content.
- Velocidade, fluidez e responsividade em todas as áreas. Renderizar primeiro os dados disponíveis, carregar o restante progressivamente e não bloquear a interface com trabalho secundário.
- Preservar dados, identidade das obras, fontes e progresso. Remoção, migração, associação, limpeza, merge ou substituição devem ser explícitos e controlados pelo usuário.
- Identidade visual consistente e premium, com boa hierarquia, legibilidade, alinhamento, estados claros e funcionamento em diferentes janelas/zooms, mouse e teclado. Não fazer redesign sem aprovação.

## 2. Idiomas, Sources, extensões e repositórios

### Idiomas e variantes
- Preferência global ordenável, com ativação/desativação de idiomas; ordem inicial PT-BR primeiro e EN em seguida.
- Controle global na área Extensions, próximo dos controles de saúde/diagnóstico; manter engrenagem para configuração individual por extensão/Source.
- Aplicar automaticamente preferências nas extensões que oferecerem configuração nativa compatível; não inventar opções para as que não suportarem.
- Filtro Language da Source: PT-BR mostra somente PT-BR; EN somente EN; ALL agrega as variantes/idiomas disponíveis dentro do escopo habilitado pelas preferências globais e respeita sua ordem.
- ALL é uma visão agregada, não é sinônimo de EN nem necessariamente o valor técnico literal `lang=all`. EN deve permanecer visível/selecionável como idioma específico. A preferência global pode incluir outros idiomas oferecidos pelas Sources.
- Não inventar idioma quando a Source não o informa nem duplicar uma resposta em dois idiomas sem evidência.
- Preservar identidade/idioma da variante em pesquisa, ficha, Biblioteca, capítulos, leitor, progresso, retomada, backup e eventual Sync, caso seja aprovado. PT-BR e EN devem ser independentes quando forem entradas de Biblioteca independentes.
- Casos concretos de regressão a cobrir: Manga Ball PT-BR e Xcomic PT-BR.

### Catálogo e gerenciamento
- Catálogo pesquisável de extensões e Sources, com nome, ícone, idioma, variante, versão, estado instalado/habilitado e atualização disponível.
- Lista de extensões instaladas rápida, com contagem de obras salvas desde a abertura da tela, sem precisar abrir cada Source.
- Instalar, atualizar, remover, habilitar/desabilitar, importar/sideload quando suportado, sincronizar repositórios e repetir operações falhas; sempre com estado e resultado claros.
- Gerenciar repositórios: adicionar URL, sincronizar/atualizar, arquivar e reativar.
- Permitir extensões de repositórios diferentes com o mesmo nome ou package name como entidades independentes; isolar binários, configurações, cookies, Sources, cache e estado instalado.
- Mostrar e filtrar pelo repositório de origem. Não resolver a propriedade usando somente nome, package name ou Source ID quando houver ambiguidade.
- Preservar a proveniência da obra/Source após remoção da extensão. Quando não houver informação suficiente, marcar origem desconhecida/não registrada, sem adivinhar.
- Obras de Sources removidas/indisponíveis continuam acessíveis na Biblioteca.
- Acervo por extensão/Source com pesquisa e filtros locais, contagens, estado, entrada para migração e gerenciamento das obras salvas.
- Conteúdo local com importação por arquivo ou pasta quando suportado; renomear ou excluir entradas locais mediante ação explícita.

### Configurações, credenciais e saúde
- Configurações individuais por extensão/Source, com os tipos de campo que a extensão expuser: toggle, opções/listas, multisseleção e texto.
- Avisos quando uma Source aparentar exigir usuário, e-mail, login, senha, token, API key, secret ou cookie; distinguir exigência confirmada de provável setup.
- Mascarar segredos, não revelá-los ao editar e nunca registrá-los nos logs/diagnósticos.
- Painel de saúde com check individual e em lote, concorrência limitada e cancelamento.
- Diferenciar operacional, Cloudflare/desafio anti-bot, Source não encontrada/removida, serviço temporário/5xx, rate limit, falha de rede/timeout, parsing e erro interno.
- Mostrar timestamp, estado e erro sanitizado. Não confundir resultado vazio com extensão quebrada nem um erro temporário com Source encerrada.
- Não desinstalar, desativar ou remover extensões automaticamente; avisar sobre obras salvas e deixar a decisão ao usuário.
- FlareSolverr pronto enquanto o Moku estiver aberto, idle sem requisições, sem manter Chrome aberto continuamente. Usar loopback, controlar recursos/concorrência e distinguir causas de erro. Serviço externo gerenciado pelo usuário não deve ser tratado como propriedade do Moku nem encerrado pelo app.
- Login interativo isolado para Sources que exijam WebView/Discord: sessão/cookies separados por extensão/domínio, consentimento explícito, sem logs de credenciais; depois do login, leitura e requisições continuam pelo fluxo HTTP normal, sem navegador persistente.

## 3. Pesquisa Global

- Pesquisa em várias Sources, organizada em trilhos horizontais independentes por Source, não achatada numa grade única.
- Cada trilho identifica Source/extensão, ícone, idioma e quantidade de resultados quando disponível.
- Seleção de Sources da Pesquisa Global independente da seleção de Sources do Popular.
- Ordenação/prioridade configurável e Sources fixadas; não depender da velocidade da rede para ordenar.
- Resultados progressivos à medida que as Sources respondem. Uma Source lenta, vazia ou com erro não bloqueia as demais.
- Preservar ocorrências em Sources distintas; não deduplicar globalmente a ponto de esconder versões/idiomas legítimos.
- Ordenação por relevância, título normalizado e aliases/títulos alternativos, sempre mantendo a identidade da Source.
- Mostrar total real de capítulos por obra/Source e lacunas quando confiáveis. Sem lacuna, mostrar apenas o total; sem dados, não inventar zero.
- Enriquecimento de metadados/contagens cacheado, limitado, cancelável e sem atrasar os resultados principais.
- Quick Add com escolha clara de destino/pasta, estado de membership e prevenção de duplicatas.
- Ao abrir a ficha e retornar, restaurar consulta, filtros, Sources, páginas/resultados já carregados e posição exata de rolagem.
- Histórico global de pesquisas recentes: reutilizar, remover entrada e limpar.
- Atalhos da ficha para pesquisar autor, artista, gênero ou tag, na Source atual ou em todas as Sources.

## 4. Navegação por Source, Tags e Popular

### Source browse
- Página de cada Source com Popular, Recentes/Latest Updates e Search, quando suportados.
- Infinite scroll/paginação automática perto do fim; cancelar consultas obsoletas e impedir que respostas antigas apareçam após trocar de Source/consulta.
- Todos os filtros nativos da extensão: texto, seleção, checkbox, tri-state, sort, grupos aninhados e demais tipos fornecidos.
- Pesquisas salvas por Source, incluindo nome/filtros, com aplicar/renomear/remover.
- Histórico recente independente por Source, separado do global e das pesquisas salvas; reutilizar, remover item e limpar.
- Ocultar obras já salvas na Biblioteca quando explorando uma Source; Quick Add/remoção com destino e estado claros.
- Uma falha em página adicional não apaga resultados já carregados; permitir retry.

### Tags/Gêneros
- Combinação AND/OR, respeitando os filtros nativos disponíveis.
- Se a Source não oferecer filtro nativo, fallback por texto/gênero e enriquecimento controlado/cacheado.
- Normalizar aliases/sinônimos sem inventar gêneros; distinguir itens não verificáveis e erros.
- Aplicar toda a combinação à Biblioteca, resultados remotos e páginas seguintes.
- Atalhos clicáveis de tags/gêneros na ficha.

### Popular Right Now
- Popular global com várias Sources selecionáveis, mistura equilibrada/diversidade, sem uma Source monopolizar a lista.
- Embaralhar Sources e resultados; deduplicar por identidade sem esconder versão legítima de outra Source.
- Respeitar idiomas e identidade das variantes.
- Carregar progressivamente, priorizando itens visíveis e limitando concorrência.
- Snapshot estável durante a sessão: abrir uma ficha e voltar restaura a mesma lista, ordem e scroll sem refetch desnecessário.
- Shuffle reordena a amostra já carregada; nova sessão/reinicialização ou refresh explícito pode criar nova amostra.
- Popular usado pela Home permite seleção explícita das Sources.

## 5. Ficha, capítulos, fontes alternativas e progresso

- Ficha com título, capa, descrição/sinopse, autor, artista, status, tags/gêneros e dados da Source/idioma.
- Exibir origem e idioma reais da variante aberta (ex.: “Xcomic · PT-BR” ou “Xcomic · EN”).
- Reutilizar imediatamente a capa cacheada da Biblioteca/Search/Popular ao abrir a ficha; não refazer busca sem necessidade.
- Abrir a capa ampliada em visualização somente leitura.
- Editor de capas com busca de candidatos em Sources globais habilitadas; selecionar imagem como override visual da obra atual, sem alterar identidade, Source, capítulos ou metadados.
- Propagar a capa escolhida à Biblioteca, ficha, Hero/Home e Recent Activity, invalidando apenas o cache derivado necessário.
- Uma obra pode ter várias Sources/variantes; listar origem, idioma, disponibilidade e contagem por Source.
- Agrupar versões alternativas do mesmo capítulo lógico, mostrar quantidade de versões, expandir e selecionar. Cada alternativa identifica idioma e origem; abrir a variante exata escolhida.
- Indicadores de progresso da obra e do capítulo.
- Atualizar capítulos consultando a Source correta e comunicar o resultado real da sincronização.
- Mostrar dados da ficha disponíveis antes de terminar tarefas secundárias como inventário completo e detector de lacunas.

### Filtros, lacunas e estado de leitura
- Filtros por lidos/não lidos, baixados/não baixados, favoritos/bookmarks, scanlator e demais estados fornecidos pela Source.
- Ordenar por ordem da Source, número do capítulo e data de publicação/envio quando disponível.
- Preferências de filtro/ordenação salvas por obra, sem alterar outras obras.
- Ações em lote para marcar lido/não lido, baixar/favoritar e operações seguras, sempre explícitas.
- Detector conservador de capítulos ausentes, por obra e Source; separadores entre intervalos e resumo do total quando houver evidência.
- Tratar especiais, decimais, numeração irregular, capítulos sem número, extras e scanlators diferentes sem falsos positivos.
- Nunca criar capítulos/páginas falsos nem transformar ausência de dados em zero.
- Preservar leitura, bookmark, página/posição, histórico e progresso em backup, restore, migração e eventual Sync aprovado.
- Progresso de uma variante não pode ser confundido com o de outra; retomar capítulo e posição exatos.

## 6. Biblioteca e gerenciamento

- Biblioteca completa, integralmente visível e navegável.
- Pastas/categorias, Saved/All e Downloaded; criar, renomear, excluir, reordenar, ocultar/mostrar abas e escolher pasta padrão.
- Grid/lista, busca local, filtros por status, não lidas/iniciadas, baixadas, bookmarks e pasta; sem integração com status AniList/MAL.
- Ordenações por nome, não lidas, total de capítulos, data de adição, última leitura, última sincronização/obtenção e direção ascendente/descendente.
- Seleção múltipla, ações em lote e ações individuais: mover, remover, marcar, atualizar capítulos, gerenciar pasta e abrir diretório de downloads.
- Atualizar a Biblioteca inteira, uma pasta ou uma obra.
- Ao mudar de pasta, iniciar no topo da nova lista; não transportar o offset anterior.
- Mostrar se a obra já está salva e em quais pastas. Adicionar em outra pasta sem duplicar; remover de uma pasta exige confirmação explícita; Cancelar preserva tudo.
- Rolagem longa suave e responsiva, sem jumps, microtravadas ou recarregamentos desnecessários de capas.
- Reutilizar capas cacheadas e priorizar o que está visível sem limitar a visualização da coleção inteira.
- Pré-aquecer em background, com concorrência limitada, capas conhecidas de obras salvas; atualizar o cache após adicionar/importar/sincronizar/migrar/alterar Source ou capa. Não executar downloads de páginas de capítulos como parte desse aquecimento.
- Diagnóstico da Biblioteca para agrupar possíveis duplicatas, capas ausentes e Sources indisponíveis.
- Duplicatas ficam para comparação/revisão manual; nunca mesclar, remover, substituir ou limpar automaticamente.
- Preservar categorias, ordem, datas, membership e vínculos da Biblioteca importada.

## 7. Migração individual e em lote

- Ação “Migrar” explícita na ficha, sem esconder a migração individual em Manage.
- Buscar candidatos em todas as Sources e agrupar por Source, idioma e repositório.
- Comparar total de capítulos e lacunas confiáveis por candidato.
- Ações distintas “Show entry” (ficha completa da versão candidata) e “Migrate” (selecionar para migração); abrir/selecionar não executa migração.
- Inspecionar capa, título, descrição, autores, status, tags, Source, idioma, capítulos e amostra de leitura, quando possível.
- Ao voltar, restaurar a pesquisa de migração exatamente como estava.
- Confirmação explícita antes de executar. Não remover a origem automaticamente.
- Comparar origem/destino e transferir, quando suportado, progresso, capítulo/página, bookmarks, pastas/categorias e histórico.
- Migração em lote com estado independente por obra, filas por Source, concorrência controlada, cancelamento individual, retry, seleção manual de alternativa e retomada.
- Preservar rascunho, escolhas e exclusões temporárias ao fechar/reabrir o modal ou interromper o app.
- Estados claros por obra, sem selecionar silenciosamente um candidato ambíguo.

## 8. Backup, restauração, importação e portabilidade

- Importação completa de `.tachibk` Suwayomi/Mihon, sem descartar obras por falta de extensão/repositório.
- Preservar obras, URL, metadados, capa disponível, pastas/categorias, capítulos, estado lido, bookmarks, página/posição, histórico e campos complementares do arquivo quando presentes, preservando-os sem exigir integração ativa com serviços externos de tracking.
- Obra de Source indisponível permanece na Biblioteca como registro preservado/origem não resolvida; pode ser associada depois com confirmação.
- Associar idioma/origem/repositório somente por correspondência verificável e única; não adivinhar por título, nome, package ou Source ID ambíguo.
- Prévia, contagem, progresso, relatório por obra, avisos e falhas isoladas; importação idempotente; nunca substituir biblioteca existente sem ação explícita.
- Backup portátil completo `.mokubackup` para Biblioteca, configurações, repositórios, extensões/binários disponíveis, variantes, proveniência, capas e hashes.
- Pacote separado `.mokuext` para repositórios/extensões com manifesto e validação de integridade.
- Snapshots de banco e restauração segura, com validação e cópia anterior.
- Compatibilidade com formatos antigos e round-trip sem duplicar nem perder identidade/progresso.
- Ausência de extensão nunca deve significar perda da obra. Cache/downloads que o formato não contém não devem ser prometidos como incluídos.

## 9. Home, Hero, destaques, atividade e estatísticas

- Hero com obra em destaque/continuação, capa, título, descrição/sinopse, metadados, progresso e ações para retomar/abrir.
- Área Up Next/próximos capítulos no Hero. Não incluir dados de tracking AniList/MyAnimeList.
- Sinopse em Markdown; se não houver, não deixar placeholder/espaço vazio. Buscar metadados da obra ativa sem bloquear o primeiro paint.
- Home Highlights configuráveis pela engrenagem: 1–10 itens, até 5 pins manuais priorizados, sem duplicatas.
- Fontes dos destaques: últimas lidas, últimas adicionadas, Popular Now com Sources selecionáveis, aleatórias, mais lidas pelo usuário e Biblioteca/pasta escolhida.
- Rotação automática configurável (incluindo Off e intervalos como 5/8/10/15/30 segundos), transição suave e navegação manual por setas; pausar durante interação/foco ou configuração.
- Ambiência Off / Home / Home + Preview / All title pages, configurável na Home e Settings, padrão Home. Preservar blur moderado, scrim/contraste e cor dominante da capa com cache; não aplicar wallpaper ao app inteiro.
- Recent Activity com obras recentes, capa atual, título, capítulo/página, data/horário e ação para retomar; até cinco itens na apresentação compacta.
- Alternativa de Recent Activity mais compacta/horizontal, preservando metadados essenciais.
- ActivityHeatmap estilo GitHub com semanas/dias, meses, legenda, tooltips e bom preenchimento do painel em todos os zooms.
- Clicar num dia abre histórico filtrado daquele dia com obras, capítulos, horários, páginas e total. Detalhes diários, mensais e navegação por ano.
- Histórico completo com HH:mm, página final e duração quando disponíveis.
- Estatísticas: capítulos totais, tempo de leitura, atividade da semana, média/atividade diária, séries iniciadas, streak atual/melhor e última leitura, com dados reais.
- Usar sempre “Chapters/Capítulos”, nunca “Episodes/Episódios”.

## 10. Leitor e novels

### Manga/comics
- Single Page, Double Page e Long Strip.
- Presets, normalização configurável, fit Width/Height/Screen/Fill/Original, zoom e pan.
- Seek/barra de progresso e Chapter Picker para selecionar página/capítulo exatos.
- Controles por mouse, teclado e gestos, incluindo arraste, wheel, pan e direções RTL/LTR quando aplicáveis.
- Ao entrar num capítulo diferente por avanço, retorno, seletor ou auto-append, começar visualmente na página 1. Reabrir o mesmo capítulo retoma o progresso salvo.
- Long Strip com sequência monotônica, auto-append, trim, buffer/janela limitada e preservação de âncora.
- Resposta/decodificação tardia não pode sobrescrever rolagem manual, seek explícito ou mudança de capítulo.
- Indicador, página física, progresso e posição visual devem permanecer coerentes, inclusive em spreads Double/offsets.
- Progresso e retomada por Source/variante exata.
- Barra inferior/controles dimensionados pela largura real do leitor, sem corte em janela não maximizada.
- Derivados opcionais não podem bloquear o leitor; abrir o original imediatamente quando não houver versão processada compatível.

### Novels
- Leitor de texto para novels suportadas, incluindo fontes em português e fontes locais/LNReader quando disponíveis.
- Navegação de capítulos, modos de rolagem/paginado quando suportados, progresso e retomada pela identidade exata de Source/capítulo.
- Não misturar novels com manga/comics em contadores e rótulos.

## 11. Preparação, automação e processamento

- A antiga área Downloads deve servir principalmente como espaço de Preparação para upscale e tradução, não como ferramenta comum de baixar capítulos para leitura offline.
- Obter da Source somente as páginas necessárias para a preparação explicitamente selecionada; isso não deve criar silenciosamente downloads offline de capítulos.
- Fila de processamento com tipos separados: obtenção de insumos, upscale, tradução e combinações; status por obra/capítulo/etapa, progresso real, pause/resume/cancel/retry.
- Escolher intervalos inclusivos de capítulos e perfis de processamento por obra; automação não pode ampliar silenciosamente o escopo para toda a Biblioteca.
- Não executar polling agressivo nem verificações contínuas de downloads. Workers ficam ociosos sem tarefas e respeitam limites de CPU/GPU/RAM/disco.
- Downloads offline convencionais, se mantidos por compatibilidade, ficam separados, discretos e somente por ação explícita; não são o fluxo principal.
- Notificações locais quando uma preparação solicitada terminar; ETA somente quando houver dados suficientes.

## 12. Upscale, tradução e processamento de páginas

- Integrar localmente o CLI/engine do Upscayl já instalado no Windows, sem automação de GUI.
- Detectar executável/modelos/Vulkan e permitir configurar caminho se a detecção falhar.
- Laboratório de upscale por obra usando modelo voltado a Anime: escolher uma página ou página aleatória; comparar original 1x e candidatos 2x/3x/4x quando suportados.
- Comparação lado a lado/slider com zoom, pan, enquadramento e posição sincronizados.
- Salvar perfil por obra com modelo, versão, escala e parâmetros; permitir repetir e optar por não aplicar upscale.
- Preservar original e master upscaled intactos. Modo “Tamanho visual original” apresenta derivado 2x/4x aproximadamente no tamanho visual do original; manter Pixels 1:1 e Ajustar à largura como modos separados.
- Aplicar a apresentação visual do derivado com coerência em Single Page, Double Page, Long Strip e PDF quando houver derivado compatível.
- Renderizar/reduzir com qualidade adequada a line art, retículas e letras; nunca reencodar/substituir o original com uma redução destrutiva.
- Cache separado por hash da origem e parâmetros de engine/modelo/versão; invalidação nunca apaga originais nem progresso.
- Usar derivado compatível automaticamente quando pronto; caso contrário abrir original imediatamente.
- Tradução opcional pré-processada: original preservado → upscale quando aplicável → detecção/segmentação/OCR → tradução contextual/glossário → inpainting → lettering PT-BR na resolução final.
- Tradução/OCR em background, com revisão/qualidade variável, nunca no caminho crítico de virar página.
- Original, upscale, tradução e combinações permanecem derivados separados e comparáveis.

## 13. Integrações e serviços

- Discord Rich Presence: Browsing/Reading, título, capítulo, capa e tempo; trocar ao navegar/abrir capítulo, voltar a Browsing ao fechar e reconectar com Discord aberto antes/depois.
- Não desenvolver novos recursos de conta, tracking ou espelhamento de status/score para AniList/MyAnimeList. Preservar sem qualquer remoção/desativação/refatoração as integrações e o enriquecimento de metadados que já vêm no upstream (descrições, gêneros, tags, relações/alternativas, AniList/MangaBaka).
- Sync entre instalações não é requisito confirmado nesta revisão; explicar e aprovar a finalidade e os dados antes de incluí-lo.
- Sources locais e formatos locais suportados, inclusive novels.
- FlareSolverr e autenticação de Sources conforme descritos na seção 2.

## 14. Diagnósticos, armazenamento e operação

- Painel de diagnósticos do aplicativo e da Biblioteca.
- Diagnóstico de duplicatas, capas ausentes, Sources removidas/indisponíveis, saúde, desempenho e operações.
- Relatórios exportáveis/sanitizados para Moku, Tsunagu/GraphQL, SQLite, leitor, scroll, zoom e Sources; não registrar títulos privados, URLs com credenciais, cookies, tokens ou caminhos sensíveis.
- Instrumentação para correlacionar busca, ficha, inventário de capítulos, páginas/imagens, leitura, scroll, cache, downloads, Sync e inicialização.
- Gerenciador de armazenamento separando originais, downloads, cache, thumbnails e derivados recalculáveis; limpeza somente de derivados escolhidos, sem apagar conteúdo original/progresso.
- Manutenção idle e workers de background devem respeitar inatividade e não disputar recursos com leitura/interação.
- Operações longas canceláveis, limitadas, deduplicadas quando idênticas e com estado verdadeiro.
- Medir cache frio/quente, primeira resposta, carregamento total, CPU/RAM/disco/rede e fontes lentas antes de alegar ganhos.

## 15. Prévia e interação

- Prévia flutuante: resumo temporário da obra para consulta sem abrir a ficha completa; preservar o comportamento existente. Gatilho, campos e ações devem ser verificados no código antes de qualquer alteração.
- Refinamentos possíveis: carregamento/indicador de progresso e truncamento de textos longos para respeitar os limites da prévia.
- Menu de contexto de botão direito é distinto da engrenagem e da prévia; inventariar ações antes de modificar.
- Dialogs/popovers/seletores de pasta devem ter fechamento e feedback coerentes; clique fora deve fechar quando apropriado.
- Mouse, teclado, foco, drag/scroll, loading, empty/error/retry e acessibilidade devem ser consistentes.

## 16. Exclusões explícitas registradas

- Não adicionar filtros de imagem ao leitor (brilho, contraste, grayscale, hue, inversão, saturação, sépia ou RGBA) sem nova aprovação.
- Não implementar anotações privadas em Markdown por obra da proposta recusada.
- Não reintroduzir anime/episódios nem filtros de conteúdo.
- Não remover, desinstalar, mesclar, migrar ou limpar dados automaticamente.
- Sugestões técnicas de auditoria não aprovadas não entram no escopo apenas porque foram mencionadas por um auditor.

## Lista mestra completa para revisão do usuário

A relação linear completa, com **217 funcionalidades numeradas individualmente**, descrição, finalidade e comportamento esperado, está em [USER_APPROVED_COMPLETE_FEATURE_LIST.md](USER_APPROVED_COMPLETE_FEATURE_LIST.md). Nem todo item é trabalho novo: consultar [MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md) para identificar o que já existe na base. A execução acontece pelos lotes em [MOKU_TSUNAGU_BATCH_ROADMAP.md](MOKU_TSUNAGU_BATCH_ROADMAP.md). A [especificação funcional](USER_APPROVED_FUNCTIONAL_SPECIFICATION.md) detalha os contratos e limites técnicos.

## Fontes consultadas

- `PROJECT_CONTEXT_ARCHIVE_2026-12-20.md` — §6, §14, §26–35, §43–46, §52 e decisões de idioma/backup.
- `USER_FEEDBACK_AND_REMEDIATION_ARCHIVE_2026-12-20.md` — seção “O que foi aprovado pelo usuário” e requisitos reiterados.
- `docs/archive/2026-12-31/PROJECT_CONTEXT_PRE_CLEANUP.md` — decisões e roadmaps aprovados de Home, identidade por repositório, leitor, upscale, tradução, preparação, downloads e integrações.
- `docs/archive/2026-12-31/USER_FEEDBACK_AND_REMEDIATION_PLAN_PRE_CLEANUP.md` — feedbacks manuais e requisitos específicos.
- `docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md` e `docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md` — requisitos marcados como aprovados pelo usuário [U].
- `USER_FEEDBACK_AND_REMEDIATION_PLAN.md` — decisões ativas e contratos de idioma/identidade.
- `docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md` — comportamentos específicos aprovados durante a avaliação do Moku 0.17.

**Esta é a lista consolidada do que o usuário quer no produto.** O estado do código, a auditoria de rollback e a ordem de implementação são registros separados.


## Regra de preservação de provedores herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sincronização de status, score ou estatísticas externas para AniList/MyAnimeList. Preservar sem alteração tudo o que já vier do upstream, incluindo integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. É comportamento herdado congelado para não regressão, não um objetivo de desenvolvimento.
