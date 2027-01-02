# Lista mestra completa de funcionalidades — Moku + Tsunagu

**Finalidade:** relação linear de todas as funcionalidades desejadas/aprovadas, com definição e comportamento esperado. Cada item abaixo deve poder ser discutido, planejado, implementado e testado individualmente. Esta lista não separa funcionalidades por histórico de implementação, rollback ou roadmap.

**Importante:** a numeração organiza o escopo e não representa prioridade. Nem todo item numerado é trabalho novo: muitos comportamentos já existem no Moku 0.17 e devem ser preservados, não reconstruídos. A reconciliação com a base está em [MOKU_017_BASELINE_RECONCILIATION.md](MOKU_017_BASELINE_RECONCILIATION.md); a execução ocorre pelos lotes em [MOKU_TSUNAGU_BATCH_ROADMAP.md](MOKU_TSUNAGU_BATCH_ROADMAP.md).

1. **Aplicativo desktop Windows x64.** O Moku deve ser um aplicativo desktop para Windows de 64 bits, com Moku como interface e Tsunagu como backend/serviço local. A distribuição destinada ao usuário é somente um instalador Setup .exe. Não criar versão portátil ZIP, AppImage, pacote Linux ou macOS.

2. **Interface em português brasileiro e inglês.** Menus, botões, telas, mensagens, configurações e notificações devem estar disponíveis em PT-BR e inglês. O idioma da interface não determina o idioma das obras e não pode alterar a Source ou variante que está sendo lida.

3. **Suporte a manga, manhwa, HQs, comics e novels.** A experiência principal é voltada a esses conteúdos. Novels devem continuar disponíveis por Sources compatíveis, inclusive fontes em português e fontes locais. Anime não faz parte da experiência principal e os rótulos devem usar “capítulos”, não “episódios”.

4. **Experiência sem filtros de conteúdo não aprovados.** O aplicativo não deve ocultar obras por gênero, classificação, conteúdo adulto ou Source. Não reintroduzir modos Strict/Moderate/Unrestricted nem uma aba Content.

5. **Desempenho e responsividade em todas as telas.** Exibir primeiro os dados já disponíveis e carregar inventários, capas, contagens e metadados secundários progressivamente. Uma Source lenta ou uma tarefa em segundo plano não pode congelar a navegação. Evitar consultas repetidas, recargas de tela, loops ociosos e consumo desnecessário de CPU, GPU, RAM, disco ou rede.

6. **Preferência central de idiomas para configurações de extensões.** Na aba Extensions, o usuário poderá selecionar vários idiomas de conteúdo, incluindo PT-BR e EN como opções de primeira classe e outros idiomas realmente oferecidos pelas Sources. O Moku aplicará essa seleção às configurações nativas de idioma de todas as extensões/Sources que ofereçam controles compatíveis com múltipla seleção (multi-select ou toggles independentes), mapeando códigos normalizados às opções reais de cada extensão. A seleção pode ser alterada e persistida. Ela não é um filtro global de busca/navegação, não oculta nem prioriza variantes e não altera o escopo de Language=ALL. Se a extensão aceitar somente um idioma por vez, não expuser configuração de idioma ou não oferecer um valor selecionado, o Moku não inventará parâmetros nem sobrescreverá silenciosamente a configuração: deve indicar que aquela extensão não suporta a seleção múltipla.

7. **Filtro Language com ALL agregado e idiomas específicos.** Na navegação de uma Source, ALL agrega todas as variantes/idiomas realmente retornados por aquela Source, independentemente da seleção central de idiomas descrita no item 6; não é EN nem substitui EN. Ao escolher PT-BR, somente a variante PT-BR deve aparecer; ao escolher EN, somente a variante inglesa; outros filtros específicos usam o código real correspondente. A seleção central de idiomas não restringe ALL nem substitui a escolha explícita de Source. A implementação deve manter os Source IDs reais e não converter uma variante técnica em outra só por conveniência.

8. **Não inventar idioma nem misturar variantes.** O aplicativo deve usar o idioma fornecido pela Source/capítulo ou por metadados confiáveis. Não duplicar artificialmente um resultado para apresentá-lo como PT-BR e EN, nem atribuir a ALL o papel de inglês. Quando o idioma real não puder ser determinado, indicar idioma não identificado. A variante efetivamente escolhida precisa permanecer a mesma na ficha, Biblioteca, capítulos, leitor, progresso e retomada.

9. **Preferências nativas por extensão/Source.** Manter a engrenagem individual de cada extensão/Source para todas as opções que ela realmente oferece. A preferência central do item 6 pode preencher em massa somente os controles nativos de idioma que aceitem vários valores; os demais parâmetros, credenciais e opções individuais permanecem intactos. Nunca inventar um parâmetro ou forçar vários idiomas em um controle que aceite apenas um.

10. **Catálogo pesquisável de extensões.** Permitir procurar extensões disponíveis e mostrar nome, ícone, repositório de origem, idioma/variante, versão, estado instalado/habilitado e indicação de atualização disponível. Diferenciar instaladas, disponíveis e com atualização.

11. **Lista de extensões instaladas com carregamento rápido.** A lista deve aparecer antes de consultas auxiliares de contagem das obras salvas. As contagens podem chegar depois e atualizar os cartões, sem bloquear a tela inteira.

12. **Instalação, atualização, habilitação e remoção de extensões.** Permitir instalar, atualizar, habilitar, desabilitar e remover mediante ação explícita. Mostrar progresso, resultado e etapa de falha; permitir retry. Antes de remover, avisar quando existirem obras associadas. Não apagar obras nem sua proveniência por remover uma extensão.

13. **Instalação por arquivo ou URL quando suportada.** Permitir importar/sideload de artefato local ou instalar por endereço externo quando o runtime oferecer esse caminho. Validar o artefato, identificar sua origem e mostrar o resultado real.

14. **Gerenciamento de repositórios.** Permitir adicionar URL de repositório, sincronizar/atualizar catálogo, arquivar e reativar. Mostrar de qual repositório veio cada extensão e permitir filtrar por repositório.

15. **Coexistência de extensões com o mesmo pacote em repositórios diferentes.** Duas extensões com o mesmo nome visível ou package name, mas fornecidas por repositórios diferentes, devem ser entidades independentes. Instalar, atualizar, remover ou arquivar uma não pode alterar o binário, estado, Source, configurações, cookies, cache ou obras da outra.

16. **Identidade composta de repositório, extensão, Source e obra.** Distinguir repositório, extensão/pacote, Source/variante e identificador externo da obra. Nome visível, package name isolado ou Source ID isolado não bastam quando há colisões. Essa identidade precisa acompanhar busca, ficha, Biblioteca, capítulos, leitor, progresso, backup e restauração.

17. **Variantes de idioma sem duplicar ações de pacote.** Se All, EN e PT-BR compartilharem o mesmo pacote, exibir cada variante como linha/identidade visível, mas não repetir ações de instalação/remoção/atualização do mesmo binário como se fossem três pacotes diferentes.

18. **Configurações individuais das extensões.** Renderizar os tipos de campo que a própria extensão expõe: alternância, lista, multisseleção, texto e grupos de opções. Permitir editar, salvar e restaurar padrões quando suportado. Se houver várias Sources, identificar a Source antes de abrir suas configurações.

19. **Avisos conservadores de credenciais.** Detectar campos que aparentem ser usuário, e-mail, login, senha, token, API key, client secret ou cookie. Distinguir exigência explicitamente obrigatória pelo texto da extensão de uma suspeita de que a Source pode precisar de configuração. Não afirmar que login falhou só porque um campo existe.

20. **Máscara e proteção de segredos.** Senhas, tokens, cookies e segredos não devem aparecer em texto claro ao consultar ou editar preferências. Ao substituir um segredo, não revelar o valor antigo e não apagá-lo por acidente se o campo temporário ficar vazio. Credenciais não podem ser incluídas em logs ou diagnósticos.

21. **Login interativo isolado por Source.** Quando uma Source exigir login, abrir uma WebView somente para autenticação, com sessão/cookies isolados por extensão e domínio. Pedir consentimento, não registrar credenciais e encerrar o contexto interativo após o login. A navegação normal deve continuar pelo backend HTTP, sem navegador permanente.

22. **Painel de saúde das extensões.** Apresentar uma visão consolidada com estado de cada Source/variante, horário da última verificação, quantidade de resultados e erro sanitizado. Permitir filtrar operacionais, com problemas, não verificadas e desativadas.

23. **Verificação individual e em lote.** Permitir Check individual e Check all para extensões instaladas e habilitadas. Limitar a concorrência, mostrar progresso e permitir cancelar a fila. Uma consulta leve de Latest ou Popular pode ser usada quando a Source suportar.

24. **Classificação correta dos erros de Source.** Diferenciar resposta vazia, Cloudflare/desafio anti-bot, Source removida/não encontrada, domínio alterado, indisponibilidade temporária/5xx, rate limit, falha de rede/timeout, erro de parsing e erro interno. Uma falha isolada não deve desinstalar nem desabilitar uma extensão.

25. **FlareSolverr nos modos Managed, External e Disabled.** Managed permite que o Moku instale/inicie/supervisione seu próprio serviço; External testa e utiliza uma instância mantida pelo usuário; Disabled não inicia serviço algum. Mostrar modo, estado, versão, endereço, conectividade, progresso e erro. Nunca encerrar um processo externo que não pertença ao Moku.

26. **Uso condicional do FlareSolverr.** Tentar a requisição comum primeiro e chamar o solver apenas diante de desafio compatível. Não manter Chrome/navegador aberto continuamente. A presença do FlareSolverr não deve ser apresentada como garantia de que qualquer CAPTCHA ou proteção será resolvido.

27. **Acervo de obras por extensão/Source.** Abrir diretamente a lista das obras salvas de uma extensão ou Source, com pesquisa local, filtros, contagem e acesso à ficha/migração. Preservar também registros de Sources removidas ou indisponíveis.

28. **Importação de conteúdo local.** Permitir importar arquivos/pastas quando formatos e runtime forem suportados. Conteúdo local deve ter identidade, capa, capítulos/arquivos e progresso próprios, sem ser confundido com uma Source remota. Renomear ou excluir uma entrada local exige ação explícita.

29. **Proveniência persistente das obras.** Preservar a origem verificável de cada obra: repositório, extensão, Source, variante, idioma e identificador externo. Quando não houver prova suficiente, marcar origem desconhecida/não associada. Não adivinhar pelo título. Remover uma extensão não pode remover a obra da Biblioteca.

30. **Pesquisa Global simultânea em várias Sources.** Pesquisar uma obra em várias fontes ao mesmo tempo, sem obrigar o usuário a abrir cada extensão e repetir a pesquisa. Cada Source responde de forma independente; uma fonte lenta, vazia ou com erro não bloqueia as outras.

31. **Resultados em trilhos horizontais separados por Source.** Cada Source deve ter sua própria faixa, identificada por nome, ícone, idioma e quantidade de resultados quando disponível. Não transformar tudo em uma grade única sem origem; a separação por fonte faz parte da experiência.

32. **Trilhos horizontais com navegação própria.** Cada faixa deve usar a largura disponível e permitir rolagem horizontal independente por trackpad, scrollbar, teclado e arraste com mouse. Arrastar não pode acionar o clique de um cartão. O último cartão precisa ser alcançável e o indicador deve mostrar a posição na faixa.

33. **Mostrar ou ocultar Sources sem resultados.** Oferecer “somente fontes com resultados”. Ligado: fontes permanecem enquanto carregam e desaparecem da apresentação após concluir vazias ou com erro; fontes com resultados continuam. Desligado: mostrar também vazias e falhas. O filtro só muda a apresentação, não apaga estado nem dispara consultas novamente.

34. **Participação de Sources na Pesquisa Global independente do Popular.** Permitir escolher quais fontes participam da Pesquisa Global e, separadamente, quais participam do Popular. Desativar uma Source em um lugar não pode alterar o outro. A aba Tags também não deve herdar exclusões indevidas de Popular/Search.

35. **Sources fixadas na Pesquisa Global.** Permitir fixar Sources e preservar a ordem manual dos pins. As fixadas aparecem primeiro. Uma Source filtrada/desativada não pode reaparecer só porque está fixada.

36. **Ordenação por preferência de idioma e nome.** Depois das Sources fixadas, ordenar pelas prioridades de idioma configuradas e depois pelo nome da fonte. A ordem visual não deve depender apenas da velocidade de resposta dos servidores.

37. **Relevância de títulos e aliases.** Ordenar resultados por título principal exato/normalizado, prefixos, frases, palavras e nomes alternativos conhecidos. O título principal tem peso maior quando a correspondência é equivalente. Reconhecer acentos, pontuação e Unicode sem inventar aliases.

38. **Preservar ocorrências equivalentes em fontes diferentes.** Duas Sources podem fornecer versões/edições/idiomas legítimos da mesma obra. Não eliminar uma ocorrência por ter título parecido com outra de uma Source diferente. Deduplicar somente dentro de uma identidade comprovada.

39. **Resultados progressivos e cancelamento de buscas antigas.** Mostrar resultados assim que cada Source responder. Digitação rápida deve invalidar consultas antigas para que respostas atrasadas não substituam a pesquisa atual. Enriquecimento secundário deve ser cacheado, limitado e cancelável.

40. **Contagem de capítulos por resultado da busca.** Mostrar o total de capítulos daquela obra naquela Source/variante quando confiável, para comparar versões sem abrir cada ficha. Não mostrar zero quando a informação estiver ausente.

41. **Lacunas nos resultados de pesquisa.** Quando a numeração confirmar lacunas, mostrar total e “N capítulos ausentes”. Quando não houver lacunas, mostrar somente o total; não exibir “0 ausentes”. Se a checagem for inconclusiva, indicar isso sem transformar suspeita em certeza. A mesma informação deve aparecer na pesquisa de migração.

42. **Histórico global de pesquisas.** Guardar buscas recentes na Pesquisa Global, permitindo reutilizar um termo, remover uma entrada ou limpar o histórico. Histórico não é o mesmo que pesquisa salva.

43. **Restaurar a Pesquisa Global ao voltar de uma ficha.** Recuperar termo, filtros, idioma, Sources, resultados/páginas já carregados, ordem e posição exata do scroll. Não reiniciar a consulta nem voltar ao topo sem necessidade.

44. **Navegação individual por Source.** Dentro de uma extensão, oferecer Popular, Latest Updates/Recentes e Search quando suportados. Mostrar a variante/idioma efetivo e manter a navegação presa à Source escolhida.

45. **Filtros nativos de cada Source.** Exibir os campos reais da extensão: texto, seleção, checkbox, estados, tri-state, ordenação e grupos aninhados/recursivos. Não reduzir filtros complexos a um formulário genérico incompleto e não inventar opções inexistentes.

46. **Paginação e infinite scroll por Source.** Carregar páginas seguintes perto do fim da lista. Falha numa página adicional oferece retry sem apagar resultados anteriores. Trocar Source, consulta ou filtros invalida requisições antigas.

47. **Pesquisas salvas por Source.** Guardar nome, termo e filtros de uma Source para reutilizar. Permitir criar, aplicar, renomear e excluir. Só armazenar filtros realmente suportados pela Source.

48. **Histórico recente independente por Source.** Cada Source mantém histórico separado do global e separado das pesquisas salvas. Permitir reutilizar entradas, remover uma individualmente e limpar o histórico da Source.

49. **Ocultar obras já salvas ao explorar uma Source.** Oferecer filtro local para esconder resultados que já estão na Biblioteca. Isso não remove nem altera as obras salvas.

50. **Quick Add a partir de resultados.** Resolver a identidade interna correta usando extensão, Source/variante e identificador externo. Não presumir que o ID da resposta de pesquisa seja sempre o ID interno da Biblioteca.

51. **Seletor de pasta obrigatório no Quick Add.** Permitir escolher Saved/All ou pasta real, incluindo caminho de pastas aninhadas quando suportado. Cancelar, fechar ou Escape não grava. Só marcar como salva após confirmação do servidor e mostrar aviso com título e pasta exata.

52. **Pesquisa por Tags e gêneros.** Permitir descobrir obras por tags/gêneros em Sources compatíveis. Tags da ficha devem ser clicáveis e abrir a pesquisa com o termo/tag selecionado.

53. **Combinação AND/OR de Tags.** AND exige todas as tags escolhidas; OR aceita qualquer uma. A combinação deve continuar valendo nas páginas seguintes e em todas as listas onde o mesmo filtro se aplica.

54. **Tags com filtros nativos ou fallback.** Usar filtros nativos quando existirem. Quando não existirem, aplicar fallback por metadados/texto com indicação de resultados não verificados. Normalizar sinônimos só quando houver relação confiável. Cachear árvores de filtros e limitar concorrência.

55. **Filtros complementares da busca por Tags.** Aplicar status e outros filtros nativos quando oferecidos. Diferenciar falhas no carregamento de filtros, metadados e resultados e permitir retry sem apagar o estado anterior.

56. **Popular Right Now como vitrine agregada.** Mostrar obras populares de várias Sources sem termo digitado. É separado da Pesquisa Global e possui seleção própria de fontes.

57. **Seletor individual de Sources do Popular.** Permitir escolher cada Source, pesquisar a lista e usar Select all/Select none. As opções persistem e não alteram as fontes da Pesquisa Global.

58. **Intercalação equilibrada do Popular.** Misturar resultados para evitar que uma Source monopolize a lista. Preservar diversidade de origens/idiomas e carregar progressivamente com concorrência limitada.

59. **Shuffle/atualização do Popular.** Permitir reorganizar a amostra carregada e/ou solicitar nova amostra por atualização explícita/nova sessão, de acordo com o controle disponível. Não descartar a lista ao abrir uma ficha e voltar.

60. **Snapshot estável do Popular.** Preservar fontes participantes, páginas/cursos por Source, resultados, ordem e posição de scroll durante a sessão. Ao voltar de uma ficha, restaurar o mesmo estado. Uma falha total na atualização não deve substituir conteúdo válido por lista vazia.

61. **Atalhos de descoberta por autor, artista e tag.** A partir dos metadados da ficha, permitir pesquisar autor, artista, gênero ou tag na Source atual ou em todas as Sources. Preservar o contexto e a origem do metadado.

62. **Ficha completa da obra.** Mostrar título, capa, sinopse/descrição, autor, artista, status, tags/gêneros e origem/idioma reais. Deve permitir abrir leitura e consultar capítulos sem misturar outra variante.

63. **Identificação de Sources e variantes na ficha.** Listar repositório, extensão, Source/variante, idioma, disponibilidade e total de capítulos por origem. O usuário deve saber exatamente qual versão está abrindo.

64. **Carregamento progressivo da ficha.** Mostrar título, capa e metadados básicos primeiro. O inventário completo de capítulos e tarefas secundárias podem terminar depois, com indicadores próprios. Abrir uma ficha não deve aguardar a sincronização integral de capítulos.

65. **Visualização ampliada da capa.** Abrir a capa em tamanho maior para consulta, somente leitura. A visualização não troca a capa nem altera a obra.

66. **Editor para trocar a capa.** Permitir escolher uma nova imagem para representar a obra sem alterar sua Source, idioma, metadados, capítulos ou progresso. Aplicar somente após seleção/confirmar.

67. **Busca global de capas alternativas.** Procurar capas em várias Sources habilitadas usando título, aliases e metadados conhecidos. Mostrar imagem, título e procedência de cada candidato.

68. **Relevância do Cover Picker.** Ordenar candidatos por correspondência de título exato, prefixo, frases e termos significativos, considerando acentos, Unicode e pontuação. Excluir resultados sem relação razoável, evitando capas aleatórias. Permitir busca complementar por aliases conhecidos.

69. **Ajuste e crop de capa.** Permitir ajustar enquadramento/corte da imagem selecionada para sua apresentação nos cartões e detalhes, sem reescrever o arquivo original da Source.

70. **Propagação da capa personalizada.** Reutilizar a nova capa na ficha, Biblioteca, Hero/Home, Recent Activity, Search e Popular. Ao trocar capa, invalidar/atualizar o cache correto para que nenhuma tela continue usando a imagem antiga.

71. **Capas locais/cacheadas da Biblioteca — capacidade nativa a preservar.** A experiência de capas que a versão 0.17 já oferece deve ser mantida. Não criar um segundo cache, novo preloader ou arquitetura alternativa de capas. Este item é uma regra de não regressão da base, não um novo lote de implementação.

72. **Não adicionar pré-carga de capas além da base 0.17.** O usuário não solicitou novos workers, CoverWarmup, varredura no startup, download em lote ou polling de capas. Preservar o comportamento nativo que carrega as capas da Biblioteca. O único aprimoramento solicitado é reutilizar imediatamente a capa que já está disponível no item da Biblioteca/resultado ao abrir a ficha ou a prévia flutuante, sem aguardar uma segunda busca de imagem.

73. **Várias Sources associadas à mesma obra.** Permitir anexar mais de uma origem quando a identidade for comprovada. Mostrar idioma, disponibilidade, total de capítulos e origem de cada uma. Associar Source não é mesclar nem migrar.

74. **Inventário de capítulos por Source/variante.** Mostrar número, título, data, scanlator e estado de leitura quando disponíveis. Inventários de variantes distintas não podem ser misturados.

75. **Contagem de capítulos na ficha, busca e migração.** Mostrar total por obra/Source, reutilizando cache e evitando consultas duplicadas. Não mostrar zero se não há dados.

76. **Detector de intervalos ausentes.** Mostrar cada intervalo com capítulo anterior, próximo capítulo presente, primeiro/último faltantes e total. Exemplo: 1, 2, 3, 7, 8 pode indicar ausência de 4–6. Um salto de 3 para 34 só pode indicar 30 faltantes se a numeração da Source sustentar essa conclusão.

77. **Detector conservador sem falsos positivos.** Tratar especiais, decimais, extras, capítulos sem número, numeração irregular, scanlators diferentes e duplicatas com cautela. Preservar o número original da Source separado de qualquer normalização. Não criar capítulos falsos nem transformar falta de dados em zero.

78. **Lacunas visíveis no detalhe.** Mostrar resumo do total no topo e separadores/marcadores entre os capítulos que delimitam cada intervalo, quando a ordenação/filtro permitir posição correta. Não exibir marcadores com evidência insuficiente.

79. **Variantes de scan do mesmo capítulo dentro da mesma Source.** Agrupar em um único capítulo lógico os scans/edições que a mesma extensão e a mesma Source selecionada oferecem para aquela parte da história. Nunca combinar alternativas de outras extensões, repositórios ou Sources associadas à obra. Mostrar idioma efetivo e, quando disponível, scanlator/grupo/edição; não repetir nome da Source, extensão ou repositório em cada alternativa. Permitir expandir e abrir o scan exato. Na visão ALL, agrupar variantes por idioma para não intercalar línguas; nos filtros PT-BR ou EN, manter as alternativas daquele idioma agrupadas.

80. **Filtros de capítulos.** Filtrar lidos/não lidos, baixados/não baixados quando existir download real, bookmarks/favoritos, scanlator e demais estados fornecidos pela Source. Não inventar estados.

81. **Ordenação de capítulos.** Ordenar pela ordem original da Source, número ou data de publicação/envio, com direção ascendente/descendente. Preservar o número original e evitar marcadores de lacunas em posições enganosas.

82. **Preferências de capítulos por obra.** Salvar filtros e ordenação separadamente para cada obra, sem alterar as preferências de outras.

83. **Atualização explícita do inventário de capítulos.** Consultar a Source correta para descobrir capítulos novos/alterados. Mostrar horário, resultado e erro por obra e permitir retry. Não apagar capítulos conhecidos por falha temporária nem sincronizar a mesma variante simultaneamente por duplicidade.

84. **Progresso de leitura por variante exata.** Registrar Source/idioma, obra, capítulo e página/posição. PT-BR não pode sobrescrever EN quando forem variantes independentes. Cabeçalho, capítulos, leitor e retomada precisam apontar para a mesma origem.

85. **Bookmarks e marcadores de capítulo.** Preservar favoritos/marcadores e seu vínculo à identidade certa do capítulo/Source. Backup e migração só transferem marcadores quando há correspondência segura.

86. **Histórico por sessão de leitura.** Registrar obra, capítulo, página final/posição, horário e duração quando disponíveis. Não inventar horário/duração ausentes em registros antigos.

87. **Biblioteca Saved, All e compatibilidade de Downloaded.** Permitir consultar obras salvas e a Biblioteca completa. A visão legada Downloaded pode existir para compatibilidade com dados presentes, mas não deve transformar downloads offline convencionais no uso principal do produto.

88. **Pastas/categorias personalizadas.** Criar, renomear, excluir e reordenar pastas; mover obras, mostrar contagens e escolher pasta padrão. Excluir pasta não deve apagar obras sem ação explícita.

89. **Pastas aninhadas e caminho completo.** Quando suportadas, mostrar o caminho completo ao escolher destino de uma obra. Pastas com nomes iguais em locais diferentes devem permanecer distinguíveis.

90. **Abas de pasta configuráveis.** Permitir mostrar/ocultar abas, reordenar sua apresentação e escolher pasta padrão. Navegação por mouse, trackpad e teclado deve indicar quando há abas/conteúdo fora da área visível.

91. **Regras de atualização por pasta.** Permitir definir quais pastas participam de atualizações e automações. Nenhuma pasta deve iniciar atualização ou processamento sem regra escolhida.

92. **Visualização Grid/List.** Alternar entre cartões e linhas mantendo as mesmas obras e ações. Layout deve evitar cortes/overflows em diferentes tamanhos de janela e zoom.

93. **Pesquisa local da Biblioteca.** Pesquisar obras já salvas por título sem chamar Sources remotas. Preservar consulta, filtros, pasta, ordenação e posição ao entrar/sair da ficha.

94. **Filtros da Biblioteca.** Filtrar status, iniciadas, não lidas, baixadas quando aplicável, bookmarks/favoritos e pasta. Não incluir status/scores AniList/MAL.

95. **Ordenação da Biblioteca.** Ordenar por nome, não lidas, total de capítulos, data de adição, última leitura, última sincronização bem-sucedida e última obtenção de capítulo, com direção ascendente/descendente.

96. **Ações individuais da Biblioteca.** Abrir ficha/leitura, mover pasta, remover da Biblioteca, marcar estados, atualizar capítulos, abrir diretório quando existir e consultar diagnóstico. Cada ação deve deixar claro seu efeito.

97. **Seleção múltipla e ações em lote na Biblioteca.** Selecionar várias obras para mover, marcar, atualizar capítulos e executar operações seguras. Mostrar progresso/resultado por item, permitir retry e não esconder sucesso/falha das demais obras.

98. **Membership e prevenção de duplicatas.** Mostrar se a obra está salva e em quais pastas. Adicionar em outra pasta reutiliza a mesma entrada. Remover de uma pasta exige confirmação; Cancelar não altera nada.

99. **Detector de possíveis duplicatas na Biblioteca.** Agrupar registros candidatos para comparação manual, mostrando evidências de título, Source, idioma, capa e metadados. Não mesclar/remover automaticamente.

100. **Rolagem fluida em Bibliotecas grandes.** Suportar centenas/milhares de obras sem microtravadas, saltos ou reload de capas ao rolar para cima. Priorizar elementos visíveis, virtualização correta e trabalho progressivo.

101. **Restauração do scroll por pasta/lista.** Ao mudar de pasta, iniciar no topo da lista nova. Ao voltar de uma ficha para a mesma lista, preservar o contexto e a posição de origem quando apropriado.

102. **Diagnóstico específico da Biblioteca.** Painel com capas ausentes, possíveis duplicatas, Sources indisponíveis e gargalos de carregamento. Mostrar evidências e ações de revisão; nenhuma correção destrutiva automática.

103. **Migração individual visível na ficha.** Disponibilizar ação clara Migrar na página de detalhes, sem obrigar a procurar em menu Manage ou em fluxo de migração em lote. Pesquisar destinos em várias Sources usando título atual.

104. **Show entry e Migrate como ações diferentes.** Show entry abre a ficha completa da candidata para inspeção. Migrate seleciona/efetiva a troca depois de comparar e confirmar. Abrir uma candidata não pode migrar automaticamente.

105. **Inspeção da candidata de migração.** Verificar título, descrição, capa, autor/artista, status, tags, Source, idioma, capítulos e, quando possível, abrir/ler um capítulo de amostra. Ao voltar, restaurar a busca de migração e seu estado.

106. **Transferência de progresso na migração individual.** Transferir capítulo/página, estado lido, bookmarks, histórico, pastas e preferências quando existir correspondência segura. Informar os itens que não puderam ser mapeados. Não remover a origem automaticamente.

107. **Migração em lote.** Selecionar várias obras e Sources de destino, pesquisar candidatos em múltiplas fontes e revisar uma candidata por obra. É complementar à migração individual, não sua substituta.

108. **Alternativas manuais e pular por enquanto.** Para cada obra do lote, permitir escolher outra candidata, pular temporariamente ou retirar da execução atual sem apagar a obra nem sua elegibilidade futura. Não selecionar destino ambíguo silenciosamente.

109. **Filas independentes e concorrência limitada na migração.** Cada obra tem estado, candidata, progresso e erro próprios. Permitir cancelar/repetir uma obra sem derrubar o lote inteiro.

110. **Rascunho e retomada da migração em lote.** Preservar consultas, filtros, decisões, alternativas, itens pulados e estado de jobs ao fechar/reabrir o modal ou interromper o aplicativo. Evitar repetir duas vezes a mesma transferência/bookmark.

111. **Distinguir associação, mesclagem e migração.** Associar Source anexa outra origem à obra; mesclar une dois registros reconhecidos como a mesma obra; migrar troca a origem principal. Cada ação tem descrição e confirmação próprias.

112. **Importação de backup Suwayomi/Mihon .tachibk.** Importar todas as obras de backup compatível mesmo quando extensão/repositório não está instalado. Preservar título, URL, metadados, descrição, autor/artista, status, gêneros, capa, categorias, capítulos e seus dados.

113. **Preservar estado de leitura no backup importado.** Importar lido/não lido, bookmarks, última página, histórico, última leitura e duração quando presentes no arquivo. Não inventar campos ausentes. Metadados legados de serviços externos podem ser preservados como dados importados sem ativar integrações externas.

114. **Obras importadas sem Source disponível.** Manter registro local com título, capa, metadados, capítulos, progresso e pastas. Marcar origem indisponível/não associada. Ausência de extensão não pode impedir a importação nem apagar a obra.

115. **Relink seguro após importação.** Associar a Source só com correspondência única verificável. Backup Mihon/Suwayomi pode não conter package name/repositório; se a origem for ambígua, manter unknown/unavailable e pedir associação explícita. Não inferir pelo título ou Source ID isolado.

116. **Prévia e relatório de importação.** Antes de efetivar, mostrar contagens, conflitos, itens existentes e associações possíveis. Durante/depois, mostrar progresso e resultado por obra, falhas e dados não resolvidos. Uma falha isolada não interrompe nem esconde o lote.

117. **Importação idempotente e não destrutiva.** Reimportar o mesmo arquivo não duplica obras, capítulos ou pastas. Não substituir a Biblioteca atual nem apagar dados sem prévia e confirmação explícitas.

118. **Backup portátil completo .mokubackup.** Exportar/restaurar Biblioteca, configurações, repositórios, extensões/binários suportados, variantes, proveniência, capas e manifesto. Validar hashes, tamanhos, caminhos e identidades antes de restaurar. Não prometer incluir caches/arquivos temporários que o formato não contenha.

119. **Pacote separado .mokuext.** Exportar/importar repositórios e artefatos de extensões sem exportar toda a Biblioteca. Preservar origem, versão, tipo de binário, package name, hashes e manifesto. Validar antes de instalar e não instalar em repositório errado por coincidência de nome.

120. **Snapshots locais e restauração segura.** Criar cópias periódicas do banco com retenção configurável. Validar banco antes de restaurar, guardar cópia do estado atual e aplicar migrations compatíveis. Nunca substituir banco/perfil sem confirmação.

121. **Hero da Home.** Área principal de destaque da obra em continuação ou escolhida. Mostrar capa, título, metadados, progresso, sinopse e ações de retomar/abrir detalhes. Hero não é o feed Recent Activity.

122. **Prévia de próximos capítulos no Hero.** Mostrar próximos capítulos, número, data e estado quando disponíveis. Permitir abrir capítulo diretamente ou ver todos. A rotação do Hero não pode sincronizar o inventário de capítulos dos dez destaques em background.

123. **Descrição/sinopse em Markdown.** Renderizar formatação Markdown e tratar texto longo. Usar dados já disponíveis; se necessário, consultar somente a obra ativa em background. Se não houver descrição, recolher o espaço em vez de deixar placeholder.

124. **Pins manuais no Hero/Highlights.** Permitir fixar até cinco obras que estejam na Biblioteca. Pins aparecem primeiro e mantêm a ordem em que foram adicionados; podem ser removidos. Não alteram pasta nem progresso. Não podem gerar duplicatas na lista de destaques.

125. **Quantidade configurável de destaques.** Permitir escolher de 1 a 10 itens visíveis. O limite padrão registrado é 10. Compor a lista até esse limite sem duplicatas e sem ultrapassar a quantidade escolhida.

126. **Origem Recently read/Last read dos destaques.** Permitir ativar o feed das últimas obras lidas, respeitando ordem temporal e sem repetir uma obra que já apareceu em pin de prioridade maior.

127. **Origem Recently added/Latest added dos destaques.** Permitir ativar o feed das obras adicionadas mais recentemente à Biblioteca, respeitando data de adição preservada e eliminando repetição com feeds de maior prioridade.

128. **Origem Popular Now dos destaques.** Permitir usar Popular Now como feed do Hero. O usuário escolhe as Sources/repositórios individualmente, pode pesquisar a lista e usar Select all/Select none. Só as fontes escolhidas são consultadas. Reutilizar cache/browse existente em vez de consultar todas as extensões ao abrir a Home.

129. **Origem Random titles dos destaques.** Permitir preencher posições com obras aleatórias. A amostra deve ser estável durante a sessão e não repetir itens que já entraram por pin ou feeds prioritários.

130. **Origem Most read by you dos destaques.** Permitir usar as obras mais lidas pelo próprio usuário, calculadas com o histórico interno do Moku. Não depende de AniList/MAL. Quando o histórico disponível for limitado, não afirmar que a classificação representa todos os tempos.

131. **Origem Library ou pasta específica dos destaques.** Permitir usar a Biblioteca como feed e, principalmente, escolher a pasta exata que fornecerá os itens. Não basta uma opção genérica “Biblioteca”: o usuário precisa selecionar qual pasta. Se nenhuma pasta for escolhida, explicar qual coleção será usada.

132. **Combinar várias origens de Highlights.** Poder ativar mais de um feed ao mesmo tempo. A ordem de composição definida é: pins → últimas lidas → últimas adicionadas → Popular Now → aleatórias → mais lidas pelo usuário → Biblioteca/pasta escolhida. Essa ordem é fixa, não depende da ordem em que as opções foram marcadas.

133. **Deduplicar itens dos Highlights sem esconder obras diferentes.** Usar identidade canônica da mídia e normalização de título como apoio. O item de maior prioridade vence quando for a mesma obra. Títulos iguais podem representar edições/obras diferentes; não esconder uma versão legítima sem evidência de identidade igual.

134. **Cache e refresh dos Highlights.** Usar cache/TTL e stale-while-revalidate em background. Popular Now deve usar somente Sources explicitamente escolhidas, sem fan-out de todas as extensões no mount da Home. A Home deve renderizar imediatamente estado válido já disponível e atualizar depois.

135. **Rotação automática dos destaques.** Permitir Off ou intervalos de 5, 8, 10, 15 ou 30 segundos. Padrão registrado: 8 segundos. Rotação alterna o item ativo dentro da amostra; não é refresh da lista.

136. **Navegação manual e pausa da rotação.** Oferecer setas anterior/próximo e indicadores de posição. Pausar quando o mouse ou foco de teclado estiver no Hero e enquanto a janela de configuração estiver aberta. Não avançar inesperadamente durante interação.

137. **Ambiência visual baseada na capa.** Usar a capa do item ativo como fundo ampliado/desfocado, com blur moderado, escurecimento e scrim/gradiente para manter o texto legível. Não aplicar wallpaper ao aplicativo inteiro.

138. **Modos Off/Home/Home + Preview/All title pages.** Permitir selecionar os quatro modos, com Home como padrão conservador. Home + Preview aplica backdrop também à prévia flutuante; All title pages estende às páginas de título/ficha compatíveis. A configuração deve estar acessível na própria Home e também em Settings.

139. **Cor dominante da capa.** Extrair a cor dominante da imagem fora do primeiro paint quando possível, guardar em cache e usar na ambiência. Se decode/CORS/leitura de pixels falhar, usar cor de acento como fallback sem quebrar a tela. Não reanalisar a mesma capa em cada rotação.

140. **Recent Activity com até cinco obras.** Mostrar as cinco obras distintas mais recentemente lidas, com capa, título, capítulo/página final, horário/tempo relativo e ação para retomar. Abrir a sessão/capítulo correto. A capa deve preferir override atual, depois capa da Biblioteca, depois URL histórica como fallback.

141. **Layout compacto/horizontal de Recent Activity.** Manter a apresentação atual como padrão e oferecer alternativa mais compacta, com título e metadados lado a lado, por exemplo data/horário e capítulo/página. Economizar espaço para não deixar o Heatmap dominar a Home sem perder informação importante.

142. **ActivityHeatmap anual estilo GitHub.** Mostrar dias/semanas, intensidade por atividade, meses, dias da semana, legenda e dia atual. Usar somente registros reais e rótulo Chapters/Capítulos. O painel deve ser compacto e legível em todos os zooms, sem reduzir arbitrariamente o período de dados.

143. **Detalhe diário aberto pelo Heatmap.** Clicar num dia passado abre o histórico desse dia; dias futuros não devem ser selecionáveis como dias com leitura. Mostrar total, obras, capítulos, horário HH:mm, páginas e duração quando houver. Agrupar sessões repetidas sem inflar o total. Permitir abrir a obra/capítulo correspondente.

144. **Visão mensal da atividade.** Mostrar capítulos, obras, tempo total, distribuição diária e lista de obras/capítulos lidos. Permitir abrir capítulo e navegar para meses adjacentes.

145. **Navegação por ano/período.** Permitir consultar atividade de anos e meses anteriores respeitando o calendário e timezone local. Não deslocar sessões para outro dia por conversão incorreta de UTC.

146. **Estatísticas internas de leitura.** Exibir capítulos lidos, tempo total, atividade da semana, média diária, séries iniciadas, sequência atual de dias lendo, melhor sequência histórica e última leitura. Os números vêm do próprio histórico do Moku, não de AniList/MAL, e só são apresentados quando calculáveis.

147. **Histórico completo de leitura.** Disponibilizar tela/aba agrupada por data, com obra, capítulo, página, horários de início/fim e duração quando registrados. Permitir retomar a sessão ou abrir a obra/capítulo. Limpar histórico exige confirmação e explicação do efeito.

148. **Leitor Single Page.** Exibir uma página por vez, com navegação e progresso coerentes.

149. **Leitor Double Page.** Exibir spreads de duas páginas quando aplicável, respeitando direção de leitura e distinguindo página física de slot/spread visível.

150. **Leitor Long Strip.** Exibir páginas verticalmente em sequência, com carregamento progressivo. Não repetir páginas antigas, mudar a ordem ou voltar para capítulo anterior.

151. **Modos de ajuste Width, Height, Screen/Fill e Original.** Permitir definir como a página ocupa o viewport, sempre preservando a proporção. Original respeita dimensão/proporção nativa.

152. **Presets e preferências do leitor.** Permitir salvar/selecionar configurações de apresentação. Trocar de capítulo não deve resetar inesperadamente o modo escolhido.

153. **Normalização opcional de dimensões.** Permitir normalizar dimensões quando desejado, desligado por padrão. Não alterar arquivos originais.

154. **Zoom e pan.** Ampliar por mouse/trackpad/gestos suportados e mover a imagem por arraste. A posição deve ser previsível; gesto de pan não pode avançar página/capítulo por engano.

155. **Seek/barra de progresso.** Clicar/arrastar a barra para ir a página/posição específica e aplicar exatamente o destino selecionado. Não deslocar para a página seguinte por erro de slot ou coordenada.

156. **Chapter Picker.** Permitir selecionar diretamente capítulo e página/posição. A seleção deve navegar efetivamente para o alvo, não apenas aproximar o scroll.

157. **Atalhos e controles por mouse/teclado.** Suportar página anterior/seguinte, capítulo anterior/próximo, abrir seletor, seek, zoom, pan e exibição de controles. Tratar wheel, pointer, arraste, cancelamento e teclado sem ações duplicadas.

158. **Direção LTR/RTL.** Respeitar esquerda-para-direita ou direita-para-esquerda quando aplicável à obra/Source.

159. **Regra de início/retomada de capítulo.** Ao entrar em capítulo diferente — avanço, retorno, seletor ou auto-append — iniciar visualmente na página 1 do novo capítulo. Reabrir o mesmo capítulo retoma progresso salvo. Respostas tardias nunca podem sobrescrever seek, rolagem manual ou troca explícita.

160. **Long Strip monotônico com auto-append.** Carregar páginas do capítulo atual e depois página 1 do próximo, continuando em ordem. Não reapresentar páginas antigas nem deixar callback obsoleto alterar capítulo atual.

161. **Long Strip com buffer, trim e âncora.** Limitar a janela de páginas em memória, remover blocos antigos quando necessário e preservar âncora visual ao fazer trim/carregamento. Imagem que carrega tarde não pode provocar salto.

162. **Coerência de página física, spread e progresso.** O indicador, o seek, a página salva e a posição visual devem apontar para a mesma página lógica, inclusive com offsets e spreads Double.

163. **Controles responsivos do leitor.** Barra inferior, seek, página e botões devem caber na largura real do contêiner/janela também em modo não maximizado. Não usar apenas 100vw quando o leitor está dentro de um contêiner limitado.

164. **Apresentação de derivados em PDF quando compatível.** Aplicar regras de tamanho visual e derivados processados a PDFs quando o formato/engine suportar. Não prometer suporte inexistente.

165. **Leitor de texto para Novels.** Oferecer leitura própria para texto, navegação de capítulos e preservação de posição/progresso, sem simular páginas de manga.

166. **Sources de novels em português e locais.** Preservar fontes de novels disponíveis, inclusive LNReader/fontes locais quando compatíveis. Não misturar novels aos contadores de manga/HQ nem usar “episódios”.

167. **Preparação como finalidade principal da antiga área Downloads.** A tela deve funcionar principalmente como espaço para preparar capítulos/páginas para upscale e tradução. Não deve ser concebida como ferramenta comum para baixar capítulos para leitura offline.

168. **Selecionar obra e variante exatas para preparar.** A tarefa deve apontar para a obra e Source/idioma corretos. PT-BR não pode receber imagens de EN ou vice-versa.

169. **Selecionar intervalos inclusivos de capítulos.** Na ficha, permitir escolher intervalo como capítulos 5 a 15. No leitor, oferecer preparação do capítulo atual ou intervalo próximo. Mostrar início e fim antes de enfileirar.

170. **Obter somente as páginas necessárias como insumo.** Para preparar, buscar da Source apenas imagens do intervalo selecionado. O material pode ficar em cache temporário/área de preparação para processamento e retry. Não criar silenciosamente cópia offline convencional nem fazer prefetch amplo de obras não selecionadas.

171. **Fila tipada por obra, capítulo e etapa.** Separar obtenção dos insumos, upscale, tradução e preparação combinada. Cada capítulo e cada etapa têm estado próprio; não mostrar somente um spinner genérico por obra.

172. **Estados e controles da fila de preparação.** Exibir aguardando, obtendo insumos, processando, pronto, falhou, pausado e cancelado. Mostrar progresso real e oferecer pause/resume/cancel/retry/prioridade. ETA somente se houver dados suficientes.

173. **Retomada de tarefas interrompidas.** Preservar etapa e arquivos temporários/derivados válidos para continuar sem repetir processamento. Reutilizar resultados compatíveis por hash/parâmetros e impedir execuções idênticas concorrentes.

174. **Automação por obra.** Criar regra para uma obra específica escolhendo etapas (upscale, tradução ou cadeia), capítulos/intervalos e condição de execução. A regra é visível/editável e não se amplia automaticamente à Biblioteca inteira.

175. **Automação por pasta.** Criar regra para as obras de uma pasta exata, com etapas, intervalo/condição e controles de pausa/edição/desativação. Não iniciar download offline por consequência implícita.

176. **Preparação de capítulos novos sob regra explícita.** Se a automação de obra/pasta estiver configurada para isso, detectar novos capítulos e preparar somente os que se enquadram na regra. Não fazer varredura infinita nem preparar toda a coleção por padrão.

177. **Prefetch adaptativo pequeno.** Quando habilitado, começar com poucos capítulos próximos — referência inicial de 2–3, configurável/adaptável — e ajustar segundo ritmo de leitura, recursos e cache. Não iniciar lote grande sem autorização. Leitura ativa tem prioridade.

178. **Limites de CPU/GPU/RAM/disco e concorrência.** Processamento em background respeita limites conservadores, reduz ritmo durante leitura e usa cancelamento cooperativo. Não congelar leitor nem disputar armazenamento com Biblioteca.

179. **Workers ociosos sem polling agressivo.** Sem jobs, workers dormem e aguardam eventos. Não consultar fila em loop, verificar downloads a intervalos curtos ou manter varredura remota sem necessidade. O usuário relatou lembrar de polling excessivo no Moku antigo; a arquitetura nova não pode repetir esse padrão.

180. **Notificações de preparação.** Ao terminar ou quando uma tarefa precisar de atenção, mostrar notificação local com obra/capítulo e ação para abrir o resultado. Não notificar verificações vazias ou repetitivas.

181. **Downloads offline convencionais fora do fluxo principal.** Não iniciar download tradicional para leitura offline por padrão. Qualquer compatibilidade legada deve ficar separada e ser acionada explicitamente, após definição do escopo. Não apagar dados baixados existentes automaticamente.

182. **Integração local com Upscayl CLI/engine.** Usar o mecanismo instalado no Windows sem automatizar cliques na GUI. Detectar executável, modelos e suporte Vulkan; se a detecção falhar, permitir caminho manual. Não presumir a pasta de instalação.

183. **Modelo de upscale Anime.** Priorizar modelo voltado a Anime para páginas de manga. Mostrar modelo/variante realmente detectado; não escolher silenciosamente modelo fotográfico/genérico nem afirmar suporte a fatores não documentados.

184. **Laboratório de teste de upscale por obra.** Escolher uma página específica ou página aleatória da própria obra para gerar amostra. Avaliar qualidade antes de enfileirar um capítulo inteiro.

185. **Comparação 1x/2x/3x/4x quando suportada.** Comparar original com fatores realmente disponíveis. Se 2x/3x for obtido por upscale maior seguido de redução, explicar; não rotular como fator nativo sem prova.

186. **Comparação lado a lado e slider.** Ver original e derivado na mesma página, com zoom, pan, escala e enquadramento sincronizados para comparar linhas, retículas, letras e detalhes.

187. **Perfil de upscale por obra.** Guardar modelo, versão da engine, fator e parâmetros por título. Permitir reabrir laboratório, repetir teste, alterar perfil ou optar por não aplicar upscale. Obras diferentes podem ter perfis diferentes.

188. **Preservação do original e master upscaled.** Nunca sobrescrever o original. Manter master upscaled integral e derivados em local separado.

189. **Cache de upscale por hash e parâmetros.** Indexar pelo hash da imagem de origem, engine/modelo/versão/fator/parâmetros. Mudança de Source, original ou perfil gera chave nova. Limpar um derivado não apaga original/progresso.

190. **Tamanho visual original.** Exibir derivado 2x/4x aproximadamente no mesmo tamanho visual que a página original teria no mesmo viewport. A compensação só ocorre na apresentação; o master continua em alta resolução integral.

191. **Pixels 1:1.** Oferecer modo em que um pixel do derivado corresponde a um pixel da tela, explicando que imagem 2x/4x ficará fisicamente maior. É diferente de Tamanho visual original.

192. **Ajustar à largura.** Oferecer modo separado que usa largura disponível mantendo proporção. Não confundir com Pixels 1:1 ou Tamanho visual original.

193. **Renderização reduzida de alta qualidade.** No modo Tamanho visual original, usar bitmap upscaled completo e reduzir somente na apresentação, em uma etapa de alta qualidade. Não gerar cópia reduzida destrutiva nem redimensionar sucessivamente. Preservar line art, retículas e letras, evitando blur/ringing/serrilhado evitáveis.

194. **Fallback instantâneo para original.** Se o derivado compatível estiver pronto, usar conforme a preferência. Se não estiver, abrir o original imediatamente sem bloquear troca de página ou capítulo.

195. **Pipeline opcional de tradução pré-processada.** Fluxo: obter original; aplicar upscale antes do OCR quando útil; detectar/segmentar texto; executar OCR; traduzir com contexto; inpaintar texto original; compor lettering PT-BR na resolução final; salvar derivado. Nunca fazer OCR/tradução em tempo real no caminho crítico de virar página.

196. **Detecção e segmentação de balões/texto.** Identificar regiões de texto e associá-las às áreas corretas da página. Comparar original e upscale quando isso ajudar o OCR. Identificar incerteza em vez de fingir precisão.

197. **Tradução contextual e glossário.** Considerar continuidade entre balões, páginas e capítulos quando houver contexto; manter nomes e termos consistentes; permitir glossário. Evitar traduzir cada balão isoladamente quando o contexto estiver disponível.

198. **Inpainting do texto original.** Remover texto-fonte e reconstruir o fundo antes de inserir tradução, preservando arte/traços. Original permanece disponível para comparação e fallback.

199. **Lettering em português brasileiro.** Inserir tradução com fonte, tamanho, quebra e posicionamento adequados à região original. Lettering deve ser aplicado na resolução final; não fazer upscale depois de inserir texto traduzido.

200. **Revisão e repetição de etapas da tradução.** Comparar original, upscale e traduzido; identificar falhas de OCR/tradução/inpainting; repetir somente a etapa necessária, preservando resultados intermediários válidos.

201. **Original, upscale, tradução e combinação separados.** Manter versões original, somente upscale, traduzida e combinação como derivados independentes e comparáveis. Excluir um derivado nunca afeta outro nem o original.

202. **Discord Rich Presence.** Exibir Browsing ao explorar e Reading ao ler. Na leitura, mostrar título, capítulo, capa/arte e tempo decorrido quando suportados. Atualizar ao entrar/trocar/fechar capítulo; voltar a Browsing ou limpar ao fechar, conforme configuração. Permitir desligar e reconectar quando Discord abrir antes/depois do Moku. Nunca enviar credenciais de Sources.

203. **Diagnóstico geral do aplicativo.** Painel para investigar inicialização, GraphQL, SQLite, Tsunagu, sandbox, extensões, Sources, ficha, capítulos, páginas, leitor, cache, scroll e operações em background. Mostrar etapa/categoria da falha sem expor conteúdo privado.

204. **Relatórios/logs sanitizados.** Exportar informações úteis sem senhas, tokens, cookies, URLs com credenciais, termos privados, títulos sensíveis ou caminhos pessoais. Registrar operações/etapas/durações quando seguro, não payloads ou credenciais.

205. **Painel de medições de desempenho.** Mostrar contagem, falhas, média/máximo e spans por operação para Search, Popular, Source, ficha, inventário, imagens, leitor, Biblioteca, cache, extensões e startup. Diferenciar primeira resposta, primeiro resultado útil, primeira capa e conclusão. Permitir atualizar/copiar/limpar medições locais; não alegar ganho sem comparação equivalente.

206. **Diagnóstico de recursos.** Medir CPU, RAM, disco, rede e cache para localizar gargalos e competição entre tarefas. Diferenciar cache frio/quente e primeira inicialização de uso comum. Não tratar correlação temporal como causa comprovada.

207. **Gerenciador de armazenamento.** Separar uso por originais, material temporário de preparação, cache, thumbnails, derivados de upscale/tradução e downloads offline legados se existirem. Indicar o que é recalculável.

208. **Limpeza seletiva e segura.** Permitir limpar caches/derivados escolhidos, mostrar espaço a liberar e pedir confirmação. Não apagar original, progresso, histórico ou backup por limpeza genérica. Limpar derivado não remove original nem outros derivados.

209. **Verificação de espaço no destino.** Mostrar capacidade livre no volume/caminho ativo e alertar se tarefa não couber. Atualizar dados após mudar pasta e evitar decisões usando capacidade obsoleta.

210. **Manutenção idle e workers em repouso.** Limpeza e manutenção devem esperar períodos sem interação quando apropriado, respeitar limites e não competir com a leitura. Sem trabalho, workers aguardam eventos em vez de polling rápido.

211. **Prévia flutuante de obra.** Manter a pequena apresentação temporária que permite consultar uma obra na tela atual sem abrir a ficha completa e perder contexto. Preservar comportamento existente; não inventar gatilho/campos/ações sem conferir o componente atual.

212. **Melhorias pontuais da prévia.** Permitir melhorar carregamento/indicador de progresso e truncar textos longos para não ultrapassar seus limites. Usar capa atualizada depois de override. Home + Preview deve reutilizar backdrop conforme modo de ambiência.

213. **Menu de contexto por botão direito.** Manter menu de ações de obra/pasta/item separado da engrenagem e da prévia. Antes de mudar ações, inventariar o que existe. Não executar merge, migração ou exclusão silenciosamente.

214. **Diálogos, popovers e seletores.** Modais de pasta, confirmação, filtros e preferências devem posicionar corretamente mesmo com overflow. Clique fora fecha quando apropriado; Escape fecha quando seguro; interação dentro do menu não o fecha; Cancelar não grava mutação.

215. **Feedback e estados de interação.** Botões/seletores/tarefas indicam loading, vazio, sucesso, erro, cancelamento e retry. Não marcar obra como salva nem ação como concluída antes da confirmação real do servidor.

216. **Scrollbars e indicadores de posição.** Mostrar barras/indicadores nas áreas longas — Pesquisa Global, Popular, resultados por Source, Tags, extensões e outras listas pertinentes — para indicar posição e quantidade restante, não apenas permitir rolar.

217. **Acessibilidade e interação consistente.** Manter foco visível, navegação por teclado, labels, controles acessíveis, regiões horizontais utilizáveis e estados claros. Arrastar/soltar/clicar/rolar/cancelar não devem disparar ações acidentais.

## Decisões que não entram como funcionalidades obrigatórias

- **AniList e MyAnimeList:** não desenvolver novas conexões, contas, tracking, sincronização de status/score ou estatísticas externas. Não remover, desativar ou modificar os enriquecimentos e integrações que já vêm no upstream (incluindo metadados de descrição, gêneros, tags e relações/alternativas). As estatísticas internas da Home continuam baseadas no histórico do Moku.
- **Sync entre instalações:** significa duas instalações do Moku trocarem alterações ao longo do tempo, por exemplo progresso, capítulo/página e bookmarks. É diferente de backup (cópia exportada/restaurável) e de atualizar capítulos de uma Source. A finalidade e os dados ainda não foram aprovados; não incluir Sync como requisito obrigatório.
- **Downloads offline convencionais:** não são o uso principal da área. A finalidade prioritária é Preparação para upscale e tradução. Preservar dados legados existentes, mas não iniciar nem monitorar downloads offline sem ação/regra explícita.
- **Filtros de imagem do leitor e anotações Markdown privadas por obra:** não adicionar essas propostas sem nova aprovação.
- **Operações automáticas destrutivas:** não mesclar, remover, substituir, migrar, desinstalar ou limpar dados/conteúdo automaticamente.

## Como esta lista será usada no planejamento

Depois do parecer do usuário, cada item deve receber uma decisão (manter/alterar/remover), dependências, comportamento verificável, critérios de aceite, testes, impacto em dados/migrations, riscos de desempenho e ordem planejada. A ordem só deve ser definida após a revisão do escopo. Não classificar esta lista como funcionalidades perdidas ou futuras.


## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.
