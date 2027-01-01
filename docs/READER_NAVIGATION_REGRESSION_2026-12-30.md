# Regressão de navegação do leitor — Long Strip e início de capítulo (30/12/2026)

## Estado

Este documento registra dois requisitos independentes. Nenhum deles foi corrigido nesta etapa; trata-se de documentação baseada no relato manual do usuário e na telemetria disponível.

- **Requisito de navegação entre capítulos:** quando a leitura muda para outro capítulo, a nova leitura começa na página 1, seja ao avançar, voltar, selecionar outro capítulo ou avançar automaticamente no modo contínuo.
- **Bug de retorno/repetição no Long Strip:** confirmado manualmente pelo usuário. Ao chegar perto do fim de um capítulo e a leitura contínua avançar/carregar o capítulo seguinte, o leitor volta a apresentar páginas anteriores em vez de continuar em sequência.

## 1. Requisito: cada troca de capítulo começa na página 1

Exemplo: o leitor está na página 20 de um capítulo com aproximadamente 40 páginas. Ao avançar para o capítulo seguinte, deve abrir na página 1 desse novo capítulo; não deve reutilizar o índice 20, tentar encontrar a página 20 equivalente ou restaurar a âncora do capítulo anterior. A mesma regra vale ao navegar para o capítulo anterior.

Aplicar a regra às transições:
- capítulo seguinte;
- capítulo anterior;
- seleção explícita de outro capítulo;
- avanço automático do Long Strip/infinite scroll.

**Não confundir com retomada:** reabrir o mesmo capítulo para continuar a leitura deve preservar o progresso salvo desse capítulo. O reset para a página 1 é uma regra de troca de capítulo, não uma ordem para apagar histórico/progresso persistido.

## 2. Bug confirmado: leitor volta/reapresenta páginas anteriores

O usuário inicialmente acreditou que o problema anterior de retorno de páginas havia desaparecido durante a leitura comum, mas reproduziu novamente. O relato mais claro foi perto do fim de um capítulo, quando o leitor contínuo avançou/carregou o capítulo seguinte; a partir dessa transição, o conteúdo voltou a páginas anteriores/repetiu o trecho em vez de manter a sequência descendente.

O sintoma deve ser tratado como regressão real do leitor, não como preferência. O usuário pediu que seja corrigido com prioridade.

Ainda não está estabelecido se o gatilho é exclusivamente a transição automática, se também ocorre ao navegar manualmente ou se depende de determinada obra/fonte. A reprodução manual descrita está associada à proximidade do fim do capítulo e à passagem automática para o seguinte.

## 3. Hipóteses de investigação — não são causas confirmadas

Inspecionar o ciclo completo do Long Strip, em particular:
- preservação/restauração de scroll anchor entre capítulos;
- reaproveitamento de índice de página global quando deveria ser local ao capítulo;
- virtualização e estabilidade das keys dos itens (chapterId + pageIndex);
- concatenação/deduplicação das páginas do capítulo atual e do seguinte;
- ordenação de respostas assíncronas e descarte de resultados atrasados do capítulo anterior;
- callbacks de progresso de leitura atrasados que possam restaurar estado antigo;
- gatilhos repetidos de carregamento automático perto do fim do capítulo.

Não assumir que qualquer hipótese acima é a causa antes de reproduzir e rastrear a transição.

## 4. Contrato de implementação e não regressão

1. Ao entrar em outro capítulo, inicializar a posição visual na página 1 daquele capítulo. Nunca transportar a posição numérica nem a âncora do capítulo anterior.
2. Dentro do mesmo capítulo, preservar o comportamento normal de navegação e progresso.
3. A retomada de um capítulo reaberto deve continuar respeitando o progresso salvo.
4. No Long Strip, manter a ordem de páginas monotônica: páginas do capítulo atual, depois página 1 do próximo capítulo, depois as páginas seguintes. Não reinserir páginas já exibidas nem voltar para um capítulo anterior por causa de resposta assíncrona atrasada.
5. Uma mudança de capítulo invalida callbacks/carregamentos da geração anterior quando eles não pertencem mais ao capítulo ativo.
6. Atualizações de progresso de um capítulo antigo não podem sobrescrever o estado visual/progresso do capítulo atual.
7. Não alterar genericamente descoberta de extensões, idioma/source variants, busca, cadastro, ficha da obra ou listagem de capítulos para corrigir esse problema.

## 5. Matriz mínima de testes

- Abrir capítulo A, ir até a página 20 e avançar manualmente: capítulo B deve começar na página 1.
- A partir do capítulo B, voltar manualmente ao capítulo A: deve começar na página 1, conforme a preferência explícita do usuário.
- Abrir capítulo e avançar por Long Strip até o fim: capítulo seguinte deve começar na página 1.
- Repetir o avanço automático próximo ao limite entre capítulos e verificar que a sequência não retrocede nem repete páginas antigas.
- Simular resposta tardia de carregamento/progresso do capítulo A depois de o capítulo B estar ativo; a resposta antiga não deve alterar a posição do leitor B.
- Fechar e reabrir o mesmo capítulo com progresso salvo: a retomada deve continuar funcionando, sem reset indevido.
- Repetir em mais de uma fonte/obra, sem assumir que o bug pertence à extensão.

## 6. Telemetria necessária

A sessão fornecida não registrou a timeline visual do leitor. A próxima instrumentação deve registrar, com timestamps e um readerSessionId/navigationId correlacionável:
- chapterId anterior e novo;
- motivo da transição (next, previous, chapter_picker, auto_append, resume);
- página/índice e anchor antes/depois da transição;
- intervalo local de páginas por capítulo e tamanho da lista;
- capítulos e páginas inseridos/removidos/deduplicados;
- posição de scroll e anchor restaurados, identificando a origem;
- início/fim/cancelamento de carregamentos e geração ativa;
- callbacks de progresso aplicados ou ignorados por pertencerem a capítulo/generation obsoletos.

Não registrar URLs completas, cookies, tokens, cabeçalhos de autenticação nem conteúdo das páginas.

## 7. Evidência da sessão de 30/12/2026

O JSON schemaVersion 3 gerado às 08:20:52.535 (horário local) contém 5 requisições: 4 UpdateReadingProgress (média 7,225 ms, máximo 8,8 ms) e 1 DownloaderStatus (4,2 ms). failedRequests é zero e readerInteractions está vazio. Isso confirma que houve gravações rápidas de progresso, mas não permite reconstruir a rolagem, a transição automática nem o retorno visual de páginas.

O Backend Log disponível cobre aproximadamente 07:55:31–08:18:25 local. Ele contém medições dos campos de listagem de capítulos (Chapter.pageCount, Chapter.readingProgress etc.), não uma timeline de páginas efetivamente exibidas no leitor. O resumo foi gerado às 08:20:52 local; portanto, não há correlação suficiente entre as ações visuais descritas e os eventos backend.

**Conclusão:** o bug está confirmado pelo relato manual, mas a causa ainda não está localizada. A telemetria atual não deve ser interpretada como prova de que o leitor não retrocedeu.

## 8. Escopo desta atualização

Somente documentação e registro de requisitos. Nenhum código funcional, schema, banco de dados ou progresso de leitura foi alterado nesta etapa.


## Reteste do Setup 0.17.1 e correção experimental do layout anchoring — 31/12/2026

### Nova evidência manual

O usuário testou Moku Test 0.17.1 e confirmou que o Long Strip ainda retrocede/reapresenta páginas; relatou que ocorre com mais frequência que antes. Também confirmou que a barra inferior de progresso/página fica incompleta quando a janela não está maximizada. O teste reprova o aceite funcional do candidato 0.17.1, apesar de CI/build bem-sucedidos. Nenhum JSON/log novo, vídeo ou sequência exata de reprodução foi fornecido nesta mensagem.

### Diff que motivou a correção experimental

No Moku 0.17.1, `LongstripViewer.svelte` deixava os hooks de âncora como funções vazias e mostrava a imagem logo após resolver sua URL, atualizando a proporção real apenas em `onload`. A base anterior do fork executava decode antes de inserir e preservava a posição da página sob a read-line. Um reflow tardio poderia deslocar a página ativa e provocar salto aparente, mas esta hipótese ainda precisa de validação com a sessão real.

### Correção inicial na branch isolada

Moku commit `7932af56fbad07a370e79477aaa4c6a40bc74ce7`:
- pré-decode da imagem e aplicação de sua proporção real antes de substituir o placeholder;
- restauração de âncora pela página selecionada com a mesma regra usada para progresso/capítulo no PageView;
- cancelamento de correções pendentes após scroll/navegação manual, mudança de capítulo e destruição do componente;
- barra inferior do ReaderProgressBar limitada ao contêiner real do leitor, não ao `100vw`.

Esta é uma correção experimental inicial, não uma declaração de que o rollback está resolvido. A ordem aprovada pelo usuário é leitor primeiro, extensões depois.

### Critérios ainda pendentes

Executar no Windows, com mais de quatro capítulos em Long Strip:
1. deixar imagens distantes/adjacentes terminarem de decodificar fora de ordem;
2. avançar automaticamente até o capítulo seguinte, observando que a sequência não volta a páginas anteriores;
3. rolar para trás e para frente, parar e inverter a rolagem durante carregamentos;
4. atravessar trim/remoção de capítulos antigos e conferir a página atual;
5. trocar manualmente de capítulo e confirmar página 1; reabrir o mesmo capítulo e confirmar retomada salva;
6. repetir com mais de uma obra/fonte.
7. redimensionar a janela, maximizar/restaurar, e confirmar barra inferior inteira sem cortes.

CI no SHA `7932af56fbad07a370e79477aaa4c6a40bc74ce7`: Desktop run `52920742286` e Windows Rust run `52920742289` estavam queued no registro inicial. Sem Setup novo e sem aceite manual nesta etapa.


### Resultado dos checks automatizados da correção inicial (31/12/2026)

No commit Moku `7932af56fbad07a370e79477aaa4c6a40bc74ce7`:
- [Desktop Validation run 52920742286](https://github.com/mYagoSec/Moku/actions/runs/52920742286): success; diagnostics e traduções passaram, 618/618 unit tests, production frontend build passou.
- [Windows Rust Validation run 52920742289](https://github.com/mYagoSec/Moku/actions/runs/52920742289): success; 13 testes passaram, 0 falhas.

CI está verde; a regressão continua aberta até a reprodução/validação visual e funcional no Windows. Não foi gerado Setup novo.


### Diferença de ordenação no trim identificada em 31/12/2026

Upstream Moku 0.17.0 `PageView.svelte` executa `stripChunks = stripChunks.slice(drop)` e `strip.notifyScrollCenter(rebasedIndex)` dentro do callback síncrono de `holdInPlace`. No fork, a remoção era síncrona, mas a reindexação de `lastCenterIdx`, `lastTrackedPage/Chapter` e notificação ocorriam em `.then()` depois do `tick()` interno de `holdInPlace`. O fork, portanto, podia reaplicar um centro capturado anteriormente depois que a lista visual já havia mudado.

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51` move o rebase e notificação para o callback síncrono e pré-calcula a página retida na lista antiga. Isso alinha a sequência com upstream sem remover identidade e proteção do fork. É hipótese plausível para a regressão, não causa raiz provada. Testar no Windows auto-append com 4+ capítulos, trim e rolagem manual durante as mudanças; validar progress/save e sequência monotônica.


### Resultado da CI da mudança de trim (31/12/2026)

Moku commit `ccfcffd8e99c02c3f78c305769f20bf19fd1aa51`:
- [Desktop Validation run 52922514808](https://github.com/mYagoSec/Moku/actions/runs/52922514808): success — 618/618 testes; diagnósticos Svelte/TypeScript sem erros (41 warnings); tradução e build de produção passaram.
- [Windows Rust Validation run 52922514773](https://github.com/mYagoSec/Moku/actions/runs/52922514773): success — 13 testes passaram, zero falhas.

A regressão segue aberta até a validação visual/funcional no Windows; sem Setup novo.


### Candidato Setup 0.17.2 para reteste do rollback e do rodapé — 31/12/2026

Candidato gerado com Moku SHA `ec582d6fda1347aca4c7f9a31cb616e6e88227d7` e Tsunagu SHA `296015172b9d55404c51c20244ed03c43e743aa2`: [Windows Test Installer run 52924743080](https://github.com/mYagoSec/Moku/actions/runs/52924743080). Setup `Moku-Test_0.17.2_x64-setup.exe`, 125.088.147 bytes, SHA-256 `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3`.

No SHA Moku exato, Desktop Validation run `52924748717` passou com 622/622 testes, zero erros Svelte/TypeScript, 41 warnings, traduções e build de produção; Windows Rust run `52924748716` passou 13/13. Tsunagu CI `52856369118` passou para a revisão empacotada.

Teste manual ainda precisa confirmar: Long Strip com 4+ capítulos, auto-append, trim, rolagem manual durante carregamento/trim, sequência monotônica sem reapresentar páginas, capítulo diferente na página 1, retomada do mesmo capítulo e barra inferior inteira em janela restaurada/redimensionada e no modo containerizado. Não declarar a regressão corrigida antes dessa validação.
