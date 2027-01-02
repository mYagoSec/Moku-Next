# Política de versionamento e identificação de builds — Moku Next

**Escopo:** repositórios `mYagoSec/Moku-Next` e `mYagoSec/Tsunagu-Next`, branch `work/windows-desktop`.  
**Data de adoção:** 02/01/2027.  
**Regra:** cada Setup entregue precisa de um ID humano único por lote e uma versão técnica monotônica para atualizar a instalação anterior.

## 1. Dois níveis de versão

1. **Versão humana por lote:** produto + lote + SemVer. Exemplo: `Moku Next — Lote 1 — v1.0.1`, ID `L1-v1.0.1`. É a referência para conversas, testes e comparação.
2. **Versão técnica do aplicativo:** SemVer global e monotônica, armazenada em Package/Tauri/Cargo/Cargo.lock. Ela nunca reinicia ao trocar de lote e garante que o Setup seguinte seja uma atualização reconhecida da instalação existente.

### Regras da versão humana

- Primeiro Setup de um lote: `v1.0.0`.
- Correção do mesmo escopo: PATCH (`1.0.1`, `1.0.2`…).
- Ampliação funcional compatível: MINOR (`1.1.0`, `1.2.0`…).
- Mudança incompatível ampla: MAJOR (`2.0.0`…).
- Cada novo lote inicia sua própria série em `v1.0.0`; portanto, `L1-v1.0.0` e `L2-v1.0.0` não se confundem.
- Ciclos corretivos como Lote 1.5 são etapas de execução, não parte do nome da release. Cada Setup produzido durante o ciclo incrementa a série do lote corrigido.

### Regras da versão técnica

- É global, monotônica e nunca reutilizada, mesmo em rollback de código.
- A nova linha Moku Next parte do baseline técnico 0.17.0; o próximo candidato é 0.17.1. O número é atualizado em todos os arquivos de versão antes da build.
- O mesmo número só pode ser redistribuído se o binário for exatamente o mesmo e o SHA-256 coincidir.
- A versão humana do lote e a versão técnica devem aparecer juntas no About e no manifesto.

## 2. Toda build é atualização do mesmo aplicativo

Todos os lotes e correções devem atualizar a mesma instalação Moku Next Test, não criar produtos/perfis paralelos:

- `productName`: `Moku Next Test`.
- `bundle identifier`: `io.github.MokuProject.Moku.Next.Test`.
- `installMode`: `currentUser`.
- Não mudar ID ou nome por lote/build.
- Não criar AppData, banco ou perfil separado por build/lote. O perfil do Tsunagu fica num subdiretório estável dentro do app data dir resolvido pelo Tauri.
- Nunca usar `%APPDATA%\\Tsunagu` como fallback compartilhado.
- Não migrar automaticamente dados do perfil antigo compartilhado. Não apagar, limpar ou mover esse perfil.

Uma mudança de identidade só pode acontecer com decisão explícita do usuário e plano de migração.

## 3. Identificação dos artefatos

Formato do Setup:

`Moku-Next-Lote-<N>-v<VERSAO_DO_LOTE>_<VERSAO_TECNICA>_x64-setup.exe`

Exemplo: `Moku-Next-Lote-1-v1.0.1_0.17.1_x64-setup.exe`.

O nome deve constar no GitHub Actions artifact, no manifesto e no registro de releases. Em Configurações → Sobre, exibir `Moku Next · Lote 1 · v1.0.1` e a versão técnica instalada.

## 4. Registro e gates obrigatórios

`BUILD-RELEASE.json` é a fonte de verdade da release reservada. Contém produto, canal, lote, release ID, versão humana, rótulo, versão técnica, estado, release anterior, identidade de atualização, mudanças e bloqueios.

Estados permitidos: `planned`, `ready`, `built`, `withdrawn`, `tested`, `accepted`, `rejected`.

- `planned`: reservado e bloqueado; não construir.
- `ready`: critérios técnicos, código, documentação e CI concluídos; pode acionar workflow manual.
- `built`: Setup produzido; versões consumidas.
- `withdrawn`: retirado/invalidado, sem reutilizar versão.
- `tested`: testado pelo usuário, ainda sem aceite.
- `accepted`: aceite explícito.
- `rejected`: reprovado, com motivo registrado.

O workflow é **manual** e exige um release ID igual ao do JSON, status `ready` e igualdade exata de versão em Package, Tauri, Cargo.toml e Cargo.lock. Push de código/documentação não gera Setup.

Cada `BUILD-MANIFEST.txt` registra release ID, lote, versão humana e técnica, release anterior, changelog, SHAs completos de Moku/Tsunagu, runs de Desktop/Rust/Go/Gradle/Setup, artifact ID, nome/tamanho/SHA-256 e identidade do app que será atualizado. Antes de entregar, conferir o hash do Setup extraído contra sidecar e manifesto, e a versão do About contra o JSON.

Uma versão é consumida quando um Setup foi criado, mesmo que não tenha sido enviado. Se o workflow falhar antes de criar um Setup, a reserva pode ser reutilizada. Correção de Setup criado exige versão nova e referência à build anterior.

## 5. Histórico Moku Next

| Release | Versão técnica | Workflow / Artifact | Setup | SHA-256 | Estado |
|---|---:|---|---|---|---|
| `L1-v1.0.0` | `0.17.0` | run `53209540262`, artifact `18430680923` | `Moku-Next-Test_0.17.0_x64-setup.exe` | `3e2c344e49de80f240b03f19efd8e596fc0467ded9e627a84e4bae9ee0aa5bff` | **WITHDRAWN**: Tsunagu usava `%APPDATA%\\Tsunagu`; o ID do Tauri era separado, mas o perfil não. Não usar para novo teste. |
| `L1-v1.0.1` | `0.17.1` | Ainda não construído | Nome será gerado pelo workflow | — | **PLANNED**: candidato do ciclo 1.5; build bloqueada até encerrar pendências e aceitar Lote 1. |

O run Setup `53280665954` é execução automática antiga disparada por push, sem release ID. Não é release versionada nem artefato elegível para entrega.

## 6. Histórico legado — Moku Test antigo

A série abaixo pertence ao repositório/projeto anterior `FujiKrieg/Moku`; é apenas referência histórica e não se mistura à nova numeração Moku Next.

| Data | Versão legada | Workflow | Setup | SHA-256 | Situação |
|---|---|---|---|---|---|
| 30/12/2026 | 0.16.0 | 52748760005 | `Moku-Test_0.16.0_x64-setup.exe` | `a6d69dfcd574248b559759fad418bdad08677eae2683f069d924ea73a0150e9f` | Entregue; comportamento relatado como regressivo. |
| 31/12/2026 | 0.17.1 | 52897308471 | `Moku-Test_0.17.1_x64-setup.exe` | `9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831` | Testada e reprovada; consumida. |
| 31/12/2026 | 0.17.2 | 52924743080 | `Moku-Test_0.17.2_x64-setup.exe` | `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3` | Gerada/verificada; consumida. |
| 31/12/2026 | 0.17.3 | 52954513964 | `Moku-Test_0.17.3_x64-setup.exe` | `55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e` | Gerada/verificada; aceite ainda pendente; consumida. |

## 7. Retomada de qualquer conversa

Antes de build: ler esta política e `BUILD-RELEASE.json`; verificar branch/HEAD/SHAs; reservar as versões humana e técnica; atualizar os quatro arquivos de versão juntos; confirmar identidade/perfil estáveis; passar CI nos SHAs exatos; marcar release `ready`; acionar manualmente pelo release ID; verificar manifesto, About e hash; registrar teste/aceite. O usuário deve conseguir indicar uma release pelo nome e recuperar os SHAs e artefato exatos.


### Build interna não distribuível — run 53280665954

- O workflow antigo de Setup (acionado por push antes da migração para dispatch manual) concluiu success e produziu artifact `18458753842`, nome `Moku-Next-Test-Windows-x64-af193b49a4bfad332a26427f6d50cb4a1f758624`.
- SHA-256 do ZIP do artifact: `1a12b3531616df72f990825683e9649e1a5b22bebd6cf8bb113bb99bad8f4884`.
- O conteúdo foi construído com a versão técnica `0.17.0`, não tinha release ID nem manifesto versionado. Essa versão técnica pertence ao Setup `L1-v1.0.0`, já consumido/retirado.
- Marcar como `built-non-release-non-distributable`; não entregar ao usuário, não pedir instalação/teste e não reutilizar a versão. A correção de perfil desse SHA já está incorporada ao código, mas a validação final do novo perfil precisa entrar numa release versionada `L1-v1.0.1`/0.17.1, após todos os gates.
