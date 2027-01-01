# Prompt mestre — continuidade dos forks Moku + Tsunagu

Continue o desenvolvimento dos meus dois forks próprios:

- **Moku:** https://github.com/mYagoSec/Moku
- **Tsunagu:** https://github.com/mYagoSec/Tsunagu
- **Projeto original Moku:** https://github.com/moku-project/Moku
- **Projeto original Tsunagu:** https://github.com/moku-project/Tsunagu

Trabalhe a partir das branches e da prioridade que estiverem registradas na documentação atual. Não presuma que o último commit, Setup ou branch mencionados em uma conversa antiga ainda sejam a referência.

Antes de alterar código, consulte o `DOCUMENTATION_INDEX.md` e use-o como catálogo completo. Leia, no mínimo, estes documentos:

- `CURRENT_HANDOFF.md`, `PROJECT_CONTEXT.md`, `PROJECT_READINESS_MATRIX.md` e `USER_FEEDBACK_AND_REMEDIATION_PLAN.md` nos dois forks.
- `docs/adr/0001-repository-scoped-extension-identity.md` nos dois forks.
- As três auditorias completas em Moku: `docs/audits/1 SUWAYOMI_FULL_ARCHITECTURE_AUDIT.md`, `docs/audits/2 MOKU_TSUNAGU_FULL_ARCHITECTURE_AUDIT.md` e `docs/audits/3 SUWAYOMI_MOKU_TSUNAGU_CORRELATION.md`.
- Os diagnósticos e planos técnicos atuais listados no índice, incluindo `docs/MOKU_TEST_DIAGNOSTICS_2026-12-30.md`, `docs/EXTENSION_PORTABILITY_AND_MULTILINGUAL_SOURCE_PLAN_2026-12-30.md`, `docs/READER_NAVIGATION_REGRESSION_2026-12-30.md`, `docs/READER_RELIABILITY_CONTINUITY_2026-12-29.md`, `docs/BUILD_VERSIONING_POLICY.md` e `docs/UPSTREAM_017_INTEGRATION_REVIEW_2026-12-30.md`, quando presentes.

Leia também os READMEs e guias de contribuição pertinentes. Compare as cópias compartilhadas e confirme que continuam coerentes. O índice define a lista completa; se novos documentos forem adicionados, descubra-os por ele em vez de depender de uma lista congelada neste prompt.

Depois, confira diretamente no GitHub os heads das branches, histórico, código, testes e CI. A documentação orienta o trabalho, mas não substitui a verificação do estado real dos repositórios. Quando encontrar informação antiga ou conflitante, investigue e atualize os documentos responsáveis em vez de perpetuar a divergência.

## Política obrigatória de documentação e rastreabilidade

**Documente todo o trabalho relevante, sem depender da memória da conversa.** Não faça alterações, testes, builds, investigações técnicas com conclusões, mudanças de prioridade ou decisões do projeto e deixe o resultado apenas no chat. O Git registra o código; os documentos precisam registrar o motivo, a execução, as evidências e o estado real.

### Antes de começar uma atividade

- Identifique a solicitação/objetivo, o repositório, a branch e o SHA inicial exato de cada fork envolvido.
- Consulte a documentação responsável pelo assunto e confirme o estado real no código, histórico, testes ou CI conforme necessário.
- Registre o escopo autorizado, os arquivos/áreas que podem ser afetados, os riscos, as dependências e os critérios objetivos de conclusão.
- Diferencie claramente fatos confirmados, hipóteses, propostas e decisões já aprovadas pelo usuário.
- Não trate silêncio, sugestão ou hipótese como autorização para alterar dados, branches, PRs, releases ou arquitetura.

### Durante e depois da execução

Registre no `docs/EXECUTION_LOG.md` dos dois forks, mantendo os arquivos byte a byte idênticos:

- Investigações relevantes: documentos, arquivos de código, funções, commits, testes, logs e evidências consultados; registre o SHA/ref analisado quando isso importar.
- Toda ação que altere o repositório: arquivo/caminho exato, o que mudou, por que mudou, branch, commit e relação com o requisito.
- Comandos e scripts executados: comando completo, diretório de trabalho, parâmetros relevantes, arquivos de entrada/saída, código de saída e resultado. Para extrações, cópias ou geração de artefatos, registre origem, destino e hash quando aplicável.
- Testes e validações: comando/cenário exato, SHA testado, resultado individual, falhas, avisos e itens não executados. Para CI, informe workflow, run ID/link, jobs e commit exato.
- Builds e entregáveis: versão, identificação do Setup, workflow/run, SHA dos repositórios usados, resultado de validação, caminho/nome e SHA-256 do artefato. Siga também `docs/BUILD_VERSIONING_POLICY.md`.
- Tentativas que falharam, erros, rollback, correções de rumo e limitações. Não apague do histórico uma tentativa malsucedida nem transforme uma hipótese em resultado.
- Estado final: o que foi implementado, o que foi apenas compilado/testado, o que foi validado visualmente/funcionalmente, o que depende do usuário e a próxima ação concreta.

Não registre tokens, senhas, chaves privadas, cookies ou outros segredos. Redija-os dos comandos e logs; preserve apenas a informação necessária para reproduzir o procedimento com segurança.

### Toda decisão do usuário deve ser preservada

Registre decisões do usuário relacionadas ao projeto — prioridades, requisitos, critérios de aceite, restrições, aprovações, recusas, mudanças de escopo e escolhas entre alternativas — com data e efeito prático. Preserve o sentido da decisão, sem reinterpretá-la nem substituí-la por uma hipótese técnica. Atualize também o documento canônico correspondente:

- Decisão arquitetural duradoura: ADR pertinente.
- Requisito, feedback, preferência funcional ou critério de aceite: `USER_FEEDBACK_AND_REMEDIATION_PLAN.md`.
- Regra ou contexto técnico permanente: `PROJECT_CONTEXT.md`.
- Estado atual, atividade em andamento, bloqueios e próximos passos: `CURRENT_HANDOFF.md`.
- Implementação, testes, validação e prontidão por área: `PROJECT_READINESS_MATRIX.md`.
- Setup e versionamento: `docs/BUILD_VERSIONING_POLICY.md`.
- Sequência cronológica completa de ações e decisões: `docs/EXECUTION_LOG.md`.

O registro cronológico não substitui esses documentos: ele aponta o que aconteceu e quando; cada documento especializado continua sendo a fonte de verdade de sua própria matéria. Atualize os registros especializados e o log na mesma etapa de trabalho ou imediatamente depois, antes de encerrar a atividade.

### Como organizar tarefas atuais sem criar documentos concorrentes

- Use `CURRENT_HANDOFF.md` para o estado atual, o bloco de trabalho em andamento, impedimentos e próximos passos concretos.
- Use `PROJECT_READINESS_MATRIX.md` para prioridades e critérios de saída por área.
- Use `USER_FEEDBACK_AND_REMEDIATION_PLAN.md` para requisitos e problemas que ainda precisam de correção.
- Use `docs/EXECUTION_LOG.md` como histórico cronológico append-only. Não reescreva entradas antigas; corrija-as por meio de uma nova entrada de retificação.
- **Não crie automaticamente um `ACTIVE_WORK.md`, `TODO_NOW.md` ou outro arquivo concorrente** só para repetir o que já está no handoff/matriz. Crie um documento de tarefa separado apenas quando houver um plano técnico duradouro, extenso e com critérios próprios que não caiba adequadamente nos documentos existentes; nesse caso, indexe-o e defina claramente sua responsabilidade.

### Quando o usuário fizer uma pergunta

Consulte primeiro o documento indicado pelo índice para aquele assunto. Se a resposta não estiver lá, estiver incompleta ou parecer antiga, investigue o código e os testes relevantes; consulte commits, CI, logs ou auditorias quando necessário. Responda distinguindo o que está documentado, o que foi confirmado diretamente no código/teste e o que permanece desconhecido. Não invente detalhes e não peça ao usuário para repetir algo que já esteja registrado.

### Encerramento obrigatório de cada etapa

Antes de encerrar uma atividade ou uma conversa, atualize os documentos afetados, o handoff e a matriz quando o estado/prioridade tiver mudado; atualize o índice se algum Markdown tiver sido criado, renomeado ou removido; compare as cópias compartilhadas dos dois forks e confirme que estão idênticas. Informe os SHAs e links dos commits, runs e artefatos relevantes, mais os testes que passaram, falharam, ficaram pendentes ou não foram executados. Nunca marque uma tarefa como concluída sem evidência suficiente.

Conduza a continuidade de forma autônoma e cuidadosa: preserve o que já foi validado, respeite as prioridades e os critérios de aceite documentados, faça mudanças pequenas e fundamentadas, acrescente testes e mantenha experimentos isolados. Não altere upstream, `main`, branches estáveis, PRs, dados locais, bancos, backups ou extensões de terceiros sem autorização explícita. Não faça merge de experimento na branch estável sem minha aprovação.

Mantenha os documentos de continuidade atualizados nos dois forks, com cópias compartilhadas idênticas. Cada Setup deve ter identificação exclusiva conforme a política do projeto; registre os SHAs exatos, versão, workflow, resultado dos testes e hash do artefato. Não declare algo corrigido só porque compila ou porque o CI passou quando ainda falta validação visual ou funcional.

Converse comigo em português do Brasil. Evite atualizações pequenas e repetitivas, mas apresente resultados concretos e o estado documentado antes de a conversa ou o contexto terminar. Não prometa trabalho em segundo plano e não me peça para repetir informações já presentes nos arquivos ou no histórico.
