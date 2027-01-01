# Continuidade Moku Tsunagu

**User:** Anonymous  
**Created:** 12/30/2026 1:51:34  
**Updated:** 12/30/2026 8:53:48  
**Exported:** 12/30/2026 18:12:27  
**Link:** [https://chatgpt.com/c/6b348dd5-efd8-83b5-89c7-b468640a7eaa](https://chatgpt.com/c/6b348dd5-efd8-83b5-89c7-b468640a7eaa)  

## Prompt:
30/12/2026, 01:51:35

# CONTINUIDADE — MOKU + TSUNAGU: CORREÇÃO DOS PROBLEMAS DE LEITURA

Você está continuando o desenvolvimento dos meus forks próprios Moku e Tsunagu.

**Objetivo desta etapa: corrigir os bugs existentes e os problemas identificados nas auditorias. Não adicionar funcionalidades novas.**

## 1. Repositórios e regras

- Moku: `mYagoSec/Moku`
- Tsunagu: `mYagoSec/Tsunagu`
- Branches de trabalho: `work/windows-desktop`.
- Nunca modificar `main` ou os repositórios upstream.
- Não mesclar Tsunagu PR #1 sem minha autorização.
- Não modificar dados originais do Suwayomi nem extensões de terceiros.
- Não apagar dados, bancos ou backups do usuário.
- Não solicitar uploads de logs, JSONs ou backups como condição para continuar.

## 2. Leia a documentação antes de trabalhar

Comece por `DOCUMENTATION_INDEX.md`, no repositório Moku. Ele contém o inventário dos documentos dos dois projetos.

Leia os documentos atuais de ambos os repositórios:

**Moku**
- `README.md`
- `CURRENT_HANDOFF.md`
- `PROJECT_CONTEXT.md`
- `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`
- `PROJECT_READINESS_MATRIX.md`
- `MOKU_TEST_DIAGNOSTICS_2026-12-21.md`
- `docs/CONTINUITY_PROMPTS_MOKU_TSUNAGU.md`
- `docs/adr/0001-repository-scoped-extension-identity.md`

**Tsunagu**
- `README.md`
- `CURRENT_HANDOFF.md`
- `PROJECT_CONTEXT.md`
- `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`
- `PROJECT_READINESS_MATRIX.md`
- `docs/adr/0001-repository-scoped-extension-identity.md`

Leia também o documento:

`docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md`

**OBRIGATÓRIO: leia integralmente os três relatórios de auditoria feitos no Cloud/Claude:**

1. `docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md`
2. `docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md`
3. `docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md`

Não leia apenas os resumos. Estude as evidências, os fluxos, os problemas, os testes e a sequência de correções recomendada. Consulte os outros Markdown do índice quando forem relevantes.

As duas cópias de `PROJECT_CONTEXT.md` e `CURRENT_HANDOFF.md` devem continuar byte a byte idênticas quando forem atualizadas.

## 3. Versão de referência

A versão que estou testando e escolhi como referência comportamental é:

**Moku Test #28 — 0.16.0 Windows x64**

- Moku source commit: `cf6d60f6fa3a2587f6b617ecace6433f65138837`
- Tsunagu pin: `2b49df858754d14a38e9929ca5cd04e9eaa09d40`
- Installer workflow run: `50870716123`
- Build SHA: `810df29f0a189afd58abb07eafbc1870f164a641`

As auditorias de 28/12 analisaram snapshots posteriores:

- Moku: `88aca502827c69aa66b9cee63e10be5029d90616`
- Tsunagu: `f802c12980a154e85db7d29f50b3def7905be10f`

Antes de implementar, compare os commits e identifique o que mudou depois do #28. Não faça checkout cego do commit antigo nem descarte correções posteriores sem analisar. Quero preservar o comportamento bom que acabei de testar.

## 4. Resultado do meu teste atual

Depois de reinstalar o Moku Test #28 e importar meu backup:

- Biblioteca está carregando rapidamente.
- Popular Right Now está carregando rapidamente.
- Pesquisa Global está rápida.
- Capas podem demorar um pouco inicialmente enquanto as extensões atualizam, mas depois aparecem.
- A ficha e a lista de capítulos apresentam alguma demora, mas não são o problema principal agora.
- O leitor ainda apresenta saltos inesperados para cima e para baixo durante a leitura.
- Ao selecionar uma página, por exemplo 7 de 10, às vezes ele abre outra página.
- O problema de scroll da Biblioteca ainda existe, mas deixaremos isso para depois.

**Não mexa na Biblioteca, Popular ou Pesquisa Global nesta rodada. Preserve a velocidade que já consegui.**

## 5. Prioridade máxima: corrigir o leitor

Investigue a implementação real do leitor no Moku e a entrega de capítulos/páginas no Tsunagu.

Quero descobrir a causa dos dois problemas:

**Problema A — saltos durante a leitura**

O conteúdo ou a posição de leitura pode saltar para cima ou para baixo inesperadamente. Não sabemos ainda o gatilho exato.

Investigue estado do scroll, âncoras, carregamento tardio, decode de imagens, prefetch, respostas assíncronas, cancelamento de requisições, troca de capítulo e respostas obsoletas.

**Problema B — página selecionada incorretamente**

Selecionar uma página como 7 de 10 pode abrir outra. Confira a relação entre número exibido, índice interno, índice da lista, identificador de página e URL de conteúdo. Teste especificamente a primeira, intermediárias e última páginas.

Não presuma que os dois problemas têm a mesma causa.

Verifique os modos Single, Double e Long Strip. Não inverta arrays, altere offsets ou mude a ordenação de páginas sem provar que isso corresponde ao contrato real da extensão e da API.

Crie testes determinísticos para os casos. Corrija somente causas comprovadas.

## 6. Corrija também os bloqueios P0 das auditorias

Depois de estabilizar a navegação do leitor, trate os problemas de leitura identificados nos relatórios:

- **G1/F1:** atualizar capítulos na ficha não consulta a fonte em determinados caminhos e pode mostrar sucesso falso. O refresh precisa realizar a sincronização remota apropriada e reportar falhas verdadeiras.
- **G2/F4:** retomar um capítulo de uma variante que não é a ativa pode falhar em Home/Recentes. Preservar a identidade exata da fonte, do capítulo e do progresso.
- **G3/F3:** abrir uma obra da Biblioteca pode resolver uma variante preferida do backend, frequentemente EN, em vez da fonte exata associada à obra. Corrigir a resolução da origem.
- **G4:** capítulos já persistidos devem continuar acessíveis na ficha quando a extensão ou variante estiver indisponível. Separar leitura local de operações que realmente exigem a fonte online.

**PT-BR, EN e ALL são identidades/escopos reais. Não introduzir fallback global PT-BR → EN nem trocar a fonte sem autorização.**

## 7. Outros problemas das auditorias

Não os esqueça, mas respeite os gates:

- F2/G6: trigger legado que pode reassociar obras somente por `packageName`, ignorando a identidade do repositório.
- G5: `.tachibk` não preserva atualmente todos os campos de progresso e histórico esperados.
- ADR-0001: identidade composta por repositório, pacote, source ID e runtime ID ainda está parcialmente implementada.
- Moku Sync V2 continua incompleto e desabilitado.

Não faça migrations arriscadas no banco real. Antes de mudanças de schema, exija backup, testes sintéticos, integridade de IDs/FKs, compatibilidade e rollback demonstrável. Não habilite Sync V2 parcialmente.

## 8. Regras de implementação

- Não adicionar funcionalidades novas.
- Não fazer redesign, polimento ou novos painéis.
- Não remover funcionalidades já existentes.
- Não apagar testes para fazer CI passar.
- Não remover cache, lazy loading, proteções contra respostas obsoletas ou controle de concorrência sem evidência de que estão incorretos.
- Não introduzir polling, prefetch excessivo ou tarefas de fundo que prejudiquem a leitura.
- Não fazer otimizações especulativas de performance.
- Não alterar extensões de terceiros: elas já foram testadas no Suwayomi.
- Preservar identidade, idioma, fonte, metadados e progresso das obras.
- Trabalhar em blocos coesos, com testes de regressão.

## 9. Validação e entrega

Depois das correções:

1. Executar testes focados do leitor e das rotas afetadas.
2. Executar as suítes relevantes do Moku e Tsunagu.
3. Validar CI nos SHAs exatos dos dois projetos.
4. Produzir um único Setup integrado para teste quando os gates estiverem aprovados.
5. Registrar o que passou em teste automatizado e o que ainda depende de validação manual no Windows.

Critérios de aceite: selecionar N/T abre N; scroll não salta inesperadamente; carregamentos atrasados não trocam a página ou capítulo ativo; Single, Double e Long Strip permanecem estáveis; voltar e retomar preservam fonte, capítulo e progresso.

## 10. Documentação e continuidade

Após marcos reais:

- Atualizar `CURRENT_HANDOFF.md` nos dois repositórios, mantendo o conteúdo idêntico.
- Manter `PROJECT_CONTEXT.md` byte a byte idêntico nos dois projetos.
- Atualizar `PROJECT_READINESS_MATRIX.md` com estados comprovados.
- Atualizar `USER_FEEDBACK_AND_REMEDIATION_PLAN.md` quando houver mudança no plano.
- Atualizar `DOCUMENTATION_INDEX.md` sempre que criar, mover, renomear ou remover Markdown.
- Registrar SHAs, commits, testes, CI, limitações e próximo passo.

Não me interrompa com atualizações sobre tarefas rotineiras ou pequenos resultados. Trabalhe em blocos substanciais. Comunique bloqueios reais, decisões necessárias e marcos importantes.

**Comece lendo toda a documentação, reconciliando os commits e investigando o leitor. Depois avance com as correções, sem adicionar funcionalidades.**

## Response:
30/12/2026, 01:51:36 · gpt-6-t-mini

Vou começar pela documentação exigida e pela comparação dos SHAs \#28 versus os snapshots auditados. Em seguida vou rastrear o fluxo real de páginas/scroll nos dois repositórios, criar testes determinísticos e só então aplicar correções comprovadas, preservando a base funcional que você testou.

Já confirmei que a branch de trabalho está preservada e identifiquei os HEADs atuais: Moku `0b918d7` e Tsunagu `6db13ad`\. A comparação mostra que \#28 está centenas de commits atrás dos snapshots auditados; portanto não vou retroceder para \#28. Estou separando as mudanças posteriores por área, principalmente as do leitor, antes de tocar no código.

A verificação estática e os testes do CI fecharam outra parte importante: o fluxo do seletor e o caminho de páginas do Tsunagu já têm testes de primeira, intermediária e última página, mas esses testes não reproduzem o layout/scroll real do Windows. Também encontrei uma distinção relevante no modo Double: escolher a página física 7 abre a dupla que contém a 7 — normalmente 6–7 — e a posição principal pode aparecer como 6. Vou registrar esse limite com os SHAs e o Setup integrado, sem inventar uma correção para um salto que ainda não consegui reproduzir.

> **Recuperando documentos**
>
> Estou tentando recuperar os documentos de forma controlada, porque a resposta anterior foi truncada. Vou verificar os tamanhos e títulos primeiro, depois examinar cada arquivo em pequenos trechos para manter o contexto administrável.
>
> **Recuperou documentos**
>
> 
>
> **Avaliando o contexto**
>
> Estou tentando reconstruir o contexto completo, mas os documentos são extensos e parcialmente truncados. Vou priorizar a leitura organizada dos arquivos essenciais e fazer o melhor possível sem presumir detalhes ausentes.
>
> **Avaliou o contexto**
>
> 
>
> **Auditou documentação, commits, arquitetura e prontidão do projeto Windows**
>
> 
>
> **Testando conectividade e acesso Git remoto**
>
>
> **Priorizando documentos**
>
> Estou organizando a leitura dos arquivos essenciais em partes menores, concentrando-me primeiro no contexto atual, nas auditorias e nos requisitos de implementação para evitar conclusões baseadas em trechos truncados.
>
> **Priorizou documentos**
>
> 
>
> **Testou conectividade e acesso remoto ao Git**
>
> 
>
> **Analisando o problema**
>
> Estou examinando possíveis causas de saltos de rolagem, especialmente âncoras desatualizadas, mudanças de layout durante carregamentos e restauração de posição após eventos de imagem.
>
> **Analisou o problema**
>
> 
>
> **Investigando saltos**
>
> Estou isolando uma possível causa: durante a rolagem manual, a correção de âncora fica suspensa, enquanto imagens ainda podem alterar o layout. Também estou verificando se a proporção reservada dos espaços coincide exatamente com a imagem renderizada.
>
> **Investigou saltos**
>
> 
>
> **Auditou documentação, arquitetura, navegação, CI e artefatos do Moku Tsunagu**
>
> 
>
> **Inspecionando conteúdo e manifesto do ZIP**
>
>
> **Inspecionou o conteúdo e o manifesto do ZIP**
>
> 
>
> **Inspecionou código, testes, documentação e logs do GitHub Actions**
>
> 
>
> **Verificando instalador Windows e checksum**
>
>
> **Verificou instalador Windows e checksum**
>
> 
>
> **Conectando eventos de rolagem**
>
> Estou identificando duas fontes plausíveis de instabilidade: a rolagem automática pode retomar durante arrastos longos, e eventos de toque podem competir com a rolagem nativa. Vou priorizar uma correção que mantenha o comportamento manual consistente.
>
> **Verificando a correção**
>
> Estou comparando os caminhos de rolagem manual, automática e por toque. A próxima etapa é validar o comportamento no instalador atual, porque os testes automatizados já cobrem a lógica, mas não reproduzem toda a interação visual.
>
> **Conectou eventos de rolagem e verificou a correção**
>
> 
>
> **Investigou rolagem, ancoragem, navegação e prontidão do leitor de mangá**
>
> 
>
> **Atualizei handoffs, contexto técnico e matriz de prontidão, verificando branches e artefatos**
>
> 
>
> **Verificando artefatos finais e hashes**
>
>
> **Verificou artefatos finais e hashes**
>
> 
>
> Pensou por 12m 42s

A primeira conclusão importante é que **não encontrei uma inversão de páginas no contrato atual entre Moku e Tsunagu**\: o seletor trabalha com páginas começando em 1, o endpoint converte para índice interno com `N - 1`, e a resolução concorrente no sandbox preserva a ordem original da extensão. Já existem testes automatizados para as páginas 1, 7 e 10 nos modos Single, Double e Long Strip.

Também confirmei que as correções de origem exata e sincronização dos itens G1–G4 já estão presentes na branch atual. A migração `0046` remove o trigger legado que reassociava obras apenas pelo nome do pacote, cobrindo o problema G6 com teste sintético. Estou verificando agora se resta alguma falha na camada de interação/estado do leitor — não vou alterar o mapeamento de páginas nem a ordenação sem evidência.

## Marco concluído: auditoria, CI e Setup integrado

(CI e empacotamento aprovados)

O Setup integrado já foi gerado a partir dos SHAs de código exatos das branches de trabalho e teve seu SHA-256 conferido independentemente.

**Moku Test 0.16.0 — Windows x64**

[Baixar Setup (.exe)](sandbox:/mnt/data/Moku-Test_0.16.0_x64-setup.exe)

SHA-256

11911ea191ee8ded81f36ca180402006b40a90a857aeb3816d4f9759dc5a8126

[Arquivo SHA-256](sandbox:/mnt/data/Moku-Test_0.16.0_x64-setup.exe.sha256) · [Manifesto da compilação](sandbox:/mnt/data/Moku-Test-BUILD-MANIFEST.txt)

### O que foi confirmado

- **Páginas\:** Moku e Tsunagu usam numeração iniciada em 1; a conversão para índice interno usa `N - 1`\. A resolução concorrente no sandbox mantém a ordem original da extensão.
- **Seleção\:** os testes existentes cobrem páginas 1, 7 e 10 nos três modos. Não encontrei uma inversão geral que justifique mudar arrays, offsets ou ordenação.
- **Double\:** escolher a página física 7 abre a dupla que contém a página 7 — normalmente 6–7. O indicador pode mostrar 6 porque representa o início da dupla.
- **Long Strip\:** decode antecipado, âncora de scroll, proteção contra respostas obsoletas e histerese já estão implementados. Os testes cobrem geometria, reflow e pequenas oscilações de página.

**O salto visual durante a leitura ainda não está resolvido.** Não consegui reproduzi-lo apenas pela análise do código. Por isso, não fiz uma correção especulativa que pudesse piorar o comportamento funcional que já existe.

### Estado dos problemas das auditorias

| Item | Estado atual |
|--------|--------|
| G1/F1 — refresh remoto e falhas | Implementação e testes presentes; falta validação com fontes reais |
| G2/F4 — retomada de variante não ativa | Identidade exata coberta por testes; falta Home/Recentes no Windows |
| G3/F3 — origem exata da Biblioteca | Resolução e recusa de ambiguidades cobertas por testes |
| G4 — capítulos persistidos offline | Consulta local por MediaSource coberta por testes |
| F2/G6 — trigger por packageName | Migration 0046 e teste sintético presentes |
| G5 — histórico no `.tachibk` | Pendente |
| ADR-0001 — identidade composta | Implementação parcial |
| Sync V2 | Continua desabilitado |

Nenhum banco real foi migrado. Não mexi na Biblioteca, Popular ou Pesquisa Global.

### Validação automatizada

- Moku Desktop: **593 testes aprovados, 0 falhas**\.
- Moku Windows Rust: aprovado.
- Tsunagu PR CI: backend e sandbox aprovados no SHA exato. A PR \#1 continua aberta e não foi mesclada.
- Instalador integrado: compilação e empacotamento aprovados, com os dois SHAs conferidos.

Fontes de compilação: Moku `0b918d71342f5569372ca172387842106f5b6d31`; Tsunagu `6db13ada751152436cd2832763a579683cdc2b2c`\. As atualizações documentais posteriores não alteraram esses fontes.

Também atualizei `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md` e `PROJECT_READINESS_MATRIX.md` nos dois repositórios. As três cópias correspondentes ficaram byte a byte idênticas.

### Próxima validação necessária

Instale esse Setup e teste\:

1. Em Single e Long Strip, selecionar as páginas 1, 7 e 10 de um capítulo com 10 páginas.
2. Em Double, selecionar 7 e confirmar que a dupla exibida contém essa página.
3. Em Long Strip, rolar devagar e rapidamente, inclusive perto da troca de capítulo, observando saltos de posição durante o carregamento das imagens.
4. Retomar uma leitura em Home/Recentes e conferir se a fonte, o capítulo e o progresso permanecem corretos.

**Não precisa enviar banco, backup ou logs.** O resultado desses testes no Windows é o que falta para distinguir uma falha real de interação/layout de um problema já coberto pelos testes unitários.

- `Moku-Test_0.16.0_x64-setup.exe`
- `Moku-Test_0.16.0_x64-setup.exe.sha256`
- `Moku-Test-BUILD-MANIFEST.txt`

## Prompt:
30/12/2026, 06:12:58

Cara, eu não sei o que você tentou fazer aqui, pra ser sincero. Quais eram os problemas que você acha que estavam acontecendo? Você viu as coisas que, assim, eu vou até pegar aqui pra você, calma aí
Essas são as últimas duas análises que eu dei. Não nesse setup, mas no último setup sem ser esse, em outro chat. E olha aqui o que eu mandei:

Cara, eu vou te falar, a gente resolveu, tá? A gente realmente resolveu o problema com as extensões, eu acho. Eu queria muito conseguir exportar do Suwayomi junto com as extensões também, porque botar extensão é um saco, mano. Ou então a gente fazer uma exportação só das extensões aqui do Moku, porque as extensões já estão instaladas. Eu vi, eu testei pela source, tá dando certo, tá? Tá me retornando em português. Mas lá na biblioteca, tá errado na biblioteca. Loucura, né? Ou seja, provavelmente foi erro de importação mesmo, tá? Porque pensa assim, a gente fez uma exportação das obras na época que tava ruim as extensões. Então uma importação vem cagada se parar pra pensar, né? Então se a gente fosse colocar pra realmente usar o negócio tipo, se a gente importa o bagulho de um negócio ruim, vai vir ruim, né? Então caralho, mano, isso é loucura. A gente conseguiu resolver, tá? Eu tô testando aqui, tá perfeito, mano. Tá vindo, tá perfeito, tá vindo aqui. Tá tudo, mano. Tá carregando tudo. A única coisa que acontece, que é um problema, que eu não sei se acontece com todos. Eu vou abrir uma servidor no Suwayomi pra testar. O problema é, algumas obras, poucas, duas que eu abri até agora deu isso. Apareceu, this chapter has no page right now. This source might be down or the over the chapter may have been removed. Isso indo pela própria source, tá? Mas eu não sei se realmente é um problema talvez nosso de enxergar as extensões, né? Ou se é realmente o problema da obra. Pode ser da obra, pode ser da extensão em si também, né? Não nosso, mas da extensão realmente, a source, né? Então o que eu vou fazer? Eu vou abrir o Suwayomi real e vou testar. Mas de início, parabéns, a gente conseguiu resolver, mano. O problema tava em outro lugar, tava na importação, cara. Ou melhor, na exportação, não sei, um dos dois, eu não sei qual que tava dando problema. Mas assim, tá tudo bonitinho no Suwayomi. Será que a gente conseguiria modificar talvez o Suwayomi pra ele já vir as obras junto com as extensões? Ou a gente fazer uma exportação apenas das extensões instaladas do Moku? E que eu pego e exporto só as extensões, o repositório das extensões instaladas e tudo mais. E as obras eu pego do Suwayomi. Que tal? Talvez assim seja mais limpo? Aí eu reseto todo meu Moku e a gente faz essas coisas. E depois se tiver tudo de boa, a gente aplica depois as funcionalidades que a gente deixou pra trás, porque tava testando numa build mais limpa. E pra mim tá bom aqui, tá. O único problema assim, fora esse aqui que eu tô vendo agora da source may be down, que eu não sei se é realmente um problema nosso ou do coisa, é que as capas não estão mais carregadas como estavam antes. Elas estão demorando um pouquinho pra carregar, mas isso não tem problema. Demora pra carregar não tem problema. O problema pra mim é que ainda tá meio, quando você mexe ainda, quando ele carrega muita coisa, depois você vai mexendo o scroll, ele dá umas travadinhas, entendeu? Eu queria que ele fosse fluidão. E tipo assim, isso aqui é besteira ainda. Assim, isso aqui é, se tiver bom assim, quer dizer, não tá bom assim, né? Mas eu gostaria que ele fosse consertado isso aqui, né? Não sei se deu pra entender o que eu quis dizer. Mas basicamente é isso. De resto, são problemas ou coisas que não tem mais aqui porque a gente já resolveu, que falta aplicar depois nas funcionalidades lá pra frente, entendeu? Mas por enquanto, mano, tá muito bom, tá? Eu vou te dar aqui meus parabéns, tá? E realmente, ó, eu tô buscando aqui, ó. Deu de novo o source may be down. Eu vou testar no Suwayomi normal pra ver o que acontece. Eu vou te dar meu parecer Abri meu Subayomi testei na mesma source e com o mesmo mangá que tava dando problema lá do chapter e tem sim, tá. No Subyomi tá funcionando sim. SuaYomi tá funcionando sim. Outra coisa, além disso, eu percebi aqui um problema na leitura quando eu estava lendo a obra que você tá lendo normal, aí parece que quando ele passa a página ele volta pra página pro início da página, aí ele vai de novo, aí só assim ele vai. Tipo assim, vamos dizer que você tá na imagem 15 de 30. Aí você cai pra 16. Aí você vai pra 15, 16. Aí quando você descer 16 vai pra 15. Aí depois você vai pra 16 de novo, aí você vai pra 17. Aí quando você desce a 17, vai pra 16. Aí depois vai pra 17. Aí depois vai pra 18, entendeu? Ele volta, vai, volta e depois ele consegue ver. Tá dando uns problemas assim. Não é sempre que tá dando isso, mas a frequência é muito alta. Aí uns 90% tá dando isso. Uns 90, 80% tá dando isso. Outra coisa, é muito, muito bom que a gente fez com o Moku agora. Tá muito bom. Só tem que resolver essa questãozinha aí que eu tô falando agora que é do leitor agora, né? Não sei, acho que você acabou mexendo sei lá. E também a questão do e também a questão do This chapter has no page. Eu não sei se isso dá sempre. Eu não sei se isso dá sempre ou se é apenas com uma obra aqui, ó. Eu tentei fazer isso com uma obra aqui que eu tô vendo aqui, que na minha biblioteca ela tá salva. Ela tá salva como Mangá Bob TBR. Mas lembra que provavelmente tá errado as coisas da salvas, né? Como aquelas outras coisas que a gente importou estão salvas, né? Então, aqui aparece como PT-BR. Então ele tá talvez se negando a ler quando eu vou na própria source por causa que ele tá vendo que eu tenho ele aqui, entende? Não sei se tá entendendo o que eu quero dizer
Não, que o Moco ainda tá fazendo alguma coisa errada. Isso aí, claro. Mas estamos luz na frente, vamos luz. Estamos anos luz na frente, tá muito bom agora. Um ou outro pode não funcionar? Sim. Mas a maioria tá funcionando, tá ligado? Tipo assim, antes nenhum funcionava. Nenhum, nenhum, nenhum. Na biblioteca ainda nenhum. Mas isso eu não vou culpar. Isso eu vou culpar unicamente a extensão. Extensão não, perdão. Vou culpar a build antiga que foi feita a importação. A exportação no caso, né. Pra gente pegar e fazer uma importação, o que a gente faz? Não sei se você chegou a falar, deixa eu ver. Não precisa modificar o somente para modificar o que você propondo. Uma coisa possível da coisa. Então se a gente fazer só uma coisa que ele pegue apenas as extensões do repositório, fica bom, tá ligado? Não pega mangá, não pega nada. Isso é legal. Será que assim, até resolveria o problema com a biblioteca dela ficar meio que ficando às vezes quando chega no fim? Eu não sei, são testes e testes, né? Mas eu concordo com a tua sequência. Concordo plenamente com a tua sequência. Eu demorei pra ler a tua sequência. Mas é isso aí mesmo, vamos lá, é isso aí. Perfeito, mano, perfeito. Tá fazendo um trabalho maravilhoso, mano. Parabéns. Continue trabalhando então, velho

Você viu que, tipo assim, nosso tava plugamos aqui era o outros. Nossos problemas eram outros, a gente tinha que investigar outras coisas. Eu não sei se você fez esse setup com base nesse review e com base no que a IA do outro chat, no caso a IA não, é você mesmo IA, no caso o outro chat, se ele documentou isso tudo e registrou tudo. Porque eu não sei o que você tentou fazer. O que você tentou fazer? Me fala. Você pegou com base nessa build que eu inclusive comentei, que tá até nessa review que eu fiz aí e tal? Porque assim, as coisas aqui, as coisas aqui, os meus problemas aqui são outros, tá? Você quer saber o meu review dessa build que você me mandou? Sinceramente, eu acho que tá a mesma coisa do que a build que eu testei, dessa que eu comentei aí, a build, esse reviewzão que eu mandei aí pra você. Eu acho que tá a mesma coisa dessa build. Eu não senti nenhuma mudança, nada. Porque os problemas que tinha ainda não tem, ainda tem, tá ligado? E eu não vejo, tipo assim, a gente conseguiu um avanço, entendeu? Eu não vejo problema. O meu problema aqui é que é o meu medo de você mexer e fazer besteira por causa que o que o outro chat conseguiu fazer, ele arrumou esses problemas aí que eu comentei acima e surgiu esses probleminhas aí que a gente tem que resolver também com base nesse meu review que eu fiz. Não apenas isso, como também isso tem que estar documentado. Isso tem que estar documentado, isso tem que estar correto. O que quer dizer correto? Tipo assim, a instrução que você tem que ter é sempre documentar, sempre, sempre, sempre. Tem que pegar a documentação, tem que pegar o código e entender onde realmente parou e assim e depois só assim continuar. E se você sentir que não, não sentir firmeza naquilo, você pode me perguntar, tipo, ah, me manda um review antigo que você mandou, ou então sei lá, como que estavam as coisas, entende? Porque eu acho que assim, eu não tô dizendo que você mexeu em uma coisa errada. Mas o meu medo é que isso aconteça. Eu não sei o que você fez aqui, porque pra mim tá a mesma coisa, tá? Tá a mesma coisa. Inclusive ainda tá, ainda tá dando problema lá nos capítulos que às vezes quando você tenta abrir algum ele aparece  que has no chapter, não sei o quê. Então o problema de você tá descendo o capítulo e ele subir lá pra cima, ele volta os capítulos, entendeu? E tá voltando até mais, inclusive. Ele tá voltando mais capítulos até. Tá dando uma volta considerável de capítulos. Eu não sei por que tá acontecendo isso de voltar os capítulos, capítulo não, perdão, tá voltando as páginas. As páginas aí tá voltando, ó lá, tá acontecendo isso. Eu tô testando aqui agora e tá fazendo isso agora. Não são todas as vezes, não são todas as páginas, mas ele faz, ó, acabou de fazer aqui bastante. Ele voltou algumas páginas aqui agora que eu lendo aqui. Então assim, isso aí a gente tem que consertar, entendeu? E outra coisa, o que que eu tenho que, eu vou te mandar o JSON aí, tá? Eu vou te mandar o JSON, vou te mandar o backend log. Aí você vê aí o que que você faz

{
  "schemaVersion": 3,
  "generatedAt": "2026-12-30T09:12:52.629Z",
  "totalRequests": 582,
  "failedRequests": 16,
  "operations": [
    {
      "operation": "PopularManga",
      "count": 152,
      "failures": 16,
      "averageDurationMs": 1002.3335526317211,
      "maxDurationMs": 5172.699999999255,
      "lastDurationMs": 956.1000000014901
    },
    {
      "operation": "LibraryUpdateStatus",
      "count": 130,
      "failures": 0,
      "averageDurationMs": 72.33692307675688,
      "maxDurationMs": 7571,
      "lastDurationMs": 6.5
    },
    {
      "operation": "DownloaderStatus",
      "count": 34,
      "failures": 0,
      "averageDurationMs": 283.4352941175594,
      "maxDurationMs": 9456.800000000745,
      "lastDurationMs": 4.399999998509884
    },
    {
      "operation": "MediaAutomation",
      "count": 30,
      "failures": 0,
      "averageDurationMs": 621.4499999996275,
      "maxDurationMs": 10327.10000000149,
      "lastDurationMs": 61.80000000074506
    },
    {
      "operation": "ReadingStats",
      "count": 25,
      "failures": 0,
      "averageDurationMs": 148.69599999979138,
      "maxDurationMs": 1763.5,
      "lastDurationMs": 52.600000001490116
    },
    {
      "operation": "ResolveMediaEntry",
      "count": 24,
      "failures": 0,
      "averageDurationMs": 1442.9249999998137,
      "maxDurationMs": 4259.300000000745,
      "lastDurationMs": 3052.39999999851
    },
    {
      "operation": "Chapter",
      "count": 24,
      "failures": 0,
      "averageDurationMs": 900.9083333335196,
      "maxDurationMs": 10462.400000002235,
      "lastDurationMs": 204.80000000074506
    },
    {
      "operation": "Chapters",
      "count": 24,
      "failures": 0,
      "averageDurationMs": 63.162499999937914,
      "maxDurationMs": 313.19999999925494,
      "lastDurationMs": 55.19999999925494
    },
    {
      "operation": "ResumePoint",
      "count": 23,
      "failures": 0,
      "averageDurationMs": 42.75652173890368,
      "maxDurationMs": 163.69999999925494,
      "lastDurationMs": 11.600000001490116
    },
    {
      "operation": "RecordReadingSession",
      "count": 19,
      "failures": 0,
      "averageDurationMs": 1088.7052631576203,
      "maxDurationMs": 10431.29999999702,
      "lastDurationMs": 127.29999999701977
    },
    {
      "operation": "UpdateReadingProgress",
      "count": 18,
      "failures": 0,
      "averageDurationMs": 2095.0999999996275,
      "maxDurationMs": 13385,
      "lastDurationMs": 126.80000000074506
    },
    {
      "operation": "Media",
      "count": 16,
      "failures": 0,
      "averageDurationMs": 205.76249999995343,
      "maxDurationMs": 495.6000000014901,
      "lastDurationMs": 172.5
    },
    {
      "operation": "MediaSources",
      "count": 14,
      "failures": 0,
      "averageDurationMs": 209.10714285714286,
      "maxDurationMs": 424.69999999925494,
      "lastDurationMs": 424.69999999925494
    },
    {
      "operation": "Library",
      "count": 7,
      "failures": 0,
      "averageDurationMs": 11934.814285715243,
      "maxDurationMs": 16761.5,
      "lastDurationMs": 12661.5
    },
    {
      "operation": "ReadingSessions",
      "count": 7,
      "failures": 0,
      "averageDurationMs": 428.45714285703644,
      "maxDurationMs": 1777.199999999255,
      "lastDurationMs": 121.60000000149012
    },
    {
      "operation": "InstalledExtensions",
      "count": 7,
      "failures": 0,
      "averageDurationMs": 153.11428571439214,
      "maxDurationMs": 459.6000000014901,
      "lastDurationMs": 459.6000000014901
    },
    {
      "operation": "OrphanedDownloads",
      "count": 7,
      "failures": 0,
      "averageDurationMs": 30.885714286140033,
      "maxDurationMs": 46.400000002235174,
      "lastDurationMs": 43.80000000074506
    },
    {
      "operation": "Folders",
      "count": 7,
      "failures": 0,
      "averageDurationMs": 17.342857143176452,
      "maxDurationMs": 33.5,
      "lastDurationMs": 28.400000002235174
    },
    {
      "operation": "FilterOptions",
      "count": 3,
      "failures": 0,
      "averageDurationMs": 56.93333333233992,
      "maxDurationMs": 93.79999999701977,
      "lastDurationMs": 93.79999999701977
    },
    {
      "operation": "MarkChapterRead",
      "count": 3,
      "failures": 0,
      "averageDurationMs": 6.866666667163372,
      "maxDurationMs": 9.600000001490116,
      "lastDurationMs": 5
    },
    {
      "operation": "Search",
      "count": 2,
      "failures": 0,
      "averageDurationMs": 445.94999999925494,
      "maxDurationMs": 679.8000000007451,
      "lastDurationMs": 679.8000000007451
    },
    {
      "operation": "MediaAutomationOverrides",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 218.5,
      "maxDurationMs": 218.5,
      "lastDurationMs": 218.5
    },
    {
      "operation": "Trackers",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 158.39999999850988,
      "maxDurationMs": 158.39999999850988,
      "lastDurationMs": 158.39999999850988
    },
    {
      "operation": "AutomationSettings",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 96.59999999776483,
      "maxDurationMs": 96.59999999776483,
      "lastDurationMs": 96.59999999776483
    },
    {
      "operation": "StartLibraryUpdate",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 11.700000002980232,
      "maxDurationMs": 11.700000002980232,
      "lastDurationMs": 11.700000002980232
    },
    {
      "operation": "RescanLocalMedia",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 5.200000002980232,
      "maxDurationMs": 5.200000002980232,
      "lastDurationMs": 5.200000002980232
    },
    {
      "operation": "About",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 4.400000002235174,
      "maxDurationMs": 4.400000002235174,
      "lastDurationMs": 4.400000002235174
    }
  ],
  "browseSourceOperations": [
    {
      "operation": "popular",
      "source": "Comic Fury (PT-BR)",
      "count": 4,
      "successes": 0,
      "empty": 0,
      "failures": 4,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 205.09999999776483,
      "maxDurationMs": 174.79999999701977,
      "lastDurationMs": 17.199999999254942,
      "graphqlRequests": 4,
      "averageDurationMs": 51.27499999944121
    },
    {
      "operation": "popular",
      "source": "Comico.moe (PT-BR)",
      "count": 11,
      "successes": 10,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 27989.999999996275,
      "maxDurationMs": 3065.599999997765,
      "lastDurationMs": 3051.39999999851,
      "graphqlRequests": 21,
      "averageDurationMs": 2544.5454545451157
    },
    {
      "operation": "popular",
      "source": "Astratoons (PT-BR)",
      "count": 11,
      "successes": 10,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 19317.5,
      "maxDurationMs": 3068.800000000745,
      "lastDurationMs": 1833.199999999255,
      "graphqlRequests": 40,
      "averageDurationMs": 1756.1363636363637
    },
    {
      "operation": "popular",
      "source": "Manga Ball (PT-BR)",
      "count": 11,
      "successes": 10,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 7732.100000005215,
      "maxDurationMs": 1089.6000000014901,
      "lastDurationMs": 514.6000000014901,
      "graphqlRequests": 32,
      "averageDurationMs": 702.918181818656
    },
    {
      "operation": "popular",
      "source": "Argos Comics (PT-BR)",
      "count": 11,
      "successes": 10,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 7372.100000005215,
      "maxDurationMs": 1603.3999999985099,
      "lastDurationMs": 551.6999999992549,
      "graphqlRequests": 51,
      "averageDurationMs": 670.1909090913832
    },
    {
      "operation": "popular",
      "source": "Geass Comics (PT-BR)",
      "count": 9,
      "successes": 9,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 7132.300000000745,
      "maxDurationMs": 4163.800000000745,
      "lastDurationMs": 148.89999999850988,
      "graphqlRequests": 14,
      "averageDurationMs": 792.4777777778605
    },
    {
      "operation": "popular",
      "source": "Ego Toons (PT-BR)",
      "count": 9,
      "successes": 9,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 6569.79999999702,
      "maxDurationMs": 4076.39999999851,
      "lastDurationMs": 169.79999999701977,
      "graphqlRequests": 27,
      "averageDurationMs": 729.9777777774466
    },
    {
      "operation": "popular",
      "source": "Manga Livre Blog (PT-BR)",
      "count": 7,
      "successes": 6,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 2484.8000000081956,
      "maxDurationMs": 614.3000000007451,
      "lastDurationMs": 147.40000000223517,
      "graphqlRequests": 11,
      "averageDurationMs": 354.9714285725994
    },
    {
      "operation": "popular",
      "source": "Maid Scan (PT-BR)",
      "count": 7,
      "successes": 7,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 2461.400000002235,
      "maxDurationMs": 656.1999999992549,
      "lastDurationMs": 297.69999999925494,
      "graphqlRequests": 23,
      "averageDurationMs": 351.6285714288907
    },
    {
      "operation": "popular",
      "source": "Lycan Toons (PT-BR)",
      "count": 7,
      "successes": 7,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 2399.099999997765,
      "maxDurationMs": 775.2000000029802,
      "lastDurationMs": 166.19999999925494,
      "graphqlRequests": 24,
      "averageDurationMs": 342.7285714282521
    },
    {
      "operation": "popular",
      "source": "Leitura Mang (PT-BR)",
      "count": 7,
      "successes": 7,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 2283.7000000067055,
      "maxDurationMs": 469.4000000022352,
      "lastDurationMs": 279.19999999925494,
      "graphqlRequests": 32,
      "averageDurationMs": 326.24285714381506
    },
    {
      "operation": "popular",
      "source": "Blackout Comics (PT-BR)",
      "count": 4,
      "successes": 4,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 7662.10000000149,
      "maxDurationMs": 2990.7000000029802,
      "lastDurationMs": 2990.7000000029802,
      "graphqlRequests": 17,
      "averageDurationMs": 1915.5250000003725
    },
    {
      "operation": "popular",
      "source": "Drope Scan (PT-BR)",
      "count": 4,
      "successes": 0,
      "empty": 4,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 2913.5000000037253,
      "maxDurationMs": 737.2000000029802,
      "lastDurationMs": 720.8000000007451,
      "graphqlRequests": 4,
      "averageDurationMs": 728.3750000009313
    },
    {
      "operation": "popular",
      "source": "Argos Scan (PT-BR)",
      "count": 4,
      "successes": 0,
      "empty": 4,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 1047.6000000014901,
      "maxDurationMs": 839.8000000007451,
      "lastDurationMs": 43,
      "graphqlRequests": 14,
      "averageDurationMs": 261.90000000037253
    },
    {
      "operation": "popular",
      "source": "BRScans (PT-BR)",
      "count": 4,
      "successes": 0,
      "empty": 4,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 774.5999999977648,
      "maxDurationMs": 493.19999999925494,
      "lastDurationMs": 44.899999998509884,
      "graphqlRequests": 8,
      "averageDurationMs": 193.6499999994412
    },
    {
      "operation": "popular",
      "source": "HQ Now (PT-BR)",
      "count": 3,
      "successes": 3,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 8838.099999997765,
      "maxDurationMs": 3213.300000000745,
      "lastDurationMs": 2803.599999997765,
      "graphqlRequests": 17,
      "averageDurationMs": 2946.0333333325884
    },
    {
      "operation": "popular",
      "source": "Leitor de Mangas (PT-BR)",
      "count": 3,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 5260.70000000298,
      "maxDurationMs": 3173.300000000745,
      "lastDurationMs": 447.20000000298023,
      "graphqlRequests": 29,
      "averageDurationMs": 1753.56666666766
    },
    {
      "operation": "popular",
      "source": "MangaFlix (PT-BR)",
      "count": 3,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 2826.400000002235,
      "maxDurationMs": 1331,
      "lastDurationMs": 167.40000000223517,
      "graphqlRequests": 11,
      "averageDurationMs": 942.1333333340784
    },
    {
      "operation": "popular",
      "source": "Duo Scans (PT-BR)",
      "count": 3,
      "successes": 3,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 2102.60000000149,
      "maxDurationMs": 1002.8000000007451,
      "lastDurationMs": 421.30000000074506,
      "graphqlRequests": 23,
      "averageDurationMs": 700.8666666671634
    },
    {
      "operation": "popular",
      "source": "GALAX Scans (PT-BR)",
      "count": 3,
      "successes": 3,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 1933.5999999977648,
      "maxDurationMs": 886.3000000007451,
      "lastDurationMs": 404.3999999985099,
      "graphqlRequests": 14,
      "averageDurationMs": 644.5333333325883
    },
    {
      "operation": "popular",
      "source": "Leitor Reverse (PT-BR)",
      "count": 3,
      "successes": 3,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 1253.8999999985099,
      "maxDurationMs": 553.0999999977648,
      "lastDurationMs": 361.6000000014901,
      "graphqlRequests": 3,
      "averageDurationMs": 417.96666666616994
    },
    {
      "operation": "popular",
      "source": "Hentai da Tia (PT-BR)",
      "count": 3,
      "successes": 3,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 905.4999999962747,
      "maxDurationMs": 651.5,
      "lastDurationMs": 89.39999999850988,
      "graphqlRequests": 7,
      "averageDurationMs": 301.83333333209157
    },
    {
      "operation": "popular",
      "source": "KuroMangas (PT-BR)",
      "count": 3,
      "successes": 0,
      "empty": 3,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 270.4999999962747,
      "maxDurationMs": 239.79999999701977,
      "lastDurationMs": 12.800000000745058,
      "graphqlRequests": 4,
      "averageDurationMs": 90.1666666654249
    },
    {
      "operation": "popular",
      "source": "Manga Stop (PT-BR)",
      "count": 2,
      "successes": 0,
      "empty": 0,
      "failures": 0,
      "cancelled": 2,
      "partial": 0,
      "totalDurationMs": 7681.69999999553,
      "maxDurationMs": 5175.099999997765,
      "lastDurationMs": 5175.099999997765,
      "graphqlRequests": 17,
      "averageDurationMs": 3840.849999997765
    },
    {
      "operation": "popular",
      "source": "Mangas Brasuka (PT-BR)",
      "count": 2,
      "successes": 1,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 5720.300000000745,
      "maxDurationMs": 4184.900000002235,
      "lastDurationMs": 4184.900000002235,
      "graphqlRequests": 7,
      "averageDurationMs": 2860.1500000003725
    },
    {
      "operation": "popular",
      "source": "Manga NXY (PT-BR)",
      "count": 2,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 4782.699999999255,
      "maxDurationMs": 2666.800000000745,
      "lastDurationMs": 2115.89999999851,
      "graphqlRequests": 6,
      "averageDurationMs": 2391.3499999996275
    },
    {
      "operation": "popular",
      "source": "Manga Online (PT-BR)",
      "count": 2,
      "successes": 1,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 4693.39999999851,
      "maxDurationMs": 2507.199999999255,
      "lastDurationMs": 2186.199999999255,
      "graphqlRequests": 17,
      "averageDurationMs": 2346.699999999255
    },
    {
      "operation": "popular",
      "source": "NamiComi (PT-BR)",
      "count": 2,
      "successes": 1,
      "empty": 0,
      "failures": 0,
      "cancelled": 1,
      "partial": 0,
      "totalDurationMs": 3277.8999999947846,
      "maxDurationMs": 2112.099999997765,
      "lastDurationMs": 2112.099999997765,
      "graphqlRequests": 5,
      "averageDurationMs": 1638.9499999973923
    },
    {
      "operation": "popular",
      "source": "MangaDex (PT-BR)",
      "count": 2,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 1693.3999999985099,
      "maxDurationMs": 969.6999999992549,
      "lastDurationMs": 723.6999999992549,
      "graphqlRequests": 6,
      "averageDurationMs": 846.6999999992549
    },
    {
      "operation": "popular",
      "source": "MangaDot (PT-BR)",
      "count": 2,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 1107.5999999977648,
      "maxDurationMs": 750.5,
      "lastDurationMs": 357.0999999977648,
      "graphqlRequests": 4,
      "averageDurationMs": 553.7999999988824
    },
    {
      "operation": "search",
      "source": "Manga Ball (PT-BR)",
      "count": 2,
      "successes": 1,
      "empty": 1,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 892.4000000022352,
      "maxDurationMs": 680,
      "lastDurationMs": 680,
      "graphqlRequests": 2,
      "averageDurationMs": 446.2000000011176
    },
    {
      "operation": "popular",
      "source": "MangaDash (PT-BR)",
      "count": 2,
      "successes": 2,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 854.3999999985099,
      "maxDurationMs": 589.3999999985099,
      "lastDurationMs": 265,
      "graphqlRequests": 4,
      "averageDurationMs": 427.19999999925494
    },
    {
      "operation": "popular",
      "source": "XCOMIC (PT-BR)",
      "count": 1,
      "successes": 1,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 956.3999999985099,
      "maxDurationMs": 956.3999999985099,
      "lastDurationMs": 956.3999999985099,
      "graphqlRequests": 1,
      "averageDurationMs": 956.3999999985099
    },
    {
      "operation": "popular",
      "source": "Nexus Mangs (PT-BR)",
      "count": 1,
      "successes": 1,
      "empty": 0,
      "failures": 0,
      "cancelled": 0,
      "partial": 0,
      "totalDurationMs": 179.69999999925494,
      "maxDurationMs": 179.69999999925494,
      "lastDurationMs": 179.69999999925494,
      "graphqlRequests": 1,
      "averageDurationMs": 179.69999999925494
    }
  ],
  "samples": [
    {
      "name": "library.load",
      "durationMs": 12713.5,
      "requestCount": 11,
      "status": "success",
      "recordedAt": 1798621952986
    },
    {
      "name": "library.load.auxiliary",
      "durationMs": 43.899999998509884,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621952984
    },
    {
      "name": "library.load.orphaned_downloads",
      "durationMs": 43.899999998509884,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621952984
    },
    {
      "name": "library.load.folders",
      "durationMs": 28.600000001490116,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621952970
    },
    {
      "name": "library.load.primary",
      "durationMs": 12661.60000000149,
      "requestCount": 9,
      "status": "success",
      "recordedAt": 1798621952934
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621946878
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621946641
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621945880
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 56.29999999701977,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621944372
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 40.30000000074506,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621943987
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 39,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621943454
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621940277
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621931913
    },
    {
      "name": "series.metadata",
      "durationMs": 48.5,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621931911
    },
    {
      "name": "series.metadata",
      "durationMs": 0.30000000074505806,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621931757
    },
    {
      "name": "library.load",
      "durationMs": 11649,
      "requestCount": 7,
      "status": "success",
      "recordedAt": 1798621887144
    },
    {
      "name": "library.load.auxiliary",
      "durationMs": 22.299999997019768,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621887143
    },
    {
      "name": "library.load.orphaned_downloads",
      "durationMs": 21.899999998509884,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621887143
    },
    {
      "name": "library.load.folders",
      "durationMs": 9,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621887130
    },
    {
      "name": "library.load.primary",
      "durationMs": 11623.300000000745,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621887118
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 63.599999997764826,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621881409
    },
    {
      "name": "series.metadata",
      "durationMs": 172.60000000149012,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621881345
    },
    {
      "name": "library.scroll.frame_gap",
      "durationMs": 277.80000000074506,
      "requestCount": 11,
      "status": "partial",
      "recordedAt": 1798621880798
    },
    {
      "name": "library.scroll.frame_gap",
      "durationMs": 189.69999999925494,
      "requestCount": 3,
      "status": "partial",
      "recordedAt": 1798621877863
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621778700
    },
    {
      "name": "series.metadata",
      "durationMs": 3.5,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621778696
    },
    {
      "name": "series.metadata",
      "durationMs": 0.10000000149011612,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621778618
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 3089,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621752164
    },
    {
      "name": "series.metadata",
      "durationMs": 477.19999999925494,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621749354
    },
    {
      "name": "preview.metadata",
      "durationMs": 933.6999999992549,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621748650
    },
    {
      "name": "series.metadata",
      "durationMs": 933.1999999992549,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621748650
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621744357
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621742927
    },
    {
      "name": "series.metadata",
      "durationMs": 5.599999997764826,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621742924
    },
    {
      "name": "series.metadata",
      "durationMs": 0.29999999701976776,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621742860
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 3667.900000002235,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621732027
    },
    {
      "name": "series.metadata",
      "durationMs": 470.6000000014901,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621728564
    },
    {
      "name": "preview.metadata",
      "durationMs": 955.6000000014901,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621727934
    },
    {
      "name": "series.metadata",
      "durationMs": 955,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621727933
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 460.1000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621725884
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621724698
    },
    {
      "name": "series.metadata",
      "durationMs": 20,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621724697
    },
    {
      "name": "series.metadata",
      "durationMs": 0.20000000298023224,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621724629
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621716882
    },
    {
      "name": "series.metadata",
      "durationMs": 99,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621716882
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 68.19999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621716134
    },
    {
      "name": "preview.metadata",
      "durationMs": 342.80000000074506,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621715885
    },
    {
      "name": "series.metadata",
      "durationMs": 342,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621715885
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621713169
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621711419
    },
    {
      "name": "series.metadata",
      "durationMs": 4.800000000745058,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621711417
    },
    {
      "name": "series.metadata",
      "durationMs": 0.19999999925494194,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621711342
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 3549.300000000745,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621704077
    },
    {
      "name": "series.metadata",
      "durationMs": 477.1000000014901,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621700957
    },
    {
      "name": "preview.metadata",
      "durationMs": 1333.800000000745,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621700102
    },
    {
      "name": "series.metadata",
      "durationMs": 1333.4000000022352,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621700102
    },
    {
      "name": "browse.source.first_cover",
      "durationMs": 1316,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621696172
    },
    {
      "name": "browse.popular.source:XCOMIC (PT-BR)",
      "durationMs": 956.3999999985099,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621695813
    },
    {
      "name": "browse.source.first_page",
      "durationMs": 956.3999999985099,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621695813
    },
    {
      "name": "browse.source.first_result",
      "durationMs": 956.3999999985099,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621695813
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 73.40000000223517,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621685462
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621683423
    },
    {
      "name": "series.metadata",
      "durationMs": 3.100000001490116,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621683419
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621683369
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 3054.800000000745,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621678206
    },
    {
      "name": "series.metadata",
      "durationMs": 77.09999999776483,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621675741
    },
    {
      "name": "preview.metadata",
      "durationMs": 361.5,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621674824
    },
    {
      "name": "series.metadata",
      "durationMs": 359.80000000074506,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621674823
    },
    {
      "name": "browse.popular.source:Manga Ball (PT-BR)",
      "durationMs": 514.6000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621674159
    },
    {
      "name": "browse.source.next_page",
      "durationMs": 514.6000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621674159
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621670236
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621668345
    },
    {
      "name": "series.metadata",
      "durationMs": 2.900000002235174,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621668344
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621668301
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 1709.3999999985099,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621665511
    },
    {
      "name": "series.metadata",
      "durationMs": 80.19999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621664658
    },
    {
      "name": "preview.metadata",
      "durationMs": 552.5999999977648,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621663700
    },
    {
      "name": "series.metadata",
      "durationMs": 552.0999999977648,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621663699
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0.10000000149011612,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621661080
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621659502
    },
    {
      "name": "series.metadata",
      "durationMs": 2.899999998509884,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621659501
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621659460
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 1275.6000000014901,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621655025
    },
    {
      "name": "series.metadata",
      "durationMs": 69.60000000149012,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621654645
    },
    {
      "name": "preview.metadata",
      "durationMs": 483.29999999701977,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621653693
    },
    {
      "name": "series.metadata",
      "durationMs": 482.6000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621653692
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 113.30000000074506,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621651080
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621649167
    },
    {
      "name": "series.metadata",
      "durationMs": 2.399999998509884,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621649166
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621649130
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 1203.7999999970198,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621646328
    },
    {
      "name": "series.metadata",
      "durationMs": 118.69999999925494,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621646293
    },
    {
      "name": "preview.metadata",
      "durationMs": 342.80000000074506,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621645089
    },
    {
      "name": "series.metadata",
      "durationMs": 341.79999999701977,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621645088
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0.10000000149011612,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621641357
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621640407
    },
    {
      "name": "series.metadata",
      "durationMs": 7,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621640406
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621640357
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 4320.10000000149,
      "requestCount": 6,
      "status": "success",
      "recordedAt": 1798621635095
    },
    {
      "name": "series.metadata",
      "durationMs": 67.69999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621631601
    },
    {
      "name": "preview.metadata",
      "durationMs": 359.70000000298023,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621630744
    },
    {
      "name": "series.metadata",
      "durationMs": 358.5,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621630743
    },
    {
      "name": "browse.popular.source:Manga Ball (PT-BR)",
      "durationMs": 873.2000000029802,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621630129
    },
    {
      "name": "browse.source.next_page",
      "durationMs": 873.2000000029802,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621630129
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621628229
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621626861
    },
    {
      "name": "series.metadata",
      "durationMs": 2.900000002235174,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621626860
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621626805
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621619485
    },
    {
      "name": "series.metadata",
      "durationMs": 102.5,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621619485
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 1204.800000000745,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621619396
    },
    {
      "name": "preview.metadata",
      "durationMs": 337.70000000298023,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621618060
    },
    {
      "name": "series.metadata",
      "durationMs": 336.9000000022352,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621618059
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 48,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621616118
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621615230
    },
    {
      "name": "series.metadata",
      "durationMs": 2.300000000745058,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621615229
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621615189
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621611115
    },
    {
      "name": "series.metadata",
      "durationMs": 104.69999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621611114
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 1699.699999999255,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621610946
    },
    {
      "name": "preview.metadata",
      "durationMs": 459.80000000074506,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621609060
    },
    {
      "name": "series.metadata",
      "durationMs": 459.0999999977648,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621609060
    },
    {
      "name": "browse.source.first_cover",
      "durationMs": 970.4000000022352,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621606716
    },
    {
      "name": "browse.popular.source:Manga Ball (PT-BR)",
      "durationMs": 886.1000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621606632
    },
    {
      "name": "browse.source.first_page",
      "durationMs": 886.1000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621606632
    },
    {
      "name": "browse.source.first_result",
      "durationMs": 886.1000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621606632
    },
    {
      "name": "extensions.installed_catalog",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621604235
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621597601
    },
    {
      "name": "series.metadata",
      "durationMs": 3.400000002235174,
      "requestCount": 1,
      "status": "cache_hit",
      "recordedAt": 1798621597600
    },
    {
      "name": "series.metadata",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621597548
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 0,
      "requestCount": 0,
      "status": "cache_hit",
      "recordedAt": 1798621591510
    },
    {
      "name": "series.metadata",
      "durationMs": 88,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621591509
    },
    {
      "name": "browse.popular.source:Manga Livre Blog (PT-BR)",
      "durationMs": 147.40000000223517,
      "requestCount": 3,
      "status": "cancelled",
      "recordedAt": 1798621591426
    },
    {
      "name": "browse.popular.source:MangaFlix (PT-BR)",
      "durationMs": 167.40000000223517,
      "requestCount": 4,
      "status": "cancelled",
      "recordedAt": 1798621591426
    },
    {
      "name": "browse.popular.source:Manga Ball (PT-BR)",
      "durationMs": 279.70000000298023,
      "requestCount": 5,
      "status": "cancelled",
      "recordedAt": 1798621591426
    },
    {
      "name": "browse.popular.source:Leitor de Mangas (PT-BR)",
      "durationMs": 447.20000000298023,
      "requestCount": 9,
      "status": "cancelled",
      "recordedAt": 1798621591426
    },
    {
      "name": "graphql.failure.PopularManga.ABORTED",
      "durationMs": 142.19999999925494,
      "requestCount": 0,
      "status": "cancelled",
      "recordedAt": 1798621591421
    },
    {
      "name": "graphql.failure.PopularManga.ABORTED",
      "durationMs": 162.19999999925494,
      "requestCount": 0,
      "status": "cancelled",
      "recordedAt": 1798621591421
    },
    {
      "name": "graphql.failure.PopularManga.ABORTED",
      "durationMs": 274.5,
      "requestCount": 0,
      "status": "cancelled",
      "recordedAt": 1798621591421
    },
    {
      "name": "graphql.failure.PopularManga.ABORTED",
      "durationMs": 441.9000000022352,
      "requestCount": 0,
      "status": "cancelled",
      "recordedAt": 1798621591421
    },
    {
      "name": "browse.popular.source:Maid Scan (PT-BR)",
      "durationMs": 297.69999999925494,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621591279
    },
    {
      "name": "browse.popular.source:Leitura Mang (PT-BR)",
      "durationMs": 279.19999999925494,
      "requestCount": 4,
      "status": "success",
      "recordedAt": 1798621591259
    },
    {
      "name": "browse.popular.source:Lycan Toons (PT-BR)",
      "durationMs": 166.19999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621591147
    },
    {
      "name": "browse.popular.source:Ego Toons (PT-BR)",
      "durationMs": 169.79999999701977,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621590978
    },
    {
      "name": "browse.popular.source:Geass Comics (PT-BR)",
      "durationMs": 148.89999999850988,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621590958
    },
    {
      "name": "browse.popular.source:Ego Toons (PT-BR)",
      "durationMs": 446.30000000074506,
      "requestCount": 5,
      "status": "success",
      "recordedAt": 1798621590807
    },
    {
      "name": "browse.popular.source:Geass Comics (PT-BR)",
      "durationMs": 376.3999999985099,
      "requestCount": 4,
      "status": "success",
      "recordedAt": 1798621590738
    },
    {
      "name": "series.chapter_inventory",
      "durationMs": 49.69999999925494,
      "requestCount": 2,
      "status": "success",
      "recordedAt": 1798621590501
    },
    {
      "name": "preview.metadata",
      "durationMs": 200.30000000074506,
      "requestCount": 4,
      "status": "success",
      "recordedAt": 1798621590429
    },
    {
      "name": "series.metadata",
      "durationMs": 199.5,
      "requestCount": 3,
      "status": "success",
      "recordedAt": 1798621590429
    },
    {
      "name": "browse.popular.source:HQ Now (PT-BR)",
      "durationMs": 2803.599999997765,
      "requestCount": 6,
      "status": "success",
      "recordedAt": 1798621590360
    },
    {
      "name": "browse.source.first_cover",
      "durationMs": 702.8000000007451,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621589299
    },
    {
      "name": "browse.search.source:Manga Ball (PT-BR)",
      "durationMs": 680,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621589276
    },
    {
      "name": "browse.source.first_page",
      "durationMs": 679.9000000022352,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621589276
    },
    {
      "name": "browse.source.first_result",
      "durationMs": 679.9000000022352,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621589276
    },
    {
      "name": "browse.popular.source:Leitor Reverse (PT-BR)",
      "durationMs": 361.6000000014901,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621588091
    },
    {
      "name": "browse.popular.source:Duo Scans (PT-BR)",
      "durationMs": 421.30000000074506,
      "requestCount": 8,
      "status": "success",
      "recordedAt": 1798621587855
    },
    {
      "name": "browse.popular.source:GALAX Scans (PT-BR)",
      "durationMs": 404.3999999985099,
      "requestCount": 6,
      "status": "success",
      "recordedAt": 1798621587839
    },
    {
      "name": "browse.popular.source:KuroMangas (PT-BR)",
      "durationMs": 12.800000000745058,
      "requestCount": 1,
      "status": "empty",
      "recordedAt": 1798621587730
    },
    {
      "name": "browse.popular.source:Hentai da Tia (PT-BR)",
      "durationMs": 89.39999999850988,
      "requestCount": 1,
      "status": "success",
      "recordedAt": 1798621587717
    }
  ],
  "readerInteractions": [
    {
      "kind": "seek",
      "style": "longstrip",
      "input": "pointer",
      "pointerType": "mouse",
      "rtl": false,
      "offset": false,
      "startSlot": 47,
      "releaseSlot": 47,
      "hoveredSlot": 47,
      "selectedSlot": 47,
      "targetPage": 47,
      "targetFlatIndex": 46,
      "pageBefore": 1,
      "pageAfter": 1,
      "pageCount": 95,
      "spreadCount": 0,
      "loading": false,
      "contextValid": true,
      "outcome": "applied",
      "recordedAt": 1798621757070
    },
    {
      "kind": "seek",
      "style": "longstrip",
      "input": "pointer",
      "pointerType": "mouse",
      "rtl": false,
      "offset": false,
      "startSlot": 44,
      "releaseSlot": 44,
      "hoveredSlot": 44,
      "selectedSlot": 44,
      "targetPage": 44,
      "targetFlatIndex": 43,
      "pageBefore": 4,
      "pageAfter": 4,
      "pageCount": 74,
      "spreadCount": 0,
      "loading": false,
      "contextValid": true,
      "outcome": "applied",
      "recordedAt": 1798621739079
    }
  ]
}

## Response:
30/12/2026, 06:13:04 · gpt-6-t-mini

> **Esclarecendo a tentativa**
>
> Eu estava baseando a análise no estado atual do repositório e nos documentos existentes, mas priorizei a investigação errada. Ainda não validei o fluxo completo contra esses dois reviews nem contra o log backend; vou aguardar esse material antes de concluir.
>
> **Reavaliando os sintomas**
>
> Eu estava investigando o problema errado: foquei em mapeamento e rolagem, embora o sintoma principal seja o retorno frequente da página 16 para a 15. O JSON mostra lentidão pontual, mas não comprova essa causa; preciso correlacioná-lo ao log do backend.
>
> **Aprofundando a causa**
>
> Os eventos registrados mostram saltos programáticos aplicados, mas são poucos e assíncronos. Agora estou concentrando a investigação na corrida entre rolagem manual, restauração de âncora e atualização do índice visível, sem alterar as demais telas.
>
> **Reavaliada a tentativa, os sintomas e a causa provável**
>
> 
>
> **Ajustando o diagnóstico**
>
> O setup atual apenas empacotou o estado existente; não corrigiu o retorno de página nem o erro de capítulos. Eu deveria ter priorizado esses sintomas, correlacionando o log do backend antes de propor qualquer mudança.
>
> **Ajustou o diagnóstico**
>
> 
>
> **Esclarecendo setup, evidências e limitações atuais**
>
>
> **Corrigindo a direção**
>
> Eu deveria ter tratado o recuo da página como falha central do leitor Long Strip, não como problema de seleção. O log ainda não prova a causa, e o erro de capítulos aponta para identidade ou importação antiga da obra.
>
> **Reconhecendo o desvio**
>
> Eu gerei um setup a partir do HEAD atual, sem corrigir o recuo do leitor nem o erro de capítulos. Também não validei o instalador; o link local fornecido não estava confirmado. O JSON aponta lentidão, mas não identifica a causa.
>
> **Corrigida a direção após reconhecer o desvio**
>
> 
>
> **Esclareci configuração, evidências e limitações atuais**
>
> 
>
> Pensou por 1m 14s

Cara, agora entendi melhor o que está acontecendo. E vou ser sincero: **você tem razão em questionar o trabalho que eu fiz. Eu acabei investigando uma parte do problema que não era a principal prioridade e entreguei um Setup sem uma correção efetiva para os sintomas que você havia relatado.**

Vou separar as coisas, porque há uma diferença importante entre o que já conseguimos resolver e o que ainda está quebrado.

## 1\. O que você já tinha conseguido resolver

Pelo seu relato, o avanço anterior foi muito maior do que minha última resposta deixou transparecer.

**A parte das extensões estava praticamente resolvida\:**

- As extensões passaram a retornar resultados corretamente.
- As fontes PT-BR começaram a funcionar na pesquisa direta.
- Manga Ball, XCOMIC e outras fontes passaram a entregar conteúdo.
- O problema de idioma não parecia mais estar nas extensões propriamente ditas.
- A suspeita passou a ser a identidade das obras antigas, importadas durante o período em que as extensões estavam funcionando incorretamente.

Essa distinção é fundamental.

Não deveríamos voltar a investigar o funcionamento geral das extensões como se estivéssemos começando do zero.

O problema que restou era principalmente a diferença entre uma obra adicionada diretamente pela fonte e uma obra antiga que já estava na Biblioteca.

## 2\. Os problemas que realmente precisamos investigar

Pelo que você acabou de compartilhar, temos três problemas prioritários.

### A. Leitor voltando páginas durante a rolagem

(Prioridade máxima)

Este é o problema mais importante.

O comportamento que você descreveu é bastante específico\:

Imagine estar na página 15.

1. Você desce e chega à página 16.
2. O leitor volta para a página 15.
3. Você desce novamente e chega à 16.
4. Volta para a 15 outra vez.
5. Depois consegue finalmente chegar à 17.

E isso acontece com frequência muito alta, chegando a 80–90% das tentativas em seu relato.

Posteriormente, você relatou que alguns saltos estavam voltando várias páginas, não apenas uma.

**Isso não é simplesmente um problema de selecionar a página errada.**

Precisamos investigar a estabilidade da posição de leitura, especialmente\:

- Atualização da página identificada pela linha de leitura.
- Reposicionamento da rolagem após imagens carregarem.
- Restauração de âncoras antigas.
- Respostas assíncronas que chegam depois de uma mudança de posição.
- Sincronização entre a posição física do leitor e a página registrada.

E precisamos descobrir por que o leitor está retrocedendo mesmo quando você está deliberadamente descendo.

### B. Capítulos que aparecem sem páginas

(Prioridade alta)

Aqui temos outra evidência importante\:

Você testou a mesma obra e o mesmo capítulo no Suwayomi, usando a mesma fonte, e funcionou.

No Moku, apareceu\:

`This chapter has no page right now.`

Além disso, você explicou que algumas obras antigas da Biblioteca foram importadas durante o período em que a identificação das extensões estava problemática.

Minha hipótese principal para investigação é a identidade antiga da obra ou do capítulo, incluindo sua associação à variante da fonte e os identificadores externos.

Não vou assumir que essa seja a causa definitiva, mas é uma hipótese muito mais coerente com o seu relato do que voltar a culpar genericamente as extensões.

Precisamos comparar\:

- Uma obra antiga importada.
- A mesma obra encontrada diretamente pela fonte.
- O capítulo correspondente em ambos os caminhos.
- A identidade da origem e os identificadores utilizados para solicitar as páginas.

### C. Fluidez da Biblioteca

(Prioridade posterior)

Você já explicou que a demora inicial das capas não é necessariamente um problema.

O que incomoda é a travadinha durante a rolagem depois que muitos conteúdos foram carregados.

Isso continua registrado, mas não deve competir com a correção do leitor nesta etapa.

Biblioteca, Popular e Pesquisa Global precisam continuar preservados.

---

## 3\. O que o JSON que você enviou revela

Analisei os números que você colou.

Há alguns pontos importantes\:

| Operação | Resultado |
|--------|--------|
| Total de requisições | 582 |
| Requisições com falha | 16 |
| Falhas em Chapter | 0 |
| Falhas em Chapters | 0 |
| Falhas em ResumePoint | 0 |
| Falhas em UpdateReadingProgress | 0 |
| Falhas em PopularManga | 16 |

Isso não significa que todos os capítulos estejam funcionando.

Uma resposta que retorna uma lista vazia pode ser contabilizada como uma requisição bem-sucedida, mesmo que o leitor depois mostre que não existem páginas.

Também há operações lentas\:

- `Chapter`\: média de 900 ms, máximo de 10,46 segundos.
- `ResolveMediaEntry`\: média de 1,44 segundo, máximo de 4,26 segundos.
- `UpdateReadingProgress`\: máximo de 13,38 segundos.
- `RecordReadingSession`\: máximo de 10,43 segundos.

Esses tempos merecem investigação, mas não provam que sejam a causa dos saltos.

**O detalhe mais importante está em `readerInteractions`\.**

Foram registrados apenas dois eventos de interação, ambos de seek em Long Strip.

Um deles selecionou a página 47; o outro, a 44. O registro indica que os alvos foram calculados corretamente, mas o `pageAfter` permaneceu temporariamente no valor anterior.

Isso acontece porque a navegação do Long Strip é assíncrona. O diagnóstico registra o estado imediatamente após solicitar a mudança, não necessariamente depois de a rolagem terminar.

Portanto, esses dois registros não comprovam que o seek falhou e também não explicam o retrocesso durante a leitura.

Precisamos do backend log que você mencionou.

## 4\. Onde eu errei no trabalho anterior

Quero deixar isso bastante claro.

Eu fiz três coisas\:

1. Li a documentação e investiguei o mapeamento de páginas entre Moku, Tsunagu e o sandbox.
2. Confirmei que havia testes de numeração e de histerese no Long Strip.
3. Como não encontrei uma inversão geral de índices, não alterei o código do leitor.

O problema é que **eu confundi a existência de testes para determinados comportamentos com a comprovação de que o problema real que você relatou estava resolvido.**

Não estava.

O Setup que entreguei foi compilado a partir dos HEADs atuais, mas eu não implementei uma correção nova para o retrocesso de páginas nem para as obras antigas que retornam capítulos sem páginas.

Por isso você não percebeu diferença significativa.

E também deveria ter destacado isso antes de entregar o instalador, em vez de apresentá-lo como um marco de correção.

Não quero repetir esse erro.

---

## 5\. Como vamos continuar

Minha proposta é voltar à evidência concreta do seu último teste, sem recomeçar o trabalho que já deu certo.

A ordem será\:

1. **Investigar o retrocesso de páginas**, reproduzindo a sequência 15 → 16 → 15 → 16 → 17 e identificando quem está alterando a posição.
2. **Investigar os capítulos sem páginas**, comparando obras importadas antigas com a mesma obra adicionada diretamente pela fonte.
3. Corrigir as causas comprovadas e criar testes de regressão para elas.
4. Validar G1–G4 sem prejudicar as melhorias existentes.
5. Só depois gerar outro Setup integrado.

Não vou voltar a mexer na identidade global das extensões sem evidência, nem fazer mudanças na Biblioteca, Popular e Pesquisa Global nesta rodada.

**Pode mandar o backend log agora.** Não precisa mandar novamente o JSON que você já enviou.

Quero cruzar esse log com os dois eventos de seek, os pedidos de páginas e as operações de capítulo. E, principalmente, quero descobrir por que o leitor está voltando páginas enquanto você está avançando.

Desta vez, não vamos considerar o leitor corrigido porque os testes unitários passaram. Vamos considerar corrigido quando a causa do comportamento que você descreveu estiver identificada, corrigida e validada.

## Prompt:
30/12/2026, 06:14:48

Calma que você mandou backend log, calma aí. Tô mandando agora

2026/12/30 05:52:58.043995 === Tsunagu 0.6.0-test (2026-12-30T03:41:17Z) starting, pid 7480 ===
2026/12/30 05:52:58.070871 working directory: C:\Users\Yago\AppData\Local\Moku Testx
2026/12/30 05:52:58.070871 data directory: C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu
2026/12/30 05:52:58.070871 config file: C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu\tsunagu.toml
2026/12/30 05:52:58.070871 startup: binding HTTP listener on 127.0.0.1:6007
2026/12/30 05:52:58.071953 startup: HTTP listener bound on 127.0.0.1:6007
2026/12/30 05:52:58.071953 startup: checking for a pending database restore
2026/12/30 05:52:58.071953 startup: opening database at C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu\tsunagu.db
2026/12/30 05:52:58.072507 database: checking schema (46 bundled migrations)
2026/12/30 05:52:58.529362 database: schema ready in 457ms
2026/12/30 05:52:58.529362 startup: database ready in 457ms
2026/12/30 05:52:58.529362 startup: initializing content filters
2026/12/30 05:52:58.562696 startup: synchronizing settings
2026/12/30 05:52:58.580744 startup: settings synchronized
2026/12/30 05:53:13.356545 extension_perf operation=startup stage=legacy_artifact_map duration_ms=139 status=success
2026/12/30 05:53:13.356545 startup: prepared legacy artifact identity map (1 unique installed packages)
2026/12/30 05:53:13.520421 sandbox: spawning C:\Users\Yago\AppData\Local\Moku Testx\sandbox\runtime\bin\java.exe -cp C:\Users\Yago\AppData\Local\Moku Testx\sandbox\sandbox.jar tsunagu.MainKt (source: TSUNAGU_RESOURCE_DIR)
2026/12/30 05:53:13.809923 [sandbox] kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory
2026/12/30 05:53:14.324703 [sandbox] [main] INFO eu.kanade.tachiyomi.network.TlsSetup - TLS: Conscrypt provider installed (v2.7.0)
2026/12/30 05:53:14.334656 [sandbox] sandbox_startup_perf stage=conscrypt duration_ms=585
2026/12/30 05:53:14.423719 [sandbox] sandbox_registry legacy_artifact_identity_map entries=1
2026/12/30 05:53:15.103998 [sandbox] sandbox_registry_perf stage=legacy_identity_reconcile duration_ms=666 candidates=0 migrated=0 ambiguous=0 collisions=0 failures=0
2026/12/30 05:53:15.120314 [sandbox] sandbox_registry_perf stage=list_files duration_ms=13 files=110
2026/12/30 05:53:15.122754 [sandbox] sandbox_registry_perf stage=apk_prune duration_ms=2 files=0
2026/12/30 05:53:15.131246 [sandbox] sandbox_registry_perf stage=runtime_index duration_ms=6 files=110 indexed=110 failures=0
2026/12/30 05:53:15.141924 [sandbox] sandbox_registry_perf stage=novel_index duration_ms=10 files=0
2026/12/30 05:53:15.141924 [sandbox] sandbox_registry_perf stage=load_all_total duration_ms=711 indexed=110
2026/12/30 05:53:15.141924 [sandbox] sandbox_startup_perf stage=bootstrap duration_ms=806
2026/12/30 05:53:15.408184 [sandbox] sandbox_startup_perf stage=grpc_build duration_ms=245
2026/12/30 05:53:15.520826 [sandbox] sandbox_startup_perf stage=grpc_start duration_ms=112
2026/12/30 05:53:15.523291 [sandbox] tsunagu sandbox listening on 127.0.0.1:50051
2026/12/30 05:53:15.523291 [sandbox] sandbox_startup_perf stage=main_total_to_listening duration_ms=1784
2026/12/30 05:53:16.967595 sandbox: ready at localhost:50051
2026/12/30 05:53:32.770693 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=15792 extensions=1 succeeded=1 failed=0 slowest=[ext-1308:15747ms]
2026/12/30 05:53:32.772334 extension_source_variants extension_id=1308 package="eu.kanade.tachiyomi.extension.pt.argoscomics" preferred_source_id=2731562656488805764 mappings=[2731562656488805764:"pt-BR"]
2026/12/30 05:53:34.249462 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=343 extensions=1 succeeded=1 failed=0 slowest=[ext-1309:343ms]
2026/12/30 05:53:34.251494 extension_source_variants extension_id=1309 package="eu.kanade.tachiyomi.extension.pt.argosscan" preferred_source_id=7330216215852925244 mappings=[7330216215852925244:"pt-BR"]
2026/12/30 05:53:34.874496 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=573 extensions=1 succeeded=1 failed=0 slowest=[ext-1311:572ms]
2026/12/30 05:53:34.875451 extension_source_variants extension_id=1311 package="eu.kanade.tachiyomi.extension.pt.astratoons" preferred_source_id=551908063793499841 mappings=[551908063793499841:"pt-BR"]
2026/12/30 05:53:37.119291 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=1370 extensions=1 succeeded=1 failed=0 slowest=[ext-300:1369ms]
2026/12/30 05:53:37.120613 extension_source_variants extension_id=300 package="eu.kanade.tachiyomi.extension.en.asurascans" preferred_source_id=6247824327199706550 mappings=[6247824327199706550:"en"]
2026/12/30 05:53:47.969948 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=1133 extensions=1 succeeded=1 failed=0 slowest=[ext-1320:1132ms]
2026/12/30 05:53:47.971335 extension_source_variants extension_id=1320 package="eu.kanade.tachiyomi.extension.pt.brscans" preferred_source_id=1420003550573697308 mappings=[1420003550573697308:"pt-BR"]
2026/12/30 05:53:48.271351 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=266 extensions=1 succeeded=1 failed=0 slowest=[ext-8:265ms]
2026/12/30 05:53:48.272077 extension_source_variants extension_id=8 package="eu.kanade.tachiyomi.extension.all.baramangaonline" preferred_source_id=4820009787408102796 mappings=[4820009787408102796:"all"]
2026/12/30 05:53:50.202069 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=265 extensions=1 succeeded=1 failed=0 slowest=[ext-312:264ms]
2026/12/30 05:53:50.203679 extension_source_variants extension_id=312 package="eu.kanade.tachiyomi.extension.en.batcave" preferred_source_id=7422099479605463706 mappings=[7422099479605463706:"en"]
2026/12/30 05:53:51.195863 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=693 extensions=1 succeeded=1 failed=0 slowest=[ext-314:693ms]
2026/12/30 05:53:51.198110 extension_source_variants extension_id=314 package="eu.kanade.tachiyomi.extension.en.bbato" preferred_source_id=1678128543826757763 mappings=[1678128543826757763:"en"]
2026/12/30 05:53:52.380437 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=240 extensions=1 succeeded=1 failed=0 slowest=[ext-1315:239ms]
2026/12/30 05:53:52.382084 extension_source_variants extension_id=1315 package="eu.kanade.tachiyomi.extension.pt.blackoutcomics" preferred_source_id=4905303791571172293 mappings=[4905303791571172293:"pt-BR"]
2026/12/30 05:53:52.898446 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=227 extensions=1 succeeded=1 failed=0 slowest=[ext-15:226ms]
2026/12/30 05:53:52.900526 extension_source_variants extension_id=15 package="eu.kanade.tachiyomi.extension.all.comicfury" preferred_source_id=6251704791239468278 mappings=[6251704791239468278:"en",5182817189941556265:"all",4984634867953711392:"es",8655141799625656041:"pt-BR",7464199493988606175:"de",2880365189708146138:"fr",4412608991854703246:"it",7974978914502436971:"pl",8819952928004218630:"ja",6187036261988654925:"zh",2995199135797572970:"ru",6411256237640188165:"fi",501810935334397655:"other",2537678488019181229:"other"]
2026/12/30 05:53:53.391382 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=177 extensions=1 succeeded=1 failed=0 slowest=[ext-17:177ms]
2026/12/30 05:53:53.393618 extension_source_variants extension_id=17 package="eu.kanade.tachiyomi.extension.all.comicklive" preferred_source_id=4972933717624256217 mappings=[4972933717624256217:"all"]
2026/12/30 05:53:54.214372 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=667 extensions=1 succeeded=1 failed=0 slowest=[ext-18:667ms]
2026/12/30 05:53:54.217063 extension_source_variants extension_id=18 package="eu.kanade.tachiyomi.extension.all.comicomoe" preferred_source_id=3559700891137241617 mappings=[3559700891137241617:"en",5086884720719915296:"ar",4867333330493886170:"bg",5771818070748986010:"bn",3095020905698703818:"ca",1171010610016753962:"cs",2369664645191754649:"da",3396241375451841274:"de",5511065944956127583:"el",421001713198839926:"es",5793495785431743938:"es-419",8197032226162363938:"fa",6822549393919955296:"fi",107972799376904944:"fil",2624924122741823168:"fr",1874051649296932808:"he",3888160485731979410:"hi",1386468833470974396:"hu",5891861694225720576:"id",2053987919540385824:"it",1749672723477262856:"ja",2318801549902736506:"ko",6616993019820292612:"lt",8725213074702758357:"ms",5878366857829717854:"my",8806584878017283070:"nl",658094791818840145:"no",3424129970076446950:"pl",1175733226931421436:"pt",1801818749249438203:"pt-BR",3521781910117236684:"ro",4523578822361273107:"ru",7943943413330038950:"sr",177006754367946630:"sv",4874858885982729257:"th",587389454352776298:"tr",5142620970762265125:"uk",5943829719597742970:"vi",3362126562887981589:"zh-Hans",4802499564814580209:"zh-Hant"]
2026/12/30 05:53:55.166066 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=98 extensions=1 succeeded=1 failed=0 slowest=[ext-19:98ms]
2026/12/30 05:53:55.167528 extension_source_variants extension_id=19 package="eu.kanade.tachiyomi.extension.all.comicskingdom" preferred_source_id=3350274514125477391 mappings=[3350274514125477391:"en",6467305425630534148:"es"]
2026/12/30 05:53:55.435907 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=231 extensions=1 succeeded=1 failed=0 slowest=[ext-359:231ms]
2026/12/30 05:53:55.437535 extension_source_variants extension_id=359 package="eu.kanade.tachiyomi.extension.en.drakescans" preferred_source_id=7298341958704597260 mappings=[7298341958704597260:"en"]
2026/12/30 05:53:55.900170 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=451 extensions=1 succeeded=1 failed=0 slowest=[ext-1325:451ms]
2026/12/30 05:53:55.902225 extension_source_variants extension_id=1325 package="eu.kanade.tachiyomi.extension.pt.dropescan" preferred_source_id=7529658920665636296 mappings=[7529658920665636296:"pt-BR"]
2026/12/30 05:53:56.718538 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=346 extensions=1 succeeded=1 failed=0 slowest=[ext-1326:345ms]
2026/12/30 05:53:56.720219 extension_source_variants extension_id=1326 package="eu.kanade.tachiyomi.extension.pt.duoscans" preferred_source_id=5738568067614123099 mappings=[5738568067614123099:"pt-BR"]
2026/12/30 05:53:57.128780 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=248 extensions=1 succeeded=1 failed=0 slowest=[ext-1327:247ms]
2026/12/30 05:53:57.129871 extension_source_variants extension_id=1327 package="eu.kanade.tachiyomi.extension.pt.egotoons" preferred_source_id=4749792168996703143 mappings=[4749792168996703143:"pt-BR"]
2026/12/30 05:53:57.707416 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=181 extensions=1 succeeded=1 failed=0 slowest=[ext-382:179ms]
2026/12/30 05:53:57.711320 extension_source_variants extension_id=382 package="eu.kanade.tachiyomi.extension.en.flamecomics" preferred_source_id=8531542650987673943 mappings=[8531542650987673943:"en"]
2026/12/30 05:53:58.787946 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=524 extensions=1 succeeded=1 failed=0 slowest=[ext-1335:523ms]
2026/12/30 05:53:58.788556 extension_source_variants extension_id=1335 package="eu.kanade.tachiyomi.extension.pt.galaxscanlator" preferred_source_id=5553519415877811746 mappings=[5553519415877811746:"pt-BR"]
2026/12/30 05:53:59.104776 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=126 extensions=1 succeeded=1 failed=0 slowest=[ext-1336:125ms]
2026/12/30 05:53:59.105824 extension_source_variants extension_id=1336 package="eu.kanade.tachiyomi.extension.pt.geasscomics" preferred_source_id=7839519253265657488 mappings=[7839519253265657488:"pt-BR"]
2026/12/30 05:53:59.936710 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=101 extensions=1 succeeded=1 failed=0 slowest=[ext-1353:101ms]
2026/12/30 05:53:59.938032 extension_source_variants extension_id=1353 package="eu.kanade.tachiyomi.extension.pt.hqnow" preferred_source_id=1639829368022947378 mappings=[1639829368022947378:"pt-BR"]
2026/12/30 05:54:00.790577 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=309 extensions=1 succeeded=1 failed=0 slowest=[ext-1340:309ms]
2026/12/30 05:54:00.791887 extension_source_variants extension_id=1340 package="eu.kanade.tachiyomi.extension.pt.hentaidatia" preferred_source_id=4905141450496874891 mappings=[4905141450496874891:"pt-BR"]
2026/12/30 05:54:01.000262 extension_source_variants_startup status=unavailable extension_id=1840 package="eu.kanade.tachiyomi.extension.all.kagane" reason=missing-local-extension-jar
2026/12/30 05:54:01.294840 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=293 extensions=1 succeeded=1 failed=0 slowest=[ext-1360:293ms]
2026/12/30 05:54:01.296081 extension_source_variants extension_id=1360 package="eu.kanade.tachiyomi.extension.pt.kuromangas" preferred_source_id=73579729889528478 mappings=[73579729889528478:"pt-BR"]
2026/12/30 05:54:01.648666 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=343 extensions=1 succeeded=1 failed=0 slowest=[ext-1363:343ms]
2026/12/30 05:54:01.649402 extension_source_variants extension_id=1363 package="eu.kanade.tachiyomi.extension.pt.leitorreverse" preferred_source_id=3373598802026857820 mappings=[3373598802026857820:"pt-BR"]
2026/12/30 05:54:01.964477 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=129 extensions=1 succeeded=1 failed=0 slowest=[ext-1362:128ms]
2026/12/30 05:54:01.965952 extension_source_variants extension_id=1362 package="eu.kanade.tachiyomi.extension.pt.leitordemangas" preferred_source_id=7503746561325156612 mappings=[7503746561325156612:"pt-BR"]
2026/12/30 05:54:03.950000 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=156 extensions=1 succeeded=1 failed=0 slowest=[ext-1364:156ms]
2026/12/30 05:54:03.950986 extension_source_variants extension_id=1364 package="eu.kanade.tachiyomi.extension.pt.leituramanga" preferred_source_id=1445343849143422351 mappings=[1445343849143422351:"pt-BR"]
2026/12/30 05:54:04.417711 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=86 extensions=1 succeeded=1 failed=0 slowest=[ext-1367:86ms]
2026/12/30 05:54:04.418732 extension_source_variants extension_id=1367 package="eu.kanade.tachiyomi.extension.pt.lycantoons" preferred_source_id=9117178890425713139 mappings=[9117178890425713139:"pt-BR"]
2026/12/30 05:54:04.741993 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=54 extensions=1 succeeded=1 failed=0 slowest=[ext-1368:53ms]
2026/12/30 05:54:04.745251 extension_source_variants extension_id=1368 package="eu.kanade.tachiyomi.extension.pt.maidscan" preferred_source_id=7624757094973334315 mappings=[7624757094973334315:"pt-BR"]
2026/12/30 05:54:05.184213 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=318 extensions=1 succeeded=1 failed=0 slowest=[ext-103:317ms]
2026/12/30 05:54:05.185750 extension_source_variants extension_id=103 package="eu.kanade.tachiyomi.extension.all.mangaball" preferred_source_id=1448906013733277368 mappings=[1448906013733277368:"en",5763592680824441822:"ar",8745608410209813897:"bg",215476983335793342:"bn",9084885867242726177:"ca",7169636154814402936:"cs",3523848676838462162:"da",1966498126669070992:"de",5586454452949519981:"el",2111498029521981284:"es",5041529786391483797:"fa",5403969342368317365:"fi",4804845656972446863:"fr",2439898977058946574:"he",3325308670866777803:"hi",34408487862399605:"hu",2825403839562372201:"id",3556430745170330371:"it",7073775592097997189:"is",3534664804437641640:"ja",6595061459576629533:"ko",8772354233322170397:"kn",4574102257618973368:"ml",8221555371810647857:"ms",615885128031081811:"ne",5484157652338210397:"nl",3777339391626194173:"no",5768573366655393544:"pl",35546023386335815:"pt-BR",3357030332736127152:"ro",7203647082681930008:"ru",8131533018433339643:"sk",1966275254426034210:"sl",7985165645382797194:"sq",4654428466578189678:"sr",4940984854904039527:"sv",1133911619191823359:"ta",6778483817278233868:"th",8648105733020574748:"tr",6193642890428176406:"uk",117702463567484484:"vi",1555837267200004397:"zh"]
2026/12/30 05:54:07.282315 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=281 extensions=1 succeeded=1 failed=0 slowest=[ext-1370:280ms]
2026/12/30 05:54:07.283074 extension_source_variants extension_id=1370 package="eu.kanade.tachiyomi.extension.pt.mangaflix" preferred_source_id=6813136769153267900 mappings=[6813136769153267900:"pt-BR"]
2026/12/30 05:54:08.404613 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=210 extensions=1 succeeded=1 failed=0 slowest=[ext-1372:210ms]
2026/12/30 05:54:08.406102 extension_source_variants extension_id=1372 package="eu.kanade.tachiyomi.extension.pt.mangalivreblog" preferred_source_id=588678420372440028 mappings=[588678420372440028:"pt-BR"]
2026/12/30 05:54:08.880092 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=110 extensions=1 succeeded=1 failed=0 slowest=[ext-1374:109ms]
2026/12/30 05:54:08.881945 extension_source_variants extension_id=1374 package="eu.kanade.tachiyomi.extension.pt.manganyx" preferred_source_id=5545056451990986567 mappings=[5545056451990986567:"pt-BR"]
2026/12/30 05:54:10.312295 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=145 extensions=1 succeeded=1 failed=0 slowest=[ext-1375:144ms]
2026/12/30 05:54:10.313852 extension_source_variants extension_id=1375 package="eu.kanade.tachiyomi.extension.pt.mangaonline" preferred_source_id=2253598980094211710 mappings=[2253598980094211710:"pt-BR"]
2026/12/30 05:54:10.687990 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=170 extensions=1 succeeded=1 failed=0 slowest=[ext-1377:170ms]
2026/12/30 05:54:10.689428 extension_source_variants extension_id=1377 package="eu.kanade.tachiyomi.extension.pt.mangastop" preferred_source_id=924359643993288771 mappings=[924359643993288771:"pt-BR"]
2026/12/30 05:54:11.089393 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=175 extensions=1 succeeded=1 failed=0 slowest=[ext-1369:174ms]
2026/12/30 05:54:11.090702 extension_source_variants extension_id=1369 package="eu.kanade.tachiyomi.extension.pt.mangadash" preferred_source_id=4579000402227688678 mappings=[4579000402227688678:"pt-BR"]
2026/12/30 05:54:11.533084 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=331 extensions=1 succeeded=1 failed=0 slowest=[ext-106:330ms]
2026/12/30 05:54:11.534531 extension_source_variants extension_id=106 package="eu.kanade.tachiyomi.extension.all.mangadex" preferred_source_id=2499283573021220255 mappings=[2499283573021220255:"en",6404943692147160087:"all",4638673959522768501:"af",987803387023224960:"sq",3339599426223341161:"ar",9127464796236242233:"az",1553736397938752611:"eu",3601180820582582605:"be",4150470519566206911:"bn",5463447640980279236:"bg",1347402746269051958:"my",5860541308324630662:"ca",5148895169070562838:"zh-Hans",1493666528525752601:"zh-Hant",2072928884077964642:"cv",8548374501079910130:"hr",3578612018159256808:"cs",425785191804166217:"da",6750440049024086587:"nl",2819252027406613931:"eo",8773024089257004344:"et",8578871918181236609:"fil",8254121249433835847:"fi",4505830566611664829:"fr",8952567078513962586:"ka",5098537545549490547:"de",3260701926561129943:"el",1424273154577029558:"he",6840513937945146538:"hi",4284949320785450865:"hu",3686775439235747344:"ga",3807502156582598786:"id",1952071260038453057:"it",1411768577036936240:"ja",1573550798452063564:"jv",8884149958776527952:"kk",3285208643537017688:"ko",764587568075398530:"la",737986167355114438:"lt",1471784905273036181:"ms",5967745367608513818:"mn",954368055061084457:"ne",4872213291993424667:"no",3781216447842245147:"fa",8033579885162383068:"pl",2655149515337070132:"pt-BR",5189216366882819742:"pt",4774459486579224459:"ro",2098905203823335614:"ru",3507378005483435886:"sr",2875503798326600410:"sk",4938773340256184018:"es-419",6400665728063187402:"es",1145824452519314725:"sv",4273071356706429527:"ta",6886894829142702925:"te",1713554459881080228:"th",3846770256925560569:"tr",5779037855201976894:"uk",72800122520214493:"ur",2838715564514827672:"uz",9194073792736219759:"vi"]
2026/12/30 05:54:12.634028 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=334 extensions=1 succeeded=1 failed=0 slowest=[ext-505:334ms]
2026/12/30 05:54:12.636209 extension_source_variants extension_id=505 package="eu.kanade.tachiyomi.extension.en.mangadotnet" preferred_source_id=5900936305360403385 mappings=[5900936305360403385:"en",5133570518916566066:"ar",4728703871864086205:"bn",4621039982977056475:"bg",8689086897953658974:"my",4593442970144109426:"zh",2076066796458496830:"zh-Hant",182506561627032263:"cs",522919629093846860:"da",5339181991315919474:"nl",5536176722691621839:"tl",7568879765052968178:"fi",6544312035114371248:"fr",7781185259229560796:"ka",1739134904773959471:"de",6280808899001059050:"el",7524478288761759786:"he",4686432307246610016:"hi",2744567066632059507:"hu",8591108444263884327:"id",8788147393700258423:"it",2305771977147956314:"ja",8733946525904795862:"ko",5980076819966447323:"la",3456620422576095825:"lt",2379671138411944871:"ms",9192319104809604483:"mn",2111970709663576933:"no",6840185760082019759:"fa",516446519459282312:"pl",1374245104599191336:"pt",6883842335519142390:"pt-BR",7223291528565862680:"ro",8911989140118399619:"ru",1356109540530417190:"es",5046796980408019790:"es-419",4958143963089747877:"sv",8348427309728988846:"th",5964430973280552505:"tr",3578850460057110410:"uk",3741155905873931805:"vi",2441838299826051230:"zu",7865090004429530491:"zh-tw",4921151708715305490:"yo",5601626490491985162:"uz",7589823463254376799:"ur",8728081113036876931:"tk",5231909047029777422:"to",2687394203984331406:"ti",8979608222684527323:"te",1532736845269879240:"ta",3300379104794255539:"tg",9084839605166631973:"ss",5128179410899824788:"sw",3424023259825994677:"so",4524523410546767783:"sl",906841171861851373:"sk",5151209771353483688:"si",4791489272679823459:"sd",667651300545386994:"sn",1437553406755071980:"st",5247335489585035333:"sh",2958846473073557482:"sr",6438885774622850088:"sm",7682832424883392487:"rm",852113960420602047:"ps",5594683159745082451:"ny",1388001857060182903:"ne",4385496560007026082:"mo",2403752440512665902:"mr",1243113298307153697:"mi",763520574319176694:"mt",2065097680931770063:"ml",3095899732404101103:"mg",3378671539429193821:"mk",7371980305504255093:"lb",6496021153361901915:"lv",2817234851765014214:"lo",6432074668689969261:"ky",642272481774520917:"ku",3501653098098324330:"kk",735891950196570992:"kn",2450590764399511282:"jv",1990999442874191049:"ga",1212617635525738382:"ig",7457818185508918624:"is",7370016116750489216:"ha",4906990011623468194:"ht",7777361906352556467:"gu",2649563537157849825:"gn",9161576604389142963:"gl",403504858442756278:"fo",7085366320872721673:"et",3900938574086240284:"eo",6919139667129890361:"hr",466560170889971500:"cv",1104434747623062236:"ceb",4126429070202050423:"ca",6558905765171140287:"km",2106727426891515868:"bs",6349207918477337222:"be",2365190675047124388:"eu",8740468699151734392:"az",3389751853142685462:"hy",1214640310680383515:"am",5004953853361383266:"sq",626361877295636066:"af",4735885360393755385:"ab"]
2026/12/30 05:54:14.271187 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=351 extensions=1 succeeded=1 failed=0 slowest=[ext-509:351ms]
2026/12/30 05:54:14.272279 extension_source_variants extension_id=509 package="eu.kanade.tachiyomi.extension.en.mangafox" preferred_source_id=6484561431658238800 mappings=[6484561431658238800:"en"]
2026/12/30 05:54:15.249053 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=463 extensions=1 succeeded=1 failed=0 slowest=[ext-510:462ms]
2026/12/30 05:54:15.249983 extension_source_variants extension_id=510 package="eu.kanade.tachiyomi.extension.en.mangafoxfun" preferred_source_id=8144054169452081697 mappings=[8144054169452081697:"en"]
2026/12/30 05:54:15.473831 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=109 extensions=1 succeeded=1 failed=0 slowest=[ext-517:109ms]
2026/12/30 05:54:15.474731 extension_source_variants extension_id=517 package="eu.kanade.tachiyomi.extension.en.mangahereonl" preferred_source_id=3901872639081578162 mappings=[3901872639081578162:"en"]
2026/12/30 05:54:15.688424 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=167 extensions=1 succeeded=1 failed=0 slowest=[ext-520:167ms]
2026/12/30 05:54:15.688977 extension_source_variants extension_id=520 package="eu.kanade.tachiyomi.extension.en.mangahubio" preferred_source_id=4758858684982406533 mappings=[4758858684982406533:"en"]
2026/12/30 05:54:15.813293 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=46 extensions=1 succeeded=1 failed=0 slowest=[ext-538:45ms]
2026/12/30 05:54:15.814096 extension_source_variants extension_id=538 package="eu.kanade.tachiyomi.extension.en.mangapill" preferred_source_id=8448310129093543312 mappings=[8448310129093543312:"en"]
2026/12/30 05:54:16.006081 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=106 extensions=1 succeeded=1 failed=0 slowest=[ext-516:106ms]
2026/12/30 05:54:16.007321 extension_source_variants extension_id=516 package="eu.kanade.tachiyomi.extension.en.mangahere" preferred_source_id=2 mappings=[2:"en"]
2026/12/30 05:54:16.250440 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=184 extensions=1 succeeded=1 failed=0 slowest=[ext-521:184ms]
2026/12/30 05:54:16.251144 extension_source_variants extension_id=521 package="eu.kanade.tachiyomi.extension.en.mangakakalot" preferred_source_id=2528986671771677900 mappings=[2528986671771677900:"en"]
2026/12/30 05:54:16.688653 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=216 extensions=1 succeeded=1 failed=0 slowest=[ext-522:215ms]
2026/12/30 05:54:16.689655 extension_source_variants extension_id=522 package="eu.kanade.tachiyomi.extension.en.mangakakalotfun" preferred_source_id=6491120161556233904 mappings=[6491120161556233904:"en"]
2026/12/30 05:54:17.262735 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=564 extensions=1 succeeded=1 failed=0 slowest=[ext-1376:563ms]
2026/12/30 05:54:17.263854 extension_source_variants extension_id=1376 package="eu.kanade.tachiyomi.extension.pt.mangasbrasuka" preferred_source_id=9021069622172695017 mappings=[9021069622172695017:"pt-BR"]
2026/12/30 05:54:21.967647 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=391 extensions=1 succeeded=1 failed=0 slowest=[ext-558:391ms]
2026/12/30 05:54:21.968754 extension_source_variants extension_id=558 package="eu.kanade.tachiyomi.extension.en.manhwa18" preferred_source_id=28198508135984457 mappings=[28198508135984457:"en"]
2026/12/30 05:54:22.289098 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=87 extensions=1 succeeded=1 failed=0 slowest=[ext-125:86ms]
2026/12/30 05:54:22.290788 extension_source_variants extension_id=125 package="eu.kanade.tachiyomi.extension.all.manhwa18net" preferred_source_id=687150405919946955 mappings=[687150405919946955:"en"]
2026/12/30 05:54:22.475477 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=141 extensions=1 succeeded=1 failed=0 slowest=[ext-599:140ms]
2026/12/30 05:54:22.476758 extension_source_variants extension_id=599 package="eu.kanade.tachiyomi.extension.en.myreadingcomic" preferred_source_id=2242106898634732967 mappings=[2242106898634732967:"en"]
2026/12/30 05:54:22.806366 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=203 extensions=1 succeeded=1 failed=0 slowest=[ext-137:203ms]
2026/12/30 05:54:22.807366 extension_source_variants extension_id=137 package="eu.kanade.tachiyomi.extension.all.namicomi" preferred_source_id=6815287454679474132 mappings=[6815287454679474132:"en",7830959603474646022:"ar",7871287213449294583:"bg",5335008997233394468:"ca",1163192659786040070:"zh-Hans",7859611418350123856:"zh-Hant",2037282477963681758:"cs",7548417938714777333:"da",7846542287071503597:"fil",2688801006759321823:"fr",6619013782987672377:"de",961340698570426919:"he",5974308089281665684:"hi",7787558791584052317:"hu",1325956500558078102:"id",5975471501347973768:"it",6873060443067341608:"ja",1524915323009957887:"ko",6113965282317121452:"ms",5296681357952677059:"pl",1401973320108574400:"pt-BR",4804474291848639489:"pt",296214928329015811:"ru",3720618907480183068:"es-419",7482985666811016125:"es",6825567325220655211:"th",1404231504220588104:"tr",7458865308108369667:"uk"]
2026/12/30 05:54:23.712467 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=593 extensions=1 succeeded=1 failed=0 slowest=[ext-1390:592ms]
2026/12/30 05:54:23.713483 extension_source_variants extension_id=1390 package="eu.kanade.tachiyomi.extension.pt.nexusmangas" preferred_source_id=3647960912061862872 mappings=[3647960912061862872:"pt-BR"]
2026/12/30 05:54:24.187023 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=112 extensions=1 succeeded=1 failed=0 slowest=[ext-1413:111ms]
2026/12/30 05:54:24.187297 extension_source_variants extension_id=1413 package="eu.kanade.tachiyomi.extension.pt.spectralscan" preferred_source_id=5304928452449566995 mappings=[5304928452449566995:"pt-BR"]
2026/12/30 05:54:24.676736 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=72 extensions=1 succeeded=1 failed=0 slowest=[ext-144:72ms]
2026/12/30 05:54:24.678757 extension_source_variants extension_id=144 package="eu.kanade.tachiyomi.extension.all.niadd" preferred_source_id=6237269852978906906 mappings=[6237269852978906906:"en",7623485147777438032:"pt-BR",1369970040009723082:"es",8223107200339513324:"it",1044418267385230402:"ru",3358885026101433827:"de",2892666872128744723:"fr"]
2026/12/30 05:54:24.990685 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=294 extensions=1 succeeded=1 failed=0 slowest=[ext-148:294ms]
2026/12/30 05:54:24.991672 extension_source_variants extension_id=148 package="eu.kanade.tachiyomi.extension.all.onisaga" preferred_source_id=2644848669022862951 mappings=[2644848669022862951:"en",8616495687402045560:"all",5431409047697637162:"fr",5205171098698400162:"ja",5348722599884573141:"pt-BR",3793216737618759530:"pt",5869426157802671832:"es-419",9030342464252097773:"es"]
2026/12/30 05:54:25.189124 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=180 extensions=1 succeeded=1 failed=0 slowest=[ext-1398:179ms]
2026/12/30 05:54:25.190712 extension_source_variants extension_id=1398 package="eu.kanade.tachiyomi.extension.pt.pizzariascan" preferred_source_id=3359822911747375789 mappings=[3359822911747375789:"pt-BR"]
2026/12/30 05:54:25.424797 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=226 extensions=1 succeeded=1 failed=0 slowest=[ext-1400:226ms]
2026/12/30 05:54:25.426256 extension_source_variants extension_id=1400 package="eu.kanade.tachiyomi.extension.pt.pointzerotoons" preferred_source_id=2210021497257492329 mappings=[2210021497257492329:"pt-BR"]
2026/12/30 05:54:25.623285 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=139 extensions=1 succeeded=1 failed=0 slowest=[ext-651:139ms]
2026/12/30 05:54:25.624079 extension_source_variants extension_id=651 package="eu.kanade.tachiyomi.extension.en.readcomicsonline" preferred_source_id=7185601298150078890 mappings=[7185601298150078890:"en"]
2026/12/30 05:54:25.707850 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=76 extensions=1 succeeded=1 failed=0 slowest=[ext-652:76ms]
2026/12/30 05:54:25.708312 extension_source_variants extension_id=652 package="eu.kanade.tachiyomi.extension.en.readcomicsonlinelol" preferred_source_id=3920948196044407056 mappings=[3920948196044407056:"en"]
2026/12/30 05:54:26.252176 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=107 extensions=1 succeeded=1 failed=0 slowest=[ext-1407:107ms]
2026/12/30 05:54:26.252601 extension_source_variants extension_id=1407 package="eu.kanade.tachiyomi.extension.pt.risentoons" preferred_source_id=4905131080278546043 mappings=[4905131080278546043:"pt-BR"]
2026/12/30 05:54:26.313216 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=50 extensions=1 succeeded=1 failed=0 slowest=[ext-1355:50ms]
2026/12/30 05:54:26.313924 extension_source_variants extension_id=1355 package="eu.kanade.tachiyomi.extension.pt.imperiodabritannia" preferred_source_id=7355004027880350247 mappings=[7355004027880350247:"pt-BR"]
2026/12/30 05:54:26.386532 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=64 extensions=1 succeeded=1 failed=0 slowest=[ext-1409:64ms]
2026/12/30 05:54:26.387448 extension_source_variants extension_id=1409 package="eu.kanade.tachiyomi.extension.pt.saikaiscan" preferred_source_id=273341846992513187 mappings=[273341846992513187:"pt-BR"]
2026/12/30 05:54:26.567308 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=148 extensions=1 succeeded=1 failed=0 slowest=[ext-169:148ms]
2026/12/30 05:54:26.568587 extension_source_variants extension_id=169 package="eu.kanade.tachiyomi.extension.all.saymanhwa" preferred_source_id=160957764321519511 mappings=[160957764321519511:"en",7915151531599641879:"ar",8656057657953253875:"ar",718198470352266702:"de",2359706315597130352:"de",2550435243743833052:"en",4746791862486594870:"es",1068327431025196131:"es",8842126332542772866:"fil",9102369228946215108:"fil",1085765242853690038:"fr",2543172976701949017:"fr",2860030111448556554:"id",7296443789601785456:"id",3346867097478116902:"ja",8859801074806913109:"ja",6718937619873538111:"pt",2446410753629858618:"pt",3836842608420894997:"th",3919309447326796331:"th",8278038049426902994:"vi",3058494338487277477:"vi",6326978194357900073:"zh-Hans",6142980169750450846:"zh-Hans",9161706686520081002:"zh-Hant",2965005857105803235:"zh-Hant"]
2026/12/30 05:54:26.746301 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=53 extensions=1 succeeded=1 failed=0 slowest=[ext-1411:53ms]
2026/12/30 05:54:26.747806 extension_source_variants extension_id=1411 package="eu.kanade.tachiyomi.extension.pt.shiraiscans" preferred_source_id=8366859060427643716 mappings=[8366859060427643716:"pt-BR"]
2026/12/30 05:54:26.822312 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=65 extensions=1 succeeded=1 failed=0 slowest=[ext-1418:64ms]
2026/12/30 05:54:26.822312 extension_source_variants extension_id=1418 package="eu.kanade.tachiyomi.extension.pt.superhq" preferred_source_id=8618551173246946816 mappings=[8618551173246946816:"pt-BR"]
2026/12/30 05:54:26.939946 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=103 extensions=1 succeeded=1 failed=0 slowest=[ext-1419:103ms]
2026/12/30 05:54:26.941429 extension_source_variants extension_id=1419 package="eu.kanade.tachiyomi.extension.pt.taimumangas" preferred_source_id=8914871231496469978 mappings=[8914871231496469978:"pt-BR"]
2026/12/30 05:54:27.297832 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=319 extensions=1 succeeded=1 failed=0 slowest=[ext-1422:318ms]
2026/12/30 05:54:27.299002 extension_source_variants extension_id=1422 package="eu.kanade.tachiyomi.extension.pt.taosect" preferred_source_id=784276282691018699 mappings=[784276282691018699:"pt-BR"]
2026/12/30 05:54:27.479724 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=124 extensions=1 succeeded=1 failed=0 slowest=[ext-1371:123ms]
2026/12/30 05:54:27.480787 extension_source_variants extension_id=1371 package="eu.kanade.tachiyomi.extension.pt.mangalivre" preferred_source_id=2834885536325274328 mappings=[2834885536325274328:"pt-BR"]
2026/12/30 05:54:27.593510 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=106 extensions=1 succeeded=1 failed=0 slowest=[ext-1427:105ms]
2026/12/30 05:54:27.594544 extension_source_variants extension_id=1427 package="eu.kanade.tachiyomi.extension.pt.traducoesdolipe" preferred_source_id=3650511144741653873 mappings=[3650511144741653873:"pt-BR"]
2026/12/30 05:54:27.702161 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=100 extensions=1 succeeded=1 failed=0 slowest=[ext-1428:99ms]
2026/12/30 05:54:27.702937 extension_source_variants extension_id=1428 package="eu.kanade.tachiyomi.extension.pt.tsundokutraducoes" preferred_source_id=2091088265283814173 mappings=[2091088265283814173:"pt-BR"]
2026/12/30 05:54:27.917948 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=67 extensions=1 succeeded=1 failed=0 slowest=[ext-1430:67ms]
2026/12/30 05:54:27.918950 extension_source_variants extension_id=1430 package="eu.kanade.tachiyomi.extension.pt.vegitoons" preferred_source_id=7104462396017692362 mappings=[7104462396017692362:"pt-BR"]
2026/12/30 05:54:28.056724 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=129 extensions=1 succeeded=1 failed=0 slowest=[ext-753:128ms]
2026/12/30 05:54:28.057490 extension_source_variants extension_id=753 package="eu.kanade.tachiyomi.extension.en.weebcentral" preferred_source_id=2131019126180322627 mappings=[2131019126180322627:"en"]
2026/12/30 05:54:28.269421 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=172 extensions=1 succeeded=1 failed=0 slowest=[ext-197:172ms]
2026/12/30 05:54:28.271031 extension_source_variants extension_id=197 package="eu.kanade.tachiyomi.extension.all.xcomic" preferred_source_id=1951931397842101209 mappings=[1951931397842101209:"en",7503768123990313103:"all",2216072015554312879:"fr",572420542053895720:"es",6439485858797526203:"es-419",8533093209370387548:"pt",1660243857802336382:"pt-BR",8216866031691391623:"ja",6880113725177268823:"ko",2745995474917358674:"zh",7613068814739763778:"zh-Hant",6988172276198305441:"ru",3342417417593468107:"id",5728564989597951801:"af",5553485924656356372:"sq",1056878809650357054:"ar",5327289751828743191:"az",7523608306021299096:"be",6254472971589097316:"bn",2273537187174793317:"bg",4724913414181893079:"my",7688084400938949137:"km",1397059280149027571:"ca",6682070255174061291:"ceb",2613927518629217319:"hr",4176156175816655300:"cs",7194363928743278896:"cv",4542123677259112068:"da",5159790660090858526:"nl",4237179401763840936:"et",2125420972287630427:"eo",8171598833682246858:"eu",5444937582138684030:"fil",4278174372753762939:"fi",1259989312146662534:"ka",780073044470059268:"de",2610384477305802087:"el",1260385570722906246:"gu",1981608347047307401:"he",3943603818795183482:"hi",1768336766100079834:"hu",8671928911161063890:"is",6247109808466815737:"ga",39492592969752036:"gl",7006606499227655211:"it",9103598443106676547:"jv",5662825458844463537:"kk",5513250945759736859:"la",5873548813612603937:"lv",7669766997961625074:"lt",7225841250679865793:"ms",9161882230332210842:"ml",8815142912334455952:"mr",2785458817444909955:"mo",2969083037541457169:"mn",7708594112065781714:"ne",2990284342797257304:"no",771703135489548626:"fa",847318645250524482:"pl",4676314052275465233:"ro",3866187795273682124:"sr",2763632522440069842:"sh",2334798442696489929:"ss",837476130197093292:"si",2930316817181494078:"sk",340134905673471737:"sl",5793474496376459492:"sv",5554000687864573164:"ta",3308329928237254709:"te",6507587179337765602:"th",6593451456647607548:"tr",2213301583269440589:"uk",1367173742044652281:"ur",2649592580793982649:"uz",4245057044546585936:"vi",7623598553676151454:"zu",2042352429095291511:"other"]
2026/12/30 05:54:29.371419 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=133 extensions=1 succeeded=1 failed=0 slowest=[ext-758:132ms]
2026/12/30 05:54:29.371566 extension_source_variants extension_id=758 package="eu.kanade.tachiyomi.extension.en.xoxocomics" preferred_source_id=2385956107618754468 mappings=[2385956107618754468:"en"]
2026/12/30 05:54:29.435057 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=55 extensions=1 succeeded=1 failed=0 slowest=[ext-1415:54ms]
2026/12/30 05:54:29.435791 extension_source_variants extension_id=1415 package="eu.kanade.tachiyomi.extension.pt.sssscanlator" preferred_source_id=1497838059713668619 mappings=[1497838059713668619:"pt-BR"]
2026/12/30 05:54:29.525928 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=84 extensions=1 succeeded=1 failed=0 slowest=[ext-769:83ms]
2026/12/30 05:54:29.527159 extension_source_variants extension_id=769 package="eu.kanade.tachiyomi.extension.en.zipcomic" preferred_source_id=5701332871722346370 mappings=[5701332871722346370:"en"]
2026/12/30 05:54:29.533666 extension_source_variants_startup status=partial installed=76 inspected=75 persisted=75 skipped=1 failed=0
2026/12/30 05:54:29.533666 extension_source_variants_startup duration_ms=76031
2026/12/30 05:54:29.553542 startup: opening Moku Sync
2026/12/30 05:54:29.564906 startup: Moku Sync ready
2026/12/30 05:54:29.564906 moku-sync: other devices pair and sync on port 6008
2026/12/30 05:54:30.066981 cover_source_perf media_id=4 source=none status=no_public_candidate duration_ms=96
2026/12/30 05:54:30.066981 cover_warmup media_id=4 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:30.129821 cover_candidate_perf media_id=3 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=62 status=error
2026/12/30 05:54:30.134990 cover_candidate_perf media_id=3 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:30.134990 cover_source_perf media_id=3 source=none status=fetch_error duration_ms=164
2026/12/30 05:54:30.134990 cover 3: fetching https://mangabr-p.b-cdn.net/ddc0564ba53202a3642982792935e48c/cover.webp: status 403
2026/12/30 05:54:30.134990 cover_warmup media_id=3 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:30.317060 cover_source_perf media_id=5 source=cover_local_path status=cache_hit duration_ms=250
2026/12/30 05:54:30.317060 cover_warmup media_id=5 status=saved
2026/12/30 05:54:30.360321 cover_source_perf media_id=2 source=cover_local_path status=cache_hit duration_ms=389
2026/12/30 05:54:30.360321 cover_warmup media_id=2 status=saved
2026/12/30 05:54:30.361539 cover_source_perf media_id=1 source=cover_local_path status=cache_hit duration_ms=390
2026/12/30 05:54:30.361539 cover_warmup media_id=1 status=saved
2026/12/30 05:54:30.390908 cover_candidate_perf media_id=3 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:30.395552 cover_candidate_perf media_id=3 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=4 status=error
2026/12/30 05:54:30.395552 cover_source_perf media_id=3 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:30.395552 cover 3: fetching https://mangabr-p.b-cdn.net/ddc0564ba53202a3642982792935e48c/cover.webp: status 403
2026/12/30 05:54:30.395552 cover_warmup media_id=3 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:30.435261 cover_source_perf media_id=6 source=cover_local_path status=cache_hit duration_ms=118
2026/12/30 05:54:30.435261 cover_warmup media_id=6 status=saved
2026/12/30 05:54:30.501384 cover_source_perf media_id=7 source=cover_local_path status=cache_hit duration_ms=141
2026/12/30 05:54:30.501384 cover_warmup media_id=7 status=saved
2026/12/30 05:54:30.507859 cover_source_perf media_id=8 source=cover_local_path status=cache_hit duration_ms=146
2026/12/30 05:54:30.507859 cover_warmup media_id=8 status=saved
2026/12/30 05:54:30.577227 cover_source_perf media_id=9 source=cover_local_path status=cache_hit duration_ms=141
2026/12/30 05:54:30.577227 cover_warmup media_id=9 status=saved
2026/12/30 05:54:30.641958 cover_warmup media_id=264 status=missing-candidate
2026/12/30 05:54:30.691074 cover_source_perf media_id=11 source=cover_local_path status=cache_hit duration_ms=183
2026/12/30 05:54:30.691074 cover_warmup media_id=11 status=saved
2026/12/30 05:54:30.746236 cover_source_perf media_id=10 source=cover_local_path status=cache_hit duration_ms=244
2026/12/30 05:54:30.747059 cover_warmup media_id=10 status=saved
2026/12/30 05:54:30.782439 cover_source_perf media_id=12 source=cover_local_path status=cache_hit duration_ms=205
2026/12/30 05:54:30.782439 cover_warmup media_id=12 status=saved
2026/12/30 05:54:30.814368 cover_source_perf media_id=13 source=cover_local_path status=cache_hit duration_ms=123
2026/12/30 05:54:30.814368 cover_warmup media_id=13 status=saved
2026/12/30 05:54:30.865844 cover_source_perf media_id=14 source=cover_local_path status=cache_hit duration_ms=118
2026/12/30 05:54:30.865990 cover_warmup media_id=14 status=saved
2026/12/30 05:54:30.922937 cover_source_perf media_id=16 source=cover_local_path status=cache_hit duration_ms=108
2026/12/30 05:54:30.922937 cover_warmup media_id=16 status=saved
2026/12/30 05:54:31.071800 cover_source_perf media_id=17 source=cover_local_path status=cache_hit duration_ms=205
2026/12/30 05:54:31.071800 cover_warmup media_id=17 status=saved
2026/12/30 05:54:31.081378 cover_source_perf media_id=18 source=cover_local_path status=cache_hit duration_ms=158
2026/12/30 05:54:31.081378 cover_warmup media_id=18 status=saved
2026/12/30 05:54:31.123860 cover_source_perf media_id=19 source=cover_local_path status=cache_hit duration_ms=52
2026/12/30 05:54:31.123860 cover_warmup media_id=19 status=saved
2026/12/30 05:54:31.142700 cover_source_perf media_id=20 source=cover_local_path status=cache_hit duration_ms=61
2026/12/30 05:54:31.142700 cover_warmup media_id=20 status=saved
2026/12/30 05:54:31.401298 cover_candidate_perf media_id=3 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=4 status=error
2026/12/30 05:54:31.406301 cover_candidate_perf media_id=3 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:31.406301 cover_source_perf media_id=3 source=none status=fetch_error duration_ms=9
2026/12/30 05:54:31.406301 cover 3: fetching https://mangabr-p.b-cdn.net/ddc0564ba53202a3642982792935e48c/cover.webp: status 403
2026/12/30 05:54:31.406301 cover_warmup media_id=3 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:31.727907 cover_candidate_perf media_id=15 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=944 status=error
2026/12/30 05:54:32.069941 cover_candidate_perf media_id=15 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=342 status=error
2026/12/30 05:54:32.069941 cover_source_perf media_id=15 source=none status=fetch_error duration_ms=1287
2026/12/30 05:54:32.069941 cover 15: fetching https://hentaiteca.net/wp-content/uploads/2025/01/imgi_51_11722_572ne659a84I1g7T3i838av133378s64F26lZ875xV8qgFb5h1u87kvqe1590pu9_waifu2x_noise0_scale2x-193x278.png: status 404
2026/12/30 05:54:32.069941 cover_warmup media_id=15 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:32.281963 cover_candidate_perf media_id=23 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=874 status=error
2026/12/30 05:54:32.650879 cover_candidate_perf media_id=23 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=368 status=error
2026/12/30 05:54:32.650879 cover_source_perf media_id=23 source=none status=fetch_error duration_ms=1244
2026/12/30 05:54:32.650879 cover 23: fetching https://hentaiteca.net/wp-content/uploads/2025/07/ler-I-Will-Protect-the-Lady-hentai-online-193x278.jpg: status 404
2026/12/30 05:54:32.650879 cover_warmup media_id=23 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:32.715965 cover_candidate_perf media_id=15 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=395 status=error
2026/12/30 05:54:32.839557 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=25 extensions=1 succeeded=1 failed=0 slowest=[ext-1325:25ms]
2026/12/30 05:54:32.840983 extension_source_variants extension_id=1325 package="eu.kanade.tachiyomi.extension.pt.dropescan" preferred_source_id=7529658920665636296 mappings=[7529658920665636296:"pt-BR"]
2026/12/30 05:54:33.064680 cover_candidate_perf media_id=15 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=348 status=error
2026/12/30 05:54:33.064680 cover_source_perf media_id=15 source=none status=fetch_error duration_ms=743
2026/12/30 05:54:33.064680 cover 15: fetching https://hentaiteca.net/wp-content/uploads/2025/01/imgi_51_11722_572ne659a84I1g7T3i838av133378s64F26lZ875xV8qgFb5h1u87kvqe1590pu9_waifu2x_noise0_scale2x-193x278.png: status 404
2026/12/30 05:54:33.064680 cover_warmup media_id=15 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:33.253950 cover_candidate_perf media_id=23 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=352 status=error
2026/12/30 05:54:33.581184 cover_candidate_perf media_id=23 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=327 status=error
2026/12/30 05:54:33.581184 cover_source_perf media_id=23 source=none status=fetch_error duration_ms=679
2026/12/30 05:54:33.581184 cover 23: fetching https://hentaiteca.net/wp-content/uploads/2025/07/ler-I-Will-Protect-the-Lady-hentai-online-193x278.jpg: status 404
2026/12/30 05:54:33.581184 cover_warmup media_id=23 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:33.886273 [sandbox] [grpc-default-executor-0] WARN tsunagu.grpc.ExtensionServiceImpl - extension call failed [SOURCE_UNAVAILABLE]: The source request failed (IOException). (IOException: Read error: ssl=000001F049E54148: Failure in SSL library, usually a protocol error
error:10000458:SSL routines:OPENSSL_internal:TLSV1_ALERT_UNRECOGNIZED_NAME (D:\a\_temp\boringssl\ssl\tls_record.cc:49 <- SSLHandshakeException: Read error: ssl=000001F049E54148: Failure in SSL library, usually a protocol error
error:10000458:SSL routines:OPENSSL_internal:TLSV1_ALERT_UNRECOGNIZED_NAME (D:\a\_temp\boringssl\ssl\tls_record.cc:49 <- SSLProtocolException: Read error: ssl=000001F049E54148: Failure in SSL library, usually a protocol error
error:10000458:SSL routines:OPENSSL_internal:TLSV1_ALERT_UNRECOGNIZED_NAME (D:\a\_temp\boringssl\ssl\tls_record.cc:49)
2026/12/30 05:54:34.659460 cover_candidate_perf media_id=15 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=594 status=error
2026/12/30 05:54:35.005209 cover_candidate_perf media_id=15 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=345 status=error
2026/12/30 05:54:35.005209 cover_source_perf media_id=15 source=none status=fetch_error duration_ms=940
2026/12/30 05:54:35.005209 cover 15: fetching https://hentaiteca.net/wp-content/uploads/2025/01/imgi_51_11722_572ne659a84I1g7T3i838av133378s64F26lZ875xV8qgFb5h1u87kvqe1590pu9_waifu2x_noise0_scale2x-193x278.png: status 404
2026/12/30 05:54:35.005209 cover_warmup media_id=15 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:35.005792 cover_source_perf media_id=24 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:35.005792 cover_warmup media_id=24 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:35.011130 cover_candidate_perf media_id=25 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.016377 cover_candidate_perf media_id=25 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.016377 cover_source_perf media_id=25 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:35.016377 cover 25: fetching https://mangabr-p.b-cdn.net/ea0767155671a5afd5c73686f7e57a56/cover.avif: status 403
2026/12/30 05:54:35.016377 cover_warmup media_id=25 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:35.097532 cover_candidate_perf media_id=23 candidate=media.cover_path scheme=https host=hentaiteca.net duration_ms=515 status=error
2026/12/30 05:54:35.271747 cover_candidate_perf media_id=25 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.282246 cover_candidate_perf media_id=25 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=10 status=error
2026/12/30 05:54:35.282246 cover_source_perf media_id=25 source=none status=fetch_error duration_ms=15
2026/12/30 05:54:35.282246 cover 25: fetching https://mangabr-p.b-cdn.net/ea0767155671a5afd5c73686f7e57a56/cover.avif: status 403
2026/12/30 05:54:35.282246 cover_warmup media_id=25 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:35.523971 cover_candidate_perf media_id=23 candidate=media_sources.cover_url scheme=https host=hentaiteca.net duration_ms=426 status=error
2026/12/30 05:54:35.523971 cover_source_perf media_id=23 source=none status=fetch_error duration_ms=942
2026/12/30 05:54:35.523971 cover 23: fetching https://hentaiteca.net/wp-content/uploads/2025/07/ler-I-Will-Protect-the-Lady-hentai-online-193x278.jpg: status 404
2026/12/30 05:54:35.523971 cover_warmup media_id=23 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:35.529617 cover_candidate_perf media_id=26 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.534742 cover_candidate_perf media_id=26 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.534742 cover_source_perf media_id=26 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:35.534742 cover 26: fetching https://mangabr-p.b-cdn.net/e450612894d1173ef9ced2ae9dede779/cover.webp: status 403
2026/12/30 05:54:35.534742 cover_warmup media_id=26 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:35.790919 cover_candidate_perf media_id=26 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.795948 cover_candidate_perf media_id=26 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:35.795948 cover_source_perf media_id=26 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:35.795948 cover 26: fetching https://mangabr-p.b-cdn.net/e450612894d1173ef9ced2ae9dede779/cover.webp: status 403
2026/12/30 05:54:35.795948 cover_warmup media_id=26 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:36.288789 cover_candidate_perf media_id=25 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.293778 cover_candidate_perf media_id=25 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=4 status=error
2026/12/30 05:54:36.293778 cover_source_perf media_id=25 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:36.293778 cover 25: fetching https://mangabr-p.b-cdn.net/ea0767155671a5afd5c73686f7e57a56/cover.avif: status 403
2026/12/30 05:54:36.293778 cover_warmup media_id=25 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:36.299546 cover_candidate_perf media_id=27 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.304754 cover_candidate_perf media_id=27 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.304754 cover_source_perf media_id=27 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:36.304754 cover 27: fetching https://mangabr-p.b-cdn.net/67be411628b46e5273294fa516e2f4f4/cover.webp: status 403
2026/12/30 05:54:36.304754 cover_warmup media_id=27 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:36.561680 cover_candidate_perf media_id=27 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=6 status=error
2026/12/30 05:54:36.567210 cover_candidate_perf media_id=27 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.567210 cover_source_perf media_id=27 source=none status=fetch_error duration_ms=12
2026/12/30 05:54:36.567210 cover 27: fetching https://mangabr-p.b-cdn.net/67be411628b46e5273294fa516e2f4f4/cover.webp: status 403
2026/12/30 05:54:36.567210 cover_warmup media_id=27 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:36.802355 cover_candidate_perf media_id=26 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.807538 cover_candidate_perf media_id=26 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:36.807538 cover_source_perf media_id=26 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:36.807538 cover 26: fetching https://mangabr-p.b-cdn.net/e450612894d1173ef9ced2ae9dede779/cover.webp: status 403
2026/12/30 05:54:36.807538 cover_warmup media_id=26 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:36.812980 cover_candidate_perf media_id=28 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=4 status=error
2026/12/30 05:54:36.817922 cover_candidate_perf media_id=28 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=4 status=error
2026/12/30 05:54:36.817922 cover_source_perf media_id=28 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:36.817922 cover 28: fetching https://mangabr-p.b-cdn.net/399c45dd93b4311a0a0acab7a4502a2f/cover.webp: status 403
2026/12/30 05:54:36.817922 cover_warmup media_id=28 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:37.072958 cover_candidate_perf media_id=28 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.078822 cover_candidate_perf media_id=28 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.078822 cover_source_perf media_id=28 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:37.078822 cover 28: fetching https://mangabr-p.b-cdn.net/399c45dd93b4311a0a0acab7a4502a2f/cover.webp: status 403
2026/12/30 05:54:37.078822 cover_warmup media_id=28 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:37.572835 cover_candidate_perf media_id=27 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.577946 cover_candidate_perf media_id=27 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.577946 cover_source_perf media_id=27 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:37.577946 cover 27: fetching https://mangabr-p.b-cdn.net/67be411628b46e5273294fa516e2f4f4/cover.webp: status 403
2026/12/30 05:54:37.577946 cover_warmup media_id=27 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:37.654405 cover_source_perf media_id=29 source=cover_local_path status=cache_hit duration_ms=76
2026/12/30 05:54:37.654405 cover_warmup media_id=29 status=saved
2026/12/30 05:54:37.654930 cover_source_perf media_id=30 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.654930 cover_warmup media_id=30 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.655455 cover_source_perf media_id=31 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.655455 cover_warmup media_id=31 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.655455 cover_source_perf media_id=32 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.655455 cover_warmup media_id=32 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.656003 cover_source_perf media_id=33 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.656003 cover_warmup media_id=33 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.656511 cover_source_perf media_id=34 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.656532 cover_warmup media_id=34 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.656532 cover_source_perf media_id=35 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:37.656532 cover_warmup media_id=35 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:37.662141 cover_candidate_perf media_id=36 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.667254 cover_candidate_perf media_id=36 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.667254 cover_source_perf media_id=36 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:37.667254 cover 36: fetching https://mangabr-p.b-cdn.net/02300b5c13cd8010c7a4ee1ffda33468/cover.jpg.webp: status 403
2026/12/30 05:54:37.667254 cover_warmup media_id=36 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:37.923887 cover_candidate_perf media_id=36 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:37.932404 cover_candidate_perf media_id=36 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=8 status=error
2026/12/30 05:54:37.932404 cover_source_perf media_id=36 source=none status=fetch_error duration_ms=14
2026/12/30 05:54:37.932404 cover 36: fetching https://mangabr-p.b-cdn.net/02300b5c13cd8010c7a4ee1ffda33468/cover.jpg.webp: status 403
2026/12/30 05:54:37.932404 cover_warmup media_id=36 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:38.085494 cover_candidate_perf media_id=28 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:38.090543 cover_candidate_perf media_id=28 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:38.090543 cover_source_perf media_id=28 source=none status=fetch_error duration_ms=10
2026/12/30 05:54:38.090543 cover 28: fetching https://mangabr-p.b-cdn.net/399c45dd93b4311a0a0acab7a4502a2f/cover.webp: status 403
2026/12/30 05:54:38.090543 cover_warmup media_id=28 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:38.193296 cover_source_perf media_id=37 source=cover_local_path status=cache_hit duration_ms=102
2026/12/30 05:54:38.194294 cover_warmup media_id=37 status=saved
2026/12/30 05:54:38.253373 cover_source_perf media_id=38 source=cover_local_path status=cache_hit duration_ms=59
2026/12/30 05:54:38.253373 cover_warmup media_id=38 status=saved
2026/12/30 05:54:38.352497 cover_source_perf media_id=39 source=cover_local_path status=cache_hit duration_ms=99
2026/12/30 05:54:38.352845 cover_warmup media_id=39 status=saved
2026/12/30 05:54:38.360825 cover_candidate_perf media_id=40 candidate=media.cover_path scheme=https host=k05.mbuul.org duration_ms=7 status=error
2026/12/30 05:54:38.361379 cover_candidate_perf media_id=40 candidate=media_sources.cover_url scheme=https host=k05.mbuul.org duration_ms=0 status=error
2026/12/30 05:54:38.361379 cover_source_perf media_id=40 source=none status=fetch_error duration_ms=8
2026/12/30 05:54:38.361379 cover 40: fetching https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg: Get "https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg": dial tcp: lookup k05.mbuul.org: no such host
2026/12/30 05:54:38.361379 cover_warmup media_id=40 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:38.613278 cover_candidate_perf media_id=40 candidate=media.cover_path scheme=https host=k05.mbuul.org duration_ms=1 status=error
2026/12/30 05:54:38.613320 cover_candidate_perf media_id=40 candidate=media_sources.cover_url scheme=https host=k05.mbuul.org duration_ms=0 status=error
2026/12/30 05:54:38.613320 cover_source_perf media_id=40 source=none status=fetch_error duration_ms=1
2026/12/30 05:54:38.613320 cover 40: fetching https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg: Get "https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg": dial tcp: lookup k05.mbuul.org: no such host
2026/12/30 05:54:38.613320 cover_warmup media_id=40 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:38.939175 cover_candidate_perf media_id=36 candidate=media.cover_path scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:38.944518 cover_candidate_perf media_id=36 candidate=media_sources.cover_url scheme=https host=mangabr-p.b-cdn.net duration_ms=5 status=error
2026/12/30 05:54:38.944518 cover_source_perf media_id=36 source=none status=fetch_error duration_ms=11
2026/12/30 05:54:38.944518 cover 36: fetching https://mangabr-p.b-cdn.net/02300b5c13cd8010c7a4ee1ffda33468/cover.jpg.webp: status 403
2026/12/30 05:54:38.944518 cover_warmup media_id=36 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:38.953653 cover_candidate_perf media_id=41 candidate=media.cover_path scheme=https host=n15.mbhiz.org duration_ms=8 status=error
2026/12/30 05:54:38.954201 cover_candidate_perf media_id=41 candidate=media_sources.cover_url scheme=https host=n15.mbhiz.org duration_ms=0 status=error
2026/12/30 05:54:38.954201 cover_source_perf media_id=41 source=none status=fetch_error duration_ms=9
2026/12/30 05:54:38.954201 cover 41: fetching https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp: Get "https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp": dial tcp: lookup n15.mbhiz.org: no such host
2026/12/30 05:54:38.954201 cover_warmup media_id=41 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:39.205295 cover_candidate_perf media_id=41 candidate=media.cover_path scheme=https host=n15.mbhiz.org duration_ms=1 status=error
2026/12/30 05:54:39.205295 cover_candidate_perf media_id=41 candidate=media_sources.cover_url scheme=https host=n15.mbhiz.org duration_ms=0 status=error
2026/12/30 05:54:39.205295 cover_source_perf media_id=41 source=none status=fetch_error duration_ms=1
2026/12/30 05:54:39.205295 cover 41: fetching https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp: Get "https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp": dial tcp: lookup n15.mbhiz.org: no such host
2026/12/30 05:54:39.205295 cover_warmup media_id=41 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:39.613760 cover_candidate_perf media_id=40 candidate=media.cover_path scheme=https host=k05.mbuul.org duration_ms=0 status=error
2026/12/30 05:54:39.613760 cover_candidate_perf media_id=40 candidate=media_sources.cover_url scheme=https host=k05.mbuul.org duration_ms=0 status=error
2026/12/30 05:54:39.613760 cover_source_perf media_id=40 source=none status=fetch_error duration_ms=0
2026/12/30 05:54:39.613760 cover 40: fetching https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg: Get "https://k05.mbuul.org/thumb/W600/ampi/f65/f65820b981317deaa9d1c881fbc673172659fdda_600_840_174129.jpeg": dial tcp: lookup k05.mbuul.org: no such host
2026/12/30 05:54:39.613760 cover_warmup media_id=40 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:39.623678 cover_candidate_perf media_id=42 candidate=media.cover_path scheme=https host=n02.mbopg.org duration_ms=8 status=error
2026/12/30 05:54:39.623678 cover_candidate_perf media_id=42 candidate=media_sources.cover_url scheme=https host=n02.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:39.623678 cover_source_perf media_id=42 source=none status=fetch_error duration_ms=9
2026/12/30 05:54:39.623678 cover 42: fetching https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg: Get "https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg": dial tcp: lookup n02.mbopg.org: no such host
2026/12/30 05:54:39.623678 cover_warmup media_id=42 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:39.874193 cover_candidate_perf media_id=42 candidate=media.cover_path scheme=https host=n02.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:39.875199 cover_candidate_perf media_id=42 candidate=media_sources.cover_url scheme=https host=n02.mbopg.org duration_ms=1 status=error
2026/12/30 05:54:39.875199 cover_source_perf media_id=42 source=none status=fetch_error duration_ms=1
2026/12/30 05:54:39.875199 cover 42: fetching https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg: Get "https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg": dial tcp: lookup n02.mbopg.org: no such host
2026/12/30 05:54:39.875199 cover_warmup media_id=42 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:40.206123 cover_candidate_perf media_id=41 candidate=media.cover_path scheme=https host=n15.mbhiz.org duration_ms=0 status=error
2026/12/30 05:54:40.206694 cover_candidate_perf media_id=41 candidate=media_sources.cover_url scheme=https host=n15.mbhiz.org duration_ms=0 status=error
2026/12/30 05:54:40.206694 cover_source_perf media_id=41 source=none status=fetch_error duration_ms=1
2026/12/30 05:54:40.206694 cover 41: fetching https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp: Get "https://n15.mbhiz.org/media/mbim/709/70971019802b2b8ff2ff9803dea4f9a533ab9cab_600_840_52170.webp": dial tcp: lookup n15.mbhiz.org: no such host
2026/12/30 05:54:40.206694 cover_warmup media_id=41 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:40.215039 cover_candidate_perf media_id=43 candidate=media.cover_path scheme=https host=n07.mbopg.org duration_ms=7 status=error
2026/12/30 05:54:40.215039 cover_candidate_perf media_id=43 candidate=media_sources.cover_url scheme=https host=n07.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:40.215039 cover_source_perf media_id=43 source=none status=fetch_error duration_ms=8
2026/12/30 05:54:40.215039 cover 43: fetching https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg: Get "https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg": dial tcp: lookup n07.mbopg.org: no such host
2026/12/30 05:54:40.215039 cover_warmup media_id=43 status=retry attempt=1 next_attempt=2
2026/12/30 05:54:40.468165 cover_candidate_perf media_id=43 candidate=media.cover_path scheme=https host=n07.mbopg.org duration_ms=2 status=error
2026/12/30 05:54:40.468704 cover_candidate_perf media_id=43 candidate=media_sources.cover_url scheme=https host=n07.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:40.468704 cover_source_perf media_id=43 source=none status=fetch_error duration_ms=3
2026/12/30 05:54:40.468704 cover 43: fetching https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg: Get "https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg": dial tcp: lookup n07.mbopg.org: no such host
2026/12/30 05:54:40.468704 cover_warmup media_id=43 status=retry attempt=2 next_attempt=3
2026/12/30 05:54:40.875264 cover_candidate_perf media_id=42 candidate=media.cover_path scheme=https host=n02.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:40.876425 cover_candidate_perf media_id=42 candidate=media_sources.cover_url scheme=https host=n02.mbopg.org duration_ms=1 status=error
2026/12/30 05:54:40.876425 cover_source_perf media_id=42 source=none status=fetch_error duration_ms=1
2026/12/30 05:54:40.876425 cover 42: fetching https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg: Get "https://n02.mbopg.org/thumb/W600/ampi/457/457b5b4c4f4f98433da0943d70aa093a6594ab84_193_278_27082.jpeg": dial tcp: lookup n02.mbopg.org: no such host
2026/12/30 05:54:40.876425 cover_warmup media_id=42 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:41.470080 cover_candidate_perf media_id=43 candidate=media.cover_path scheme=https host=n07.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:41.470080 cover_candidate_perf media_id=43 candidate=media_sources.cover_url scheme=https host=n07.mbopg.org duration_ms=0 status=error
2026/12/30 05:54:41.470080 cover_source_perf media_id=43 source=none status=fetch_error duration_ms=0
2026/12/30 05:54:41.470080 cover 43: fetching https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg: Get "https://n07.mbopg.org/thumb/W600/ampi/aab/aab1ba3fc531e929e26a58900ec8b7645d6cbbdb_1080_1512_529331.jpeg": dial tcp: lookup n07.mbopg.org: no such host
2026/12/30 05:54:41.470080 cover_warmup media_id=43 status=error error=cover proxy returned HTTP 502
2026/12/30 05:54:41.470625 cover_source_perf media_id=45 source=none status=no_public_candidate duration_ms=0
2026/12/30 05:54:41.470625 cover_warmup media_id=45 status=error error=cover proxy returned HTTP 404
2026/12/30 05:54:41.546092 cover_source_perf media_id=46 source=cover_local_path status=cache_hit duration_ms=75
2026/12/30 05:54:41.546092 cover_warmup media_id=46 status=saved
2026/12/30 05:54:41.681690 cover_source_perf media_id=47 source=cover_local_path status=cache_hit duration_ms=135
2026/12/30 05:54:41.681690 cover_warmup media_id=47 status=saved
2026/12/30 05:54:41.690857 cover_candidate_perf media_id=48 candidate=media.cover_path scheme=https host=api.skkyscan.fun duration_ms=8 status=error
2026/12/30 05:54:41.691366 cover_candidate_perf media_id=48 candidate=media_sources.cover_url scheme=https host=api.skkyscan.fun duration_ms=0 status=error
2026/12/30 05:54:41.721779 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=28 extensions=1 succeeded=1 failed=0 slowest=[ext-1336:28ms]
2026/12/30 05:54:41.722882 extension_source_variants extension_id=1336 package="eu.kanade.tachiyomi.extension.pt.geasscomics" preferred_source_id=7839519253265657488 mappings=[7839519253265657488:"pt-BR"]
TSUNAGU_READY url=http://127.0.0.1:6007 version=0.6.0-test
WEBVIEW_ERROR source=unhandledrejection route=/ status=- context=display_context{ platform_scale_factor=1(100%) device_pixel_ratio=1 moku_ui_zoom=1.25 screen_css=1920x1080 screen_physical_est=1920x1080 screen_available_css=1920x1056 window_inner_css=1280x800 window_outer_css=1280x800 document_css=1280x800 visual_viewport_css=1280x800 visual_viewport_scale=1 } name=Error message=https://svelte.dev/e/kit/navigation_route_missing stack=Error: https://svelte.dev/e/kit/navigation_route_missing at Nt (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:14238) at or (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:32710) at async sr (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:32835)
WEBVIEW_ERROR source=unhandledrejection route=/ status=- context=display_context{ platform_scale_factor=1(100%) device_pixel_ratio=1 moku_ui_zoom=1.25 screen_css=1920x1080 screen_physical_est=1920x1080 screen_available_css=1920x1056 window_inner_css=1280x800 window_outer_css=1280x800 document_css=1280x800 visual_viewport_css=1280x800 visual_viewport_scale=1 } name=Error message=https://svelte.dev/e/kit/navigation_route_missing stack=Error: https://svelte.dev/e/kit/navigation_route_missing at Nt (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:14238) at or (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:32710) at async sr (http://tauri.localhost/_app/immutable/chunks/a783UeNr.js:2:32835)
[moku:webview] Home.Root render failed: {"status":500}
[moku:webview] Home.Root render failed: {"status":500}
[moku:webview] Home.Root render failed: {"status":500}
[moku:webview] Home.Root render failed: {"status":500}

## Response:
30/12/2026, 06:14:54 · gpt-6-t-mini-mini

Recebi. Esse log traz uma pista concreta que não apareceu no JSON: há erros de navegação do SvelteKit na rota `/`, seguidos de falhas `Home.Root render failed: 500`\. Também confirma que as variantes PT-BR de Manga Ball e XCOMIC foram carregadas no registro de extensões. Vou separar o que isso explica do que ainda não aparece no trecho: as chamadas de páginas do leitor.

> **Analisando o log de inicialização**
>
> Estou identificando três sinais principais: uma extensão local ausente, falhas recorrentes de navegação para a rota raiz e erro 500 ao renderizar `Home.Root`. Também estou separando esses problemas dos avisos de rede e aquecimento de capas.
>
> **Seus logs principais**
>
> Estou vendo que o banco inicia corretamente e as extensões carregam quase por completo. Os pontos relevantes são uma extensão ausente, erros 403/404 de capas, falha TLS isolada e os erros recorrentes de rota raiz com status 500.
>
> **Analisou o log de inicialização e os logs principais**
>
> 
>
> **Conferindo a origem da execução**
>
> Estou notando uma possível mistura: o executável roda em `Moku Testx`, mas usa os dados persistentes de `Moku Test`. Isso pode significar instalações diferentes compartilhando o mesmo banco; quero confirmar antes de atribuir os erros ao código atual.
>
> **Conferi a origem da execução**
>
> 
>
> **Separando causas prováveis**
>
> Estou vendo que o log confirma extensões carregadas e banco inicializado, mas não registra chamadas específicas da página afetada. Assim, ele aponta problemas de ambiente e capas, não comprova a causa do rollback de páginas.
>
> **Fechando o diagnóstico**
>
> O log confirma banco e extensões iniciando; os erros concretos são capas inacessíveis, uma extensão ausente e falhas na rota inicial. Não há registro suficiente da leitura para ligar esses eventos ao rollback das páginas.
>
> **Consolidando evidências**
>
> O log não mostra chamadas do leitor nem resolução de páginas, então não comprova a origem do rollback. Ele confirma banco iniciado, extensões quase completas, erros de capas, uma falha TLS isolada e problemas independentes na rota inicial.
>
> **Consolidou evidências e fechou o diagnóstico das causas prováveis**
>
> 
>
> **Investigou rotas ausentes e navegação do SvelteKit no repositório Moku**
>
> 
>
> Pensou por 1m 22s

Agora sim. Li o backend log e encontrei algumas informações importantes. Principalmente, ele confirma que a situação das extensões está bem mais avançada do que minha investigação anterior considerou.

Vou separar os achados.

## 1\. Extensões: evidência de que a identificação PT-BR está funcionando

(Mapeamentos confirmados no backend)

Encontrei explicitamente\:

**Manga Ball**

- Pacote `eu.kanade.tachiyomi.extension.all.mangaball`\.
- Variantes de vários idiomas carregadas.
- Uma identidade específica para `pt-BR`\.

**XCOMIC**

- Pacote `eu.kanade.tachiyomi.extension.all.xcomic`\.
- Também possui uma identidade específica para `pt-BR`\.

Isso é importante porque demonstra que o backend está reconhecendo as variantes linguísticas dessas extensões.

Portanto, não devemos voltar a tratar a extensão inteira como uma única fonte indiferenciada.

Mas existe uma distinção: o registro da variante estar correto não garante que cada obra antiga da Biblioteca esteja associada ao Source ID correto.

É justamente essa associação que precisamos investigar nas obras importadas.

## 2\. Uma extensão não foi carregada

Encontrei\:

```text
extension_source_variants_startup status=unavailable
package="eu.kanade.tachiyomi.extension.all.kagane"
reason=missing-local-extension-jar
```

O resumo informa\:

- 76 extensões instaladas.
- 75 inspecionadas.
- 75 persistidas.
- 1 ignorada.
- 0 falhas de processamento.

A extensão Kagane está sem o JAR local.

Isso não explica os problemas gerais do leitor, mas é uma indisponibilidade real que precisamos registrar.

## 3\. Existe outro erro importante: Home

(Falha identificada no frontend)

O log registra repetidamente\:

```text
WEBVIEW_ERROR source=unhandledrejection
route=/
name=Error
message=https://svelte.dev/e/kit/navigation_route_missing
```

E depois\:

```text
[moku:webview] Home.Root render failed: {"status":500}
```

Isso significa que temos também uma falha de navegação/renderização na Home.

Ainda não sabemos qual navegação está apontando para uma rota inexistente. O stack disponibilizado não revela o destino que provocou o erro.

É um problema separado do retrocesso de páginas, mas não devemos ignorá-lo.

## 4\. Capas: há falhas concretas

Encontrei vários erros diferentes\:

| Origem | Erro |
|--------|--------|
| MangaBR CDN | HTTP 403 |
| HentaiTeca | HTTP 404 |
| Alguns servidores de imagens | DNS: hostname inexistente |
| Algumas obras | Nenhum candidato público de capa |

Isso pode explicar por que algumas capas demoram, falham ou precisam de novas tentativas.

Não vou misturar esse problema com o leitor.

## 5\. Erro de conexão de uma extensão

Também aparece\:

```text
extension call failed [SOURCE_UNAVAILABLE]
TLSV1_ALERT_UNRECOGNIZED_NAME
```

É uma falha durante uma requisição HTTPS, relacionada à identificação do hostname no handshake TLS.

Não temos informação suficiente para identificar qual fonte originou essa chamada. Portanto, não vou associá-la ao capítulo que está retornando vazio.

---

## 6\. E o principal: o retrocesso de páginas?

Aqui está o limite dessa evidência.

O backend log enviado não contém uma sequência identificável de solicitações de páginas que permita reconstruir algo como\:

```text
Página 15 → página 16 → página 15 → página 16
```

O JSON anterior também não resolve isso: ele contém somente dois registros de seek, ambos em Long Strip.

Precisamos investigar a sequência de eventos do próprio leitor, especialmente\:

- Qual página estava efetivamente na linha de leitura.
- Qual página o leitor passou a considerar ativa.
- Quando a imagem terminou de carregar.
- Se uma âncora antiga foi restaurada.
- Se alguma resposta assíncrona provocou uma correção de posição.

Não vou afirmar que encontrei a causa antes de conseguir demonstrá-la.

## 7\. Uma observação sobre a instalação

Tem um detalhe no início do log\:

```text
working directory:
C:\Users\Yago\AppData\Local\Moku Testx
```

Mas o banco está em\:

```text
C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu
```

Ou seja, o executável está sendo iniciado pela pasta `Moku Testx`, enquanto utiliza o perfil de dados `Moku Test`\.

Isso não significa necessariamente que esteja errado, mas é importante para confirmar de qual compilação estamos falando. O log não informa o Build SHA.

---

## Minha conclusão

Temos quatro linhas de investigação distintas\:

| Prioridade | Problema |
|--------|--------|
| 1 | Leitor retrocedendo páginas durante a leitura |
| 2 | Obras importadas com identidade de fonte/capítulo possivelmente incorreta |
| 3 | Falha de navegação e renderização da Home |
| 4 | Capas com URLs inacessíveis ou expiradas |

A identificação das variantes PT-BR já apresenta evidências positivas. Não quero desfazer esse avanço.

**Minha decisão técnica é não modificar nada ainda com base apenas nesse log.** Ele nos ajuda a separar os problemas, mas não demonstra a causa do retrocesso.

O próximo trabalho precisa concentrar a instrumentação no fluxo real de leitura e a comparação das identidades de obras antigas e novas. E esses resultados precisam entrar na documentação dos dois repositórios, sem perder o histórico dos avanços que você já conquistou.

## Prompt:
30/12/2026, 06:17:41

Mas antes de você fazer alguma coisa, quer dizer, já tá alguma, peraí, você sei tudo que eu falei? Você já tá documentando, né? Vai documentando, vai documentando. Tem sempre que documentar essas coisas. Mas antes disso, quais foram os erros que você detectou? Me fala simplificadamente cada um aí. Que você falou erro da home, eu não percebi a home dando problema, sendo sincero, tá? Mas se aparece erro aí, é preocupante, né? A gente deveria resolver, eu acho, né? Mas me fala, quais foram os erros que deu? Eu vou ver o que você vai falar aí e eu vou saber. Vou ver aqui, eu tô com o programa aberto, eu vou dar uma olhada

## Response:
30/12/2026, 06:17:47 · gpt-6-t-mini-mini

> **Registrando descobertas**
>
> Sim, estou documentando. Já deixei a continuidade registrada; agora estou incorporando estes achados: uma extensão sem JAR, falha TLS por hostname, fontes inacessíveis e erro repetido de rota na Home. O 500 parece estar no limite de renderização, não necessariamente na tela inteira.
>
> **Separando os problemas**
>
> Estou distinguindo erros confirmados dos sintomas relatados: a Home registrou falhas de rota repetidas; uma extensão não carregou; houve falhas TLS e fontes inacessíveis. Já o retrocesso de leitura e capítulos sem páginas ainda não têm causa identificada nos registros.
>
> **Resumindo os erros**
>
> Estou mantendo a documentação atualizada. Os problemas principais são: Home com erro de rota e renderização, uma extensão ausente, falhas TLS e capas indisponíveis por respostas 403/404 ou DNS. O retrocesso da leitura ainda não tem causa confirmada nos registros.
>
> **Registrou descobertas, separou problemas e resumiu erros**
>
> 
>
> Pensou por 15s

Sim, vou documentar tudo continuamente nos dois repositórios. O histórico anterior já foi registrado nos arquivos de continuidade. **Este novo log ainda não foi acrescentado à documentação**, e vou incluir essas descobertas também. Não vou alterar o código antes de você terminar sua verificação.

Estes foram os problemas que encontrei\:

### 1\. Erro na Home

(Registrado no log)

Apareceram quatro registros de falha na Home\:

```text
navigation_route_missing
route=/

Home.Root render failed: {"status":500}
```

A rota `/` é justamente a página inicial.

Isso significa que houve uma falha durante a navegação ou renderização da Home. **Não significa necessariamente que a Home inteira deixou de funcionar.** Pode ter sido um erro pontual que a interface conseguiu contornar.

Quero que você veja se a Home está normal ou se aparece alguma mensagem de erro ou botão para tentar novamente.

### 2\. Extensão Kagane indisponível

```text
missing-local-extension-jar
```

O programa encontrou uma extensão instalada, mas não encontrou o arquivo JAR dela.

É uma extensão que não conseguiu ficar disponível. As outras 75 foram processadas.

### 3\. Falha de conexão de uma extensão

```text
TLSV1_ALERT_UNRECOGNIZED_NAME
```

Uma requisição HTTPS falhou durante a conexão. Pode ser um problema no servidor ou na identificação do domínio usado pela fonte.

O log não identifica com segurança qual extensão originou essa chamada.

### 4\. Falhas ao carregar capas

Encontrei três situações\:

- **HTTP 403\:** alguns servidores recusaram o acesso às imagens.
- **HTTP 404\:** algumas imagens não existem mais nos endereços registrados.
- **Erro DNS\:** alguns domínios não foram encontrados.

Isso explica algumas capas que não carregam. Não significa que as obras ou os capítulos tenham sido perdidos.

### 5\. Problemas do leitor que ainda não aparecem nesse log

O retrocesso de páginas e os capítulos antigos que não abrem continuam sendo problemas relatados por você, mas **não encontrei nesse log os registros necessários para identificar a causa deles**\.

Não vou confundir esses sintomas com os erros de conexão das capas ou das extensões.

---

**Agora, o que mais me interessa é sua verificação da Home.** Veja se ela está normal, se apresenta alguma mensagem estranha ou se você percebeu alguma falha ao navegar. Isso vai nos ajudar a saber se aquele erro registrado corresponde a algo visível ou a uma falha que foi contornada pela interface.

## Prompt:
30/12/2026, 06:22:45

Tá, então seria melhor então, talvez aprimorar esse tal de esses logs? Seja o log do backend ou do JSON, para eu conseguir detectar isso da leitura. Também seria bom também tentar detectar também a biblioteca, que lembra que eu falei pra você que tem esses problemas com scroll, né? Que não é nem com scroll em si, é com a biblioteca. É que o scroll fica junto com a biblioteca. Tipo, você vai vendo ele todo estranho. E quanto você scrolla, né? Então talvez fazer o log pegar isso pra gente conseguir identificar os sintomas disso. E na home eu não identifiquei nada não, tá? Eu testei aqui todos os botões, tudo, entendeu? Pra mim tá normal. Pra mim tá normal, sei lá. Tá funcionando normal. Agora sobre o Kagane, eu acho que a galeria realmente não tá funcionando. Eu vou inclusive tirar ele aqui porque eu não tenho nenhuma obra no Kagane, eu acho. Ele tá dando problema tem uns tempos já. Mas eu não sabia o que que era, se era realmente um problema dele, sei lá, sabe. No fim eu vou tirar. Eu vou pegar aqui e vou remover ele. Só vou procurar ele aqui e vou remover essa porra desse Kagane. Eu nem sei o que eu tô achando ele aqui, cara. Nossa, pra mim ele não tá nem aparecendo aqui. Que loucura, né? Ele não tá aparecendo. É, pra mim não tá nem aparecendo o Kagane. Eu lembro que tinha um Kagane sim, mas não tá nem aparecendo, cara. Sei lá, talvez tenha sumido da própria repositório, sei lá. Você falou que vai documentar, mas você realmente está documentando? Você realmente documentou? Porque falar é uma coisa, fazer é outra. Você documentou agora aí?

## Response:
30/12/2026, 06:22:49 · gpt-6-t-mini-mini

Você tem razão em cobrar: **na resposta anterior eu ainda não tinha gravado essas novas informações nos repositórios**\. Eu tinha documentado os avanços da etapa anterior, mas não este log nem o que você acabou de observar. Vou corrigir isso agora: conferir o índice e os arquivos de continuidade, registrar as descobertas nos dois forks e deixar a melhoria da telemetria como trabalho explícito — sem mexer no código do leitor ou da Biblioteca nesta etapa.

A leitura do código de diagnóstico confirma uma diferença importante: o JSON atual até registra alguns intervalos de frame da Biblioteca, mas não guarda contexto suficiente para explicar *o que a interface estava fazendo naquele instante*\. E os dois registros do leitor eram de seek, não de rolagem. Vou registrar isso como requisito: o JSON deve capturar a timeline visual do leitor e da Biblioteca; o backend deve correlacionar os pedidos de capítulos/páginas e a identidade da fonte. Assim evitamos tentar resolver um problema de interface olhando só para requisições HTTP.

A documentação agora foi gravada nos dois repositórios: criei o diagnóstico de 30/12 e atualizei o handoff, o contexto técnico, o plano de feedback e a matriz de prontidão. Estou conferindo agora se as cópias compartilhadas ficaram realmente idênticas e se o índice aponta para o arquivo novo — não vou considerar isso concluído só porque os commits retornaram sucesso.

> **Registrando observações agora**
>
> Não, eu ainda não tinha documentado isso. Estou registrando agora o relato sobre logs insuficientes, ausência de sintoma visível no Home e possível remoção do Kagane, além da ideia de aprimorar diagnósticos antes de qualquer alteração de código.
>
> **Registrou observações atuais**
>
> 
>
> **Registrando documentação**
>
> Estou verificando os documentos existentes e as versões correspondentes antes de atualizar tudo. Vou registrar o diagnóstico aprimorado, a ausência do Kagane e os próximos passos, mantendo as cópias sincronizadas.
>
> **Registrou documentação**
>
> 
>
> **Aprimorando diagnósticos**
>
> Estou separando responsabilidades: o backend registra requisições e falhas, enquanto o JSON precisa capturar sintomas visuais. Vou incluir eventos de leitura e biblioteca, geometria, reordenação, imagens, renderização e correlação temporal para identificar quando o problema aparece.
>
> **Planejando instrumentação**
>
> Vou documentar que o problema da biblioteca é visual e ligado à renderização durante a rolagem, não apenas a falhas de frames. Também vou registrar que o erro do Home não foi visualmente reproduzido.
>
> **Aprimorou diagnósticos e planejou instrumentação**
>
> 
>
> **Documentando diagnóstico**
>
> Estou registrando os dados observados, distinguindo falhas confirmadas de anomalias não reproduzidas. O próximo passo documentado é aprimorar a telemetria da leitura e da biblioteca para correlacionar rolagem, renderização, reordenação e requisições.
>
> **Consolidando o registro**
>
> Estou finalizando a documentação com fatos, hipóteses e lacunas separadas. Também registro que nenhuma alteração de código, migração, remoção do Kagane ou correção especulativa foi realizada nesta etapa.
>
> **Documentou o diagnóstico e consolidou o registro**
>
> 
>
> **Atualizou documentação, diagnósticos e planos de telemetria multiplataforma**
>
> 
>
> **Consolidada documentação, diagnósticos, handoffs e planos de prontidão do Moku**
>
> 
>
> **Verificado alinhamento entre documentos, índices, contagens, links e referências Git**
>
> 
>
> **Auditou fontes, logs e diagnósticos de desempenho do leitor e coletor Moku**
>
> 
>
> **Inspecionou componentes, desempenho e relatórios de rolagem do leitor**
>
> 
>
> **Ajustando o diagnóstico**
>
> A biblioteca já possui telemetria própria, mas o relatório separado ainda não foi analisado. O JSON geral captura pouco contexto. O leitor precisa de novos eventos para rolagem, geometria, âncoras, imagens, renderização e transições de página.
>
> **Refinando a documentação**
>
> A biblioteca já coleta métricas específicas em um relatório separado; o JSON geral tem apenas um resumo. Estou corrigindo o registro para priorizar a análise desse relatório e implementar telemetria adicional no leitor.
>
> **Ajustou o diagnóstico e refinou a documentação**
>
> 
>
> **Inspecionou o restante do LibraryGrid**
>
> 
>
> **Concluindo documentação**
>
> Registrei a distinção entre o relatório geral e o relatório específico da biblioteca. A próxima implementação deve priorizar telemetria do leitor, preservando o diagnóstico existente da biblioteca e evitando conclusões sem reprodução visual.
>
> **Consolidando o diagnóstico**
>
> A biblioteca já possui telemetria específica, enquanto o leitor ainda registra pouco contexto. Vou priorizar uma linha do tempo do leitor e correlacionar rolagem, âncoras, imagens, renderização e requisições, sem alterar comportamento funcional.
>
> **Concluiu a documentação e consolidou o diagnóstico**
>
> 
>
> **Aprimorando os diagnósticos**
>
> Sim, estou separando melhor as responsabilidades: o relatório da biblioteca já captura travamentos visuais, enquanto o JSON principal ainda não registra a sequência detalhada da leitura. Vou priorizar eventos de rolagem, mudanças de página, âncoras e restaurações.
>
> **Aprimorou os diagnósticos**
>
> 
>
> **Atualizou documentação, telemetria e diagnósticos do Reader e backend Tsunagu**
>
> 
>
> **Corrigidos diagnósticos, planos, contexto e integridade documental do projeto Moku**
>
> 
>
> Pensou por 10m 35s

**Sim. Desta vez a documentação foi efetivamente gravada e verificada no GitHub.**

Criei `docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md` nos dois repositórios e registrei\:

- Os resultados do JSON e do Backend Log.
- Sua observação de que a Home está funcionando normalmente.
- A situação da Kagane, sem presumir que ela foi removida do repositório.
- Os problemas visuais da Biblioteca e o retrocesso de páginas do leitor.
- O plano detalhado para melhorar a coleta de diagnósticos.

Também atualizei `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md` e `PROJECT_READINESS_MATRIX.md` nos dois forks. As cinco cópias compartilhadas foram comparadas e estão **byte a byte idênticas**\.

O `DOCUMENTATION_INDEX.md` do Moku também foi atualizado: agora lista 18 documentos do Moku e 10 do Tsunagu.

**Commits documentais finais\:**

- Moku: `2d373e0fb3e67765f35b02050ccb85c8b312f9a1`
- Tsunagu: `0828ae0f56d56d972becaed9f324963173b76287`

Nenhum código funcional foi alterado, nenhuma extensão foi removida e nenhum dado do usuário foi modificado.

Sim. E depois de conferir o código, acho que encontramos um caminho bem melhor: **aprimorar a telemetria onde realmente falta informação, sem duplicar o que já funciona.**

Há três frentes\:

### 1\. Leitor — precisa de instrumentação nova

(Principal prioridade)

Hoje o JSON registra seeks e seleção de capítulos, mas não acompanha o que acontece durante a rolagem contínua.

Precisamos registrar\:

- Página física atual e mudanças de página.
- Posição da linha de leitura e do scroll.
- Captura e restauração de âncoras, incluindo quanto a posição foi deslocada.
- Carregamento e decodificação das imagens.
- Anexação de novas páginas e capítulos.
- Origem de cada movimento: roda, arraste, seek ou ajuste automático.

Assim poderemos reconstruir a sequência quando acontecer o retrocesso de página.

### 2\. Biblioteca — já existe um relatório específico

(Coletor existente)

Encontrei uma ferramenta que já registra bastante coisa: virtualização, quantidade de cartões renderizados, velocidade de rolagem, intervalos entre frames, tarefas demoradas e carregamento das capas.

Você encontra em\:

**Configurações → Desempenho → Scroll da Biblioteca → Download**

Ela gera um arquivo `moku-library-scroll-*.json`\.

Esse arquivo é diferente do JSON geral que você me enviou. Antes de alterar o coletor da Biblioteca, precisamos analisar esse relatório. Talvez só falte registrar melhor a posição de um cartão de referência e as mudanças de layout.

### 3\. Backend — precisa explicar por que uma página não veio

Aqui encontrei uma descoberta importante.

Quando uma extensão retorna zero páginas, o Tsunagu tenta alternativas permitidas do mesmo idioma. Se todas retornarem vazias, ele entrega uma lista vazia normal ao GraphQL.

Por isso, o JSON pode registrar uma operação `Chapter` como sucesso mesmo que o leitor não tenha recebido página alguma.

Precisamos registrar cada tentativa, incluindo a identidade da fonte, a quantidade de páginas recebidas, cache, erros e motivo de fallback. Isso também ajudará a comparar obras antigas importadas com obras adicionadas diretamente.

### E a Home?

Por enquanto, apenas monitorar. Você verificou e não encontrou nenhum problema visível. Não há motivo para alterar a Home funcional com base apenas naquela mensagem.

---

### Documentação

Já acrescentei essas descobertas, inclusive a explicação sobre o GraphQL retornar sucesso com zero páginas, nos cinco documentos compartilhados dos dois repositórios.

Conferi novamente: as cópias estão byte a byte idênticas.

- Moku: `fec77a68`
- Tsunagu: `ff67685f`

**Ainda não alterei código funcional nem gerei outro Setup.**

Minha recomendação é começar pela instrumentação que falta no leitor e, antes de mexer na Biblioteca, analisar o relatório específico que já existe. Na próxima vez que perceber aquela irregularidade na Biblioteca, exporte esse JSON separado e me envie junto com o relato do que aconteceu.

## Prompt:
30/12/2026, 06:36:41

Tá, e sobre as coisas que eu falei lá da, tá, mas isso aí é uma coisa, né. E a coisa que eu falei lá de exportação exportação do repositório e das extensões e também a correção daquelas obras que não estão pegando corretamente nas extensões, lembra? Eu não sei se são em todas as extensões não, tá? Não testei em todas, mas eu vi ali dando nas extensões que estão de idioma, né, no caso mais de um idioma. Mas eu acho que deve ser focado assim, essas daí de mais de um idioma. Então, como que a gente vai resolver isso aí? Vamos criar um plano pra ver isso aí, o que você me fala?

## Response:
30/12/2026, 06:36:47 · gpt-6-t-mini-mini

Vou conferir o estado atual do fluxo `.mokuext`, do backup `.tachibk` e da resolução de variantes PT-BR/EN/ALL. Depois vou transformar isso num plano de execução com etapas, testes e critérios para não perder repositórios, binários, obras ou progresso — e registrar o plano nos documentos de continuidade dos dois forks.

A conferência encontrou duas coisas que precisam entrar no plano porque mudam a ordem\:

- O `.mokuext` já existe e transporta repositórios e binários de extensões instaladas, inclusive o estado habilitado/desabilitado. Mas hoje ele leva somente os repositórios associados a essas extensões instaladas — não necessariamente todos os repositórios adicionados.
- No `.tachibk`, o ID numérico da fonte não identifica sozinho o repositório de origem. O importador já preserva casos ambíguos sem escolher uma variante por chute. Precisamos testar especialmente isso nas extensões multilíngues e não “consertar” obras antigas reassociando-as só pelo nome.

Vou colocar essas limitações e os testes de aceitação no plano.

Estou convertendo o plano em um documento de continuidade e separando claramente o que já está implementado do que ainda precisa de teste ou correção. Um cuidado importante: não vou chamar uma obra de “recuperada” só porque o Moku encontrou uma extensão com o mesmo nome; a associação precisa ser provada pela identidade da variante e pelo conteúdo real do capítulo.

> **Montando plano de correção**
>
> Vou organizar a solução em etapas: revisar o fluxo atual de extensões multilíngues, identificar por que a seleção usa a extensão errada, preservar variantes por idioma e separar claramente exportação do repositório e dos binários.
>
> **Montou plano de correção**
>
> 
>
> **Documentando o plano**
>
> Vou registrar um plano sem alterar dados: separar exportações, testar restauração em perfil descartável, auditar variantes multilíngues, corrigir associações exatas, evitar inferências ambíguas e validar busca, biblioteca, leitura, progresso e retomada em cada idioma.
>
> **Documentou o plano**
>
> 
>
> **Fechando o plano**
>
> Vou manter `.mokuext` separado de `.tachibk`: revisar manifesto, repositórios e extensões; testar restauração isolada; auditar variantes; corrigir associações exatas; validar biblioteca, capítulos, progresso e retomada antes de qualquer migração real.
>
> **Consolidando o escopo**
>
> Vou incluir todos os repositórios configurados, extensões instaladas e variantes de idioma, tratando extensões ausentes como erro explícito. Depois, validarei IDs, importação limpa e obras sem associação ambígua.
>
> **Consolidou o escopo e fechou o plano**
>
> 
>
> **Fechando o diagnóstico**
>
> Vou tratar a identidade como composta por repositório, extensão e fonte. A correção precisa impedir fallback de idioma, preservar IDs exatos e deixar associações ambíguas pendentes, nunca escolhidas automaticamente.
>
> **Concluído o diagnóstico**
>
> 
>
> **Inspecionou código, documentação, migrações e planejou correções de backup e restauração**
>
> 
>
> **Planejou portabilidade multilíngue e atualizou documentação e índices, verificando integridade do branch**
>
> 
>
> Pensou por 5m 39s

Sim, lembro dos dois assuntos. E eles precisam ser tratados como uma frente própria, separada da instrumentação do leitor.

Eu dividiria em dois objetivos que se complementam\:

1. **Migração de repositórios e extensões\:** conseguir levar as fontes/repositórios e as extensões instaladas do Suwayomi para o Moku sem depender de reinstalar tudo manualmente.
2. **Identidade correta das obras em extensões multilíngues\:** garantir que cada obra continue ligada à variante de idioma e à fonte exatas de onde foi adicionada. Uma obra PT-BR não pode acabar abrindo a variante EN, por exemplo.

O segundo ponto é especialmente importante: não devemos corrigir isso com uma preferência global por português nem escolhendo uma extensão só pelo nome. Precisamos preservar a identidade de cada variante de ponta a ponta.

**O plano está criado e documentado nos dois repositórios.** E acho que essa é a ordem certa para resolver os dois problemas sem arriscar sua biblioteca.

## 1\. Portabilidade: repositórios e extensões

Já existe parte dessa funcionalidade no Moku.

O pacote `.mokuext` já consegue transportar\:

- Repositórios associados às extensões instaladas.
- Binários APK/JAR/JS.
- Versões e checksums SHA-256.
- Estado das extensões habilitadas e desabilitadas.

Mas encontramos algumas lacunas: repositórios sem extensões instaladas ainda não são garantidos no pacote, extensões sem binário legível podem bloquear a exportação e extensões Sideloaded sem origem comprovada não são incluídas.

**O que vamos fazer\:** completar e testar a exportação e importação em um ambiente isolado, verificando se todos os repositórios, binários e variantes são restaurados corretamente.

## 2\. Correção das obras em extensões multilíngues

(Prioridade funcional)

Aqui quero começar pelas extensões que oferecem mais de um idioma, sem presumir que todas estejam com defeito.

Vamos testar cada variante separadamente\:

| Variante | Comportamento esperado |
|--------|--------|
| PT-BR | Obra e capítulos da fonte PT-BR |
| EN | Obra e capítulos da fonte EN |
| ALL | Obra e capítulos da fonte ALL |

O teste precisa acompanhar toda a cadeia\:

1. Pesquisar pela variante.
2. Adicionar a obra à biblioteca.
3. Fechar e abrir novamente a ficha.
4. Carregar os capítulos.
5. Abrir um capítulo e receber as imagens reais.
6. Conferir o cabeçalho e a origem.
7. Salvar progresso e retomar pela Home/Recentes.

Também vamos comparar obras antigas importadas com obras novas adicionadas diretamente. Isso é importante porque uma obra antiga pode guardar uma identidade de fonte diferente daquela usada atualmente pela extensão.

**A regra será preservar a identidade exata\:** repositório + packageName + Source ID + MediaSource correspondente. Não vamos resolver isso simplesmente escolhendo o idioma preferido da extensão.

## 3\. Backup da biblioteca e progresso

Há outro detalhe que não quero deixar passar: o `.tachibk` atualmente não exporta todos os campos de progresso e histórico.

Precisamos completar o round-trip de\:

- Última página lida.
- Data de busca do capítulo.
- Histórico de leitura.

Também precisamos preservar obras cuja origem seja ambígua, sem associá-las aleatoriamente a outra extensão.

## 4\. Ordem de execução

Minha proposta é esta\:

1. **Inventariar repositórios, extensões e variantes.**
   
   Sem alterar dados existentes.
2. **Concluir e testar o `.mokuext`\.**
   
   Exportação, importação, checksums e restauração das extensões.
3. **Reproduzir os erros das extensões multilíngues.**
   
   Comparar obras antigas e novas, PT-BR, EN e ALL.
4. **Corrigir a identidade das fontes e obras.**
   
   Preservar capítulos, páginas e progresso da variante correta.
5. **Completar o backup `.tachibk`\.**
   
   Validar progresso e histórico.
6. **Executar CI e gerar um único Setup Windows x64.**
   
   Validar tudo no perfil isolado Moku Test.

Não vamos limpar o AppData, apagar sua biblioteca, mexer no Suwayomi original ou aplicar migrations no banco real durante essa investigação.

## Documentação gravada

Criei o plano completo, incluindo limitações atuais, etapas, testes e critérios de aceitação\:

- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)
- [github.com](https://github.com/mYagoSec/Tsunagu/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)

Também atualizei os quatro documentos de continuidade dos dois projetos e o índice geral. Conferi que as cinco cópias compartilhadas estão byte a byte idênticas.

**Minha recomendação\:** começar pela Fase A, o inventário, e depois fechar a portabilidade antes de fazer a correção definitiva das obras. Assim teremos uma base confiável para testar as variantes sem perder a origem dos dados.

Nenhuma alteração funcional foi feita ainda.

## Prompt:
30/12/2026, 07:06:46

Mas cuidado com isso de você querer consertar as extensões, porque em tese tá consertado. O problema é que algumas coisas, quando você tenta abrir, não está abrindo. Tá dando aquele erro lá que eu falei pra você, entendeu? Então tem que tomar cuidado. Quando você faz tudo isso aí que você falou, de abrir a obra, adicionar ela, não sei o quê, pesquisar, ela tá, tudo isso aí tá funcionando. O problema é quando você vai na search e às vezes você tenta abrir alguma obra, às vezes essa obra não abre. Tipo assim, ela abre, ela retorna os capítulos. Quando você põe pra ler de fato, foi uma coisa que eu esqueci de comentar. Ela abre, a obra abre, a página da obra abre, tudo da obra abre. Mas quando você vai ler o capítulo, o capítulo não tem, alguma coisa, arnocheto, eu não lembro. Tem aí o erro que dá. Então tem que tomar muito cuidado porque tá tudo funcional, tudo tá perfeito. O único problema é que algumas obras, por algum motivo, eu não sei ainda qual, eu tinha que ver qual o motivo pra eu poder tentar resolver antes, que aparece que não tá, que não tem capítulo, alguma coisa assim. O capítulo aparece, você consegue abrir o capítulo, mas quando você vai ler de fato, estar lá lendo, tentando ler, dá aquele erro lá que eu comentei. Você entendeu agora? Então tem que tomar muito cuidado pra não cagar com isso, porque finalmente a gente conseguiu resolver isso, entendeu? E o problema da biblioteca, tipo assim, a minha biblioteca salva, por mais que ela esteja salva na PTBR, por exemplo, a minha biblioteca tá salva na PTBR, ela nunca aparece PTBR. Isso é por causa da importação que a gente fez. Dois problemas: a exportação tava problemática na época e a importação também de uma época que tava ruim, entendeu? Então tudo isso tá ocasionando. Talvez se a gente for usar até um dia essa mesma build e apagar todos os dados, literalmente todos os dados, talvez ele funcione normalmente. Eu não testei isso, entendeu? Então tem que tomar muito cuidado. Inclusive eu vou até testar isso também que eu acabei de falar. Eu vou apagar todas as obras, eu vou deixar tudo limpo. Eu vou adicionar só o X-Men Mangá Ball e vou tentar sair abrindo as coisas, entendeu? Até pra ver também se para o problema com a biblioteca. Eu vou adicionar um monte de obra pra ver se quando eu for na biblioteca e eu for descendo, ele dá aqueles problemas que eu falei pra você antes. E também ver se isso também ocasiona em ele não abrir direito, as obras que você salva. Ou então você tenta abrir ela que tem no chapter, algo assim, sei lá, no image, não lembro que era o erro. Entendeu? Então tem que tomar muito cuidado aqui

## Response:
30/12/2026, 07:06:51 · gpt-6-t-mini

Agora entendi a diferença, e ela muda bastante a forma como devemos investigar. **Não podemos mexer no que finalmente ficou funcionando.**

Temos três questões distintas\:

### 1\. Falha ao ler determinados capítulos

O fluxo até chegar ao capítulo está funcionando\:

- Pesquisa a obra.
- Adiciona à biblioteca.
- Abre a ficha e os detalhes.
- Carrega a lista de capítulos.
- Permite abrir o capítulo.

O defeito aparece depois: **quando o leitor tenta obter e exibir as páginas do capítulo**\. É nesse trecho que precisamos descobrir o que está acontecendo.

Não vou tratar isso como uma falha geral das extensões, nem sair alterando busca, cadastro, descoberta de fontes ou listagem de capítulos. Primeiro precisamos identificar a mensagem exata e descobrir se o problema está na resolução da origem, no retorno das páginas ou no carregamento das imagens.

### 2\. Idioma errado na Biblioteca

Essa é outra investigação. A suspeita é que obras antigas tenham sido vinculadas incorretamente durante importações de versões anteriores do Moku/Suwayomi.

Portanto, não podemos concluir que a extensão atual está errada só porque uma obra antiga aparece em inglês quando deveria estar em PT-BR.

Precisamos comparar obras antigas importadas com obras adicionadas novamente na build atual.

### 3\. Seu teste com a biblioteca limpa

Esse teste pode nos dar uma evidência muito importante\:

1. Preservar os backups.
2. Começar com a biblioteca de teste vazia.
3. Adicionar somente algumas obras do Manga Ball/X-Men.
4. Conferir o idioma e testar a leitura de vários capítulos.
5. Adicionar mais obras e observar a rolagem da Biblioteca e possíveis falhas de leitura.

Assim conseguiremos comparar a biblioteca antiga com uma biblioteca criada novamente, além de observar se o volume de obras influencia algum dos problemas.

**Também atualizei a documentação dos dois repositórios.** A retificação foi registrada no plano, no handoff, no contexto do projeto, no plano de remediação e na matriz de prontidão. Conferi que as cinco cópias estão idênticas entre Moku e Tsunagu.

- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)
- [github.com](https://github.com/mYagoSec/Tsunagu/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)

Nenhum código funcional foi alterado nessa atualização.

**A regra daqui para frente é: primeiro reproduzir, depois identificar a causa e só então corrigir o ponto específico.** Nada de refazer o que já funciona, nada de migrations precipitadas e nada de apagar dados para tentar a sorte.

## Prompt:
30/12/2026, 07:09:39

Se eu quiser apagar todos os dados, todos os dados mesmo do Moku, como que eu faço isso? Apaga tudo do Moku mesmo, apaga tudo, tudo, tudo, tudo do Moku. O que eu faço? É só ir no instalador lá e pedir pra, quando for instalar, remover o negócio, desinstalar e remover os dados? Ou ele não remove tudo ali?

## Response:
30/12/2026, 07:09:45 · gpt-6-t-mini

Vou separar o que o desinstalador realmente remove do que pode ficar salvo nas pastas do Windows. Como você quer uma limpeza completa, o importante é não confundir “desinstalar o programa” com apagar também banco de dados, extensões, configurações e caches.

> **Verificando caminhos do Moku**
>
> Estou conferindo o comportamento exato de instalação e desinstalação do Moku Test, especialmente pastas locais, temporárias e de roaming. Também vou destacar o que precisa ser preservado antes da limpeza completa.
>
> **Verificou os caminhos do Moku**
>
> 
>
> **Conferindo a limpeza**
>
> Estou verificando os caminhos usados pelo Moku Test para separar arquivos do programa, dados locais e registros de roaming. A orientação final deve incluir o encerramento dos processos e a remoção manual das pastas restantes.
>
> **Conferida a limpeza**
>
> 
>
> **Confirmando a limpeza completa**
>
> Estou separando o programa dos dados persistentes: desinstalar remove a instalação, mas a limpeza total também exige apagar as pastas de perfil local, roaming, cache, downloads, backups e possíveis arquivos personalizados.
>
> **Organizando a remoção**
>
> A opção do instalador pode remover apenas o programa. Para um teste realmente zerado, eu recomendaria desinstalar primeiro e depois apagar manualmente as pastas de dados do Moku Test, incluindo cache, backups e downloads padrão.
>
> **Fechando a limpeza**
>
> Eu não confiaria apenas no desinstalador. Primeiro, anote qualquer pasta personalizada de downloads; depois desinstale o Moku Test e apague somente estas pastas restantes:
> 
> `%APPDATA%\io.github.MokuProject.Moku.Test`  
> `%LOCALAPPDATA%\io.github.MokuProject.Moku.Test`  
> `%LOCALAPPDATA%\Moku Test`
> 
> Não remova pastas do Moku normal.
>
> **Concluiu e organizou a limpeza completa**
>
> 
>
> **Investigou e removeu completamente dados e configurações do Moku no Windows**
>
> 
>
> Pensou por 1m 46s

**Não. Desinstalar pelo instalador não garante que todos os dados do Moku sejam apagados.** Conferi a configuração do nosso Moku Test: o procedimento de desinstalação não contém uma rotina para remover as pastas de dados do usuário. Ele encerra os processos, mas não faz essa limpeza.

Para deixar o **Moku Test realmente zerado**, faça assim\:

## 1\. Primeiro, preserve o que quiser guardar

Antes de apagar, copie para outro local qualquer backup que queira manter, principalmente `.mokubackup`, `.mokuext` ou `.tachibk`\.

A limpeza também pode apagar os backups automáticos armazenados pelo aplicativo.

## 2\. Desinstale o Moku Test

No Windows\:

1. Abra **Configurações → Aplicativos → Aplicativos instalados**\.
2. Procure **Moku Test**\.
3. Clique em Desinstalar.
4. Termine o processo de desinstalação.

Depois, confira no Gerenciador de Tarefas se `Moku.exe` e `tsunagu.exe` foram encerrados.

## 3\. Apague os dados que ficam escondidos no AppData

Pressione `Win + R`, digite\:

```text
%APPDATA%
```

Procure e apague esta pasta inteira\:

```text
io.github.MokuProject.Moku.Test
```

Ela contém o perfil do Moku Test, incluindo a pasta Tsunagu, na qual ficam os dados do backend.

Agora pressione `Win + R` novamente e digite\:

```text
%LOCALAPPDATA%
```

Procure e apague, caso existam\:

```text
io.github.MokuProject.Moku.Test
```

E também\:

```text
Moku Test
```

A última é a pasta de instalação que, no seu computador, já apareceu neste caminho\:

```text
C:\Users\Yago\AppData\Local\Moku Test
```

Apague-a somente depois da desinstalação.

## 4\. Cuidado com uma coisa

Não apague estas pastas\:

- `io.github.MokuProject.Moku` - pode pertencer ao Moku normal.
- `Tsunagu` diretamente dentro de `%APPDATA%` - pode pertencer à instalação normal.

Estamos limpando exclusivamente o perfil com o sufixo `.Test`\.

Também existe uma possibilidade: caso você tenha configurado uma pasta de downloads personalizada, fora do diretório padrão do aplicativo, ela não será apagada por esses passos. Essa pasta precisa ser verificada separadamente antes da limpeza.

## Resultado esperado

(Moku Test limpo)

| Componente | Resultado |
|--------|--------|
| Banco de dados e biblioteca | Apagados |
| Obras e capítulos registrados | Apagados |
| Progresso de leitura | Apagado |
| Extensões instaladas | Apagadas |
| Repositórios registrados | Apagados |
| Configurações e preferências | Apagadas |
| Cache e dados WebView | Apagados |
| Dados do Tsunagu | Apagados |
| Backups automáticos dentro do perfil | Apagados |

As pastas de downloads personalizadas precisam ser removidas separadamente.

**Minha recomendação\:** faça essa limpeza no Moku Test, reinstale a mesma build e comece com a biblioteca vazia. Assim teremos uma comparação muito mais confiável para descobrir se os problemas vêm dos dados antigos importados ou se continuam acontecendo numa instalação realmente nova.

## Prompt:
30/12/2026, 08:11:34

Vamos lá, testei aqui no limpo. Pra mim, sinceramente, mesma coisa, tá? Não mudou nada. Se eu for dizer uma coisa que tá, que é, tá dando problema é que quando você tá na source, pesquisando pela source, e você tenta adicionar alguma obra, aparece lá tudo bonitinho. Quando você clica em algum lugar, em alguma página, qualquer coisa, ele aparece The source returned a different title. Nothing was added. E não vai pra frente. Nem em uma pasta que você colocou e nem no saved all. Mas quando você abre diretamente a página da obra realmente, bota add to library, lá também você coloca a pasta, aí ele adiciona. Mas tem um problema. Quando você bota, quando você vai diretamente na pasta, na pasta, na pasta não. Quando você bota pra adicionar na library diretamente na página da obra, uma coisa que eu vi é que ele não tem o saved all aqui, tá? Não tá no saved all. Então quando você adiciona, você pode botar no saved all, isso seria interessante, não sei por que não tem. Eu vou ficar colocando aqui algumas obras. Deixa eu ver com Top Popular Right Now, tá? Add to folder. Tá. Quando você tá lá, quando você não vai praquela janela que tem o saved all, ele adiciona. Então aquela janela lá tá com problema provavelmente, tá? Tô colocando aqui várias obras aqui na pasta pra ver se vai dar aquele lag, aquele bug na coisa. Acabei de ver que teve um bug. Quando você bota pra adicionar, pra você adicionar a obra em alguma pasta, ele deveria já te devolver, tipo assim, você fica preso na janela até ele adicionar. Uma das obras aqui demorou pra ser adicionada. E com isso eu fiquei preso aqui na tela até ser adicionada. Fiquei preso aqui uns 10 segundos, sabe? Enquanto ele já poderia fazer o trabalho todo no background e deixar eu mexer livremente no aplicativo, entendeu? Mas não aconteceu isso. Então seria uma coisa boa pra gente mexer aí, tá? Ó, mesma coisa de novo. Tá demorando ali uns 10 segundos. Mas não é todos não, tá? Eu acho que isso aqui depende talvez da extensão, sabe? É, tô vendo aqui que tá bem, tá bem rápido. No Manga Ball tá bem rápido. Deixa eu ver uma que é, deixa eu ver se tem alguma aqui que é do X Comic. O X Comic que tá parecendo demorar pra adicionar. É, o Manga Ball tá bem rápido. Esse aqui é da extensão, esse aqui eu já sei que é da extensão mesmo. Essa demora pra adicionar. Só que o problema é que você fica preso na janela. Eu não gostaria de ficar preso, pra falar bem a verdade Ele tá retornando corretamente o idioma nas extensões. Finalmente essa porra tá funcionando. Só que tem esse problema aí, né? Esse problema de Tem esse problema de de algumas não abrir, né? Daquele mesmo problema de algumas obras não abrir. Aparece this chapter has no pages, um negócio assim, sabe? E que a gente sabe que não é da extensão porque eu já testei no Suwayomi. Ela funciona. Então a gente tem que resolver esse problema aí no nosso, tá? Foda que colocando muita coisa aqui, muita obra. Eu já coloquei 30, mas não deu problema aqui pra mim, né, na biblioteca. No caso, aquele problema do scroll e tudo mais. É por causa que a minha biblioteca também, minhas pastas, tinham 200 obras. Então colocar 200 aqui vai demorar muito. Tô com preguiça de fazer isso. Se eu pudesse selecionar várias obras assim no Popular Right Now ou coisa assim do tipo, facilitaria. Mas é isso, cara. Então a gente viu que o problema não é, não tava na gente ali. Ah, uma coisa aqui ó. Acabei de abrir aqui uma obra no Popular Right Now. Eu só cliquei nele, né? Eu não abri a página dele. Eu só abri aquele preview. Tem coisa, colocando algum nome é muito grande, tipo o nome da source é muito grande ou o link ou status ou o autor no caso, né? O artista ou scanlator é muito grande. Ele passa, ele fica muito grande. Eu queria que tivesse uns três pontinhos, sabe? Quando for algo muito grande assim, três pontinhos. Ele não vaza desse preview, pelo menos não vaza, mas ele vai até o máximo que ele consegue, sabe? Até ele parar ali. Eu acho feio, eu acho que esteticamente fica feio. Acho que deveria ter um limitezinho ali, sabe, um limite que passou dali, se ficou muito grande, três pontinhos. Mas foi isso como implementação futura, tá? Não pense agora não. O que a gente tem que resolver são os problemas de agora. Esse aqui não é um problema, a gente tem que resolver problemas, entendeu? E quais são os problemas? A gente tem que resolver essas coisas do This chapter has no pages. A gente primeiro resolve isso, depois a gente testa o negócio de exportação de, exportação de, qual é o nome? Depois a gente pega a exportação de repositório e tudo mais. E temos também que fazer o Moku pegar muito bem, perfeitamente a exportação das obras do Suwayomi, que eu vou pegar de lá que tá bonitinho, lá tá funcionando bem, sabe? Pra ele vir nos idiomas corretos, vir as obras todas, não sobrar nenhuma, tá ligado? A gente tem que ter isso aí. Depois que a gente resolver todas essas coisas aí, aí a gente pode implementar as coisas. A gente pode implementar as coisas que eu falei aqui e também as outras coisas que já tinham no Moku antes que a gente perdeu porque a gente teve que voltar numa build antiga, entendeu? Então é isso

## Response:
30/12/2026, 08:11:40 · gpt-6-t-mini

O teste em instalação limpa mudou bastante o diagnóstico: a divergência de idioma não se reproduziu, mas o erro **“This chapter has no pages”** continuou. Isso tira a importação antiga da lista de causas necessárias para esse erro e coloca a obtenção/resolução das páginas do capítulo como prioridade real. Vou registrar também os outros comportamentos separadamente, sem misturá-los com esse defeito.

Os resultados separam quatro assuntos, e vou mantê-los separados no plano\:

1. **Prioridade máxima\:** “This chapter has no pages”, mesmo em instalação limpa e com a mesma extensão funcionando no Suwayomi.
2. **Fluxo de adição pela busca\:** erro “The source returned a different title. Nothing was added.”; o caminho pela ficha da obra funciona, mas não oferece “Saved All”.
3. **Adição demorada\:** XComic leva por volta de 10 segundos em alguns casos e bloqueia a janela; Manga Ball responde rápido. Isso é um problema de experiência/execução, não prova de defeito da fonte.
4. **Importação Suwayomi e portabilidade\:** ficam depois da correção da leitura. O teste de 30 obras não reproduziu o scroll ruim, mas ainda não equivale ao cenário anterior de aproximadamente 200 obras.

> **Organizando prioridades**
>
> Estou registrando a reprodução: travamentos e telas pretas aparecem principalmente após abrir o chat, com toques duplos e troca de rolagem. Vou priorizar estabilidade, navegação e restauração das funções padrão antes de qualquer melhoria visual.
>
> **Refinando o diagnóstico**
>
> A instalação limpa descarta estado antigo como causa principal de “este capítulo não tem páginas”. Vou investigar a resolução e recuperação de páginas. Outros pontos ficam separados: busca ao salvar, listas grandes e adições lentas, ainda sem tratar como resolvidos.
>
> **Organizou prioridades**
>
> 
>
> **Atualizando o diagnóstico**
>
> Estou registrando a instalação limpa como evidência contra corrupção de dados. A prioridade permanece “este capítulo não tem páginas”; depois vêm a busca ao salvar, exportação dos repositórios, adições lentas e testes com bibliotecas maiores.
>
> **Atualizou o diagnóstico**
>
> 
>
> **Consolidando o diagnóstico**
>
> Estou organizando os resultados como evidência de teste: a instalação limpa mantém o erro de páginas, enquanto idioma, exportação e algumas rotas de salvamento funcionam. Vou manter esses limites claros para evitar conclusões apressadas.
>
> **Consolidou o diagnóstico**
>
> 
>
> **Buscou documentos e atualizou a documentação completa de Moku e Tsunagu**
>
> 
>
> **Atualizei cinco documentos técnicos com diagnósticos, paridade e matriz de prontidão**
>
> 
>
> **Pesquisou 4 sites**
>
> 
>
> Pensou por 2m 1s

Agora temos um diagnóstico bem melhor. E o mais importante: **a instalação limpa não resolveu o erro de leitura**\. Portanto, não vamos continuar procurando a causa exclusivamente nos dados antigos da biblioteca.

Registrei tudo nos dois repositórios, atualizando o plano, o handoff, o contexto, o plano de remediação e a matriz de prontidão. Conferi que os cinco documentos continuam idênticos entre Moku e Tsunagu.

### Ordem que vamos seguir

| Prioridade | Trabalho |
|--------|--------|
| (P0) | Corrigir `This chapter has no pages`, identificando por que o Moku não obtém as páginas que o Suwayomi consegue obter. |
| P1 | Corrigir a adição pela busca que retorna `The source returned a different title. Nothing was added.` |
| P1/P2 | Permitir que adições demoradas continuem em segundo plano, sem prender a janela do aplicativo. |
| Depois | Validar exportação de repositórios e extensões pelo `.mokuext`\. |
| Depois | Garantir a importação completa do Suwayomi, incluindo obras, idiomas, capítulos e progresso. |
| Por último | Recuperar funcionalidades antigas e implementar melhorias novas. |

Também deixei explícito que\:

- O idioma das extensões está funcionando corretamente na instalação limpa. Não vamos reabrir essa parte sem evidências.
- Os caminhos de adição que já funcionam precisam continuar funcionando.
- O teste de 30 obras não comprova que o problema de scroll com aproximadamente 200 obras foi resolvido.
- As reticências no preview e a seleção múltipla ficam adiadas.

**Nenhuma alteração funcional foi feita nesta atualização.** O próximo trabalho de código deve começar pela investigação do caminho de obtenção das páginas, sem refatoração geral das extensões.

Documentação atualizada\:

- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)
- [github.com](https://github.com/mYagoSec/Tsunagu/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)

Agora temos uma ordem definida: **estabilizar a leitura primeiro, garantir a migração depois e só então voltar a adicionar funcionalidades.**

## Prompt:
30/12/2026, 08:16:36

2026/12/30 07:55:31.420345 === Tsunagu 0.6.0-test (2026-12-30T03:41:17Z) starting, pid 14216 ===
2026/12/30 07:55:31.420345 working directory: C:\Users\Yago\AppData\Local\Moku Test
2026/12/30 07:55:31.420345 data directory: C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu
2026/12/30 07:55:31.420345 config file: C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu\tsunagu.toml
2026/12/30 07:55:31.420345 startup: binding HTTP listener on 127.0.0.1:6007
2026/12/30 07:55:31.422345 startup: HTTP listener bound on 127.0.0.1:6007
2026/12/30 07:55:31.422345 startup: checking for a pending database restore
2026/12/30 07:55:31.422345 startup: opening database at C:\Users\Yago\AppData\Roaming\io.github.MokuProject.Moku.Test\Tsunagu\tsunagu.db
2026/12/30 07:55:31.430344 database: checking schema (46 bundled migrations)
2026/12/30 07:55:32.093975 database: applying migration 0001_init.sql
2026/12/30 07:55:32.102442 database: applied migration 0001_init.sql in 8ms
2026/12/30 07:55:32.102442 database: applying migration 0002_lazy_hydration.sql
2026/12/30 07:55:32.103537 database: applied migration 0002_lazy_hydration.sql in 1ms
2026/12/30 07:55:32.104049 database: applying migration 0003_updates_and_cover_override.sql
2026/12/30 07:55:32.106437 database: applied migration 0003_updates_and_cover_override.sql in 2ms
2026/12/30 07:55:32.106437 database: applying migration 0004_tracker_records.sql
2026/12/30 07:55:32.120493 database: applied migration 0004_tracker_records.sql in 14ms
2026/12/30 07:55:32.120493 database: applying migration 0005_metadata_links.sql
2026/12/30 07:55:32.121580 database: applied migration 0005_metadata_links.sql in 1ms
2026/12/30 07:55:32.121580 database: applying migration 0006_chapter_scanlator.sql
2026/12/30 07:55:32.123220 database: applied migration 0006_chapter_scanlator.sql in 2ms
2026/12/30 07:55:32.123840 database: applying migration 0007_metadata_cover.sql
2026/12/30 07:55:32.126267 database: applied migration 0007_metadata_cover.sql in 2ms
2026/12/30 07:55:32.126267 database: applying migration 0008_app_settings.sql
2026/12/30 07:55:32.127518 database: applied migration 0008_app_settings.sql in 1ms
2026/12/30 07:55:32.128029 database: applying migration 0009_content_filter.sql
2026/12/30 07:55:32.131579 database: applied migration 0009_content_filter.sql in 4ms
2026/12/30 07:55:32.131579 database: applying migration 0010_folder_library_invariant.sql
2026/12/30 07:55:32.131579 database: applied migration 0010_folder_library_invariant.sql in 0s
2026/12/30 07:55:32.131579 database: applying migration 0011_normalize_extension_lang.sql
2026/12/30 07:55:32.132587 database: applied migration 0011_normalize_extension_lang.sql in 1ms
2026/12/30 07:55:32.132587 database: applying migration 0012_extension_source_id.sql
2026/12/30 07:55:32.133578 database: applied migration 0012_extension_source_id.sql in 1ms
2026/12/30 07:55:32.133578 database: applying migration 0013_round_chapter_numbers.sql
2026/12/30 07:55:32.133578 database: applied migration 0013_round_chapter_numbers.sql in 0s
2026/12/30 07:55:32.133578 database: applying migration 0014_moderate_filter_mature_exempt.sql
2026/12/30 07:55:32.134580 database: applied migration 0014_moderate_filter_mature_exempt.sql in 1ms
2026/12/30 07:55:32.134580 database: applying migration 0015_metadata_search_cooldown.sql
2026/12/30 07:55:32.135580 database: applied migration 0015_metadata_search_cooldown.sql in 1ms
2026/12/30 07:55:32.135580 database: applying migration 0016_chapter_latest_index.sql
2026/12/30 07:55:32.136582 database: applied migration 0016_chapter_latest_index.sql in 1ms
2026/12/30 07:55:32.136582 database: applying migration 0017_reading_progress_and_chapter_order_index.sql
2026/12/30 07:55:32.137583 database: applied migration 0017_reading_progress_and_chapter_order_index.sql in 1ms
2026/12/30 07:55:32.137583 database: applying migration 0018_repair_anime_episode_identifiers.sql
2026/12/30 07:55:32.137583 database: applied migration 0018_repair_anime_episode_identifiers.sql in 0s
2026/12/30 07:55:32.137583 database: applying migration 0019_folder_content_types.sql
2026/12/30 07:55:32.138579 database: applied migration 0019_folder_content_types.sql in 1ms
2026/12/30 07:55:32.138579 database: applying migration 0020_automation.sql
2026/12/30 07:55:32.144579 database: applied migration 0020_automation.sql in 6ms
2026/12/30 07:55:32.145581 database: applying migration 0021_chapter_bookmarks.sql
2026/12/30 07:55:32.146578 database: applied migration 0021_chapter_bookmarks.sql in 1ms
2026/12/30 07:55:32.146578 database: applying migration 0022_extension_base_url.sql
2026/12/30 07:55:32.148587 database: applied migration 0022_extension_base_url.sql in 2ms
2026/12/30 07:55:32.148587 database: applying migration 0023_moku_sync.sql
2026/12/30 07:55:32.160585 database: applied migration 0023_moku_sync.sql in 12ms
2026/12/30 07:55:32.160585 database: applying migration 0024_sync_seen.sql
2026/12/30 07:55:32.161582 database: applied migration 0024_sync_seen.sql in 1ms
2026/12/30 07:55:32.161582 database: applying migration 0025_reading_history.sql
2026/12/30 07:55:32.166119 database: applied migration 0025_reading_history.sql in 5ms
2026/12/30 07:55:32.166119 database: applying migration 0026_title_sources.sql
2026/12/30 07:55:32.182116 database: applied migration 0026_title_sources.sql in 16ms
2026/12/30 07:55:32.182116 database: applying migration 0027_title_names.sql
2026/12/30 07:55:32.183644 database: applied migration 0027_title_names.sql in 2ms
2026/12/30 07:55:32.183644 database: applying migration 0028_scanlator_names.sql
2026/12/30 07:55:32.183644 database: applied migration 0028_scanlator_names.sql in 0s
2026/12/30 07:55:32.183644 database: applying migration 0029_unnumbered_chapters_index.sql
2026/12/30 07:55:32.183644 database: applied migration 0029_unnumbered_chapters_index.sql in 0s
2026/12/30 07:55:32.183644 database: applying migration 0030_local_title_stamps.sql
2026/12/30 07:55:32.184647 database: applied migration 0030_local_title_stamps.sql in 1ms
2026/12/30 07:55:32.184647 database: applying migration 0031_cascade_indexes.sql
2026/12/30 07:55:32.184647 database: applied migration 0031_cascade_indexes.sql in 0s
2026/12/30 07:55:32.184647 database: applying migration 0032_mihon_unavailable_sources.sql
2026/12/30 07:55:32.188644 database: applied migration 0032_mihon_unavailable_sources.sql in 4ms
2026/12/30 07:55:32.188644 database: applying migration 0033_extension_language_source_ids.sql
2026/12/30 07:55:32.192649 database: applied migration 0033_extension_language_source_ids.sql in 4ms
2026/12/30 07:55:32.193644 database: applying migration 0034_extension_source_variants.sql
2026/12/30 07:55:32.194650 database: applied migration 0034_extension_source_variants.sql in 1ms
2026/12/30 07:55:32.194650 database: applying migration 0035_extension_variant_relink_updates.sql
2026/12/30 07:55:32.195653 database: applied migration 0035_extension_variant_relink_updates.sql in 1ms
2026/12/30 07:55:32.195653 database: applying migration 0036_relink_imported_language_sources.sql
2026/12/30 07:55:32.196649 database: applied migration 0036_relink_imported_language_sources.sql in 1ms
2026/12/30 07:55:32.196649 database: applying migration 0037_bulk_migration_job_persistence.sql
2026/12/30 07:55:32.196649 database: applied migration 0037_bulk_migration_job_persistence.sql in 0s
2026/12/30 07:55:32.196649 database: applying migration 0038_mokusync_remove_compaction_index.sql
2026/12/30 07:55:32.197643 database: applied migration 0038_mokusync_remove_compaction_index.sql in 1ms
2026/12/30 07:55:32.197643 database: applying migration 0039_extension_source_variant_availability.sql
2026/12/30 07:55:32.200638 database: applied migration 0039_extension_source_variant_availability.sql in 3ms
2026/12/30 07:55:32.200638 database: applying migration 0040_require_source_package_provenance.sql
2026/12/30 07:55:32.201639 database: applied migration 0040_require_source_package_provenance.sql in 1ms
2026/12/30 07:55:32.201639 database: applying migration 0041_repository_identity_foundation.sql
2026/12/30 07:55:32.210647 database: applied migration 0041_repository_identity_foundation.sql in 9ms
2026/12/30 07:55:32.210647 database: applying migration 0042_source_repository_provenance.sql
2026/12/30 07:55:32.230165 database: applied migration 0042_source_repository_provenance.sql in 20ms
2026/12/30 07:55:32.230165 database: applying migration 0043_latest_chapter_lookup_index.sql
2026/12/30 07:55:32.230165 database: applied migration 0043_latest_chapter_lookup_index.sql in 0s
2026/12/30 07:55:32.230165 database: applying migration 0044_library_active_chapter_metrics_index.sql
2026/12/30 07:55:32.231163 database: applied migration 0044_library_active_chapter_metrics_index.sql in 1ms
2026/12/30 07:55:32.231163 database: applying migration 0045_library_chapter_metrics_covering_index.sql
2026/12/30 07:55:32.231163 database: applied migration 0045_library_chapter_metrics_covering_index.sql in 0s
2026/12/30 07:55:32.231163 database: applying migration 0046_drop_legacy_package_only_title_relink.sql
2026/12/30 07:55:32.232163 database: applied migration 0046_drop_legacy_package_only_title_relink.sql in 1ms
2026/12/30 07:55:32.232163 database: schema ready in 802ms
2026/12/30 07:55:32.232163 startup: database ready in 802ms
2026/12/30 07:55:32.232163 startup: initializing content filters
2026/12/30 07:55:32.232163 startup: synchronizing settings
2026/12/30 07:55:32.271846 startup: settings synchronized
2026/12/30 07:55:32.277570 moku desktop: FlareSolverr set to managed mode for this session
2026/12/30 07:55:32.280562 extension_perf operation=startup stage=legacy_artifact_map duration_ms=0 status=success
2026/12/30 07:55:32.281101 startup: opening Moku Sync
2026/12/30 07:55:32.319437 startup: Moku Sync ready
2026/12/30 07:55:32.319974 moku-sync: other devices pair and sync on port 6008
2026/12/30 07:55:32.321039 cover_warmup_startup status=complete duration_ms=0 queued=0 warmed=0 failed=0 pending=0 missing_candidates=0
TSUNAGU_READY url=http://127.0.0.1:6007 version=0.6.0-test
2026/12/30 07:55:32.321039 tsunagu 0.6.0-test listening on 127.0.0.1:6007
2026/12/30 07:56:23.870300 repository_apply_perf repo_id=1 extensions=1840 status=success upsert_total_ms=8886 upsert_max_ms=2467 slow_upserts=8 touch_ms=16800 total_ms=25687
2026/12/30 07:56:23.870300 POST /api/graphql 200 25.7888538s
2026/12/30 07:56:35.535284 sandbox: spawning C:\Users\Yago\AppData\Local\Moku Test\sandbox\runtime\bin\java.exe -cp C:\Users\Yago\AppData\Local\Moku Test\sandbox\sandbox.jar tsunagu.MainKt (source: TSUNAGU_RESOURCE_DIR)
2026/12/30 07:56:59.318613 [sandbox] kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory
2026/12/30 07:57:03.923747 [sandbox] [main] INFO eu.kanade.tachiyomi.network.TlsSetup - TLS: Conscrypt provider installed (v2.7.0)
2026/12/30 07:57:03.935292 [sandbox] sandbox_startup_perf stage=conscrypt duration_ms=4699
2026/12/30 07:57:04.185825 [sandbox] sandbox_registry_perf stage=legacy_identity_reconcile duration_ms=11 candidates=0 migrated=0 ambiguous=0 collisions=0 failures=0
2026/12/30 07:57:04.188824 [sandbox] sandbox_registry_perf stage=list_files duration_ms=0 files=0
2026/12/30 07:57:04.190820 [sandbox] sandbox_registry_perf stage=apk_prune duration_ms=1 files=0
2026/12/30 07:57:04.197831 [sandbox] sandbox_registry_perf stage=runtime_index duration_ms=0 files=0 indexed=0 failures=0
2026/12/30 07:57:04.198828 [sandbox] sandbox_registry_perf stage=novel_index duration_ms=0 files=0
2026/12/30 07:57:04.198828 [sandbox] sandbox_registry_perf stage=load_all_total duration_ms=33 indexed=0
2026/12/30 07:57:04.198828 [sandbox] sandbox_startup_perf stage=bootstrap duration_ms=262
2026/12/30 07:57:06.006029 [sandbox] sandbox_startup_perf stage=grpc_build duration_ms=1784
2026/12/30 07:57:06.170086 [sandbox] sandbox_startup_perf stage=grpc_start duration_ms=163
2026/12/30 07:57:06.173087 [sandbox] tsunagu sandbox listening on 127.0.0.1:50051
2026/12/30 07:57:06.173087 [sandbox] sandbox_startup_perf stage=main_total_to_listening duration_ms=6949
2026/12/30 07:57:08.918796 sandbox: ready at localhost:50051
2026/12/30 07:57:08.918796 extension_perf operation=install stage=sandbox_ensure duration_ms=33398 status=success
2026/12/30 07:57:08.918796 extension_perf operation=install stage=sandbox_ensure duration_ms=20837 status=success
2026/12/30 07:57:09.260876 extension_perf operation=artifact stage=cache_or_download duration_ms=342 status=downloaded
2026/12/30 07:57:09.260876 extension_perf operation=install stage=artifact_prepare duration_ms=342 status=success
2026/12/30 07:57:09.369110 extension_perf operation=artifact stage=cache_or_download duration_ms=450 status=downloaded
2026/12/30 07:57:09.369110 extension_perf operation=install stage=artifact_prepare duration_ms=450 status=success
2026/12/30 07:57:09.617885 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=347 extensions=1 succeeded=1 failed=0 slowest=[ext-103:271ms]
2026/12/30 07:57:09.621162 extension_perf operation=install stage=sandbox_load duration_ms=360 status=success
2026/12/30 07:57:09.622210 extension_source_variants extension_id=103 package="eu.kanade.tachiyomi.extension.all.mangaball" preferred_source_id=1448906013733277368 mappings=[1448906013733277368:"en",5763592680824441822:"ar",8745608410209813897:"bg",215476983335793342:"bn",9084885867242726177:"ca",7169636154814402936:"cs",3523848676838462162:"da",1966498126669070992:"de",5586454452949519981:"el",2111498029521981284:"es",5041529786391483797:"fa",5403969342368317365:"fi",4804845656972446863:"fr",2439898977058946574:"he",3325308670866777803:"hi",34408487862399605:"hu",2825403839562372201:"id",3556430745170330371:"it",7073775592097997189:"is",3534664804437641640:"ja",6595061459576629533:"ko",8772354233322170397:"kn",4574102257618973368:"ml",8221555371810647857:"ms",615885128031081811:"ne",5484157652338210397:"nl",3777339391626194173:"no",5768573366655393544:"pl",35546023386335815:"pt-BR",3357030332736127152:"ro",7203647082681930008:"ru",8131533018433339643:"sk",1966275254426034210:"sl",7985165645382797194:"sq",4654428466578189678:"sr",4940984854904039527:"sv",1133911619191823359:"ta",6778483817278233868:"th",8648105733020574748:"tr",6193642890428176406:"uk",117702463567484484:"vi",1555837267200004397:"zh"]
2026/12/30 07:57:09.702584 extension_perf operation=install stage=atomic_install_commit duration_ms=80 status=success
2026/12/30 07:57:09.702584 extension_perf operation=install stage=catalog_notify duration_ms=0 status=success
2026/12/30 07:57:09.702584 POST /api/graphql 200 21.6215226s
2026/12/30 07:57:09.888541 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - load_extensions_perf stage=batch_total duration_ms=516 extensions=1 succeeded=1 failed=0 slowest=[ext-198:516ms]
2026/12/30 07:57:09.895622 extension_perf operation=install stage=sandbox_load duration_ms=526 status=success
2026/12/30 07:57:09.896592 extension_source_variants extension_id=198 package="eu.kanade.tachiyomi.extension.all.xcomic" preferred_source_id=1951931397842101209 mappings=[1951931397842101209:"en",7503768123990313103:"all",2216072015554312879:"fr",572420542053895720:"es",6439485858797526203:"es-419",8533093209370387548:"pt",1660243857802336382:"pt-BR",8216866031691391623:"ja",6880113725177268823:"ko",2745995474917358674:"zh",7613068814739763778:"zh-Hant",6988172276198305441:"ru",3342417417593468107:"id",5728564989597951801:"af",5553485924656356372:"sq",1056878809650357054:"ar",5327289751828743191:"az",7523608306021299096:"be",6254472971589097316:"bn",2273537187174793317:"bg",4724913414181893079:"my",7688084400938949137:"km",1397059280149027571:"ca",6682070255174061291:"ceb",2613927518629217319:"hr",4176156175816655300:"cs",7194363928743278896:"cv",4542123677259112068:"da",5159790660090858526:"nl",4237179401763840936:"et",2125420972287630427:"eo",8171598833682246858:"eu",5444937582138684030:"fil",4278174372753762939:"fi",1259989312146662534:"ka",780073044470059268:"de",2610384477305802087:"el",1260385570722906246:"gu",1981608347047307401:"he",3943603818795183482:"hi",1768336766100079834:"hu",8671928911161063890:"is",6247109808466815737:"ga",39492592969752036:"gl",7006606499227655211:"it",9103598443106676547:"jv",5662825458844463537:"kk",5513250945759736859:"la",5873548813612603937:"lv",7669766997961625074:"lt",7225841250679865793:"ms",9161882230332210842:"ml",8815142912334455952:"mr",2785458817444909955:"mo",2969083037541457169:"mn",7708594112065781714:"ne",2990284342797257304:"no",771703135489548626:"fa",847318645250524482:"pl",4676314052275465233:"ro",3866187795273682124:"sr",2763632522440069842:"sh",2334798442696489929:"ss",837476130197093292:"si",2930316817181494078:"sk",340134905673471737:"sl",5793474496376459492:"sv",5554000687864573164:"ta",3308329928237254709:"te",6507587179337765602:"th",6593451456647607548:"tr",2213301583269440589:"uk",1367173742044652281:"ur",2649592580793982649:"uz",4245057044546585936:"vi",7623598553676151454:"zu",2042352429095291511:"other"]
2026/12/30 07:57:10.048562 extension_perf operation=install stage=atomic_install_commit duration_ms=152 status=success
2026/12/30 07:57:10.048562 extension_perf operation=install stage=catalog_notify duration_ms=0 status=success
2026/12/30 07:57:10.048562 POST /api/graphql 200 34.5292697s
2026/12/30 07:57:30.702565 POST /api/graphql 200 1.7139756s
2026/12/30 07:57:30.728571 [sandbox] [grpc-default-executor-4] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:39.192677 POST /api/graphql 200 8.5158403s
2026/12/30 07:57:39.195679 [sandbox] [grpc-default-executor-5] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:41.085877 POST /api/graphql 200 1.9013036s
2026/12/30 07:57:41.086405 [sandbox] [grpc-default-executor-3] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:41.456453 [sandbox] [grpc-default-executor-4] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:41.887174 [sandbox] [grpc-default-executor-5] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:43.087754 POST /api/graphql 200 1.2147275s
2026/12/30 07:57:43.088293 POST /api/graphql 200 18.9154171s
2026/12/30 07:57:43.088806 POST /api/graphql 200 18.9149293s
2026/12/30 07:57:43.088842 POST /api/graphql 200 18.914966s
2026/12/30 07:57:43.098012 [sandbox] [grpc-default-executor-1] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:43.098012 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
[grpc-default-executor-3] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
[grpc-default-executor-2] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 07:57:51.369940 POST /api/graphql 200 9.497917s
2026/12/30 07:58:00.189361 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=102 commit_ms=0 total_ms=102
2026/12/30 07:58:00.225419 POST /api/graphql 200 1.1178894s
2026/12/30 07:58:00.421943 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=83 body_ms=228 commit_ms=0 total_ms=312
2026/12/30 07:58:00.471440 POST /api/graphql 200 1.3583208s
2026/12/30 07:58:00.540484 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=133 body_ms=88 commit_ms=22 total_ms=243
2026/12/30 07:58:00.561744 POST /api/graphql 200 1.4542145s
2026/12/30 07:58:00.715637 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=435 body_ms=156 commit_ms=2 total_ms=594
2026/12/30 07:58:00.740184 POST /api/graphql 200 1.6326547s
2026/12/30 07:58:00.869854 cover_source_perf media_id=2 source=media.cover_path status=downloaded_direct duration_ms=612
2026/12/30 07:58:00.887981 cover_candidate_perf media_id=3 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=621 status=success
2026/12/30 07:58:00.895979 cover_candidate_perf media_id=1 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=638 status=success
2026/12/30 07:58:00.895979 cover_candidate_perf media_id=5 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=612 status=success
2026/12/30 07:58:00.898235 cover_source_perf media_id=3 source=media.cover_path status=downloaded_direct duration_ms=632
2026/12/30 07:58:00.900231 cover_source_perf media_id=1 source=media.cover_path status=downloaded_direct duration_ms=643
2026/12/30 07:58:00.902922 cover_candidate_perf media_id=6 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=623 status=success
2026/12/30 07:58:00.902922 cover_candidate_perf media_id=4 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=636 status=success
2026/12/30 07:58:00.902922 cover_source_perf media_id=5 source=media.cover_path status=downloaded_direct duration_ms=637
2026/12/30 07:58:00.906919 cover_source_perf media_id=4 source=media.cover_path status=downloaded_direct duration_ms=641
2026/12/30 07:58:00.935067 cover_source_perf media_id=6 source=media.cover_path status=downloaded_direct duration_ms=669
2026/12/30 07:58:00.978378 cover_source_perf media_id=25 source=media.cover_path status=downloaded_direct duration_ms=105
2026/12/30 07:58:01.219207 cover_source_perf media_id=30 source=media.cover_path status=downloaded_direct duration_ms=41
2026/12/30 07:58:01.386217 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=173 commit_ms=1 total_ms=174
2026/12/30 07:58:01.401217 cover_source_perf media_id=29 source=media.cover_path status=downloaded_direct duration_ms=223
2026/12/30 07:58:01.404222 cover_source_perf media_id=7 source=media.cover_path status=downloaded_direct duration_ms=226
2026/12/30 07:58:01.420237 cover_source_perf media_id=27 source=media.cover_path status=downloaded_direct duration_ms=242
2026/12/30 07:58:01.430484 POST /api/graphql 200 1.191684s
2026/12/30 07:58:01.468574 cover_source_perf media_id=26 source=media.cover_path status=downloaded_direct duration_ms=291
2026/12/30 07:58:01.957682 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=172 commit_ms=0 total_ms=173
2026/12/30 07:58:01.997983 POST /api/graphql 200 550.4061ms
2026/12/30 07:58:02.257437 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=198 body_ms=250 commit_ms=1 total_ms=449
2026/12/30 07:58:02.305753 POST /api/graphql 200 854.1772ms
2026/12/30 07:58:02.765671 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=192 body_ms=467 commit_ms=1 total_ms=661
2026/12/30 07:58:02.772484 cover_source_perf media_id=33 source=media.cover_path status=downloaded_direct duration_ms=365
2026/12/30 07:58:02.802762 POST /api/graphql 200 1.3531787s
2026/12/30 07:58:02.970363 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=400 body_ms=147 commit_ms=1 total_ms=549
2026/12/30 07:58:02.974365 cover_source_perf media_id=28 source=media.cover_path status=downloaded_direct duration_ms=592
2026/12/30 07:58:03.007427 POST /api/graphql 200 1.5654052s
2026/12/30 07:58:03.338745 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=594 body_ms=313 commit_ms=1 total_ms=908
2026/12/30 07:58:03.382446 POST /api/graphql 200 1.3764632s
2026/12/30 07:58:04.057278 cover_candidate_perf media_id=36 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=152 status=success
2026/12/30 07:58:04.105082 cover_candidate_perf media_id=34 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=167 status=success
2026/12/30 07:58:04.221282 cover_candidate_perf media_id=8 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=299 status=success
2026/12/30 07:58:04.655767 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=903 commit_ms=1 total_ms=904
2026/12/30 07:58:04.684115 POST /api/graphql 200 1.2961193s
2026/12/30 07:58:04.741152 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=18 body_ms=80 commit_ms=1 total_ms=100
2026/12/30 07:58:04.787474 POST /api/graphql 200 1.3978408s
2026/12/30 07:58:05.036254 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=730 body_ms=215 commit_ms=0 total_ms=947
2026/12/30 07:58:05.056258 POST /api/graphql 200 1.665453s
2026/12/30 07:58:05.401778 cover_source_perf media_id=36 source=media.cover_path status=downloaded_direct duration_ms=1522
2026/12/30 07:58:05.402318 cover_source_perf media_id=34 source=media.cover_path status=downloaded_direct duration_ms=1523
2026/12/30 07:58:05.403319 cover_source_perf media_id=8 source=media.cover_path status=downloaded_direct duration_ms=1521
2026/12/30 07:58:05.404314 cover_candidate_perf media_id=14 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=763 status=success
2026/12/30 07:58:05.407320 cover_candidate_perf media_id=31 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=501 status=success
2026/12/30 07:58:05.416160 cover_candidate_perf media_id=9 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=775 status=success
2026/12/30 07:58:05.418566 cover_source_perf media_id=14 source=media.cover_path status=downloaded_direct duration_ms=1299
2026/12/30 07:58:05.423891 cover_source_perf media_id=9 source=media.cover_path status=downloaded_direct duration_ms=1309
2026/12/30 07:58:05.452752 cover_source_perf media_id=13 source=media.cover_path status=downloaded_direct duration_ms=45
2026/12/30 07:58:05.519374 cover_source_perf media_id=31 source=media.cover_path status=downloaded_direct duration_ms=614
2026/12/30 07:58:05.521372 cover_candidate_perf media_id=10 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=109 status=success
2026/12/30 07:58:05.626714 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=1 body_ms=166 commit_ms=1 total_ms=169
2026/12/30 07:58:05.652870 cover_source_perf media_id=10 source=media.cover_path status=downloaded_direct duration_ms=246
2026/12/30 07:58:05.654866 POST /api/graphql 200 2.2679671s
2026/12/30 07:58:06.073677 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=354 commit_ms=0 total_ms=355
2026/12/30 07:58:06.095672 cover_source_perf media_id=35 source=media.cover_path status=downloaded_direct duration_ms=236
2026/12/30 07:58:06.120740 cover_source_perf media_id=32 source=media.cover_path status=downloaded_direct duration_ms=261
2026/12/30 07:58:06.147279 POST /api/graphql 200 1.4599503s
2026/12/30 07:58:06.173811 cover_source_perf media_id=11 source=media.cover_path status=downloaded_direct duration_ms=314
2026/12/30 07:58:06.672804 cover_source_perf media_id=42 source=media.cover_path status=downloaded_direct duration_ms=36
2026/12/30 07:58:07.066847 POST /api/graphql 200 809.4341ms
2026/12/30 07:58:07.604750 cover_source_perf media_id=41 source=media.cover_path status=downloaded_direct duration_ms=42
2026/12/30 07:58:07.615748 cover_source_perf media_id=38 source=media.cover_path status=downloaded_direct duration_ms=52
2026/12/30 07:58:07.616748 cover_source_perf media_id=43 source=media.cover_path status=downloaded_direct duration_ms=51
2026/12/30 07:58:07.624752 cover_source_perf media_id=44 source=media.cover_path status=downloaded_direct duration_ms=59
2026/12/30 07:58:08.413041 cover_source_perf media_id=37 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 07:58:08.427418 cover_source_perf media_id=40 source=media.cover_path status=downloaded_direct duration_ms=44
2026/12/30 07:58:09.081411 cover_candidate_perf media_id=45 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=258 status=success
2026/12/30 07:58:09.082506 cover_candidate_perf media_id=39 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=259 status=success
2026/12/30 07:58:09.089792 cover_source_perf media_id=45 source=media.cover_path status=downloaded_direct duration_ms=266
2026/12/30 07:58:09.096535 cover_source_perf media_id=39 source=media.cover_path status=downloaded_direct duration_ms=273
2026/12/30 07:58:10.587237 cover_source_perf media_id=15 source=media.cover_path status=downloaded_direct duration_ms=25
2026/12/30 07:58:10.807598 cover_source_perf media_id=16 source=media.cover_path status=downloaded_direct duration_ms=18
2026/12/30 07:58:11.072555 cover_source_perf media_id=19 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 07:58:11.319669 cover_source_perf media_id=18 source=media.cover_path status=downloaded_direct duration_ms=33
2026/12/30 07:58:12.200336 cover_source_perf media_id=12 source=media.cover_path status=downloaded_direct duration_ms=26
2026/12/30 07:58:12.378060 cover_source_perf media_id=22 source=media.cover_path status=downloaded_direct duration_ms=32
2026/12/30 07:58:12.718688 cover_source_perf media_id=46 source=media.cover_path status=downloaded_direct duration_ms=73
2026/12/30 07:58:13.060413 cover_source_perf media_id=23 source=media.cover_path status=downloaded_direct duration_ms=30
2026/12/30 07:58:13.322725 cover_source_perf media_id=299 source=media.cover_path status=downloaded_direct duration_ms=31
2026/12/30 07:58:13.578594 cover_candidate_perf media_id=301 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=284 status=success
2026/12/30 07:58:13.580594 cover_source_perf media_id=301 source=media.cover_path status=downloaded_direct duration_ms=289
2026/12/30 07:58:13.582364 cover_candidate_perf media_id=47 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=293 status=success
2026/12/30 07:58:13.584364 cover_candidate_perf media_id=300 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=292 status=success
2026/12/30 07:58:13.585359 cover_source_perf media_id=300 source=media.cover_path status=downloaded_direct duration_ms=293
2026/12/30 07:58:13.589368 cover_source_perf media_id=47 source=media.cover_path status=downloaded_direct duration_ms=300
2026/12/30 07:58:14.727655 cover_source_perf media_id=50 source=media.cover_path status=downloaded_direct duration_ms=27
2026/12/30 07:58:14.823834 cover_candidate_perf media_id=73 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=210 status=success
2026/12/30 07:58:14.839004 cover_source_perf media_id=73 source=media.cover_path status=downloaded_direct duration_ms=226
2026/12/30 07:58:15.183375 cover_source_perf media_id=17 source=media.cover_path status=downloaded_direct duration_ms=28
2026/12/30 07:58:15.516389 cover_candidate_perf media_id=51 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=117 status=success
2026/12/30 07:58:15.536433 cover_source_perf media_id=51 source=media.cover_path status=downloaded_direct duration_ms=137
2026/12/30 07:58:15.753591 cover_source_perf media_id=75 source=media.cover_path status=downloaded_direct duration_ms=34
2026/12/30 07:58:15.970848 cover_source_perf media_id=52 source=media.cover_path status=downloaded_direct duration_ms=25
2026/12/30 07:58:17.185731 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=299 sync_chapters=false
2026/12/30 07:58:17.222236 cover_source_perf media_id=76 source=media.cover_path status=downloaded_direct duration_ms=33
2026/12/30 07:58:17.255171 POST /api/graphql 200 1.7447781s
2026/12/30 07:58:17.491477 cover_source_perf media_id=48 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 07:58:18.039482 cover_candidate_perf media_id=53 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=217 status=success
2026/12/30 07:58:18.040481 cover_candidate_perf media_id=49 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=218 status=success
2026/12/30 07:58:18.051508 cover_source_perf media_id=53 source=media.cover_path status=downloaded_direct duration_ms=229
2026/12/30 07:58:18.051508 cover_source_perf media_id=49 source=media.cover_path status=downloaded_direct duration_ms=229
2026/12/30 07:58:18.223118 cover_source_perf media_id=54 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 07:58:18.598445 cover_source_perf media_id=55 source=media.cover_path status=downloaded_direct duration_ms=23
2026/12/30 07:58:18.743111 cover_source_perf media_id=56 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 07:58:19.158416 cover_source_perf media_id=57 source=media.cover_path status=downloaded_direct duration_ms=21
2026/12/30 07:58:19.255446 cover_source_perf media_id=58 source=media.cover_path status=downloaded_direct duration_ms=41
2026/12/30 07:58:20.256556 cover_source_perf media_id=59 source=media.cover_path status=downloaded_direct duration_ms=31
2026/12/30 07:58:20.261566 cover_source_perf media_id=60 source=media.cover_path status=downloaded_direct duration_ms=30
2026/12/30 07:58:20.268557 cover_source_perf media_id=62 source=media.cover_path status=downloaded_direct duration_ms=37
2026/12/30 07:58:20.275426 cover_source_perf media_id=61 source=media.cover_path status=downloaded_direct duration_ms=44
2026/12/30 07:58:21.850135 cover_candidate_perf media_id=64 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=362 status=success
2026/12/30 07:58:21.858284 cover_source_perf media_id=64 source=media.cover_path status=downloaded_direct duration_ms=371
2026/12/30 07:58:21.936091 cover_candidate_perf media_id=63 candidate=media.cover_path scheme=https host=xcomic.me duration_ms=1033 status=success
2026/12/30 07:58:21.947577 cover_source_perf media_id=63 source=media.cover_path status=downloaded_direct duration_ms=1046
2026/12/30 07:58:22.171005 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=577 summaries=1573 status=success begin_ms=0 body_ms=71 commit_ms=971 total_ms=1043
2026/12/30 07:58:22.196488 cover_source_perf media_id=66 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 07:58:22.203326 cover_source_perf media_id=65 source=media.cover_path status=downloaded_direct duration_ms=36
2026/12/30 07:58:24.404745 cover_source_perf media_id=71 source=media.cover_path status=downloaded_direct duration_ms=53
2026/12/30 07:58:24.407833 cover_source_perf media_id=67 source=media.cover_path status=downloaded_direct duration_ms=1156
2026/12/30 07:58:24.711283 cover_source_perf media_id=69 source=media.cover_path status=downloaded_direct duration_ms=1076
2026/12/30 07:58:24.770994 cover_source_perf media_id=72 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 07:58:24.808514 cover_source_perf media_id=70 source=media.cover_path status=downloaded_direct duration_ms=660
2026/12/30 07:58:24.816358 cover_source_perf media_id=68 source=media.cover_path status=downloaded_direct duration_ms=1178
2026/12/30 07:58:25.230020 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=577 summaries=447 status=success begin_ms=0 body_ms=1629 commit_ms=841 total_ms=2471
2026/12/30 07:58:25.321530 cover_source_perf media_id=74 source=media.cover_path status=downloaded_direct duration_ms=96
2026/12/30 07:58:25.334552 cover_source_perf media_id=77 source=media.cover_path status=downloaded_direct duration_ms=109
2026/12/30 07:58:25.655578 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=299 sync_chapters=true
2026/12/30 07:58:25.685192 cover_source_perf media_id=79 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 07:58:25.750951 cover_source_perf media_id=78 source=media.cover_path status=downloaded_direct duration_ms=95
2026/12/30 07:58:25.791074 POST /api/graphql 200 5.6265812s
2026/12/30 07:58:25.863724 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=578 total_ms=12088 max_ms=34 failures=0
2026/12/30 07:58:25.863724 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=578 total_ms=15418 max_ms=44 failures=0
2026/12/30 07:58:25.863724 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=578 total_ms=18201 max_ms=46 failures=0
2026/12/30 07:58:25.863724 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=578 total_ms=12307 max_ms=33 failures=0
2026/12/30 07:58:25.863724 graphql_field_perf operation=Chapters field=Chapter.completed calls=578 total_ms=18325 max_ms=46 failures=0
2026/12/30 07:58:26.066332 cover_source_perf media_id=80 source=media.cover_path status=downloaded_direct duration_ms=412
2026/12/30 07:58:26.073408 [flaresolverr] 2026-12-30 07:58:26 ERROR    Error starting Chrome: Message: session not created: cannot connect to chrome at 127.0.0.1:58623
from chrome not reachable; For documentation on this error, please visit: https://www.selenium.dev/documentation/webdriver/troubleshooting/errors#sessionnotcreatedexception
Stacktrace:
	undetected_chromedriver!GetHandleVerifier [0x1351c73+4e33]
	undetected_chromedriver!(No symbol) [0x126d194]
	undetected_chromedriver!(No symbol) [0x10abeee]
	undetected_chromedriver!(No symbol) [0x109f898]
	undetected_chromedriver!(No symbol) [0x10e80b2]
	undetected_chromedriver!(No symbol) [0x10de4a5]
	undetected_chromedriver!(No symbol) [0x10de2c6]
	undetected_chromedriver!(No symbol) [0x1126280]
	undetected_chromedriver!(No symbol) [0x1125a87]
	undetected_chromedriver!(No symbol) [0x1119846]
	undetected_chromedriver!(No symbol) [0x10ebe6a]
	undetected_chromedriver!(No symbol) [0x10ecb44]
	undetected_chromedriver!GetHandleVerifier [0x17b798a+46ab4a]
	undetected_chromedriver!GetHandleVerifier [0x17d946b+48c62b]
	undetected_chromedriver!GetHandleVerifier [0x14742c2+127482]
	undetected_chromedriver!GetHandleVerifier [0x147afd3+12e193]
	undetected_chromedriver!(No symbol) [0x127b2b8]
	undetected_chromedriver!(No symbol) [0x12765e8]
	undetected_chromedriver!(No symbol) [0x1276795]
	undetected_chromedriver!(No symbol) [0x1262bd7]
	KERNEL32!BaseThreadInitThunk [0x761ffcc9+19]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec82ae+11e]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec827e+ee]

2026/12/30 07:58:26.073408 [flaresolverr] Traceback (most recent call last):
  File "utils.py", line 328, in get_user_agent
2026/12/30 07:58:26.074235 [flaresolverr]   File "utils.py", line 211, in get_webdriver
2026/12/30 07:58:26.074780 [flaresolverr]   File "utils.py", line 205, in get_webdriver
2026/12/30 07:58:26.074780 [flaresolverr]   File "undetected_chromedriver\__init__.py", line 474, in __init__
2026/12/30 07:58:26.074780 [flaresolverr]   File "selenium\webdriver\chrome\webdriver.py", line 45, in __init__
2026/12/30 07:58:26.075320 [flaresolverr]   File "selenium\webdriver\chromium\webdriver.py", line 66, in __init__
2026/12/30 07:58:26.075320 [flaresolverr]   File "selenium\webdriver\common\webdriver.py", line 25, in __init__
2026/12/30 07:58:26.075848 [flaresolverr]   File "selenium\webdriver\remote\webdriver.py", line 300, in __init__
2026/12/30 07:58:26.078324 [flaresolverr]   File "undetected_chromedriver\__init__.py", line 730, in start_session
  File "selenium\webdriver\remote\webdriver.py", line 399, in start_session
2026/12/30 07:58:26.078324 [flaresolverr]   File "selenium\webdriver\remote\webdriver.py", line 504, in execute
2026/12/30 07:58:26.078928 [flaresolverr]   File "selenium\webdriver\remote\errorhandler.py", line 232, in check_response
2026/12/30 07:58:26.079774 [flaresolverr] selenium.common.exceptions.SessionNotCreatedException: Message: session not created: cannot connect to chrome at 127.0.0.1:58623
from chrome not reachable; For documentation on this error, please visit: https://www.selenium.dev/documentation/webdriver/troubleshooting/errors#sessionnotcreatedexception
Stacktrace:
	undetected_chromedriver!GetHandleVerifier [0x1351c73+4e33]
	undetected_chromedriver!(No symbol) [0x126d194]
	undetected_chromedriver!(No symbol) [0x10abeee]
	undetected_chromedriver!(No symbol) [0x109f898]
	undetected_chromedriver!(No symbol) [0x10e80b2]
	undetected_chromedriver!(No symbol) [0x10de4a5]
	undetected_chromedriver!(No symbol) [0x10de2c6]
	undetected_chromedriver!(No symbol) [0x1126280]
	undetected_chromedriver!(No symbol) [0x1125a87]
	undetected_chromedriver!(No symbol) [0x1119846]
	undetected_chromedriver!(No symbol) [0x10ebe6a]
	undetected_chromedriver!(No symbol) [0x10ecb44]
	undetected_chromedriver!GetHandleVerifier [0x17b798a+46ab4a]
	undetected_chromedriver!GetHandleVerifier [0x17d946b+48c62b]
	undetected_chromedriver!GetHandleVerifier [0x14742c2+127482]
	undetected_chromedriver!GetHandleVerifier [0x147afd3+12e193]
	undetected_chromedriver!(No symbol) [0x127b2b8]
	undetected_chromedriver!(No symbol) [0x12765e8]
	undetected_chromedriver!(No symbol) [0x1276795]
	undetected_chromedriver!(No symbol) [0x1262bd7]
	KERNEL32!BaseThreadInitThunk [0x761ffcc9+19]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec82ae+11e]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec827e+ee]

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "flaresolverr.py", line 136, in <module>
2026/12/30 07:58:26.079774 [flaresolverr]   File "flaresolverr_service.py", line 78, in test_browser_installation
2026/12/30 07:58:26.079774 [flaresolverr]   File "utils.py", line 334, in get_user_agent
2026/12/30 07:58:26.080325 [flaresolverr] Exception: Error getting browser User-Agent. Message: session not created: cannot connect to chrome at 127.0.0.1:58623
from chrome not reachable; For documentation on this error, please visit: https://www.selenium.dev/documentation/webdriver/troubleshooting/errors#sessionnotcreatedexception
Stacktrace:
	undetected_chromedriver!GetHandleVerifier [0x1351c73+4e33]
	undetected_chromedriver!(No symbol) [0x126d194]
	undetected_chromedriver!(No symbol) [0x10abeee]
	undetected_chromedriver!(No symbol) [0x109f898]
	undetected_chromedriver!(No symbol) [0x10e80b2]
	undetected_chromedriver!(No symbol) [0x10de4a5]
	undetected_chromedriver!(No symbol) [0x10de2c6]
	undetected_chromedriver!(No symbol) [0x1126280]
	undetected_chromedriver!(No symbol) [0x1125a87]
	undetected_chromedriver!(No symbol) [0x1119846]
	undetected_chromedriver!(No symbol) [0x10ebe6a]
	undetected_chromedriver!(No symbol) [0x10ecb44]
	undetected_chromedriver!GetHandleVerifier [0x17b798a+46ab4a]
	undetected_chromedriver!GetHandleVerifier [0x17d946b+48c62b]
	undetected_chromedriver!GetHandleVerifier [0x14742c2+127482]
	undetected_chromedriver!GetHandleVerifier [0x147afd3+12e193]
	undetected_chromedriver!(No symbol) [0x127b2b8]
	undetected_chromedriver!(No symbol) [0x12765e8]
	undetected_chromedriver!(No symbol) [0x1276795]
	undetected_chromedriver!(No symbol) [0x1262bd7]
	KERNEL32!BaseThreadInitThunk [0x761ffcc9+19]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec82ae+11e]
	ntdll!RtlGetAppContainerNamedObjectPath [0x76ec827e+ee]
2026/12/30 07:58:26.080325 [flaresolverr] 
[PYI-9944:ERROR] Failed to execute script 'fla
2026/12/30 07:58:26.080325 [flaresolverr] reso
2026/12/30 07:58:26.080325 [flaresolverr] lverr' du
2026/12/30 07:58:26.080325 [flaresolverr] e to unh
2026/12/30 07:58:26.080325 [flaresolverr] andled e
2026/12/30 07:58:26.080325 [flaresolverr] xception
2026/12/30 07:58:26.080325 [flaresolverr] !
2026/12/30 07:58:36.988646 flaresolverr: FlareSolverr stopped unexpectedly: exit status 1
2026/12/30 07:58:37.033123 flaresolverr: managed service is not healthy; retrying in 2s: managed FlareSolverr process exited before becoming healthy
2026/12/30 07:58:37.263531 POST /api/graphql 200 9.1480748s
2026/12/30 07:58:37.902543 POST /api/graphql 200 633.8667ms
2026/12/30 07:58:49.638224 POST /api/graphql 200 631.5768ms
2026/12/30 07:58:51.280981 POST /api/graphql 200 2.3068397s
2026/12/30 07:58:58.006199 POST /api/graphql 200 2.3231388s
2026/12/30 07:58:58.131886 POST /api/graphql 200 4.8651547s
2026/12/30 07:58:58.131886 POST /api/graphql 200 4.8802427s
2026/12/30 07:59:08.755558 POST /api/graphql 200 543.9967ms
2026/12/30 08:00:18.789186 POST /api/graphql 200 567.6633ms
2026/12/30 08:00:26.788262 cover_source_perf media_id=302 source=media.cover_path status=downloaded_direct duration_ms=87
2026/12/30 08:00:28.001908 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=302 sync_chapters=false
2026/12/30 08:00:29.173618 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=302 sync_chapters=true
2026/12/30 08:00:29.264952 POST /api/graphql 200 1.1437953s
2026/12/30 08:00:29.314958 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=125 total_ms=1990 max_ms=16 failures=0
2026/12/30 08:00:29.314958 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=125 total_ms=2441 max_ms=21 failures=0
2026/12/30 08:00:29.314958 graphql_field_perf operation=Chapters field=Chapter.completed calls=125 total_ms=1999 max_ms=16 failures=0
2026/12/30 08:00:29.314958 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=125 total_ms=4290 max_ms=36 failures=0
2026/12/30 08:00:29.314958 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=125 total_ms=4315 max_ms=36 failures=0
2026/12/30 08:00:41.829707 POST /api/graphql 200 514.2701ms
2026/12/30 08:00:44.053280 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=1 sync_chapters=false
2026/12/30 08:00:49.004492 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=2 sync_chapters=false
2026/12/30 08:00:52.409600 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=4 sync_chapters=false
2026/12/30 08:00:57.007808 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=4 sync_chapters=false
2026/12/30 08:00:58.893784 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=4 sync_chapters=false
2026/12/30 08:00:59.757280 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=4 sync_chapters=false
2026/12/30 08:01:00.527736 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=4 sync_chapters=false
2026/12/30 08:01:02.654567 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=6 sync_chapters=false
2026/12/30 08:01:06.545704 resolve_media_variant extension_id=198 source_id=1951931397842101209 lang="en" media_id=27 sync_chapters=false
2026/12/30 08:01:06.602719 POST /api/graphql 200 1.166848s
2026/12/30 08:01:10.817036 resolve_media_variant extension_id=198 source_id=1951931397842101209 lang="en" media_id=27 sync_chapters=true
2026/12/30 08:01:10.889827 POST /api/graphql 200 4.2019542s
2026/12/30 08:01:11.048094 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=1832 total_ms=61205 max_ms=55 failures=0
2026/12/30 08:01:11.048094 graphql_field_perf operation=Chapters field=Chapter.completed calls=1832 total_ms=95054 max_ms=90 failures=0
2026/12/30 08:01:11.048094 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=1832 total_ms=105453 max_ms=83 failures=0
2026/12/30 08:01:11.048094 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=1832 total_ms=76849 max_ms=69 failures=0
2026/12/30 08:01:11.048094 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=1832 total_ms=94627 max_ms=90 failures=0
2026/12/30 08:01:29.983328 cover_source_perf media_id=82 source=media.cover_path status=downloaded_direct duration_ms=85
2026/12/30 08:01:29.990925 cover_source_perf media_id=81 source=media.cover_path status=downloaded_direct duration_ms=92
2026/12/30 08:01:29.993926 cover_source_perf media_id=86 source=media.cover_path status=downloaded_direct duration_ms=95
2026/12/30 08:01:29.994923 cover_source_perf media_id=84 source=media.cover_path status=downloaded_direct duration_ms=96
2026/12/30 08:01:29.997727 cover_source_perf media_id=85 source=media.cover_path status=downloaded_direct duration_ms=98
2026/12/30 08:01:30.001951 cover_source_perf media_id=83 source=media.cover_path status=downloaded_direct duration_ms=103
2026/12/30 08:01:30.037601 cover_source_perf media_id=87 source=media.cover_path status=downloaded_direct duration_ms=38
2026/12/30 08:01:30.062021 cover_source_perf media_id=88 source=media.cover_path status=downloaded_direct duration_ms=38
2026/12/30 08:01:30.124622 cover_source_perf media_id=89 source=media.cover_path status=downloaded_direct duration_ms=35
2026/12/30 08:01:30.151285 cover_source_perf media_id=90 source=media.cover_path status=downloaded_direct duration_ms=37
2026/12/30 08:01:30.152063 cover_source_perf media_id=91 source=media.cover_path status=downloaded_direct duration_ms=33
2026/12/30 08:01:30.193698 cover_source_perf media_id=92 source=media.cover_path status=downloaded_direct duration_ms=27
2026/12/30 08:01:30.218339 cover_source_perf media_id=93 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 08:01:30.236419 cover_source_perf media_id=94 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 08:01:30.262263 cover_source_perf media_id=95 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 08:01:30.284882 cover_source_perf media_id=96 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 08:01:30.316484 cover_source_perf media_id=97 source=media.cover_path status=downloaded_direct duration_ms=38
2026/12/30 08:01:30.333874 cover_source_perf media_id=98 source=media.cover_path status=downloaded_direct duration_ms=34
2026/12/30 08:01:31.175456 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=27 sync_chapters=false
2026/12/30 08:01:32.524741 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=27 sync_chapters=true
2026/12/30 08:01:32.589262 POST /api/graphql 200 1.3180815s
2026/12/30 08:01:32.619879 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=156 total_ms=2495 max_ms=16 failures=0
2026/12/30 08:01:32.619879 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=156 total_ms=2662 max_ms=18 failures=0
2026/12/30 08:01:32.619879 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=156 total_ms=3897 max_ms=25 failures=0
2026/12/30 08:01:32.619879 graphql_field_perf operation=Chapters field=Chapter.completed calls=156 total_ms=3944 max_ms=25 failures=0
2026/12/30 08:01:32.619879 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=156 total_ms=3941 max_ms=25 failures=0
2026/12/30 08:01:33.667712 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=27 sync_chapters=true
2026/12/30 08:01:33.730659 POST /api/graphql 200 1.6248339s
2026/12/30 08:01:33.759979 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=156 total_ms=2845 max_ms=18 failures=0
2026/12/30 08:01:33.759979 graphql_field_perf operation=Chapters field=Chapter.completed calls=156 total_ms=3631 max_ms=23 failures=0
2026/12/30 08:01:33.759979 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=156 total_ms=3687 max_ms=23 failures=0
2026/12/30 08:01:33.759979 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=156 total_ms=3623 max_ms=23 failures=0
2026/12/30 08:01:33.759979 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=156 total_ms=2681 max_ms=17 failures=0
2026/12/30 08:02:04.202204 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=25 sync_chapters=false
2026/12/30 08:02:04.271981 POST /api/graphql 200 1.0192691s
2026/12/30 08:02:06.738270 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=25 sync_chapters=true
2026/12/30 08:02:06.807749 POST /api/graphql 200 2.1082995s
2026/12/30 08:02:06.840847 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=54 total_ms=1055 max_ms=19 failures=0
2026/12/30 08:02:06.840847 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=54 total_ms=1055 max_ms=19 failures=0
2026/12/30 08:02:06.840847 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=54 total_ms=1378 max_ms=25 failures=0
2026/12/30 08:02:14.560050 cover_source_perf media_id=25 source=cover_local_path status=cache_hit duration_ms=15
2026/12/30 08:02:14.560050 cover_warmup media_id=25 status=saved
2026/12/30 08:02:14.794185 cover_source_perf media_id=25 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:02:14.794185 cover_warmup media_id=25 status=saved
2026/12/30 08:02:23.675087 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=2 commit_ms=457 total_ms=460
2026/12/30 08:02:23.719588 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=false
2026/12/30 08:02:23.753945 POST /api/graphql 200 1.4806838s
2026/12/30 08:02:34.054525 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=false
2026/12/30 08:02:34.087315 POST /api/graphql 200 1.0377553s
2026/12/30 08:02:48.071641 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=false
2026/12/30 08:02:48.107262 POST /api/graphql 200 1.005487s
2026/12/30 08:02:50.598326 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=false
2026/12/30 08:02:50.631530 POST /api/graphql 200 995.8845ms
2026/12/30 08:02:53.691025 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=false
2026/12/30 08:02:53.759937 POST /api/graphql 200 1.0658277s
2026/12/30 08:02:54.551482 graphql_operation_perf operation=Media duration_ms=466 status=success errors=0 db_open=2 db_in_use=0 db_idle=2 db_wait_count_window=0 db_wait_ms_window=0
2026/12/30 08:02:54.552482 graphql_field_perf operation=Media field=Query.media calls=1 total_ms=400 max_ms=400 failures=0
2026/12/30 08:02:57.201297 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=26 sync_chapters=true
2026/12/30 08:02:57.276361 POST /api/graphql 200 3.0895232s
2026/12/30 08:02:57.322891 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=350 total_ms=5577 max_ms=18 failures=0
2026/12/30 08:02:57.322891 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=350 total_ms=8025 max_ms=25 failures=0
2026/12/30 08:02:57.322891 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=350 total_ms=10120 max_ms=31 failures=0
2026/12/30 08:02:57.322891 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=350 total_ms=5758 max_ms=18 failures=0
2026/12/30 08:02:57.322891 graphql_field_perf operation=Chapters field=Chapter.completed calls=350 total_ms=5774 max_ms=18 failures=0
2026/12/30 08:03:02.014200 cover_source_perf media_id=26 source=cover_local_path status=cache_hit duration_ms=9
2026/12/30 08:03:02.014200 cover_warmup media_id=26 status=saved
2026/12/30 08:03:02.176864 cover_source_perf media_id=26 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:03:02.176864 cover_warmup media_id=26 status=saved
2026/12/30 08:03:35.606692 POST /api/graphql 200 587.288ms
2026/12/30 08:03:35.623394 POST /api/graphql 200 603.4487ms
2026/12/30 08:03:35.751542 POST /api/graphql 200 738.1632ms
2026/12/30 08:03:36.289249 POST /api/graphql 200 528.4499ms
2026/12/30 08:03:36.340560 POST /api/graphql 200 578.4026ms
2026/12/30 08:03:37.459536 POST /api/graphql 200 567.7932ms
2026/12/30 08:03:37.602890 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=156 total_ms=4060 max_ms=26 failures=0
2026/12/30 08:03:37.602890 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=156 total_ms=4307 max_ms=28 failures=0
2026/12/30 08:03:37.602890 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=156 total_ms=2498 max_ms=16 failures=0
2026/12/30 08:03:37.602890 graphql_field_perf operation=Chapters field=Chapter.completed calls=156 total_ms=4310 max_ms=28 failures=0
2026/12/30 08:03:37.602890 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=156 total_ms=2813 max_ms=18 failures=0
2026/12/30 08:03:40.463001 cover_source_perf media_id=27 source=cover_local_path status=cache_hit duration_ms=8
2026/12/30 08:03:40.463001 cover_warmup media_id=27 status=saved
2026/12/30 08:03:40.626210 cover_source_perf media_id=27 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:03:40.626210 cover_warmup media_id=27 status=saved
2026/12/30 08:03:45.923031 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=28 sync_chapters=false
2026/12/30 08:03:45.982757 POST /api/graphql 200 887.7711ms
2026/12/30 08:03:48.671206 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=28 sync_chapters=true
2026/12/30 08:03:48.735249 POST /api/graphql 200 2.3257602s
2026/12/30 08:03:48.767833 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=98 total_ms=2271 max_ms=23 failures=0
2026/12/30 08:03:48.767833 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=98 total_ms=1646 max_ms=17 failures=0
2026/12/30 08:03:48.767833 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=98 total_ms=1657 max_ms=17 failures=0
2026/12/30 08:03:48.767833 graphql_field_perf operation=Chapters field=Chapter.completed calls=98 total_ms=1659 max_ms=17 failures=0
2026/12/30 08:03:48.767833 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=98 total_ms=2474 max_ms=26 failures=0
2026/12/30 08:03:48.917793 cover_source_perf media_id=28 source=cover_local_path status=cache_hit duration_ms=10
2026/12/30 08:03:48.917793 cover_warmup media_id=28 status=saved
2026/12/30 08:03:49.072578 cover_source_perf media_id=28 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:03:49.072578 cover_warmup media_id=28 status=saved
2026/12/30 08:03:52.824452 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=29 sync_chapters=false
2026/12/30 08:03:52.889261 POST /api/graphql 200 1.6155427s
2026/12/30 08:04:00.506005 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=29 sync_chapters=true
2026/12/30 08:04:00.571539 POST /api/graphql 200 7.2551569s
2026/12/30 08:04:00.623590 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=532 total_ms=14859 max_ms=33 failures=0
2026/12/30 08:04:00.623590 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=532 total_ms=7803 max_ms=20 failures=0
2026/12/30 08:04:00.623590 graphql_field_perf operation=Chapters field=Chapter.completed calls=532 total_ms=7799 max_ms=20 failures=0
2026/12/30 08:04:00.623590 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=532 total_ms=7740 max_ms=20 failures=0
2026/12/30 08:04:00.623590 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=532 total_ms=12020 max_ms=27 failures=0
2026/12/30 08:04:01.020857 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=29 summaries=4112 status=success begin_ms=0 body_ms=202 commit_ms=3 total_ms=205
2026/12/30 08:04:05.126519 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=29 summaries=4112 status=success begin_ms=0 body_ms=167 commit_ms=0 total_ms=168
2026/12/30 08:04:05.127518 POST /api/graphql 200 11.2449725s
2026/12/30 08:04:05.140517 cover_source_perf media_id=29 source=cover_local_path status=cache_hit duration_ms=12
2026/12/30 08:04:05.141521 cover_warmup media_id=29 status=saved
2026/12/30 08:04:05.295674 cover_source_perf media_id=29 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:04:05.295674 cover_warmup media_id=29 status=saved
2026/12/30 08:04:45.178201 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=33 sync_chapters=false
2026/12/30 08:04:45.249079 POST /api/graphql 200 1.0793396s
2026/12/30 08:04:50.536971 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=102 summaries=552 status=success begin_ms=0 body_ms=37 commit_ms=815 total_ms=853
2026/12/30 08:04:50.725661 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=33 sync_chapters=true
2026/12/30 08:04:50.811032 POST /api/graphql 200 5.1337211s
2026/12/30 08:04:50.867032 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=552 total_ms=15079 max_ms=31 failures=0
2026/12/30 08:04:50.867032 graphql_field_perf operation=Chapters field=Chapter.completed calls=552 total_ms=14359 max_ms=30 failures=0
2026/12/30 08:04:50.867032 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=552 total_ms=7880 max_ms=19 failures=0
2026/12/30 08:04:50.867032 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=552 total_ms=14242 max_ms=30 failures=0
2026/12/30 08:04:50.867032 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=552 total_ms=7902 max_ms=19 failures=0
2026/12/30 08:04:51.179979 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=33 summaries=4084 status=success begin_ms=0 body_ms=350 commit_ms=171 total_ms=522
2026/12/30 08:04:52.973461 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=33 summaries=4084 status=success begin_ms=0 body_ms=175 commit_ms=189 total_ms=364
2026/12/30 08:04:52.973990 POST /api/graphql 200 5.2450695s
2026/12/30 08:04:52.987246 cover_source_perf media_id=33 source=cover_local_path status=cache_hit duration_ms=13
2026/12/30 08:04:52.987246 cover_warmup media_id=33 status=saved
2026/12/30 08:04:53.141344 cover_source_perf media_id=33 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:04:53.141344 cover_warmup media_id=33 status=saved
2026/12/30 08:04:56.037442 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=1 sync_chapters=false
2026/12/30 08:04:56.123279 POST /api/graphql 200 649.3577ms
2026/12/30 08:04:57.377111 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=1 sync_chapters=true
2026/12/30 08:04:57.452957 POST /api/graphql 200 1.1969589s
2026/12/30 08:04:57.502052 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=374 total_ms=6485 max_ms=19 failures=0
2026/12/30 08:04:57.502052 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=374 total_ms=11518 max_ms=32 failures=0
2026/12/30 08:04:57.502052 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=374 total_ms=5902 max_ms=18 failures=0
2026/12/30 08:04:57.502052 graphql_field_perf operation=Chapters field=Chapter.completed calls=374 total_ms=11526 max_ms=32 failures=0
2026/12/30 08:04:57.502052 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=374 total_ms=11438 max_ms=32 failures=0
2026/12/30 08:04:58.195720 cover_source_perf media_id=1 source=cover_local_path status=cache_hit duration_ms=9
2026/12/30 08:04:58.195720 cover_warmup media_id=1 status=saved
2026/12/30 08:04:58.358106 cover_source_perf media_id=1 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:04:58.358106 cover_warmup media_id=1 status=saved
2026/12/30 08:05:05.443479 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=2 sync_chapters=false
2026/12/30 08:05:07.462917 cover_source_perf media_id=2 source=cover_local_path status=cache_hit duration_ms=8
2026/12/30 08:05:07.462917 cover_warmup media_id=2 status=saved
2026/12/30 08:05:07.621825 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=2 sync_chapters=true
2026/12/30 08:05:07.628356 cover_source_perf media_id=2 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:05:07.629359 cover_warmup media_id=2 status=saved
2026/12/30 08:05:08.105747 POST /api/graphql 200 2.5215012s
2026/12/30 08:05:08.144079 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=266 total_ms=4505 max_ms=18 failures=0
2026/12/30 08:05:08.144079 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=266 total_ms=6897 max_ms=27 failures=0
2026/12/30 08:05:08.144079 graphql_field_perf operation=Chapters field=Chapter.completed calls=266 total_ms=4606 max_ms=18 failures=0
2026/12/30 08:05:08.144079 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=266 total_ms=4596 max_ms=18 failures=0
2026/12/30 08:05:08.144079 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=266 total_ms=7346 max_ms=29 failures=0
2026/12/30 08:05:09.549131 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=3 sync_chapters=false
2026/12/30 08:05:10.442906 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=3 sync_chapters=true
2026/12/30 08:05:10.511276 POST /api/graphql 200 849.5594ms
2026/12/30 08:05:10.543411 graphql_field_perf operation=Chapters field=Chapter.completed calls=134 total_ms=2081 max_ms=16 failures=0
2026/12/30 08:05:10.543411 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=134 total_ms=2097 max_ms=16 failures=0
2026/12/30 08:05:10.543411 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=134 total_ms=2812 max_ms=22 failures=0
2026/12/30 08:05:10.543411 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=134 total_ms=2076 max_ms=16 failures=0
2026/12/30 08:05:10.543411 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=134 total_ms=2096 max_ms=16 failures=0
2026/12/30 08:05:11.710877 cover_source_perf media_id=3 source=cover_local_path status=cache_hit duration_ms=14
2026/12/30 08:05:11.710877 cover_warmup media_id=3 status=saved
2026/12/30 08:05:13.494199 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=4 sync_chapters=false
2026/12/30 08:05:13.619257 cover_source_perf media_id=3 source=cover_local_path status=cache_hit duration_ms=1
2026/12/30 08:05:13.619257 cover_warmup media_id=3 status=saved
2026/12/30 08:05:14.757131 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=4 sync_chapters=true
2026/12/30 08:05:14.819814 POST /api/graphql 200 1.1928179s
2026/12/30 08:05:14.850303 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=169 total_ms=2753 max_ms=16 failures=0
2026/12/30 08:05:14.850842 graphql_field_perf operation=Chapters field=Chapter.completed calls=169 total_ms=3866 max_ms=23 failures=0
2026/12/30 08:05:14.850842 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=169 total_ms=2937 max_ms=17 failures=0
2026/12/30 08:05:14.850842 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=169 total_ms=3863 max_ms=23 failures=0
2026/12/30 08:05:14.850966 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=169 total_ms=3846 max_ms=23 failures=0
2026/12/30 08:05:15.523638 cover_source_perf media_id=4 source=cover_local_path status=cache_hit duration_ms=12
2026/12/30 08:05:15.523638 cover_warmup media_id=4 status=saved
2026/12/30 08:05:16.611383 metadata: no confident match for "Flowers of Allure" (best 0.00)
2026/12/30 08:05:18.346506 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=5 sync_chapters=false
2026/12/30 08:05:21.510828 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=6 sync_chapters=false
2026/12/30 08:05:21.560737 POST /api/graphql 200 1.7392507s
2026/12/30 08:05:22.609319 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=5 summaries=3160 status=success begin_ms=0 body_ms=190 commit_ms=3 total_ms=194
2026/12/30 08:05:23.658850 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=10 sync_chapters=false
2026/12/30 08:05:23.936843 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=6 sync_chapters=true
2026/12/30 08:05:24.001911 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=6 summaries=187 status=success begin_ms=134 body_ms=10 commit_ms=1361 total_ms=1506
2026/12/30 08:05:24.010712 POST /api/graphql 200 2.4230837s
2026/12/30 08:05:24.048507 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=187 total_ms=2816 max_ms=16 failures=0
2026/12/30 08:05:24.048507 graphql_field_perf operation=Chapters field=Chapter.completed calls=187 total_ms=3086 max_ms=18 failures=0
2026/12/30 08:05:24.048507 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=187 total_ms=4123 max_ms=23 failures=0
2026/12/30 08:05:24.048507 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=187 total_ms=3077 max_ms=17 failures=0
2026/12/30 08:05:24.048507 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=187 total_ms=4312 max_ms=24 failures=0
2026/12/30 08:05:24.653952 POST /api/graphql 200 796.0876ms
2026/12/30 08:05:25.842019 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=5 summaries=3160 status=success begin_ms=1 body_ms=184 commit_ms=0 total_ms=187
2026/12/30 08:05:25.843021 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=5 sync_chapters=true
2026/12/30 08:05:25.939468 POST /api/graphql 200 7.3793168s
2026/12/30 08:05:26.113413 cover_source_perf media_id=10 source=cover_local_path status=cache_hit duration_ms=12
2026/12/30 08:05:26.113413 cover_warmup media_id=10 status=saved
2026/12/30 08:05:26.162411 graphql_field_perf operation=Chapters field=Chapter.completed calls=3160 total_ms=123566 max_ms=66 failures=0
2026/12/30 08:05:26.162411 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=3160 total_ms=80918 max_ms=53 failures=0
2026/12/30 08:05:26.162411 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=3160 total_ms=122121 max_ms=66 failures=0
2026/12/30 08:05:26.162411 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=3160 total_ms=137242 max_ms=80 failures=0
2026/12/30 08:05:26.162411 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=3160 total_ms=101342 max_ms=48 failures=0
2026/12/30 08:05:26.263297 cover_source_perf media_id=10 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:05:26.263844 cover_warmup media_id=10 status=saved
2026/12/30 08:05:26.326532 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=10 sync_chapters=true
2026/12/30 08:05:26.559101 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=11 status=success duration_ms=113
2026/12/30 08:05:26.560106 graphql_field_perf operation=Library field=Media.downloadedCount calls=11 total_ms=1422 max_ms=129 failures=0
2026/12/30 08:05:26.560106 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=11 total_ms=1421 max_ms=129 failures=0
2026/12/30 08:05:26.560106 graphql_field_perf operation=Library field=Media.unreadCount calls=11 total_ms=1422 max_ms=129 failures=0
2026/12/30 08:05:26.560106 graphql_field_perf operation=Library field=Media.chapterCount calls=11 total_ms=1422 max_ms=129 failures=0
2026/12/30 08:05:26.823320 POST /api/graphql 200 2.1657806s
2026/12/30 08:05:26.864093 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=386 total_ms=6252 max_ms=22 failures=0
2026/12/30 08:05:26.865100 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=386 total_ms=9465 max_ms=30 failures=0
2026/12/30 08:05:26.865100 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=386 total_ms=7051 max_ms=23 failures=0
2026/12/30 08:05:26.865100 graphql_field_perf operation=Chapters field=Chapter.completed calls=386 total_ms=7082 max_ms=23 failures=0
2026/12/30 08:05:26.865100 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=386 total_ms=8760 max_ms=28 failures=0
2026/12/30 08:05:27.862939 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=11 sync_chapters=false
2026/12/30 08:05:29.948438 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=11 sync_chapters=true
2026/12/30 08:05:30.014180 POST /api/graphql 200 1.7244322s
2026/12/30 08:05:30.060658 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=678 total_ms=17661 max_ms=29 failures=0
2026/12/30 08:05:30.060658 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=678 total_ms=10454 max_ms=18 failures=0
2026/12/30 08:05:30.060658 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=678 total_ms=10323 max_ms=18 failures=0
2026/12/30 08:05:30.060658 graphql_field_perf operation=Chapters field=Chapter.completed calls=678 total_ms=16672 max_ms=27 failures=0
2026/12/30 08:05:30.060658 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=678 total_ms=16603 max_ms=27 failures=0
2026/12/30 08:05:31.165613 cover_source_perf media_id=11 source=cover_local_path status=cache_hit duration_ms=10
2026/12/30 08:05:31.168453 cover_warmup media_id=11 status=saved
2026/12/30 08:05:31.611606 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=12 status=success duration_ms=123
2026/12/30 08:05:31.612610 graphql_field_perf operation=Library field=Media.chapterCount calls=12 total_ms=1676 max_ms=139 failures=0
2026/12/30 08:05:31.612610 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=12 total_ms=1677 max_ms=139 failures=0
2026/12/30 08:05:31.612610 graphql_field_perf operation=Library field=Media.downloadedCount calls=12 total_ms=1676 max_ms=139 failures=0
2026/12/30 08:05:31.612610 graphql_field_perf operation=Library field=Media.unreadCount calls=12 total_ms=1678 max_ms=139 failures=0
2026/12/30 08:05:32.254549 metadata: no confident match for "Shangri-La Frontier ~Kusoge Hunter, Kamige ni Idoman to su~" (best 0.00)
2026/12/30 08:05:33.462434 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=8 sync_chapters=false
2026/12/30 08:05:34.370093 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=8 sync_chapters=true
2026/12/30 08:05:34.441630 POST /api/graphql 200 842.7168ms
2026/12/30 08:05:34.475316 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=114 total_ms=1897 max_ms=17 failures=0
2026/12/30 08:05:34.475316 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=114 total_ms=2010 max_ms=18 failures=0
2026/12/30 08:05:34.475316 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=114 total_ms=3036 max_ms=27 failures=0
2026/12/30 08:05:34.475316 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=114 total_ms=3165 max_ms=28 failures=0
2026/12/30 08:05:34.475316 graphql_field_perf operation=Chapters field=Chapter.completed calls=114 total_ms=3168 max_ms=28 failures=0
2026/12/30 08:05:35.260314 sqlite_tx_perf subsystem=mokusync operation=capture status=success mutex_wait_ms=0 begin_ms=0 body_ms=672 commit_ms=0 total_ms=672
2026/12/30 08:05:35.260314 sqlite_capture_batch_perf rows=34 ops=48 duration_ms=672 status=success
2026/12/30 08:05:35.363767 cover_source_perf media_id=8 source=cover_local_path status=cache_hit duration_ms=7
2026/12/30 08:05:35.363767 cover_warmup media_id=8 status=saved
2026/12/30 08:05:35.519744 cover_source_perf media_id=8 source=cover_local_path status=cache_hit duration_ms=1
2026/12/30 08:05:35.519744 cover_warmup media_id=8 status=saved
2026/12/30 08:05:35.783574 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=13 total_ms=1455 max_ms=112 failures=0
2026/12/30 08:05:35.784578 graphql_field_perf operation=Library field=Media.unreadCount calls=13 total_ms=1459 max_ms=112 failures=0
2026/12/30 08:05:35.784578 graphql_field_perf operation=Library field=Media.chapterCount calls=13 total_ms=1454 max_ms=112 failures=0
2026/12/30 08:05:35.784578 graphql_field_perf operation=Library field=Media.downloadedCount calls=13 total_ms=1454 max_ms=112 failures=0
2026/12/30 08:05:39.226413 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=13 sync_chapters=false
2026/12/30 08:05:39.294973 POST /api/graphql 200 667.4829ms
2026/12/30 08:05:40.276840 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=13 sync_chapters=true
2026/12/30 08:05:40.362674 POST /api/graphql 200 638.0701ms
2026/12/30 08:05:42.996971 cover_source_perf media_id=13 source=cover_local_path status=cache_hit duration_ms=8
2026/12/30 08:05:42.996971 cover_warmup media_id=13 status=saved
2026/12/30 08:05:43.136195 metadata: no confident match for "One-Punch Man (Yusuke Murata)" (best 0.00)
2026/12/30 08:05:43.402004 graphql_field_perf operation=Library field=Media.unreadCount calls=14 total_ms=1370 max_ms=98 failures=0
2026/12/30 08:05:43.402004 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=14 total_ms=1367 max_ms=98 failures=0
2026/12/30 08:05:43.402004 graphql_field_perf operation=Library field=Media.chapterCount calls=14 total_ms=1367 max_ms=98 failures=0
2026/12/30 08:05:43.402004 graphql_field_perf operation=Library field=Media.downloadedCount calls=14 total_ms=1367 max_ms=98 failures=0
2026/12/30 08:05:47.611257 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=22 sync_chapters=false
2026/12/30 08:05:50.222479 POST /api/graphql 200 557.7067ms
2026/12/30 08:05:50.238892 cover_source_perf media_id=22 source=cover_local_path status=cache_hit duration_ms=16
2026/12/30 08:05:50.238892 cover_warmup media_id=22 status=saved
2026/12/30 08:05:50.345311 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=87 summaries=426 status=success begin_ms=0 body_ms=25 commit_ms=948 total_ms=973
2026/12/30 08:05:50.426707 cover_source_perf media_id=22 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:05:50.426707 cover_warmup media_id=22 status=saved
2026/12/30 08:05:50.458084 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=22 sync_chapters=true
2026/12/30 08:05:50.639313 graphql_field_perf operation=Library field=Media.downloadedCount calls=15 total_ms=1538 max_ms=102 failures=0
2026/12/30 08:05:50.639313 graphql_field_perf operation=Library field=Media.chapterCount calls=15 total_ms=1538 max_ms=102 failures=0
2026/12/30 08:05:50.639313 graphql_field_perf operation=Library field=Media.unreadCount calls=15 total_ms=1538 max_ms=102 failures=0
2026/12/30 08:05:50.639313 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=15 total_ms=1538 max_ms=102 failures=0
2026/12/30 08:05:50.923569 POST /api/graphql 200 2.809319s
2026/12/30 08:05:50.960004 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=426 total_ms=10901 max_ms=27 failures=0
2026/12/30 08:05:50.960004 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=426 total_ms=6570 max_ms=17 failures=0
2026/12/30 08:05:50.960004 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=426 total_ms=10485 max_ms=26 failures=0
2026/12/30 08:05:50.960004 graphql_field_perf operation=Chapters field=Chapter.completed calls=426 total_ms=10512 max_ms=26 failures=0
2026/12/30 08:05:50.960515 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=426 total_ms=6569 max_ms=17 failures=0
2026/12/30 08:05:53.699673 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=1 commit_ms=273 total_ms=275
2026/12/30 08:05:53.734480 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=50 sync_chapters=false
2026/12/30 08:05:53.797070 POST /api/graphql 200 1.3274726s
2026/12/30 08:05:55.776154 cover_source_perf media_id=50 source=cover_local_path status=cache_hit duration_ms=18
2026/12/30 08:05:55.776670 cover_warmup media_id=50 status=saved
2026/12/30 08:05:56.259947 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=16 status=success duration_ms=167
2026/12/30 08:05:56.259947 graphql_field_perf operation=Library field=Media.downloadedCount calls=16 total_ms=2942 max_ms=183 failures=0
2026/12/30 08:05:56.259947 graphql_field_perf operation=Library field=Media.folders calls=16 total_ms=1128 max_ms=70 failures=0
2026/12/30 08:05:56.259947 graphql_field_perf operation=Library field=Media.chapterCount calls=16 total_ms=2942 max_ms=183 failures=0
2026/12/30 08:05:56.259947 graphql_field_perf operation=Library field=Media.unreadCount calls=16 total_ms=2942 max_ms=183 failures=0
2026/12/30 08:05:56.259947 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=16 total_ms=2942 max_ms=183 failures=0
2026/12/30 08:05:56.544681 cover_source_perf media_id=50 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:05:56.544681 cover_warmup media_id=50 status=saved
2026/12/30 08:05:57.343081 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=50 sync_chapters=true
2026/12/30 08:05:57.726202 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=17 sync_chapters=false
2026/12/30 08:05:57.818786 POST /api/graphql 200 3.5937477s
2026/12/30 08:05:57.941712 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=153 total_ms=2413 max_ms=16 failures=0
2026/12/30 08:05:57.942264 graphql_field_perf operation=Chapters field=Chapter.completed calls=153 total_ms=4391 max_ms=29 failures=0
2026/12/30 08:05:57.942264 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=153 total_ms=4389 max_ms=29 failures=0
2026/12/30 08:05:57.942264 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=153 total_ms=2566 max_ms=17 failures=0
2026/12/30 08:05:57.942264 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=153 total_ms=4361 max_ms=29 failures=0
2026/12/30 08:05:58.128227 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=50 summaries=1715 status=success begin_ms=0 body_ms=118 commit_ms=2 total_ms=120
2026/12/30 08:05:58.627923 resolve_media_variant extension_id=103 source_id=1448906013733277368 lang="en" media_id=17 sync_chapters=true
2026/12/30 08:05:58.703325 POST /api/graphql 200 798.4322ms
2026/12/30 08:05:58.737277 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=120 total_ms=2972 max_ms=25 failures=0
2026/12/30 08:05:58.737277 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=120 total_ms=1921 max_ms=16 failures=0
2026/12/30 08:05:58.737277 graphql_field_perf operation=Chapters field=Chapter.completed calls=120 total_ms=2979 max_ms=25 failures=0
2026/12/30 08:05:58.737277 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=120 total_ms=1921 max_ms=16 failures=0
2026/12/30 08:05:58.737277 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=120 total_ms=3242 max_ms=27 failures=0
2026/12/30 08:05:59.354085 cover_source_perf media_id=17 source=cover_local_path status=cache_hit duration_ms=12
2026/12/30 08:05:59.354623 cover_warmup media_id=17 status=saved
2026/12/30 08:05:59.780653 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=17 status=success duration_ms=100
2026/12/30 08:05:59.781655 graphql_field_perf operation=Library field=Media.chapterCount calls=17 total_ms=1969 max_ms=116 failures=0
2026/12/30 08:05:59.781655 graphql_field_perf operation=Library field=Media.downloadedCount calls=17 total_ms=1969 max_ms=116 failures=0
2026/12/30 08:05:59.781655 graphql_field_perf operation=Library field=Media.unreadCount calls=17 total_ms=1970 max_ms=116 failures=0
2026/12/30 08:05:59.781655 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=17 total_ms=1969 max_ms=116 failures=0
2026/12/30 08:06:01.921774 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=51 sync_chapters=false
2026/12/30 08:06:01.986634 POST /api/graphql 200 808.2583ms
2026/12/30 08:06:02.557673 cover_source_perf media_id=17 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:02.557673 cover_warmup media_id=17 status=saved
2026/12/30 08:06:03.923350 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=51 sync_chapters=true
2026/12/30 08:06:03.988866 POST /api/graphql 200 1.5780245s
2026/12/30 08:06:04.019989 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=77 total_ms=1333 max_ms=17 failures=0
2026/12/30 08:06:04.019989 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=77 total_ms=1295 max_ms=17 failures=0
2026/12/30 08:06:04.019989 graphql_field_perf operation=Chapters field=Chapter.completed calls=77 total_ms=1296 max_ms=17 failures=0
2026/12/30 08:06:04.019989 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=77 total_ms=1906 max_ms=25 failures=0
2026/12/30 08:06:04.019989 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=77 total_ms=1950 max_ms=25 failures=0
2026/12/30 08:06:05.503187 POST /api/graphql 200 1.9246794s
2026/12/30 08:06:05.510698 cover_source_perf media_id=51 source=cover_local_path status=cache_hit duration_ms=7
2026/12/30 08:06:05.510698 cover_warmup media_id=51 status=saved
2026/12/30 08:06:05.663781 cover_source_perf media_id=51 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:05.663781 cover_warmup media_id=51 status=saved
2026/12/30 08:06:05.918107 graphql_field_perf operation=Library field=Media.downloadedCount calls=18 total_ms=1881 max_ms=105 failures=0
2026/12/30 08:06:05.918107 graphql_field_perf operation=Library field=Media.unreadCount calls=18 total_ms=1884 max_ms=105 failures=0
2026/12/30 08:06:05.918107 graphql_field_perf operation=Library field=Media.chapterCount calls=18 total_ms=1881 max_ms=105 failures=0
2026/12/30 08:06:05.918107 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=18 total_ms=1881 max_ms=105 failures=0
2026/12/30 08:06:08.807004 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=52 sync_chapters=false
2026/12/30 08:06:08.870969 POST /api/graphql 200 909.6521ms
2026/12/30 08:06:11.518782 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=52 sync_chapters=true
2026/12/30 08:06:11.584493 POST /api/graphql 200 2.2878051s
2026/12/30 08:06:11.613486 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=113 total_ms=1920 max_ms=16 failures=0
2026/12/30 08:06:11.613486 graphql_field_perf operation=Chapters field=Chapter.completed calls=113 total_ms=2599 max_ms=23 failures=0
2026/12/30 08:06:11.613486 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=113 total_ms=2034 max_ms=18 failures=0
2026/12/30 08:06:11.613486 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=113 total_ms=2599 max_ms=23 failures=0
2026/12/30 08:06:11.613486 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=113 total_ms=2599 max_ms=23 failures=0
2026/12/30 08:06:13.704721 POST /api/graphql 200 3.7175779s
2026/12/30 08:06:13.713525 cover_source_perf media_id=52 source=cover_local_path status=cache_hit duration_ms=8
2026/12/30 08:06:13.713574 cover_warmup media_id=52 status=saved
2026/12/30 08:06:13.865107 cover_source_perf media_id=52 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:13.865107 cover_warmup media_id=52 status=saved
2026/12/30 08:06:14.126530 graphql_field_perf operation=Library field=Media.unreadCount calls=19 total_ms=1984 max_ms=104 failures=0
2026/12/30 08:06:14.126530 graphql_field_perf operation=Library field=Media.chapterCount calls=19 total_ms=1984 max_ms=104 failures=0
2026/12/30 08:06:14.126530 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=19 total_ms=1984 max_ms=104 failures=0
2026/12/30 08:06:14.126530 graphql_field_perf operation=Library field=Media.downloadedCount calls=19 total_ms=1984 max_ms=104 failures=0
2026/12/30 08:06:22.247965 cover_source_perf media_id=21 source=media.cover_path status=downloaded_direct duration_ms=109
2026/12/30 08:06:22.258290 cover_source_perf media_id=20 source=media.cover_path status=downloaded_direct duration_ms=128
2026/12/30 08:06:22.379237 cover_source_perf media_id=24 source=media.cover_path status=downloaded_direct duration_ms=56
2026/12/30 08:06:22.764397 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=0 body_ms=319 commit_ms=0 total_ms=320
2026/12/30 08:06:22.805771 POST /api/graphql 200 701.2624ms
2026/12/30 08:06:23.086779 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=334 body_ms=297 commit_ms=0 total_ms=632
2026/12/30 08:06:23.135331 POST /api/graphql 200 1.037679s
2026/12/30 08:06:23.230114 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=83 body_ms=122 commit_ms=0 total_ms=206
2026/12/30 08:06:23.263657 POST /api/graphql 200 1.1648211s
2026/12/30 08:06:23.524803 sqlite_tx_perf subsystem=titles operation=ForSources status=body_error begin_ms=182 body_ms=0 commit_ms=0 total_ms=182
2026/12/30 08:06:23.524803 POST /api/graphql 200 1.4283841s
2026/12/30 08:06:25.058980 sqlite_tx_perf subsystem=titles operation=ForSources status=success begin_ms=107 body_ms=252 commit_ms=1567 total_ms=1927
2026/12/30 08:06:25.076189 POST /api/graphql 200 2.2501846s
2026/12/30 08:06:27.076027 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=156 total_ms=2590 max_ms=17 failures=0
2026/12/30 08:06:27.076049 graphql_field_perf operation=Chapters field=Chapter.completed calls=156 total_ms=2626 max_ms=17 failures=0
2026/12/30 08:06:27.076049 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=156 total_ms=4327 max_ms=28 failures=0
2026/12/30 08:06:27.076049 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=156 total_ms=4779 max_ms=32 failures=0
2026/12/30 08:06:27.076049 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=156 total_ms=2622 max_ms=17 failures=0
2026/12/30 08:06:35.061659 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=19 status=success duration_ms=118
2026/12/30 08:06:35.061659 graphql_field_perf operation=Library field=Media.chapterCount calls=19 total_ms=2562 max_ms=134 failures=0
2026/12/30 08:06:35.062660 graphql_field_perf operation=Library field=Media.downloadedCount calls=19 total_ms=2562 max_ms=134 failures=0
2026/12/30 08:06:35.062660 graphql_field_perf operation=Library field=Media.unreadCount calls=19 total_ms=2562 max_ms=134 failures=0
2026/12/30 08:06:35.062660 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=19 total_ms=2562 max_ms=134 failures=0
2026/12/30 08:06:36.895731 POST /api/graphql 200 669.3597ms
2026/12/30 08:06:37.632284 POST /api/graphql 200 1.4006646s
2026/12/30 08:06:38.465810 POST /api/graphql 200 825.5262ms
2026/12/30 08:06:39.759219 POST /api/graphql 200 2.1179339s
2026/12/30 08:06:41.058456 resolve_media_variant extension_id=198 source_id=1951931397842101209 lang="en" media_id=32 sync_chapters=false
2026/12/30 08:06:41.134987 POST /api/graphql 200 876.4663ms
2026/12/30 08:06:41.173051 POST /api/graphql 200 1.4043253s
2026/12/30 08:06:41.686116 POST /api/graphql 200 1.9148348s
2026/12/30 08:06:43.417470 resolve_media_variant extension_id=198 source_id=1951931397842101209 lang="en" media_id=32 sync_chapters=true
2026/12/30 08:06:43.477095 POST /api/graphql 200 2.2210466s
2026/12/30 08:06:43.516694 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=525 total_ms=8406 max_ms=18 failures=0
2026/12/30 08:06:43.516694 graphql_field_perf operation=Chapters field=Chapter.completed calls=525 total_ms=12357 max_ms=26 failures=0
2026/12/30 08:06:43.516694 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=525 total_ms=12077 max_ms=25 failures=0
2026/12/30 08:06:43.516694 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=525 total_ms=9973 max_ms=21 failures=0
2026/12/30 08:06:43.516694 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=525 total_ms=12340 max_ms=26 failures=0
2026/12/30 08:06:45.854261 cover_source_perf media_id=32 source=cover_local_path status=cache_hit duration_ms=12
2026/12/30 08:06:45.854261 cover_warmup media_id=32 status=saved
2026/12/30 08:06:46.008994 cover_source_perf media_id=32 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:46.008994 cover_warmup media_id=32 status=saved
2026/12/30 08:06:46.291029 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=20 status=success duration_ms=109
2026/12/30 08:06:46.292030 graphql_field_perf operation=Library field=Media.unreadCount calls=20 total_ms=2550 max_ms=127 failures=0
2026/12/30 08:06:46.292030 graphql_field_perf operation=Library field=Media.downloadedCount calls=20 total_ms=2550 max_ms=127 failures=0
2026/12/30 08:06:46.292030 graphql_field_perf operation=Library field=Media.chapterCount calls=20 total_ms=2548 max_ms=127 failures=0
2026/12/30 08:06:46.292030 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=20 total_ms=2546 max_ms=127 failures=0
2026/12/30 08:06:48.546270 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=14 sync_chapters=false
2026/12/30 08:06:49.891323 cover_source_perf media_id=14 source=cover_local_path status=cache_hit duration_ms=13
2026/12/30 08:06:49.891323 cover_warmup media_id=14 status=saved
2026/12/30 08:06:50.060304 cover_source_perf media_id=14 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:50.060304 cover_warmup media_id=14 status=saved
2026/12/30 08:06:50.261935 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=14 sync_chapters=true
2026/12/30 08:06:50.419642 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=21 status=success duration_ms=193
2026/12/30 08:06:50.420641 graphql_field_perf operation=Library field=Media.unreadCount calls=21 total_ms=4444 max_ms=211 failures=0
2026/12/30 08:06:50.420641 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=21 total_ms=4444 max_ms=211 failures=0
2026/12/30 08:06:50.420641 graphql_field_perf operation=Library field=Media.chapterCount calls=21 total_ms=4444 max_ms=211 failures=0
2026/12/30 08:06:50.420641 graphql_field_perf operation=Library field=Media.trackLinks calls=21 total_ms=1064 max_ms=50 failures=0
2026/12/30 08:06:50.420641 graphql_field_perf operation=Library field=Media.downloadedCount calls=21 total_ms=4444 max_ms=211 failures=0
2026/12/30 08:06:50.743957 POST /api/graphql 200 1.687286s
2026/12/30 08:06:50.776386 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=127 total_ms=3274 max_ms=26 failures=0
2026/12/30 08:06:50.776386 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=127 total_ms=3288 max_ms=26 failures=0
2026/12/30 08:06:50.776386 graphql_field_perf operation=Chapters field=Chapter.completed calls=127 total_ms=3293 max_ms=26 failures=0
2026/12/30 08:06:50.776386 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=127 total_ms=2127 max_ms=17 failures=0
2026/12/30 08:06:50.776386 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=127 total_ms=2029 max_ms=16 failures=0
2026/12/30 08:06:52.924409 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=40 sync_chapters=false
2026/12/30 08:06:52.992801 POST /api/graphql 200 967.6045ms
2026/12/30 08:06:55.704330 resolve_media_variant extension_id=198 source_id=1660243857802336382 lang="pt-br" media_id=40 sync_chapters=true
2026/12/30 08:06:55.768687 POST /api/graphql 200 2.3514206s
2026/12/30 08:06:57.863640 POST /api/graphql 200 3.2278583s
2026/12/30 08:06:57.877015 cover_source_perf media_id=40 source=cover_local_path status=cache_hit duration_ms=13
2026/12/30 08:06:57.877015 cover_warmup media_id=40 status=saved
2026/12/30 08:06:58.022485 cover_source_perf media_id=40 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:06:58.022485 cover_warmup media_id=40 status=saved
2026/12/30 08:06:58.394640 graphql_loader_perf operation=Library loader=MetadataLinkByMedia keys=22 status=success duration_ms=202
2026/12/30 08:06:58.512181 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=22 status=success duration_ms=319
2026/12/30 08:06:58.513194 graphql_operation_perf operation=Library duration_ms=340 status=success errors=0 db_open=2 db_in_use=0 db_idle=2 db_wait_count_window=0 db_wait_ms_window=0
2026/12/30 08:06:58.513194 graphql_field_perf operation=Library field=Media.chapterCount calls=22 total_ms=7430 max_ms=337 failures=0
2026/12/30 08:06:58.513194 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=22 total_ms=7430 max_ms=337 failures=0
2026/12/30 08:06:58.513194 graphql_field_perf operation=Library field=Media.metadata calls=22 total_ms=4821 max_ms=219 failures=0
2026/12/30 08:06:58.513194 graphql_field_perf operation=Library field=Media.unreadCount calls=22 total_ms=7430 max_ms=337 failures=0
2026/12/30 08:06:58.513194 graphql_field_perf operation=Library field=Media.downloadedCount calls=22 total_ms=7430 max_ms=337 failures=0
2026/12/30 08:07:03.895459 POST /api/graphql 200 504.6283ms
2026/12/30 08:07:04.207669 POST /api/graphql 200 815.7977ms
2026/12/30 08:07:04.353026 [sandbox] [grpc-default-executor-12] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 08:07:04.353026 [sandbox] [grpc-default-executor-15] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
[grpc-default-executor-9] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 08:07:04.354914 [sandbox] [grpc-default-executor-0] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedException:)
2026/12/30 08:07:04.846765 POST /api/graphql 200 522.6136ms
2026/12/30 08:07:05.154653 POST /api/graphql 200 828.79ms
2026/12/30 08:07:05.751468 POST /api/graphql 200 576.9438ms
2026/12/30 08:07:05.758792 [sandbox] [grpc-default-executor-16] INFO tsunagu.grpc.ExtensionServiceImpl - extension call abandoned by the server (InterruptedIOException:)
2026/12/30 08:07:06.419860 POST /api/graphql 200 687.4433ms
2026/12/30 08:07:06.963688 cover_source_perf media_id=167 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 08:07:06.968407 cover_source_perf media_id=168 source=media.cover_path status=downloaded_direct duration_ms=27
2026/12/30 08:07:06.974520 cover_source_perf media_id=169 source=media.cover_path status=downloaded_direct duration_ms=32
2026/12/30 08:07:06.980965 cover_source_perf media_id=170 source=media.cover_path status=downloaded_direct duration_ms=38
2026/12/30 08:07:07.106426 POST /api/graphql 200 657.8969ms
2026/12/30 08:07:07.191428 cover_source_perf media_id=174 source=media.cover_path status=downloaded_direct duration_ms=50
2026/12/30 08:07:07.197311 cover_source_perf media_id=173 source=media.cover_path status=downloaded_direct duration_ms=56
2026/12/30 08:07:07.199310 cover_source_perf media_id=175 source=media.cover_path status=downloaded_direct duration_ms=58
2026/12/30 08:07:07.243106 cover_source_perf media_id=176 source=media.cover_path status=downloaded_direct duration_ms=45
2026/12/30 08:07:07.256941 cover_source_perf media_id=172 source=media.cover_path status=downloaded_direct duration_ms=116
2026/12/30 08:07:07.286460 cover_source_perf media_id=177 source=media.cover_path status=downloaded_direct duration_ms=46
2026/12/30 08:07:07.293688 cover_source_perf media_id=179 source=media.cover_path status=downloaded_direct duration_ms=37
2026/12/30 08:07:07.327261 cover_source_perf media_id=180 source=media.cover_path status=downloaded_direct duration_ms=48
2026/12/30 08:07:07.347478 cover_source_perf media_id=171 source=media.cover_path status=downloaded_direct duration_ms=43
2026/12/30 08:07:07.359497 cover_source_perf media_id=181 source=media.cover_path status=downloaded_direct duration_ms=35
2026/12/30 08:07:07.441346 cover_source_perf media_id=182 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 08:07:07.475154 cover_source_perf media_id=183 source=media.cover_path status=downloaded_direct duration_ms=28
2026/12/30 08:07:07.595979 cover_source_perf media_id=184 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 08:07:07.653471 cover_source_perf media_id=185 source=media.cover_path status=downloaded_direct duration_ms=37
2026/12/30 08:07:07.666065 cover_source_perf media_id=186 source=media.cover_path status=downloaded_direct duration_ms=21
2026/12/30 08:07:07.698858 cover_source_perf media_id=187 source=media.cover_path status=downloaded_direct duration_ms=29
2026/12/30 08:07:07.724054 cover_source_perf media_id=188 source=media.cover_path status=downloaded_direct duration_ms=35
2026/12/30 08:07:07.725086 POST /api/graphql 200 610.0969ms
2026/12/30 08:07:07.737790 cover_source_perf media_id=189 source=media.cover_path status=downloaded_direct duration_ms=26
2026/12/30 08:07:07.765804 cover_source_perf media_id=190 source=media.cover_path status=downloaded_direct duration_ms=28
2026/12/30 08:07:07.773893 cover_source_perf media_id=191 source=media.cover_path status=downloaded_direct duration_ms=34
2026/12/30 08:07:07.780859 cover_source_perf media_id=192 source=media.cover_path status=downloaded_direct duration_ms=22
2026/12/30 08:07:07.782473 cover_source_perf media_id=178 source=media.cover_path status=downloaded_direct duration_ms=21
2026/12/30 08:07:07.874551 POST /api/graphql 200 759.003ms
2026/12/30 08:07:07.875685 cover_source_perf media_id=193 source=media.cover_path status=downloaded_direct duration_ms=31
2026/12/30 08:07:07.905199 cover_source_perf media_id=195 source=media.cover_path status=downloaded_direct duration_ms=24
2026/12/30 08:07:07.906363 cover_source_perf media_id=194 source=media.cover_path status=downloaded_direct duration_ms=27
2026/12/30 08:07:07.968202 cover_source_perf media_id=196 source=media.cover_path status=downloaded_direct duration_ms=23
2026/12/30 08:07:08.031950 cover_source_perf media_id=250 source=media.cover_path status=downloaded_direct duration_ms=27
2026/12/30 08:07:08.032950 cover_source_perf media_id=249 source=media.cover_path status=downloaded_direct duration_ms=30
2026/12/30 08:07:08.672939 cover_source_perf media_id=6 source=cover_local_path status=cache_hit duration_ms=49
2026/12/30 08:07:08.672939 cover_warmup media_id=6 status=saved
2026/12/30 08:07:08.779045 cover_source_perf media_id=6 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:07:08.779045 cover_warmup media_id=6 status=saved
2026/12/30 08:07:09.060983 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=23 status=success duration_ms=103
2026/12/30 08:07:09.061982 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=23 total_ms=2767 max_ms=120 failures=0
2026/12/30 08:07:09.061982 graphql_field_perf operation=Library field=Media.unreadCount calls=23 total_ms=2769 max_ms=120 failures=0
2026/12/30 08:07:09.061982 graphql_field_perf operation=Library field=Media.chapterCount calls=23 total_ms=2767 max_ms=120 failures=0
2026/12/30 08:07:09.061982 graphql_field_perf operation=Library field=Media.downloadedCount calls=23 total_ms=2767 max_ms=120 failures=0
2026/12/30 08:07:10.104994 cover_source_perf media_id=252 source=media.cover_path status=downloaded_direct duration_ms=26
2026/12/30 08:07:10.106866 cover_source_perf media_id=251 source=media.cover_path status=downloaded_direct duration_ms=28
2026/12/30 08:07:10.126523 cover_source_perf media_id=245 source=media.cover_path status=downloaded_direct duration_ms=48
2026/12/30 08:07:10.129944 cover_source_perf media_id=281 source=media.cover_path status=downloaded_direct duration_ms=50
2026/12/30 08:07:10.132234 cover_source_perf media_id=280 source=media.cover_path status=downloaded_direct duration_ms=53
2026/12/30 08:07:10.144689 cover_source_perf media_id=246 source=media.cover_path status=downloaded_direct duration_ms=30
2026/12/30 08:07:10.279668 cover_candidate_perf media_id=254 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=183 status=success
2026/12/30 08:07:10.282229 cover_source_perf media_id=254 source=media.cover_path status=downloaded_direct duration_ms=203
2026/12/30 08:07:10.282229 cover_source_perf media_id=247 source=media.cover_path status=downloaded_direct duration_ms=38
2026/12/30 08:07:10.285076 cover_source_perf media_id=285 source=media.cover_path status=downloaded_direct duration_ms=40
2026/12/30 08:07:10.287986 cover_source_perf media_id=283 source=media.cover_path status=downloaded_direct duration_ms=45
2026/12/30 08:07:10.311244 cover_source_perf media_id=284 source=media.cover_path status=downloaded_direct duration_ms=67
2026/12/30 08:07:10.348638 cover_source_perf media_id=286 source=media.cover_path status=downloaded_direct duration_ms=25
2026/12/30 08:07:10.349151 cover_source_perf media_id=287 source=media.cover_path status=downloaded_direct duration_ms=23
2026/12/30 08:07:10.362466 cover_candidate_perf media_id=282 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=204 status=success
2026/12/30 08:07:10.375254 cover_source_perf media_id=282 source=media.cover_path status=downloaded_direct duration_ms=218
2026/12/30 08:07:10.441551 cover_source_perf media_id=288 source=media.cover_path status=downloaded_direct duration_ms=37
2026/12/30 08:07:10.541928 cover_source_perf media_id=248 source=media.cover_path status=downloaded_direct duration_ms=30
2026/12/30 08:07:11.206701 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=74 sync_chapters=false
2026/12/30 08:07:12.543443 cover_source_perf media_id=74 source=cover_local_path status=cache_hit duration_ms=14
2026/12/30 08:07:12.543443 cover_warmup media_id=74 status=saved
2026/12/30 08:07:13.096567 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=24 status=success duration_ms=189
2026/12/30 08:07:13.097568 graphql_field_perf operation=Library field=Media.chapterCount calls=24 total_ms=4930 max_ms=205 failures=0
2026/12/30 08:07:13.097568 graphql_field_perf operation=Library field=Media.downloadedCount calls=24 total_ms=4930 max_ms=205 failures=0
2026/12/30 08:07:13.097568 graphql_field_perf operation=Library field=Media.unreadCount calls=24 total_ms=4930 max_ms=205 failures=0
2026/12/30 08:07:13.097568 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=24 total_ms=4930 max_ms=205 failures=0
2026/12/30 08:07:13.437773 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=90 summaries=213 status=success begin_ms=0 body_ms=740 commit_ms=5 total_ms=745
2026/12/30 08:07:13.437773 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=74 sync_chapters=true
2026/12/30 08:07:13.510399 POST /api/graphql 200 2.1114834s
2026/12/30 08:07:13.535681 cover_source_perf media_id=74 source=cover_local_path status=cache_hit duration_ms=3
2026/12/30 08:07:13.535681 cover_warmup media_id=74 status=saved
2026/12/30 08:07:13.563909 graphql_field_perf operation=Chapters field=Chapter.completed calls=403 total_ms=6399 max_ms=19 failures=0
2026/12/30 08:07:13.564417 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=403 total_ms=6179 max_ms=17 failures=0
2026/12/30 08:07:13.564417 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=403 total_ms=6385 max_ms=18 failures=0
2026/12/30 08:07:13.564417 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=403 total_ms=14900 max_ms=39 failures=0
2026/12/30 08:07:13.564417 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=403 total_ms=14209 max_ms=37 failures=0
2026/12/30 08:07:15.742073 cover_source_perf media_id=289 source=media.cover_path status=downloaded_direct duration_ms=101
2026/12/30 08:07:15.745158 cover_candidate_perf media_id=290 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=103 status=success
2026/12/30 08:07:15.746149 cover_candidate_perf media_id=292 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=104 status=success
2026/12/30 08:07:15.748156 cover_candidate_perf media_id=291 candidate=media.cover_path scheme=https host=bulbasaur.poke-black-and-white.net duration_ms=101 status=success
2026/12/30 08:07:15.754161 cover_source_perf media_id=291 source=media.cover_path status=downloaded_direct duration_ms=113
2026/12/30 08:07:15.759198 cover_source_perf media_id=290 source=media.cover_path status=downloaded_direct duration_ms=118
2026/12/30 08:07:15.764388 cover_source_perf media_id=292 source=media.cover_path status=downloaded_direct duration_ms=122
2026/12/30 08:07:17.954568 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=172 sync_chapters=false
2026/12/30 08:07:19.364987 cover_source_perf media_id=172 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:07:19.364987 cover_warmup media_id=172 status=saved
2026/12/30 08:07:19.457262 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=313 summaries=73 status=success begin_ms=0 body_ms=5 commit_ms=297 total_ms=303
2026/12/30 08:07:19.535815 metadata: no confident match for "Koko Jidai ni Gomandatta Jou sama to no Dousei Seikatsu wa Igaito Igokochi ga Warukunai" (best 0.00)
2026/12/30 08:07:20.206122 graphql_loader_perf operation=Library loader=FoldersByMedia keys=25 status=success duration_ms=502
2026/12/30 08:07:20.226804 graphql_loader_perf operation=Library loader=TrackLinksByMedia keys=25 status=success duration_ms=523
2026/12/30 08:07:20.227356 graphql_loader_perf operation=Library loader=MetadataLinkByMedia keys=25 status=success duration_ms=523
2026/12/30 08:07:20.321263 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=25 status=success duration_ms=617
2026/12/30 08:07:20.321263 graphql_operation_perf operation=Library duration_ms=639 status=success errors=0 db_open=3 db_in_use=1 db_idle=2 db_wait_count_window=0 db_wait_ms_window=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.trackLinks calls=25 total_ms=13513 max_ms=541 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.metadata calls=25 total_ms=13540 max_ms=542 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.downloadedCount calls=25 total_ms=15873 max_ms=635 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.unreadCount calls=25 total_ms=15881 max_ms=635 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=25 total_ms=15875 max_ms=635 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.folders calls=25 total_ms=13003 max_ms=520 failures=0
2026/12/30 08:07:20.322260 graphql_field_perf operation=Library field=Media.chapterCount calls=25 total_ms=15873 max_ms=635 failures=0
2026/12/30 08:07:20.322260 POST /api/graphql 200 640.7238ms
2026/12/30 08:07:20.496942 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=172 sync_chapters=true
2026/12/30 08:07:20.551710 POST /api/graphql 200 2.1102516s
2026/12/30 08:07:20.580545 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=73 total_ms=1144 max_ms=16 failures=0
2026/12/30 08:07:20.580545 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=73 total_ms=1590 max_ms=22 failures=0
2026/12/30 08:07:20.580545 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=73 total_ms=1144 max_ms=16 failures=0
2026/12/30 08:07:20.580545 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=73 total_ms=1583 max_ms=22 failures=0
2026/12/30 08:07:20.580545 graphql_field_perf operation=Chapters field=Chapter.completed calls=73 total_ms=1591 max_ms=22 failures=0
2026/12/30 08:07:21.196396 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=183 sync_chapters=false
2026/12/30 08:07:22.354702 cover_source_perf media_id=183 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:07:22.354702 cover_warmup media_id=183 status=saved
2026/12/30 08:07:22.561878 cover_source_perf media_id=183 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:07:22.561878 cover_warmup media_id=183 status=saved
2026/12/30 08:07:22.813848 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=26 status=success duration_ms=124
2026/12/30 08:07:22.814846 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=26 total_ms=3688 max_ms=141 failures=0
2026/12/30 08:07:22.814846 graphql_field_perf operation=Library field=Media.downloadedCount calls=26 total_ms=3688 max_ms=141 failures=0
2026/12/30 08:07:22.814846 graphql_field_perf operation=Library field=Media.chapterCount calls=26 total_ms=3688 max_ms=141 failures=0
2026/12/30 08:07:22.814846 graphql_field_perf operation=Library field=Media.unreadCount calls=26 total_ms=3688 max_ms=141 failures=0
2026/12/30 08:07:23.440172 sqlite_tx_perf subsystem=sync operation=syncSourceChapters source_id=323 summaries=132 status=success begin_ms=0 body_ms=277 commit_ms=0 total_ms=278
2026/12/30 08:07:23.440172 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=183 sync_chapters=true
2026/12/30 08:07:23.877841 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=176 sync_chapters=false
2026/12/30 08:07:23.907954 POST /api/graphql 200 2.5717299s
2026/12/30 08:07:23.974714 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=235 total_ms=3793 max_ms=18 failures=0
2026/12/30 08:07:23.974714 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=235 total_ms=9581 max_ms=42 failures=0
2026/12/30 08:07:23.974714 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=235 total_ms=10714 max_ms=47 failures=0
2026/12/30 08:07:23.974714 graphql_field_perf operation=Chapters field=Chapter.completed calls=235 total_ms=7335 max_ms=33 failures=0
2026/12/30 08:07:23.974714 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=235 total_ms=7333 max_ms=33 failures=0
2026/12/30 08:07:24.918103 cover_source_perf media_id=176 source=cover_local_path status=cache_hit duration_ms=2
2026/12/30 08:07:24.918103 cover_warmup media_id=176 status=saved
2026/12/30 08:07:25.359077 graphql_loader_perf operation=Library loader=LibraryChapterMetricsByMedia keys=27 status=success duration_ms=112
2026/12/30 08:07:25.360073 graphql_field_perf operation=Library field=Media.bookmarkedCount calls=27 total_ms=3478 max_ms=128 failures=0
2026/12/30 08:07:25.360073 graphql_field_perf operation=Library field=Media.chapterCount calls=27 total_ms=3477 max_ms=128 failures=0
2026/12/30 08:07:25.360073 graphql_field_perf operation=Library field=Media.downloadedCount calls=27 total_ms=3478 max_ms=128 failures=0
2026/12/30 08:07:25.360073 graphql_field_perf operation=Library field=Media.unreadCount calls=27 total_ms=3478 max_ms=128 failures=0
2026/12/30 08:07:25.388180 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=176 sync_chapters=true
2026/12/30 08:07:25.462511 POST /api/graphql 200 1.0664867s
2026/12/30 08:07:25.496408 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=63 total_ms=1024 max_ms=17 failures=0
2026/12/30 08:07:25.496408 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=63 total_ms=1081 max_ms=17 failures=0
2026/12/30 08:07:25.496408 graphql_field_perf operation=Chapters field=Chapter.completed calls=63 total_ms=1598 max_ms=25 failures=0
2026/12/30 08:07:25.496408 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=63 total_ms=1597 max_ms=25 failures=0
2026/12/30 08:07:25.496408 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=63 total_ms=1584 max_ms=25 failures=0
2026/12/30 08:07:25.542540 cover_source_perf media_id=176 source=cover_local_path status=cache_hit duration_ms=0
2026/12/30 08:07:25.542540 cover_warmup media_id=176 status=saved
2026/12/30 08:07:26.429386 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=177 sync_chapters=false
2026/12/30 08:07:27.998333 resolve_media_variant extension_id=103 source_id=35546023386335815 lang="pt-br" media_id=177 sync_chapters=true
2026/12/30 08:07:28.070078 POST /api/graphql 200 1.1405447s
2026/12/30 08:07:28.112080 graphql_field_perf operation=Chapters field=Chapter.readingProgress calls=99 total_ms=1699 max_ms=17 failures=0
2026/12/30 08:07:28.112080 graphql_field_perf operation=Chapters field=Chapter.completed calls=99 total_ms=1700 max_ms=17 failures=0
2026/12/30 08:07:28.112080 graphql_field_perf operation=Chapters field=Chapter.downloaded calls=99 total_ms=3378 max_ms=34 failures=0
2026/12/30 08:07:28.112080 graphql_field_perf operation=Chapters field=Chapter.pdfSource calls=99 total_ms=3257 max_ms=33 failures=0
2026/12/30 08:07:28.112080 graphql_field_perf operation=Chapters field=Chapter.pageCount calls=99 total_ms=3279 max_ms=33 failures=0

Mandei aí o JSON log e também o backend log pra você ver se você encontra alguma coisa aí. Você vai ver que vai ter muita coisa que eu fiquei adicionando muitas horas pra poder testar a biblioteca. Mas eu quero que você tente pegar aí o, não sei se é a causa ou sei lá o quê do this chapter has no pages e também quando você tenta adicionar pela source a obra e também quando acho que é isso, não lembro. Mas pega aí e tenta ver aí. Vê se você consegue alguma coisa com esses logs aí Muita coisa eu apaguei do backend log e tal, porque tava muito grande o log e eu não conseguia mandar mensagem aqui, tá? Mas acho que é coisa meio inútil, é coisa só de adicionando um monte de extensão, quer dizer, extensão não, né? Adicionando um monte de obra na biblioteca, sabe?

[Attachment: Texto colado(20261230-111401).txt]

## Response:
30/12/2026, 08:16:42 · gpt-6-t-mini-mini

Já aparecem alguns sinais úteis no JSON: foram registradas 969 requisições e 18 falhas agregadas, mas as operações `Chapters` não registraram falhas. Isso não elimina o problema do leitor — justamente porque uma resposta GraphQL bem-sucedida pode carregar uma lista vazia de páginas. Vou cruzar agora os eventos detalhados do leitor com o backend para separar o que é evidência do que é apenas coincidência temporal.

O principal achado até agora: as 18 falhas do JSON coincidem exatamente com 18 operações de Popular Right Now canceladas (ao trocar/interromper carregamentos). Não são 18 falhas de leitura. `Chapters`, `Chapter` e `MediaSources` aparecem sem falhas; isso confirma que a listagem está respondendo, mas não mede se o pedido das páginas do leitor retornou zero URLs. O arquivo de sessão não contém uma trilha de abertura de capítulo/retorno de páginas — há apenas interações de seek do leitor. Vou verificar também as mensagens de erro no código para localizar onde cada uma é gerada.

Há ainda duas pistas separadas\:

- Na adição, o JSON registra 67 operações `AddMediaToFolder`, todas marcadas como sucesso, mas com pico de **11,25 segundos**\. Isso confirma que existem adições lentas, embora não prove que o bloqueio da janela seja causado pelo backend. fileciteturn591file0L72-L78
- No backend aparece uma transação `titles.ForSources` com `status=body_error` às 08:06:23.524. É um sinal que merece investigação para o erro de título na adição pela busca, mas a linha não registra a causa interna nem um identificador que permita ligá-la à mensagem exibida.

Também notei que o trecho do backend termina às 08:07:28, enquanto o JSON foi gerado às 08:13:55. Portanto, falta justamente uma parte final do intervalo. Não vou inventar uma correlação entre eventos que não têm um identificador compartilhado.

> **Analisando logs de carregamento e erros do leitor**
>
>
> **Analisando os registros**
>
> Estou verificando o JSON para separar operações de biblioteca, navegação e acesso a páginas. As 18 falhas parecem estar associadas a cancelamentos, não necessariamente a erros reais; também estou relacionando os tempos elevados às mutações de pastas e à indisponibilidade temporária do serviço de resolução.
>
> **Calculando contagens de amostras e operações**
>
>
> **Correlacionando evidências**
>
> Estou cruzando métricas e registros: as 18 falhas correspondem exatamente a cancelamentos de consultas populares, não a leituras de capítulos. Listagens de capítulos e fontes estão bem-sucedidas, enquanto o diagnóstico não registra diretamente o carregamento das páginas.
>
> **Correlacionou evidências**
>
> 
>
> **Analisou logs, arquivos, snapshots JSON e falhas operacionais, calculando contagens**
>
> 
>
> **Avaliando limitações**
>
> Estou verificando se os registros mostram falhas diretamente na obtenção das páginas. Até agora, eles confirmam metadados e capítulos, mas não capturam a requisição individual das páginas; o problema continua sem correlação direta.
>
> **Avaliou limitações**
>
> 
>
> **Fechando o diagnóstico**
>
> O material confirma sucesso em capítulos e fontes, mas não registra abertura nem download das páginas. A falha do resolvedor pode ser relevante, porém ainda não há evidência ligando-a diretamente ao capítulo problemático.
>
> **Sintetizando os achados**
>
> As 18 “falhas” são cancelamentos de consultas populares. Capítulos e fontes respondem corretamente. A adição ocasionalmente demora até 11,25 segundos, enquanto o carregamento das páginas não é registrado.
>
> **Sintetizou os achados e fechou o diagnóstico**
>
> 
>
> **Investigadas falhas de instrumentação, fontes e capítulos de extensões**
>
> 
>
> **Analisando logs de carregamento de páginas**
>
>
> **Analisou logs de carregamento de páginas**
>
> 
>
> **Consolidando diagnóstico**
>
> Os registros mostram 67 adições concluídas, uma transação de títulos com erro genérico e o resolvedor instável. Ainda falta instrumentar a abertura das páginas para distinguir cache vazio, falha da fonte ou bloqueio externo.
>
> **Consolidou o diagnóstico**
>
> 
>
> **Analisou logs, telemetria e falhas de resolução, atualizando documentação**
>
> 
>
> **Localizando operações e métricas no log**
>
>
> **Correlacionando logs e atualizando documentação**
>
>
> **Localizadas operações, correlacionado logs e atualizada documentação**
>
> 
>
> **Analisou logs e falhas de carregamento de capítulos e páginas**
>
> 
>
> **Concluindo a análise**
>
> Não há evidência suficiente para atribuir o erro ao título, às 18 interrupções ou ao cache. O principal sinal é o resolvedor instável; porém, sem registrar a busca das páginas, a causa permanece inconclusiva.
>
> **Finalizando investigação**
>
> A análise aponta FlareSolverr como principal hipótese, pois o navegador falha ao iniciar. As métricas de capítulos estão normais, mas não registram páginas. Adicionei essa conclusão e o próximo plano de instrumentação à documentação.
>
> **Concluída a análise e finalizada a investigação**
>
> 
>
> **## Conclusão da análise

Os logs não registram a chamada específica de `Pages` do capítulo que exibiu **“This chapter has no pages”**. Portanto, não dá para confirmar a causa raiz apenas por este arquivo.

O sinal mais concreto é o **FlareSolverr quebrado**:

- Chrome não conseguiu iniciar na porta `127.0.0.1:9222`;
- o FlareSolverr falhou ao criar a sessão;
- houve falha de conexão com o serviço de browser;
- isso pode afetar somente fontes protegidas por Cloudflare, explicando por que algumas funcionam e outras retornam zero páginas.

Também observei:

- as 18 falhas agregadas são principalmente chamadas canceladas com `InterruptedException`, concentradas em `PopularManga`; não parecem ser falhas reais de leitura;
- as variantes de idioma foram resolvidas corretamente para `french_fr`, `english_en` e `portuguese_pt`;
- existe uma ocorrência de `body_error` em `titles.ForSources`, mas sem detalhe suficiente para confirmar relação com o título divergente;
- `AddMediaToFolder` teve latência alta, chegando a aproximadamente 11 segundos, mas as operações terminaram com sucesso;
- o retorno de páginas vazias pode ser representado como resposta GraphQL bem-sucedida, portanto os contadores de erro não descartam esse sintoma.

A hipótese prioritária agora é:

> **a fonte que falha está retornando zero URLs porque o fluxo de resolução/bypass depende do FlareSolverr, que está indisponível.**

O próximo passo correto é adicionar telemetria diretamente no resolver de páginas, registrando:

1. fonte;
2. URL do capítulo;
3. idioma/variante tentada;
4. quantidade de URLs retornadas;
5. erro real do FlareSolverr ou HTTP;
6. se o resultado vazio veio da fonte ou do fallback de idioma.

Atualizei e sincronizei a documentação de diagnóstico, plano, handoff, contexto, remediação e readiness em Moku e Tsunagu, mantendo os seis documentos idênticos. <FileCite file_id="19" range_start="1" range_end="10" /><MemoryCite />**
>
> 
>
> Pensou por 6m 36s

Analisei o JSON inteiro e cruzei os números com o backend que você colou. Encontrei algumas pistas importantes, mas também uma lacuna: **os logs ainda não registram diretamente o pedido que busca as páginas do capítulo**\.

## 1\. O que os números dizem sobre o leitor

O JSON registra 969 requisições e 18 falhas agregadas. fileciteturn591file0L2-L6

Mas descobri que essas 18 falhas coincidem exatamente com **18 carregamentos de Popular Right Now cancelados**\:

| Origem | Cancelamentos |
|--------|--------|
| Manga Ball PT-BR | 6 |
| Manga Ball EN | 7 |
| XCOMIC EN | 3 |
| XCOMIC | 2 |
| XCOMIC PT-BR | 0 |
| **Total** | **18** |

fileciteturn591file0L280-L353

Portanto, não são 18 erros de leitura. São operações de popular interrompidas, provavelmente quando a navegação ou a troca de carregamento cancela uma solicitação anterior.

O restante também é interessante\:

- `Chapters`\: 80 operações, zero falhas.
- `Chapter`\: 11 operações, zero falhas.
- `MediaSources`\: 85 operações, zero falhas.

fileciteturn591file0L24-L35 fileciteturn591file0L128-L134

Isso confirma que a obtenção da ficha e da listagem de capítulos está respondendo. **Não confirma que as páginas do capítulo estejam sendo obtidas.**

O JSON tem 18 interações do leitor, mas são eventos de busca por posição (*seek*\) e uma seleção de capítulo. Não há uma sequência registrada de abertura do capítulo, pedido de páginas, quantidade de URLs recebidas e resultado do carregamento das imagens. fileciteturn591file0L1494-L1875

É justamente a parte que precisamos observar.

## 2\. Um problema real no FlareSolverr

Encontrei um erro concreto no backend\:

```text
Error starting Chrome:
session not created: cannot connect to chrome
chrome not reachable
```

Depois\:

```text
FlareSolverr stopped unexpectedly: exit status 1
managed service is not healthy; retrying in 2s
```

Isso significa que o FlareSolverr gerenciado pelo Tsunagu tentou iniciar o Chrome e falhou.

É uma pista relevante para investigar, especialmente em fontes que dependam de proteção contra robôs ou resolução de desafios. Mas ainda não posso afirmar que seja a causa do `This chapter has no pages`\: o log não associa essa falha a uma tentativa específica de carregar páginas.

## 3\. As variantes de idioma estão sendo resolvidas corretamente

Aqui há uma confirmação positiva.

O backend registrou\:

| Extensão | Variante | Source ID |
|--------|--------|--------|
| Manga Ball | PT-BR | `35546023386335815` |
| Manga Ball | EN | `1448906013733277368` |
| XCOMIC | PT-BR | `1660243857802336382` |
| XCOMIC | EN | `1951931397842101209` |
| XCOMIC | ALL | `7503768123990313103` |

E encontrei chamadas `resolve_media_variant` usando os Source IDs de PT-BR nas duas extensões.

Isso reforça o que você observou: não há motivo, nesses registros, para reabrirmos uma correção geral das variantes linguísticas.

## 4\. O erro ao adicionar pela Search

Não encontrei a mensagem `The source returned a different title. Nothing was added` no JSON.

Porém, há um registro interessante no backend\:

```text
sqlite_tx_perf subsystem=titles operation=ForSources
status=body_error
```

Ele aparece uma vez, às 08:06:23.524.

É uma pista de que alguma operação de associação de fontes falhou dentro da transação. Pode ter relação com a adição pela busca, mas não temos o motivo interno nem um identificador que permita confirmar essa relação.

**Não vou alterar essa validação ainda.** Precisamos registrar qual identidade foi selecionada, qual identidade foi devolvida pela extensão e exatamente por que a comparação rejeitou a obra.

## 5\. A demora para adicionar obras

Aqui temos uma confirmação quantitativa\:

**AddMediaToFolder**

# 67

Operações registradas sem falha

# 11,25 s

Maior duração registrada

# 778 ms

Duração média aproximada

# 0

Falhas contabilizadas

Fonte: métricas da sessão. fileciteturn591file0L72-L78

Isso confirma que algumas operações podem demorar bastante. Mas o dado não separa o tempo gasto pela extensão, pelo backend e pela interface, nem identifica qual source provocou o maior tempo.

A melhoria continua válida: a operação deve continuar em andamento sem deixar você preso na janela, com indicação de processamento e resultado quando terminar.

## 6\. O que eu faria agora

A conclusão mais importante é que estamos medindo a parte errada do fluxo de leitura.

Em uma próxima alteração técnica, precisamos registrar especificamente\:

1. Qual capítulo foi solicitado.
2. Qual MediaSource e Source ID foram utilizados.
3. Se a extensão realmente devolveu páginas.
4. Quantas URLs foram recebidas.
5. Se cada imagem falhou por HTTP, bloqueio, timeout ou decodificação.
6. Se o FlareSolverr estava saudável quando necessário.

Existe ainda um detalhe importante já identificado na análise anterior do código: o resolver pode terminar com uma lista vazia de páginas sem produzir um erro GraphQL. Portanto, uma requisição registrada como sucesso não garante que o leitor recebeu páginas reais.

Isso explica por que olhar apenas para os contadores de falhas não resolve nosso diagnóstico.

## Documentação atualizada

Registrei a análise completa nos dois repositórios, atualizando seis documentos e verificando que suas versões estão idênticas entre Moku e Tsunagu.

- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md?utm_source=chatgpt.com)
- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md?utm_source=chatgpt.com)

**Minha conclusão\:** o FlareSolverr é a pista técnica mais concreta encontrada para investigar o carregamento de capítulos, mas ainda não é a causa comprovada. O próximo passo deve ser rastrear uma tentativa real de leitura até a obtenção das imagens, sem mexer no funcionamento geral das extensões. Nenhum código funcional foi alterado nesta análise.

## Prompt:
30/12/2026, 08:25:51

Vou falar mais algumas coisas aqui que é pra você documentar pra no futuro a gente implementar ou sei lá. Quando você tava, por exemplo, na página em algum capítulo e tem a página, sei lá, e vai até a página 40, por exemplo. Vai estar na página 20 e você pula, passa pro próximo capítulo, ele continua na página 20 ou tenta pegar ali um número semelhante. Eu queria que sempre que você pulasse pra um próximo capítulo ou voltasse, que você fosse sempre pro 1, entendeu? Pro capítulo 1, quer dizer, pra página 1. Eu não vi se eu reparei algum problema de voltar, sabe? De continuar voltando como tava voltando antes. Eu acho que não tá mais acontecendo isso, não sei, né? Por enquanto não, né. Não, tá acontecendo sim. Acabei de perceber que aconteceu aqui perto do fim de um capítulo. Eu voltei um monte de vezes aqui. É, tá acontecendo sim, tá. Tá acontecendo sim. A gente tem que resolver isso. Eu pensei que não tava, mas tá sim. Ele não tava quando eu tava lendo normalmente, quando eu tava lendo ele no, quando eu cliquei pra abrir o capítulo que eu tava vendo e terminei o capítulo, né, passando o capítulo, tipo eu terminei de ler, né? Aí foi pro próximo. Quando ele passou pro próximo capítulo, eu queria que ele sempre tenha isso, né? Ele vai ter um capítulo normal, aí ele passa pro próximo automaticamente, né? Ele vai descendo sem parar, né? Ele vai descendo infinito. Aí quando ele foi pro próximo, começou a dar esse erro de novo, de começar a voltar. Começou a dar aqui, tá? Ó, tô fazendo aqui e tá voltando. Temos que ver isso aí pra consertar Eu logo pra você ver alguma coisa com isso. Ô Log, eu limpei o log, né? Eu tô na mesma sessão ainda que eu te mandei os logs anteriores. Mas eu limpei todos os logs pra poder pegar só essa parte aqui

{
  "schemaVersion": 3,
  "generatedAt": "2026-12-30T11:20:52.535Z",
  "totalRequests": 5,
  "failedRequests": 0,
  "operations": [
    {
      "operation": "UpdateReadingProgress",
      "count": 4,
      "failures": 0,
      "averageDurationMs": 7.224999999627471,
      "maxDurationMs": 8.800000000745058,
      "lastDurationMs": 8.800000000745058
    },
    {
      "operation": "DownloaderStatus",
      "count": 1,
      "failures": 0,
      "averageDurationMs": 4.200000002980232,
      "maxDurationMs": 4.200000002980232,
      "lastDurationMs": 4.200000002980232
    }
  ],
  "browseSourceOperations": [],
  "samples": [],
  "readerInteractions": []
}

[Attachment: Texto colado(20261230-112130).txt]

## Response:
30/12/2026, 08:25:55 · gpt-6-t-mini-mini

Vou registrar isso como requisito de leitura e separar os dois defeitos: a troca de capítulo deve começar sempre na página 1; já o retorno automático/repetido no fim do capítulo é um bug confirmado que precisa de correção. Também vou conferir o log limpo para deixar documentado o que ele consegue — e o que não consegue — provar.

A distinção importante para a implementação ficou clara: **zerar a página ao mudar de capítulo não pode apagar a retomada normal do próprio capítulo**\. A regra será começar na página 1 quando a navegação troca de capítulo; ao reabrir o mesmo capítulo para continuar de onde parou, o progresso salvo deve continuar sendo respeitado. O salto para trás no Long Strip será investigado separadamente, sem presumir ainda se a causa é âncora de rolagem, virtualização ou carregamento assíncrono.

Já deixei a especificação técnica preparada; a gravação no GitHub atingiu o limite de operações desta chamada antes de eu conseguir confirmar todos os arquivos. Estou verificando exatamente quais atualizações entraram em cada fork para não deixar Moku e Tsunagu com documentação divergente.

> **Documentando o bug observado**
>
> Vou analisar o arquivo completo, confirmar o que os logs realmente registram e atualizar a documentação do projeto com a limitação de telemetria e o problema de navegação identificado, sem inventar evidências.
>
> **Documentou o bug observado**
>
> 
>
> **Confirmando o diagnóstico**
>
> Estou verificando os registros completos para separar o que foi observado diretamente do que ainda não está instrumentado. Depois, vou registrar o bug de navegação e essa lacuna de telemetria na documentação existente.
>
> **Confirmado o diagnóstico**
>
> 
>
> **Buscou e inspecionou arquivos e logs relevantes especificados**
>
> 
>
> **Registrando o comportamento**
>
> Estou distinguindo duas regras: mudar de capítulo deve começar na página 1, enquanto reabrir o mesmo capítulo deve preservar o progresso. Também vou documentar a regressão do modo Long Strip e a telemetria insuficiente.
>
> **Registrou o comportamento observado**
>
> 
>
> **Atualizou documentação e diagnósticos do projeto entre repositórios**
>
> 
>
> **Consolidando a documentação**
>
> Vou registrar a regressão do Long Strip, a regra de iniciar capítulos diferentes na página 1, a preservação do progresso ao reabrir o mesmo capítulo e a falta de telemetria de navegação.
>
> **Atualizando documentação**
>
> Vou consolidar a regressão do Long Strip, a regra de iniciar capítulos diferentes na página 1, a preservação do progresso ao reabrir o mesmo capítulo e a telemetria insuficiente observada.
>
> **Consolidou e atualizou a documentação**
>
> 
>
> **Atualizou e consolidou documentação, diagnósticos, prontidão e planos do projeto Moku**
>
> 
>
> **Documentando a regressão**
>
> Atualizei a documentação nos dois repositórios, incluindo a regra de iniciar capítulos diferentes na página 1, preservar retomadas do mesmo capítulo e investigar o retorno no Long Strip. Também registrei a telemetria insuficiente e os critérios de reprodução; nenhum código foi alterado.
>
> **Documentou a regressão**
>
> 
>
> **Verificou, atualizou e documentou diagnósticos e navegação Moku/Tsunagu**
>
> 
>
> Pensou por 5m 12s

**Ajustes de leitura registrados como dois itens distintos\:**

1. **Troca de capítulo\:** ao avançar ou voltar para outro capítulo, a leitura deve começar sempre na **página 1**\. Não deve tentar conservar a página 20, por exemplo, nem procurar uma página equivalente no novo capítulo.
2. **Retorno inesperado no leitor\:** o comportamento de voltar repetidamente para páginas anteriores continua acontecendo. Você conseguiu reproduzi-lo ao chegar perto do fim do capítulo e também durante a passagem automática para o próximo. Vou tratá-lo como **bug confirmado e prioritário**, não como uma preferência visual.

O log limpo ajuda a delimitar o problema, mas não mostra a navegação em si: o resumo registra somente quatro atualizações de progresso e uma consulta de estado do downloader; `readerInteractions` está vazio. No backend aparecem métricas de campos da lista de capítulos, como `Chapter.pageCount` e `Chapter.readingProgress`, mas isso não registra a posição visual do leitor nem a transição entre capítulos. fileciteturn661file0L1979-L1985

**Documentação atualizada nos dois repositórios**, na branch `work/windows-desktop`\. As cópias foram verificadas e estão idênticas.

Criei uma especificação própria com os critérios de implementação, hipóteses a investigar, telemetria necessária e testes de regressão\:

- [github.com](https://github.com/mYagoSec/Moku/blob/work/windows-desktop/docs/READER_NAVIGATION_REGRESSION_2026-12-30.md?utm_source=chatgpt.com)
- [github.com](https://github.com/mYagoSec/Tsunagu/blob/work/windows-desktop/docs/READER_NAVIGATION_REGRESSION_2026-12-30.md?utm_source=chatgpt.com)

Também acrescentei o registro ao `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`, `PROJECT_READINESS_MATRIX.md` e ao diagnóstico da sessão.

**Sobre o log\:** ele não revelou a causa do retorno de páginas. As quatro atualizações de progresso foram rápidas e não falharam, mas a captura não registrou as interações visuais do leitor. O backend também não mostra a sequência de páginas renderizadas; seu trecho termina às 08:18:25. fileciteturn661file0L2191-L2194

Não alterei código funcional nem dados de leitura. A próxima implementação deve investigar primeiro a transição automática do Long Strip, sem comprometer a retomada normal de capítulos já iniciados.

## Prompt:
30/12/2026, 08:32:03

Tá, então pra resolver o problema das páginas, você acha que dá pra resolver só com base em lógica? Ou a gente melhora o log pra captar esses problemas

## Response:
30/12/2026, 08:32:11 · gpt-6-t-mini-mini

> **Avaliando o diagnóstico**
>
> Eu não tentaria corrigir apenas pela lógica sem observar o fluxo real. A exigência de iniciar capítulos na página 1 pode ser resolvida no código, mas o bug de retorno exige logs direcionados do leitor, incluindo mudanças de capítulo, página, âncora e restauração de estado.
>
> **Definindo a investigação**
>
> Eu separaria os casos: a regra “novo capítulo começa na página 1” pode ser corrigida com lógica e testes. Já o retorno para páginas anteriores exige logs do leitor, registrando transições, índices, âncoras, carregamentos automáticos e callbacks fora de ordem.
>
> **Avaliou o diagnóstico e definiu a investigação**
>
> 
>
> Pensou por 10s

Minha recomendação é **usar os dois: lógica para corrigir as regras conhecidas e uma instrumentação melhor para descobrir a causa dos defeitos que ainda não entendemos**\. Eu não tentaria resolver tudo apenas fazendo alterações por tentativa.

Existem três problemas diferentes\:

### 1\. Começar na página 1 ao trocar de capítulo

Esse é um requisito objetivo. Dá para resolver pela lógica do leitor, sem depender de descobrir uma causa misteriosa.

A implementação deve garantir que a troca de capítulo inicialize a posição em 1, mas sem apagar o progresso salvo quando o usuário reabrir o mesmo capítulo.

### 2\. Voltar para páginas anteriores no Long Strip

Aqui eu melhoraria a instrumentação antes de alterar o comportamento.

Precisamos registrar no frontend\:

- Qual capítulo e página estavam ativos antes e depois da transição.
- Se a mudança ocorreu manualmente ou automaticamente.
- Qual posição de rolagem e âncora foram preservadas ou restauradas.
- Quais páginas foram adicionadas ao carregar o próximo capítulo.
- Se alguma resposta antiga ou atualização atrasada tentou modificar a posição atual.
- Se páginas foram repetidas, removidas ou inseridas fora de ordem.

Isso permitiria identificar se o problema está na transição de capítulo, na rolagem, na virtualização ou em alguma operação assíncrona.

### 3\. Erro `This chapter has no pages`

Esse precisa de instrumentação no Tsunagu também. Precisamos acompanhar o caminho desde a solicitação das páginas até o resultado\:

`Capítulo selecionado → resolução da fonte → obtenção das URLs → requisições HTTP → carregamento e decodificação das imagens.`

Assim saberemos se a extensão devolveu uma lista vazia, se a resolução escolheu a fonte errada, se o cache interferiu ou se as imagens falharam ao carregar.

## Minha decisão para o projeto

Eu seguiria esta ordem\:

1. Revisar a lógica atual do leitor e identificar os pontos de transição.
2. Implementar a telemetria específica do leitor e da resolução de páginas, sem registrar informações privadas.
3. Reproduzir os problemas e analisar a sequência dos eventos.
4. Corrigir somente os pontos comprovadamente defeituosos.
5. Testar as correções e garantir que a retomada de leitura, a troca de capítulos e o carregamento contínuo continuem funcionando.

**Não precisamos transformar o aplicativo inteiro em um sistema de logs.** Precisamos que ele registre exatamente o que aconteceu quando uma página falha ou quando o leitor volta inesperadamente.

Acho essa abordagem muito mais segura para o Moku: em vez de corrigirmos um sintoma e arriscarmos quebrar algo que já funciona, teremos evidências para corrigir a causa real.

## Prompt:
30/12/2026, 08:33:30

Junta também com o problema do chapter has no pages, né? E o negócio quando você tenta também adicionar pela source, né? Beleza. Vamos fazer isso então. Continue

## Response:
30/12/2026, 08:33:38 · gpt-6-t-mini-mini

Vou tratar os três fluxos como uma única etapa de diagnóstico, mas com trilhas separadas para não misturar causas: (1) retorno de páginas/troca de capítulo no Long Strip, (2) `This chapter has no pages` e (3) rejeição ao adicionar pela Source. Primeiro vou conferir o estado real da branch e os pontos de entrada no frontend/backend; depois implemento a observabilidade correlacionada e os testes sem mexer nos fluxos que já funcionam.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)