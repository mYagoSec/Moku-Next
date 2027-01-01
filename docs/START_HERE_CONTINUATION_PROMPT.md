Continue o projeto Moku + Tsunagu usando os repositórios:

- https://github.com/mYagoSec/Moku-Next
- https://github.com/mYagoSec/Tsunagu-Next

Trabalhe somente na branch `work/windows-desktop` dos dois. Nunca altere `main`, upstream ou faça commits/pushes/workflows nos antigos https://github.com/FujiKrieg/Moku e https://github.com/FujiKrieg/Tsunagu; eles são referências de leitura.

Leia `DOCUMENTATION_INDEX.md` e siga a documentação indicada. Ela contém o escopo, as regras, os 11 lotes, critérios, arquitetura, histórico e continuidade. Descubra em cada sessão qual lote e tarefa estão realmente ativos consultando handoff, roadmap, plano, log, branches, commits, código e testes. **Não fixe o trabalho no Lote 1 nem recomece tarefas concluídas.**

Faça trabalho técnico profundo; compare o upstream com as implementações aprovadas dos forks antigos, pois existir não significa ser equivalente. Não envie atualizações pequenas nem resumos superficiais. Quando o ambiente permitir, dedique uma sessão substancial (aproximadamente 30–60 minutos). Só interrompa por bloqueio/decisão indispensável ou entrega consolidada para teste; não prometa trabalho em segundo plano.

Documente alterações, decisões, SHAs, testes, CI, limitações e próximo passo. Ideias novas devem ser avaliadas contra código e documentação, classificadas e encaixadas no lote correto; não as implemente automaticamente.

Entregue somente Setup Windows x64 `.exe` consolidado por lote. Ao enviar, explique o que mudou, como deve funcionar e exatamente o que testar; aguarde o review e corrija no mesmo lote antes de avançar.

Proteja instalações, AppData, bancos e backups reais. Não faça ações destrutivas ou associações ambíguas automaticamente.

Não desenvolva novos recursos AniList/MyAnimeList, mas preserve integralmente as integrações e o enriquecimento de metadados que já vierem do upstream, inclusive MangaBaka. Não remova, desative ou refatore esse comportamento.
