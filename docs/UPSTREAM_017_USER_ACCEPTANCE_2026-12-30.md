# Avaliação manual do Moku upstream 0.17 — feedback do usuário

**Data:** 30/12/2026  
**Origem:** teste manual feito pelo usuário na versão original/upstream do Moku 0.17, incluindo extensões, pesquisa por fonte, Biblioteca, página da obra, capítulos e Popular Right Now.  
**Finalidade:** separar com precisão o que o usuário aprovou para integração seletiva, o que ainda precisa de ajuste e o que não deve ser copiado.

## 1. Limite desta evidência

Este documento registra o que o usuário observou e aprovou visualmente/funcionalmente no Moku upstream. Não é uma auditoria independente do código upstream, não prova que todo tipo de extensão se comporte da mesma maneira e não significa que esses recursos já existam nos forks.

O usuário pediu integração seletiva: estudar e adaptar os pontos abaixo, não fazer merge completo do upstream nem reproduzir indiscriminadamente toda a interface/arquitetura.

## 2. Funcionalidades que o usuário aprovou

### 2.1 Variantes de idioma e Biblioteca independente por variante

- O usuário confirmou no teste que o Moku upstream distingue variantes de idioma de uma mesma extensão.
- Em uma busca pela própria Source, a seleção/filtro **Language** permite navegar por idioma. O teste exibiu entradas distintas, como XComic ALL e XComic PT-BR.
- O usuário gostou de poder abrir o menu de contexto da extensão/variante com o botão direito e quer esse tipo de ação disponível no nosso aplicativo de forma geral.
- O teste mais importante confirmou que a mesma obra, adicionada por outra variante de idioma da mesma extensão, aparece como outra entrada separada na Biblioteca. O usuário considerou esse comportamento uma solução para o problema anterior de PT-BR e EN compartilharem o estado de salvo.
- Ao abrir uma obra em uma extensão/Source, o upstream pode agrupar os scans/edições que essa mesma Source oferece para cada capítulo lógico e mostrar um indicador/seta com a quantidade de versões; ao expandir, o usuário consegue escolher o scan desejado. Esse agrupamento não inclui outras extensões/Sources.

**Requisito de integração:** preservar a identidade exata da variante do início ao fim — resultado de busca, ficha, adição, registro da Biblioteca, capítulos, versão de capítulo escolhida, leitor, progresso e retomada. Não basta mudar rótulos ou desenhar um indicador de idioma. A semântica de Biblioteca independente por variante precisa ser comprovada com testes.

### 2.2 Modelo de idioma desejado

O relato do usuário estabelece duas camadas diferentes, que não devem ser confundidas:

1. **Preferências globais do Moku:** o usuário escolhe quais idiomas quer usar no aplicativo e em qual ordem (por exemplo, PT-BR primeiro e EN em seguida). Essa ordem deve orientar a apresentação/prioridade das variantes.
2. **Filtro Language da Source:** oferece ALL ou um idioma específico. ALL é a visão agregada de todas as variantes/idiomas disponíveis dentro do escopo habilitado pelas preferências globais; selecionar PT-BR deve mostrar somente PT-BR; selecionar EN deve mostrar somente EN.

Regras explícitas:
- Inglês é um idioma de primeira classe, igual a PT-BR, e deve estar visível/selecionável quando a extensão o disponibilizar.
- **ALL não é sinônimo de EN, não é substituto para EN e não pode ocultar/substituir o idioma inglês.**
- ALL representa a visão agregada de todos os idiomas incluídos no escopo configurado, respeitando a ordem de preferência global.
- Com preferências globais PT-BR e EN, a visão agregada deve disponibilizar ambas as variantes, nessa ordem. Ao filtrar PT-BR ou EN individualmente, somente a variante escolhida deve aparecer.
- Alterar as preferências globais ou a seleção de Language deve atualizar a lista/visão sem deixar estado antigo de idioma.
- Ao abrir uma obra pela visão agregada, as variantes habilitadas devem permanecer disponíveis para escolha e suas versões de capítulo devem continuar identificáveis.
- Não inferir o idioma real apenas do nome ALL ou do nome da extensão. O idioma exibido deve refletir a variante/capítulo efetivamente selecionado.

**Ponto para inspeção de código antes do port:** distinguir o rótulo/filtro agregado ALL de uma variante técnica de Source que eventualmente venha do APK com metadados 'all' ou desconhecidos. Preservar Source IDs reais e não converter uma variante em EN nem o inverso por conveniência.

### 2.3 Capítulos com variantes de scan dentro da própria Source

- O usuário aprovou o agrupamento de variantes do mesmo capítulo lógico, oferecidas pelo próprio site dentro da extensão/Source que já está aberta.
- A linha do capítulo mostra que existem outras versões e a quantidade disponível; uma seta/ação expande as alternativas.
- As alternativas são somente scans/edições da mesma Source selecionada. Não se deve buscar, agregar ou mostrar versões provenientes de outras extensões, repositórios ou Sources associadas à obra.
- A escolha abre exatamente o scan selecionado dentro da mesma Source.
- Cada alternativa deve exibir o idioma efetivo e, quando disponível, o scanlator/grupo/edição. Não repetir o nome da Source, extensão ou repositório em cada alternativa.

### 2.4 Identificação visual de fonte e idioma

O usuário gostou da distinção funcional, mas apontou que a identificação ainda fica incompleta:
- Na página da obra, o nome da extensão aparece sem o idioma junto. Quer que apareça algo inequívoco como “XComic · PT-BR” ou “XComic · EN”.
- Na lista/página de capítulos, quer ver o idioma efetivo do scan e, quando fornecido, o scanlator/grupo/edição; não apenas a data.
- Como a navegação já está dentro da extensão/Source escolhida, não repetir o nome da extensão, Source ou repositório em cada variante.

### 2.5 Extensões instaladas e navegação por Source

- Ao abrir a área de extensões/Sources, o upstream apresenta automaticamente as extensões instaladas que possuem obras, sem exigir que o usuário faça uma configuração manual adicional para descobrir esse conteúdo.
- Clicar em uma extensão permite chegar às obras daquela Source, como o usuário espera que o fluxo funcione.
- O usuário aprovou as ações do menu de contexto acionado com botão direito.

### 2.6 Biblioteca, capas e apresentação

O usuário considerou a Biblioteca um dos ganhos mais claros da versão original:
- Ambiência/apresentação da Biblioteca e descrição melhoradas.
- Capas aparecem rapidamente, em vez de surgirem gradualmente com longos atrasos.
- A Biblioteca fica utilizável e navegável sem precisar esperar cada nova leva de capas durante o scroll.
- O usuário gostou da sensação de conteúdo já preparado e disponível ao descer a Biblioteca.

**Requisito específico adicional:** ao clicar em uma obra, a página de detalhes deve aproveitar a capa que já foi carregada/cacheada na Biblioteca e mostrá-la imediatamente, enquanto os demais metadados/detalhes terminam de carregar. Não deve recomeçar com um espaço vazio ou esperar uma nova busca de capa sem necessidade.

### 2.7 Popular Right Now

O usuário observou uma melhora clara na abertura do Popular Right Now: conteúdo e capas ficam disponíveis muito mais rapidamente, sem a espera gradual que ele encontra no fork atual. É um ponto positivo a estudar e portar seletivamente, sem comprometer cancelamento, limites de concorrência ou responsividade da interface.

### 2.8 Progresso de leitura

O usuário aprovou:
- Um indicador de progresso da obra na página de detalhes.
- Um indicador de progresso do capítulo individual.

A implementação deve manter as métricas associadas à identidade correta da variante, sem misturar progresso PT-BR e EN quando forem entradas de Biblioteca independentes.

## 3. Pontos que o usuário não aprovou ou que continuam incertos

### 3.1 Pesquisa Global

O usuário considera a Pesquisa Global do upstream ainda ruim em qualidade e também lenta em comparação com a expectativa dele. Não tratar a Pesquisa Global como melhoria aprovada nem portar alterações dessa área só porque vieram no release.

### 3.2 Localização do inglês e semântica de ALL

Durante o teste, o usuário teve dificuldade para localizar a opção EN em algumas extensões e precisou experimentar ALL e outras variantes para entender o que estava acontecendo. Embora tenha confirmado que o conteúdo em inglês pode ser obtido, a descoberta/configuração do inglês não ficou clara.

A implementação futura deve tornar EN explícito e acessível, sem exigir que o usuário adivinhe se o inglês está escondido em ALL.

### 3.3 Leitor e seleção de página

O usuário comentou que há comportamento de seleção/abertura de página que ainda merece atenção no upstream. A descrição falada não é suficiente para afirmar exatamente qual caminho foi testado ou se a regressão corresponde à mesma do fork. Não declarar a navegação de página resolvida e não transplantar o leitor inteiro sem teste comparativo.

O problema independente de Long Strip do nosso fork — retorno/repetição de páginas perto da transição de capítulo — continua um gate separado. A impressão inicial de que o upstream não apresentava o mesmo comportamento foi seguida de uma observação que deixou essa conclusão incerta. Exigir teste manual direcionado.

### 3.4 Demais áreas

O usuário afirmou que, fora os ganhos específicos descritos, várias partes ainda parecem iguais ou não trouxeram melhoria perceptível. Não inventar ganhos adicionais nem justificar integração ampla.

## 4. Direção de integração aprovada pelo feedback

Estudar e portar seletivamente, na ordem apropriada e com adaptação à arquitetura do fork:

1. Semântica de identidade e estado de Biblioteca independente por variante de idioma, pois o usuário confirmou que o upstream separa a mesma obra por idioma na Biblioteca.
2. Preferências globais ordenadas de idioma e filtro Language por Source, com EN explícito e ALL realmente agregado.
3. Agrupamento/expansão dos scans alternativos do mesmo capítulo dentro da mesma extensão/Source, com idioma e scanlator/edição visíveis, agrupados por idioma, sem agregar outras Sources.
4. Descoberta/navegação automática das extensões instaladas que possuem obras e menu de contexto por botão direito.
5. Melhorias da Biblioteca: capas prontas para scroll, cache/dimensionamento e ambiência/descrição já apreciadas.
6. Reuso imediato da capa cacheada na abertura da página de detalhes.
7. Melhoria de carregamento do Popular Right Now.
8. Indicadores de progresso por obra e por capítulo, respeitando a variante.

Não portar por associação automática ao release:
- Pesquisa Global;
- leitor completo ou navegação de páginas sem comparação e testes direcionados;
- qualquer redesign ou função que o usuário não tenha elogiado;
- mudanças de identidade, banco ou Sync sem plano de compatibilidade, migração e rollback.

## 5. Critérios mínimos de aceitação para a adaptação

### Idiomas e Biblioteca
- A mesma obra/extensão em PT-BR e EN deve gerar entradas distintas e independentemente salvas na Biblioteca.
- Adicionar/salvar PT-BR não pode fazer a busca/ficha/variante EN aparecer como salva, nem o contrário.
- As entradas devem sobreviver a reinicialização e reabertura.
- Preferências globais aceitam uma lista ordenada de idiomas.
- Language=ALL agrega as variantes permitidas e respeita a ordem global; Language=PT-BR e Language=EN retornam somente a variante escolhida.
- EN não fica escondido sob ALL e ALL não se transforma silenciosamente em EN.
- A página da obra identifica a extensão/Source selecionada no contexto da obra. Cada variante de capítulo mostra idioma efetivo e, quando disponível, scanlator/grupo/edição; não repete Source/extensão/repositório.

### Capítulos
- Variantes de scan do mesmo capítulo lógico, oferecidas pela mesma extensão/Source selecionada, são agrupadas sem perder suas identidades individuais.
- O expansor mostra a quantidade correta e as versões disponíveis; na visão ALL, variantes do mesmo idioma ficam juntas e não se intercalam com outras línguas.
- Os filtros PT-BR e EN mantêm somente as variantes daquele idioma, sem remover as alternativas de scan existentes dentro dele.
- Abrir uma versão carrega exatamente o scan escolhido dentro da Source atual; não consulta outra extensão/Source.
- Progresso, retomada e status de conclusão permanecem coerentes com a política de identidade escolhida; não misturar variantes por acidente.

### Biblioteca e desempenho
- Scroll com biblioteca pequena e grande não espera que cada nova leva de capas seja baixada para ficar utilizável.
- Capas cacheadas da Biblioteca aparecem imediatamente na página de detalhes; metadados restantes podem carregar em seguida.
- A ambiência/descrição aprovada é preservada sem sobrepor elementos ou introduzir regressão visual.
- Popular Right Now carrega o conteúdo/capas sem a demora gradual observada no fork atual.

### Não regressão
- Pesquisa por Source, ficha, capítulos e leitor que já funcionam permanecem funcionando.
- A Pesquisa Global não muda nesta integração seletiva, salvo solicitação posterior.
- Long Strip e seleção de página permanecem testes próprios; CI verde não fecha aceite visual.

## 6. Estado

- **Aprovado pelo usuário como referência de comportamento:** pontos positivos descritos nas seções 2.1 a 2.8.
- **Requisito explicitado pelo usuário, ainda não implementado no fork:** semântica completa de preferência global, Language=ALL/idioma específico e exposição explícita de EN.
- **Não aprovado:** Pesquisa Global do upstream como solução.
- **Não concluído:** port seletivo, validação no Windows do fork e aceite manual.
- Nenhuma mudança funcional foi autorizada ou executada por este registro.


## 7. Retificação de escopo — Popular Right Now, ambiência e Discord

**Data:** 01/01/2027  
**Origem:** esclarecimento posterior do usuário sobre a diferença entre o upstream e a implementação própria dos forks antigos.

A avaliação positiva registrada na seção 2.7 deve ser interpretada de forma limitada: ela registra que, no teste do upstream 0.17, o carregamento/disponibilidade inicial de conteúdo e capas pareceu melhor do que no fork que estava sendo testado naquele momento. **Isso não significa que o Popular Right Now do upstream seja a melhor implementação funcional, nem que substitua o Popular aprimorado que já existiu nos forks antigos.**

O usuário esclareceu que a implementação própria é muito superior em funcionalidade e controle. Um exemplo concreto é a possibilidade de controlar Sources específicas, ligando ou desligando cada uma individualmente. A versão simples do upstream não oferece a mesma granularidade.

**Interpretação atual e prioritária:**
- Recuperar a implementação própria do Popular Right Now e seus controles no Lote 5.
- Usar o upstream somente como referência técnica para partes de carregamento/velocidade que provarem ser melhores e puderem ser aproveitadas sem perder os controles da solução própria.
- Não marcar Popular como concluído só porque existe uma página com esse nome no 0.17.
- A decisão não autoriza remover opções da implementação própria nem substituí-la pela experiência simplificada do upstream.

O usuário também esclareceu:
- **Pesquisa Global:** a implementação própria anterior é melhor que a Pesquisa Global simples do upstream; recuperar a solução própria no Lote 5.
- **Ambiência da Home:** Hero, descrição e atividade podem ser aproveitados do 0.17, mas a existência de apresentação visual/backdrop não prova que os modos de ambiência aprovados estejam presentes. Comparar antes de classificar como concluído; completar no Lote 7 quando necessário.
- **Discord Rich Presence:** preservar a integração, porém não presumir que esteja funcionando. Validar conexão, estados Browsing/Reading, transições, fechamento e reconexão.

Esta retificação complementa o feedback original sem apagar o registro de que o carregamento do Popular 0.17 teve aspectos positivos. Para o produto final, a profundidade de controle da implementação própria aprovada é o requisito; velocidade nativa pode ser reutilizada apenas se não degradar essa experiência.


## 8. Esclarecimento posterior — preservar integrações existentes de metadados

## Regra especial — preservar integrações e enriquecimento de metadados existentes

O usuário não pediu para remover AniList, MyAnimeList ou provedores de metadados já presentes. A decisão é não desenvolver trabalho novo em cima desses serviços nesta linha do projeto.

- Preservar exatamente as capacidades e o comportamento que já vierem do upstream, inclusive enriquecimento de descrições, gêneros, tags, relações/obras alternativas ou metadados que já usem AniList, MyAnimeList, MangaBaka ou outros provedores existentes.
- Não remover, desativar, bloquear, substituir, refatorar, reconfigurar ou quebrar essas integrações, bibliotecas, dependências, campos, dados ou chamadas existentes.
- Não adicionar novas telas, contas, login, tracking, sincronização de status, scores, estatísticas externas ou novos fluxos de integração com esses serviços.
- Se uma alteração em outra área tocar acidentalmente nesse caminho, preservar o contrato atual e adicionar teste de não regressão. Não transformar essa área em objetivo de lote.
- “Fora do escopo de desenvolvimento” não significa apagar ou desabilitar algo que já funciona no upstream.

Tratar essas integrações como comportamento herdado e congelado para não regressão, salvo pedido explícito posterior do usuário.

## Retificação posterior — filtros de idioma sem preferência global (01/01/2027)

A seção 2.2 registra a proposta inicial de preferência global ordenada. O usuário esclareceu posteriormente que não deseja preferência global nem fallback de idioma para escolher, priorizar ou ocultar Sources. Esta retificação tem precedência sobre a proposta histórica:
- ALL agrega todas as variantes que a Source realmente retorna, inclusive quando duas variantes têm o mesmo nome visível; não deduplicar por nome.
- PT-BR e EN mostram somente o idioma correspondente, após normalização do código (por exemplo, pt_BR e pt-BR são equivalentes).
- O sistema não escolhe PT-BR como prioridade sobre EN nem usa um idioma preferido para substituir outra variante.
- Ao navegar explicitamente para uma Source específica, o filtro pode acompanhar o idioma do destino para não esconder a Source selecionada; isso é navegação contextual, não preferência global.
- Source ID permanece a identidade efetiva da variante, independentemente do rótulo apresentado.