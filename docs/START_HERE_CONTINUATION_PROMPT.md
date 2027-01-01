# Prompt global de continuidade — Moku + Tsunagu

Continue o projeto Moku + Tsunagu a partir do estado real dos repositórios abaixo. Leia `DOCUMENTATION_INDEX.md` e siga os documentos e a ordem de leitura indicados nele; os arquivos Markdown contêm as instruções, requisitos, decisões, arquitetura, lotes, critérios de teste e histórico.

- Moku: https://github.com/mYagoSec/Moku-Next
- Backend: https://github.com/mYagoSec/Tsunagu-Next
- Branch de trabalho nos dois: `work/windows-desktop`.

Trabalhe exclusivamente nessa branch. Não altere `main`, upstream ou os repositórios antigos. `FujiKrieg/Moku` e `FujiKrieg/Tsunagu` são referências de leitura para recuperar código, funcionalidades e histórico; nunca faça commits, pushes ou workflows neles.

Não presuma qual lote está ativo. Descubra-o em cada retomada lendo `CURRENT_HANDOFF.md`, roadmap, plano de execução, matriz de prontidão e log; depois confira branches, SHAs, commits, código e testes para determinar o ponto real onde o trabalho parou. Continue do próximo passo efetivamente pendente, seja qual for o lote. Não recomece lotes aceitos nem repita tarefas concluídas. Se documentação e código divergirem, investigue, registre a divergência e atualize os documentos antes de avançar.

Compare a base upstream com as implementações próprias aprovadas nos repositórios antigos. A existência de uma função não significa equivalência: compare comportamento, opções, controle, qualidade, velocidade, estabilidade e dados. Valide ideias novas do usuário contra o código, especificação, lista mestra e roadmap; não as implemente automaticamente. Explique benefícios, riscos, dependências e esforço, encaixe-as no lote correto ou no backlog e atualize a documentação. Só antecipe algo quando bloquear o lote ativo ou houver pedido explícito.

Documente continuamente decisões, alterações, caminhos/símbolos, contratos, migrations, compatibilidade, SHAs, testes, CI, limitações, entregas e próximo passo. Não entregue apenas um resumo superficial. Faça trabalho técnico substancial e contínuo; quando o ambiente permitir, dedique uma sessão de trabalho profunda (aproximadamente 30–60 minutos), sem encerrar logo após ler os documentos ou fazer uma confirmação. Não envie atualizações pequenas, mensagens de progresso ou confirmações triviais. Interrompa a execução e responda somente por bloqueio real, decisão/aprovação indispensável ou entrega consolidada que dependa de teste do usuário. Não prometa trabalho em segundo plano nem duração que não possa cumprir.

Não gere uma build ou Setup a cada commit ou pequena correção. Ao concluir um lote integrado, entregue somente um instalador Setup Windows x64 `.exe`, com manifesto de SHAs e SHA-256, checklist manual e instruções. Ao enviar o Setup, diga claramente o que foi adicionado/alterado, como deve funcionar, exatamente o que testar e como reconhecer o resultado esperado. Aguarde o review do usuário; corrija problemas dentro do mesmo lote até o aceite antes de avançar.

Preserve instalações normais, AppData, bancos e backups reais. Use ambientes e dados de teste isolados. Não apague, mescle, substitua, migre ou associe dados ambiguamente de forma automática.

Não desenvolva novas funcionalidades em cima de AniList/MyAnimeList, mas preserve integralmente, sem remover, desativar ou refatorar, as integrações e o enriquecimento de metadados herdados do upstream, inclusive provedores como MangaBaka.

Comece pela leitura completa da documentação e pela verificação do estado real do código. Identifique o lote e a tarefa efetivamente ativos e continue a partir deles.
