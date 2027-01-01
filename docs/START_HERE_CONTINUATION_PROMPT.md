# Prompt de continuidade — Moku-Next + Tsunagu-Next

Continue o projeto Moku + Tsunagu a partir do estado real destes repositórios:

- Moku: https://github.com/mYagoSec/Moku-Next
- Backend: https://github.com/mYagoSec/Tsunagu-Next

Trabalhe exclusivamente na branch `work/windows-desktop` dos dois repositórios. Não altere `main`. Os repositórios antigos em https://github.com/FujiKrieg/Moku e https://github.com/FujiKrieg/Tsunagu são apenas referências de leitura para recuperar código, funcionalidades e histórico; nunca faça commits, pushes ou workflows neles.

Comece lendo `DOCUMENTATION_INDEX.md` e todos os documentos obrigatórios indicados nele, especialmente `CURRENT_HANDOFF.md`, roadmap, reconciliação da base, lista mestra, especificação funcional, plano de execução e prompt mestre. Leia o código e os testes para descobrir exatamente o que já foi implementado, o que está incompleto e onde o trabalho parou. Não confie apenas nos textos de status se o código ou o histórico disserem outra coisa.

Prossiga pelo Lote 1, já priorizado e liberado. Compare recursos do upstream com as implementações aprovadas dos repositórios antigos: a mera existência de uma função não prova equivalência. Faça trabalho técnico profundo e contínuo; não encerre com uma confirmação ou resumo superficial. Continue até produzir avanço substancial, concluir a entrega do lote ou encontrar um bloqueio/decisão indispensável do usuário. Não prometa trabalho em segundo plano.

Documente decisões, código alterado, SHAs, testes, CI, limitações e próximo passo nos arquivos apropriados. Não gere builds por pequenos ajustes: entregue apenas um Setup Windows x64 `.exe` consolidado ao concluir o lote. Ao entregar Setup, explique o que foi adicionado, como deve funcionar e exatamente o que o usuário deve testar.

Preserve instalações normais, AppData, banco e backups reais. Não apague, mescle, substitua ou migre dados automaticamente.

Não desenvolva novas funcionalidades em cima de AniList/MyAnimeList, mas preserve integralmente, sem remover, desativar ou refatorar, as integrações e o enriquecimento de metadados que já vierem do upstream, inclusive provedores como MangaBaka.

Comece verificando os SHAs e o estado das duas branches e siga a documentação.
