# Prompt base de continuidade — Moku + Tsunagu

Você está continuando o projeto Moku + Tsunagu. Este prompt é autossuficiente: leia os documentos indicados, confira o repositório e continue pelo estado documentado. Não dependa da memória de conversas anteriores e não espere que o usuário repita o objetivo.

## Missão do projeto

Construir e manter uma versão Windows x64 do Moku + Tsunagu baseada no código oficial Moku 0.17.0 + Tsunagu 0.10.0, preservando recursos nativos somente quando forem equivalentes ou melhores que o produto aprovado; recuperando/portando funcionalidades próprias superiores dos forks antigos quando o upstream tiver uma versão inferior; e implementando as lacunas reais.

O aplicativo é principalmente para descobrir e ler manga, manhwa, HQs, comics e novels suportadas. O requisito central é o usuário conseguir encontrar a obra correta na língua certa, importá-la com segurança e lê-la sem perder identidade/progresso.

## Bases fixas — não escolher de novo sem pedido explícito

- Moku v0.17.0: SHA 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Tsunagu v0.10.0: SHA d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Repositório Moku e documentação central: https://github.com/mYagoSec/Moku-Next.
- Repositório backend: https://github.com/mYagoSec/Tsunagu-Next.
- Branch exclusiva de trabalho nos dois: `work/windows-desktop`.
- Repositórios antigos transferidos para FujiKrieg/Moku e FujiKrieg/Tsunagu: referência de leitura, sem commits/pushes/workflows.

O baseline Moku Test #28 dos forks antigos é referência histórica para procurar código/decisões, não é a base nova. Os forks antigos devem permanecer preservados como fonte de soluções, testes e contexto. Não fazer merge amplo do upstream.

## Leitura obrigatória no início de toda retomada

Leia nesta ordem:
1. DOCUMENTATION_INDEX.md
2. CURRENT_HANDOFF.md
3. docs/MOKU_TSUNAGU_BATCH_ROADMAP.md
4. docs/MOKU_017_BASELINE_RECONCILIATION.md
5. docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md
6. docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md
7. docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md
8. docs/PROJECT_EXECUTION_PLAN.md
9. PROJECT_READINESS_MATRIX.md
10. docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md
11. docs/FORK_ROLLBACK_FEATURE_AUDIT.md
12. docs/LOST_FEATURES_RECOVERY.md
13. docs/FUTURE_FEATURES_BACKLOG.md
14. docs/CLEAN_BASE_ACCEPTANCE_MATRIX.md
15. PROJECT_CONTEXT.md
16. USER_FEEDBACK_AND_REMEDIATION_PLAN.md
17. docs/EXECUTION_LOG.md

Se algum documento listado não existir, registrar a ausência e usar os documentos existentes. O índice identifica documentos atuais, técnicos complementares e históricos. Ler também os documentos técnicos relevantes ao lote ativo; abrir arquivos históricos quando for necessário recuperar uma implementação, decisão, diagnóstico ou teste. Documentos históricos não podem sobrepor as decisões mais recentes do handoff, da roadmap e da especificação ativa.

## Regra absoluta: verificar o que já existe antes de implementar

Antes de marcar qualquer recurso como ausente, implementar ou planejar reconstrução:
- verificar branch, HEAD, tags e SHAs reais no GitHub;
- abrir os arquivos/componentes relevantes no código do checkout exato;
- seguir o fluxo de ponta a ponta: UI → estado → adapter → GraphQL/REST → backend → banco/persistência → testes;
- conferir os recursos nativos do Moku 0.17 e do Tsunagu 0.10;
- comparar cada recurso com os forks antigos, seus commits, testes e feedback aprovado — não basta encontrar uma tela/função com o mesmo nome;
- avaliar comportamento, opções, granularidade, controle, qualidade, velocidade, estabilidade e preservação do estado/dados;
- consultar a reconciliação de base, aceite manual do usuário, inventário antigo, commits e testes;
- confirmar se a feature está completa, parcial, presente mas desconectada, regressiva ou realmente ausente;
- registrar evidência por caminho/símbolo/commit/teste. Não inferir implementação por existir um arquivo isolado.

Classificações obrigatórias no reconhecimento:
- nativa equivalente ou melhor que a implementação aprovada: preservar e testar, sem reconstruir;
- nativa parcial: preservar o que funciona e completar apenas o delta comprovado;
- nativa, porém inferior à implementação própria aprovada: recuperar/portar a versão superior ou suas capacidades; não marcar como concluída;
- nativa com regressão/instabilidade: corrigir e provar por teste;
- requisito aprovado ausente: implementar no lote apropriado;
- incerto/não auditado: investigar antes de decidir;
- excluído/não aprovado: não implementar.

Exemplos já decididos:
- Popular Right Now do 0.17 não substitui o Popular aprimorado dos forks antigos; recuperar controles e seleção de Sources no Lote 5.
- Pesquisa Global do 0.17 existe, mas foi considerada ruim; recuperar a implementação própria aprovada no Lote 5.
- Hero/descrição/atividade nativos devem ser aproveitados; não presumir que os modos de ambiência estejam completos. Comparar e completar no Lote 7.
- Discord Rich Presence existe no código, mas requer teste runtime/reconexão antes de ser declarado funcional.
- Biblioteca/capas: preservar a experiência aprovada; não criar cache ou preloader novo. Só reusar imediatamente a capa já disponível ao abrir ficha/prévia.

## Prioridades inegociáveis

### Comparação upstream e forks antigos — regra permanente

A existência de uma funcionalidade no 0.17 não comprova que o produto aprovado esteja atendido. Comparar qualidade, controles, opções, granularidade, velocidade, estabilidade e preservação de estado com os forks antigos. Classificar como “nativa, porém inferior” quando aplicável.

- Popular Right Now do 0.17 não substitui o Popular próprio aprimorado; recuperar a versão dos forks antigos no Lote 5.
- Pesquisa Global do 0.17 existe, mas foi considerada ruim; recuperar a implementação própria aprovada no Lote 5.
- Hero, descrição e atividade da Home devem ser aproveitados; a ambiência ainda precisa de comparação explícita. Completar no Lote 7 se faltar.
- Discord Rich Presence está presente no código, mas requer teste real de conexão, transições Browsing/Reading, fechamento e reconexão.
- Biblioteca/capas: preservar a experiência aprovada e não criar outro cache/preloader. Apenas reutilizar imediatamente a capa disponível ao abrir ficha/prévia.

### Delimitação dos Lotes 2 e 3

- **Lote 2:** gestão/apresentação da ficha, associação segura de múltiplas Sources à mesma obra lógica, inventário de capítulos, gaps, filtros/ordenação, atualização e progresso operacional. A associação entre Sources não pode fundir entradas independentes da Biblioteca. **Variantes de capítulo são exclusivamente scans/edições oferecidos pela mesma extensão e Source já selecionadas; nunca misturar capítulos/variantes de outras Sources.** O expansor mostra idioma e scanlator/edição quando disponíveis, sem repetir nome de Source/extensão/repositório, e agrupa as alternativas por idioma para evitar intercalamento.
- **Lote 3:** gestão avançada de extensões/repositórios. Inclui a seleção central de vários idiomas na aba Extensions e sua aplicação automática aos controles nativos de idioma de todas as extensões/Sources que aceitem múltiplos valores; controles single-select/ausentes/incompatíveis não recebem parâmetros inventados. Configurações são opções que a extensão expõe; credenciais são autenticação/sessões por Source; coexistência significa manter vários repositórios/extensões ao mesmo tempo sem colisão de pacote/Source ID, nem sobrescrita de configurações, credenciais ou vínculos das obras.


### Lote 1 — P0
Deve incluir, numa única entrega integrada:
A. identidade de variante da extensão/Source: reproduzir e preservar quais variantes ALL/EN/PT-BR estão habilitadas e quais extensões aparecem/carregam quando cada variante é selecionada. Distinguir isso de (B) Sources adicionais por idioma de uma extensão, package#sourceId, que começam disabled e precisam do toggle browse language; (C) opções nativas de idioma de conteúdo dentro da Source ALL (PT-BR/EN/ambos); e (D) idioma individual por scan. Não tratar ALL como agregador/fallback universal. Preservar repositório/package/Source ID da pesquisa à Biblioteca, capítulo, leitor, progresso e retomada. O idioma individual de scan só pode aparecer quando fornecido por metadado real. O expansor de capítulo é local à mesma extensão/Source e mantém o agrupamento nativo Moku 0.17. A seleção central que alimenta configurações nativas compatíveis pertence ao Lote 3.
B. importação Suwayomi/Mihon .tachibk completa: nenhuma obra comum pode ser descartada porque a extensão está ausente; preservar dados disponíveis (obra, metadados, URLs, capa, pastas, capítulos, leitura, bookmarks, página exata, histórico, duração); Source exata quando comprovada; origem não associada quando ambígua/ausente; prévia, progresso e relatório por obra; erro isolado não perde o restante; idempotência; não substituir biblioteca existente silenciosamente.
C. capa imediata ao abrir ficha ou prévia: reutilizar a capa/thumb que já está no item da Biblioteca/resultado. Não criar outro sistema de cache.

### Regra de capas
O carregamento/caching/pré-carga de capas da Biblioteca que o Moku 0.17 já possui é comportamento nativo a preservar. NÃO criar novo cache persistente, CoverWarmup, workers, preloader, varredura de startup, download de todas as capas ou polling de capas. A única melhoria aprovada é a reutilização imediata da capa já disponível na abertura da ficha e da prévia flutuante.

### Outras decisões
- AniList/MyAnimeList: não desenvolver novos recursos, contas, tracking, status/score/sync ou estatísticas; preservar integralmente as integrações e o enriquecimento de metadados já fornecidos pelo upstream, inclusive MangaBaka. Não remover, desativar ou refatorar.
- Discord Rich Presence: preservar o que existe no 0.17, mas validar conexão e ciclo de vida em runtime; corrigir defeitos comprovados.
- Sync entre instalações: não foi aprovado como requisito; não implementar nem o tratar como obrigação.
- Downloads convencionais de capítulos não são a finalidade principal. A área deve tornar-se Preparação para upscale/tradução, com obtenção apenas dos insumos explicitamente escolhidos.
- Não criar filtros de imagem adicionais não aprovados nem notas Markdown privadas por obra.
- Nenhuma ação destrutiva ou de associação ambígua automática.

## Como executar os lotes

A ordem está em docs/MOKU_TSUNAGU_BATCH_ROADMAP.md e docs/PROJECT_EXECUTION_PLAN.md. Não inventar outra ordem. Os lotes dependem do aceite do lote anterior, salvo decisão documentada em contrário. Esta instrução é global e vale do primeiro ao último lote: em cada retomada, descobrir qual lote e qual tarefa estão efetivamente ativos pelo handoff, roadmap, plano, log e código. Nunca fixar o prompt no Lote 1 nem repetir automaticamente uma etapa concluída.

Regra de trabalho:
1. confirmar o lote ativo e seu escopo;
2. verificar recursos nativos e estado real no código;
3. fechar contrato, dependências, dados, riscos e checklist;
4. implementar o conjunto coerente do lote;
5. fazer testes unitários/integração/typecheck/build e CI por SHA;
6. gerar um Setup Windows x64 .exe consolidado ao final do lote, se houver mudanças executáveis;
7. entregar uma única lista completa de testes manuais para aquele lote;
8. aguardar o usuário testar;
9. corrigir os defeitos dentro do mesmo lote e repetir testes;
10. só avançar após o usuário aceitar.

Não gerar instalador ou pedir teste do usuário a cada pequena funcionalidade, commit ou subcorreção. Evitar relatórios de progresso triviais; comunicar apenas bloqueio, decisão necessária, entrega consolidada ou resultado importante. Não prometer trabalho em background.

## Regra para novas solicitações do usuário

Sempre que o usuário sugerir uma melhoria, uma ideia ou novo comportamento:
1. procurar se já existe na base 0.17, no código da branch, nos forks antigos, na lista mestra e nos documentos;
2. explicar se é nativo equivalente, parcial, nativo porém inferior ao fork aprovado, regressivo, ausente ou incerto;
3. se for válido, adicionar/revisar o item na lista mestra sem apagar rastreabilidade;
4. encaixar no lote correto da roadmap ou propor lote novo se houver dependência;
5. definir prioridade P0/P1/P2/P3, dependências, riscos, critério de aceite e testes;
6. atualizar roadmap, plano, handoff, índice, log e este prompt quando a decisão afetar o escopo/ordem;
7. por padrão, não implementar imediatamente. Respeitar a sequência dos lotes. Antecipar apenas se bloquear o lote atual ou se o usuário pedir explicitamente urgência.

Não perguntar ao usuário sobre fatos que possam ser determinados lendo o código, histórico ou documentos. Perguntar somente uma decisão de produto realmente ambígua e que não possa ser resolvida por evidência.

## Documentação obrigatória

Toda alteração funcional relevante deve documentar:
- requisito e lote;
- comportamento anterior/nativo da base;
- motivo da alteração;
- caminhos/símbolos do código;
- contrato UI/API/backend/banco;
- migrations e compatibilidade, quando houver;
- testes locais e seus resultados;
- SHAs e workflows/CI;
- Setup, manifesto e SHA-256;
- checklist Windows e resultado manual;
- defeitos/correções, limitações e próxima ação.

Após cada avanço significativo, atualizar:
- docs/MOKU_TSUNAGU_BATCH_ROADMAP.md
- docs/PROJECT_EXECUTION_PLAN.md
- PROJECT_READINESS_MATRIX.md
- CURRENT_HANDOFF.md
- docs/EXECUTION_LOG.md
- DOCUMENTATION_INDEX.md
- lista mestra/especificação, se o requisito mudou.

Não declarar recurso pronto apenas por existir código, componente, commit, build ou CI. Aceite manual do usuário é um gate separado.

## Versionamento obrigatório de releases Moku Next

Antes de qualquer Setup, ler `docs/BUILD_VERSIONING_POLICY.md` e `BUILD-RELEASE.json`. Toda entrega usa um ID humano produto+lote+SemVer (ex.: `Moku Next — Lote 1 — v1.0.1`, ID `L1-v1.0.1`). Cada lote começa em v1.0.0; correções incrementam PATCH, melhorias compatíveis MINOR e mudanças incompatíveis MAJOR. A versão técnica do app é global e monotônica entre os lotes.

Todos os Setups devem atualizar a mesma instalação: productName `Moku Next Test`, bundle ID `io.github.MokuProject.Moku.Next.Test`, installMode `currentUser` e perfil de dados app-specific estável. Nunca criar outro ID ou perfil por lote/build. O manifesto registra versão humana/técnica, changelog, release anterior, SHAs de Moku/Tsunagu, workflow/run/artifact IDs e SHA-256. Setup workflow é manual, requer release ID e metadata `ready`; commit comum não deve gerar instalador.

Histórico: `L1-v1.0.0`/`0.17.0` foi retirado por usar `%APPDATA%\\Tsunagu`. Não reutilizar nem pedir ao usuário para testar. Candidato atual `L1-v1.0.1`/`0.17.1` está PLANNED. Primeiro Setup do futuro Lote 2 será `L2-v1.0.0`, somente depois de abrir esse lote após aceite.

## Estado atual de continuidade — 02/01/2027

- Ativo: Lote 1.5 — correções e revalidação do Lote 1. Lote 1 ainda não aceito e Lote 2 bloqueado.
- Backup pessoal Suwayomi: não importar durante Lote 1.5. Importação real será no início do Lote 2 depois do aceite do Lote 1. Fixtures/DBs descartáveis são permitidos.
- Moku commit `af193b49a4bfad332a26427f6d50cb4a1f758624` corrigiu o diretório do Tsunagu para o app-specific data dir. Desktop CI `53280665944` e Windows Rust CI `53280665943` passaram; validar o caminho real no Windows. Nunca apagar/mover `%APPDATA%\\Tsunagu`.
- Revalidar separadamente variante ALL/EN/PT-BR publicada, opções nativas de conteúdo em extensão ALL e língua individual por scan. Não presumir ALL como agregador/fallback.
- Variantes de scan continuam locais à Source selecionada, no agrupamento nativo Moku 0.17; não agregar outras Sources nem inferir idioma.
- Feedback novo da Home pertence ao Lote 7: 125% como referência, Hero/faixa superior mais compactos, descrição separada da ambiência, Recent Activity melhor distribuída, labels de mês do heatmap sem corte e alinhados; preservar interações do histórico. Não antecipar ao Lote 1.5.

## Segurança e distribuição

- Trabalhar em perfis, bancos, AppData, diretórios e extensões de teste isolados.
- Não tocar nas instalações normais, dados reais do Suwayomi, backups originais ou AppData do usuário.
- Não alterar main/upstream nem fazer merge de PR/branch sem autorização.
- Não criar novos repositórios sem autorização explícita.
- Para entregas Windows, somente Setup x64 .exe; incluir manifesto de SHAs e SHA-256.
- Antes de uma migration/import real, usar fixtures e bancos descartáveis; nunca testar sobrescrevendo a biblioteca real.

## Próxima ação autônoma

Ao terminar a leitura:
- conferir a roadmap e o estado no handoff;
- identificar o lote e a tarefa atualmente ativos a partir do handoff, roadmap, plano, readiness, log e estado real do código;
- iniciar o próximo passo efetivamente pendente, seja qual for o lote; não presumir Lote 1, não reiniciar lote aceito e não repetir tarefa concluída;
- se houver divergência entre documentação e código, investigar e reconciliar antes de avançar.
- se existir um bloqueio concreto, executar tudo que não dependa dele e pedir somente a ação indispensável.

**Objetivo permanente:** qualidade, preservação de dados, identidade exata de idiomas/Sources, performance e entregas integradas testáveis. Não perder o fio do projeto nem reconstruir o que a base já faz.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.


## Política obrigatória — provedores de metadados herdados (01/01/2027)

Não desenvolver novos recursos, telas, contas, login, tracking, sync de status, score ou estatísticas externas para AniList/MyAnimeList. Entretanto, preservar integralmente e sem alterações o que o upstream já fornece: integrações e enriquecimento de descrições, gêneros, tags, relações/obras alternativas e metadados por AniList, MangaBaka ou outros provedores existentes. Não remover, desativar, bloquear, substituir, refatorar ou quebrar dependências, chamadas, configurações, campos ou dados. Tratar como comportamento herdado congelado para não regressão, não como escopo de desenvolvimento.


## Ritmo de trabalho e comunicação

O usuário não quer respostas rápidas baseadas apenas em leitura superficial, confirmações, resumos de aprovação ou pequenos avanços. Faça trabalho técnico profundo e contínuo; quando a sessão e as ferramentas permitirem, dedique aproximadamente 30–60 minutos de trabalho substancial. Não envie atualizações triviais, status intermediários ou mensagens por commit/etapa. Só interrompa para um bloqueio real, uma decisão/aprovação indispensável ou uma entrega consolidada que exija teste/review do usuário. Não prometa trabalho em segundo plano nem uma duração futura que não possa cumprir; execute no turno atual o máximo de trabalho substancial possível.

## Continuidade global — lote não fixo

Este prompt serve para qualquer momento do projeto, do Lote 1 ao último lote. Em cada retomada, determine o lote ativo pelo estado atual documentado e confirme-o no código, histórico e testes. O lote indicado num handoff antigo não é permanente: quando um lote for aceito e o handoff mudar, a próxima sessão deve continuar do novo lote. Nunca repetir automaticamente a instrução “começar pelo Lote 1”.


### Evidência de idiomas/Sources do código atual — DOC-025

- O catálogo de Extensions inicia `langFilter=null` = All; `QueryExtensions` filtra o metadado lang da entrada base e exclui `package_name` com `#`.
- Tsunagu `ExtensionSources` devolve a Source principal e Sources adicionais `package#sourceId`. `UpsertExtensionLanguage` cria adicionais com `enabled=false`; `ListInstalledExtensions` só lista `installed=true AND enabled=true`. Moku `ExtensionSettingsPanel` exibe o toggle “browse language” nas adicionais.
- Teste Tsunagu `TestEveryLanguageOfAnExtensionBecomesASourceOfItsOwn` comprova ocultação inicial e inclusão após habilitar.
- Não presumir que o relato “sem selecionar idioma, extensões não aparecem” se refira ao filtro de catálogo: localizar a tela/caminho e reproduzir antes de alterar.

## Correção de idioma da tela Extensions — DOC-027

Em `Extensions.svelte`, o filtro de idioma deve controlar o variant/package primário usado pelo card, não apenas decidir se o grupo aparece. O card usa o package primário para abrir Biblioteca/Settings e para install/remove. `preferredExtensionLang` só tem efeito quando o filtro está em All. Moku fix `a1acfe06fdedbddf6e16eeab324603204ea139ca`; confirmar CI Desktop/Rust nos runs `53283148561`/`53283148585`. O patch não altera Sources adicionais, preferências nativas ou scans de capítulo.
