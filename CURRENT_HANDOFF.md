# Moku + Tsunagu — handoff atual

**Atualizado:** 01/01/2027  
**Estado:** Lote 1 em implementação e validação técnica nas duas branches ativas; Setup consolidado e aceite do usuário ainda pendentes.

## Base fixa

- Moku upstream 0.17.0: 6f758488e7a35f3d4c73833fbff3936e0e3f180b.
- Tsunagu upstream 0.10.0: d96c6b3d7870b5c2ce3eb73903a866d5794f537c.
- Branch ativa: `work/windows-desktop` nos dois novos repositórios.
- O Lote 1 já recebeu alterações funcionais nas branches de trabalho. O Setup integrado ainda está em CI; não há artefato validado/entregue nem aceite manual. A correção de reuso imediato da capa foi commitada e aguarda CI.

Os repositórios antigos foram transferidos para FujiKrieg/Moku e FujiKrieg/Tsunagu. São referências de leitura apenas; nunca fazer push/commit/workflow neles. Suas implementações continuam sendo referência obrigatória e podem ser superiores ao upstream.

## Decisões recentes do usuário

1. PT-BR, EN e demais variantes são idiomas de primeira classe. A clarificação mais recente elimina preferência global/fallback: ALL mostra todas as variantes retornadas; PT-BR/EN filtram apenas o código de idioma normalizado.
2. Primeira prioridade: importação Suwayomi completa, sem descartar obras porque a Source não está instalada e preservando metadados, pastas, capítulos, lido/não lido, bookmarks, página e histórico disponíveis.
3. Esses dois fundamentos compõem juntos o Lote 1.
4. Sobre capas: não criar cache persistente, CoverWarmup, workers ou pré-carga adicional. A única melhoria desejada é reutilizar imediatamente a capa já disponível ao abrir página da obra ou prévia flutuante.
5. Não entregar uma build/teste por pequena funcionalidade. Cada lote será uma entrega consolidada com checklist abrangente; corrigir defeitos do mesmo lote antes de avançar.
6. Não desenvolver novas funções AniList/MAL; preservar integralmente enriquecimentos e integrações herdados (descrições, gêneros, tags, relações/alternativas e provedores como AniList/MangaBaka). Não remover/desativar/refatorar. Discord Rich Presence permanece e precisa de smoke test.
7. A comparação com o 0.17 deve considerar qualidade, opções e controle, não só existência. O Popular Right Now e a Pesquisa Global próprios dos forks antigos são superiores às versões simples do upstream e precisam ser recuperados no Lote 5.
8. Hero, descrição e atividade da Home nativos devem ser aproveitados; a ambiência precisa ser comparada explicitamente aos modos aprovados, sem presumir que o 0.17 já os tenha.
9. O Lote 2 foi delimitado como gestão/apresentação de ficha, múltiplas Sources, inventário de capítulos, gaps, filtros/ordenação e progresso operacional; não reimplementa o fundamento de identidade de idioma/Source do Lote 1. Associar Sources não pode fundir as entradas PT-BR/EN independentes da Biblioteca nem compartilhar progresso quando a variante exige estado separado.
10. No Lote 3, configurações são opções da extensão; credenciais são dados de autenticação por Source; coexistência é manter vários repositórios/extensões simultaneamente sem colisões de pacote/Source ID ou sobrescrita de configurações/associações.

## Documentos principais

- [Índice da documentação](DOCUMENTATION_INDEX.md)
- [Roteiro por lotes](docs/MOKU_TSUNAGU_BATCH_ROADMAP.md)
- [Reconciliação Moku 0.17](docs/MOKU_017_BASELINE_RECONCILIATION.md)
- [Lista mestra de 217 funcionalidades](docs/USER_APPROVED_COMPLETE_FEATURE_LIST.md)
- [Especificação funcional](docs/USER_APPROVED_FUNCTIONAL_SPECIFICATION.md)
- [Plano operacional](docs/PROJECT_EXECUTION_PLAN.md)
- [Matriz de prontidão](PROJECT_READINESS_MATRIX.md)
- [Prompt base de continuidade](docs/MASTER_CONTINUITY_PROMPT_MOKU_TSUNAGU.md)
- [Aceitação manual do upstream 0.17](docs/UPSTREAM_017_USER_ACCEPTANCE_2026-12-30.md)
- [Inventário técnico dos forks antigos](docs/CLEAN_REBUILD_DETAILED_FEATURE_INVENTORY.md)
- [Registro cronológico](docs/EXECUTION_LOG.md)

## Lotes e estado

| Ordem | Lote | Estado |
|---|---|---|
| 1 | Idiomas/variantes + importação Suwayomi + capa imediata | EM IMPLEMENTAÇÃO / VALIDAÇÃO TÉCNICA |
| 2–6 | Ficha/capítulos; extensões/repositórios/credenciais; Biblioteca; descoberta (inclui recuperação de Popular e Pesquisa Global próprios); migração | PLANEJADOS |
| 7–11 | Home; leitor/novels; Preparação/upscale; tradução; diagnósticos/portabilidade | PLANEJADOS |

## Execução técnica confirmada nesta sessão — 01/01/2027

### Moku-Next
- HEAD de work/windows-desktop: 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d.
- Correção de Language=ALL, filtro PT-BR/EN, Sources fixadas/ativas e navegação explícita: commits 433f07a3b0f8829a3fcdfc4c5dbce2115933cdfa, cf23a0a14c5d777129c5089af4291d71ccc34963 e c46457b69da301ab1334f489077cf6dda4d61ee1.
- Reuso imediato da capa: commit fd5efcb1466ca1dabd2b0bf4773076d29b7fbc04; a ficha reutiliza a linha de Biblioteca somente quando media ID, extension ID e sourceEntryId coincidem. Não há associação por título nem novo cache.
- Moku Desktop Validation no SHA f7268dc1d1fe766817fad7cadb178ec84ff30917 concluiu success (run 53139660694); Windows Rust Validation no mesmo SHA também concluiu success (run 53139660732).
- O novo HEAD 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d tem Moku Desktop Validation run 53140151192, Windows Rust Validation run 53140151180 e Windows Test Installer run 53140151222 em queued/pending na última consulta. Aguardam confirmação no SHA exato.

### Tsunagu-Next
- HEAD de work/windows-desktop: 7e6315c5ca4ae0db4f0a7b415874364c66b213d6.
- Importação .tachibk preserva Sources ausentes, Source ID legado, capítulos, progresso, bookmarks, página, datas, histórico e reimportação idempotente; IDs ambíguos não recebem associação arbitrária.
- Migrations 0045_mihon_unavailable_sources.sql e 0046_imported_chapter_fetch_date.sql. A descrição do backup fica na MediaSource e não substitui media.description enriquecida pelos provedores herdados.
- O GitHub ainda não expôs workflow run/check remoto para o HEAD Tsunagu; o Setup valida Go build/vet/test, seis cross-compilações e Gradle test no checkout fixado se não houver run remoto. Isso não deve ser descrito como CI remoto verde.


### Última rodada concluída antes da consolidação final
- No HEAD documental 80f917ac8d1a2a80bbceafd43ae07d312a56ab82, Moku Desktop Validation run 53140286571 e Windows Rust Validation run 53140286585 concluíram success. Esse SHA incluía as correções de idioma e reuso de capa; a alteração desta rodada remove o seletor global residual da tela Geral e mantém o campo serializado antigo inerte.
- O Setup antigo 53140151222 foi iniciado no SHA 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d, antes da correção de capa e da remoção do seletor global; não é artefato apto para entrega. A nova consolidação dispara outro build sobre o SHA final.
- O selector global de Source language foi removido de General Settings. preferredExtensionLang permanece apenas como campo legado inerte no tipo/default, para preservar perfis existentes sem migração ou exclusão de dados.

### Gates ainda abertos
- Setup Windows x64 .exe consolidado ainda não foi gerado/baixado/entregue.
- O exportador .tachibk continua sem last_page_read, date_fetch e BackupHistory; importação melhorada não equivale ao round-trip completo.
- Nenhuma instalação normal, AppData, banco real, backup Suwayomi original ou perfil do usuário foi alterado; migrations não foram executadas em banco real.

## Próxima ação

Concluir os workflows no SHA 9a7c8dbfa1bacfcf9c4262564a9421c610f5385d, corrigir falhas no próprio Lote 1, verificar o conteúdo/checksum do Setup isolado e entregar o único Setup Windows x64 com checklist integrado. Aguardar o teste manual e corrigir no mesmo lote antes de avançar.

## Restrições

Não alterar main/upstream, instalações normais, AppData, banco real ou backups originais. Não criar repositórios sem autorização explícita. Não entregar builds de teste incrementais por pequenas mudanças; um Setup Windows x64 por lote consolidado.


## Repositórios novos verificados

- Moku: https://github.com/mYagoSec/Moku-Next — `work/windows-desktop`, base `6f758488e7a35f3d4c73833fbff3936e0e3f180b`.
- Tsunagu: https://github.com/mYagoSec/Tsunagu-Next — `work/windows-desktop`, base `d96c6b3d7870b5c2ce3eb73903a866d5794f537c`.
- Antigos: https://github.com/FujiKrieg/Moku e https://github.com/FujiKrieg/Tsunagu (somente leitura).
- Iniciar o Lote 1 sem pedir nova aprovação de escopo; o usuário já indicou que podemos prosseguir.


## Política de preservação de provedores de metadados (01/01/2027)

Não desenvolver recursos novos de AniList/MyAnimeList, mas preservar integralmente o comportamento upstream existente, incluindo enriquecimento de descrições, gêneros, tags e relações/alternativas por provedores como AniList/MangaBaka. Não remover, desativar, bloquear, substituir ou refatorar integrações, dependências, dados ou chamadas já existentes. Tratar como comportamento herdado congelado para não regressão.


## Integridade documental confirmada — 01/01/2027

- A documentação central está neste repositório novo, na branch `work/windows-desktop`; não está apenas no repositório antigo.
- Foi comparada a árvore documental de FujiKrieg/Moku (branch antiga de referência) com Moku-Next: os 50 arquivos Markdown da origem estão presentes no destino, além do prompt global novo `docs/START_HERE_CONTINUATION_PROMPT.md` (51 Markdown no total).
- Os 16 assets não-Markdown sob `docs/` (banners e screenshots) também estão presentes.
- O índice foi ampliado para apontar documentos ativos, complementares, auditorias e arquivos históricos; foram verificados 52 links locais sem destinos ausentes.
- O prompt curto agora é global: não fixa Lote 1; determina o lote atual pelo handoff, roadmap, plano, log e código.
- Tsunagu-Next mantém `PROJECT_CONTINUITY.md`, que direciona para a documentação central em Moku-Next.


### Isolamento adicional do instalador — 01/01/2027

- O identificador usado inicialmente para o Setup de teste coincidia com o perfil Moku Test pré-existente. Para não reutilizar nem tocar em seu AppData, o Setup do Lote 1 foi isolado com produto/janela `Moku Next Test`, Tauri identifier `io.github.MokuProject.Moku.Next.Test`, nome de artefato próprio e `installMode=currentUser`.
- O Setup anterior com identificador `io.github.MokuProject.Moku.Test` não é elegível para entrega, mesmo que conclua; ele foi supersedido antes de qualquer instalação/execução local. Os hooks NSIS continuam vazios e não encerram processos nem alteram Firewall.
