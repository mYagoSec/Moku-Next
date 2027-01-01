# Política de versionamento e identificação dos builds Moku Test

**Aplicação:** todos os instaladores Windows Setup entregues pelo fork `mYagoSec/Moku`.  
**Data de adoção:** 30/12/2026.  
**Regra obrigatória:** nenhum Setup novo pode reutilizar o número de versão de um Setup anterior.

## 1. A versão identifica o instalador, não apenas o código

Cada Setup gerado para teste deve receber uma versão SemVer exclusiva (`MAJOR.MINOR.PATCH`). O número identifica aquele build e precisa permitir que o usuário diga com precisão qual instalador está usando.

- Correção, manutenção, ajuste de teste ou rebuild de rollback: incrementar o PATCH.
- Mudança de conjunto de funcionalidades que justifique uma nova linha: incrementar MINOR conforme SemVer.
- Mudança incompatível ampla: incrementar MAJOR conforme SemVer.
- Nunca manter a mesma versão só porque o projeto continua na linha `0.16`.
- Nunca reconstruir código diferente usando um número já entregue.
- Recompilar um commit antigo para produzir um novo Setup também exige um número novo. Rollback de código não é rollback do identificador do instalador.
- A única situação em que a mesma versão pode ser enviada novamente é a redistribuição do mesmo artefato binário, sem recompilação e com o mesmo SHA-256.

A versão não afirma que o fork é idêntico ao lançamento oficial de mesmo número. Ela identifica o build deste fork; os SHAs do manifesto provam exatamente o código usado.

## 2. Um único número em todos os lugares visíveis

O mesmo número deve aparecer em:

1. `package.json`;
2. `src-tauri/tauri.conf.json`;
3. `src-tauri/Cargo.toml` e `src-tauri/Cargo.lock`, quando aplicável;
4. versão do aplicativo reportada pelo Tauri e exibida em **Configurações → Sobre → Instalado** (`platformService.getVersion()`);
5. metadados de versão do instalador/entrada do Windows;
6. nome do arquivo Setup;
7. `BUILD-MANIFEST.txt` e registro deste documento.

Formato obrigatório do instalador:

`Moku-Test_<VERSÃO>_x64-setup.exe`

Exemplo: `Moku-Test_0.16.1_x64-setup.exe`.

O nome do arquivo sozinho não basta: conferir que a versão dentro do programa e os metadados do instalador são iguais.

## 3. Processo obrigatório para cada Setup

Antes de disparar o workflow:

1. Ler o último registro deste documento e reservar a próxima versão ainda não usada.
2. Atualizar todos os arquivos de versão necessários no Moku.
3. Confirmar que o About do aplicativo recebe a versão do binário, sem versão hardcoded divergente.
4. Compilar e validar Moku e Tsunagu nos SHAs exatos que serão empacotados.
5. Gerar somente o artefato Setup solicitado; não entregar ZIP portátil, AppImage, MSI ou outros formatos quando o escopo for Setup.
6. Conferir o manifesto, o nome do Setup, a versão exibida dentro do programa, o SHA-256 e os SHAs dos dois repositórios.
7. Registrar o artefato nesta tabela antes de entregá-lo.

Se o build falhar antes de produzir um Setup, a versão reservada pode ser reutilizada somente se nenhum artefato com ela tiver sido criado. Se o Setup foi produzido, a versão fica consumida, mesmo que não seja enviado.

## 4. Registro de artefatos

| Data | Versão | Moku (código) | Tsunagu (código) | Workflow | Instalador | SHA-256 | Situação |
|---|---|---|---|---|---|---|---|
| 30/12/2026 | 0.16.0 | `dba30c9fc3d7f62d204afa3c9b07ab84e22d6879` | `ddd4ce57ea7a33bd4554c7c9a906f4d381586592` | [52748760005](https://github.com/mYagoSec/Moku/actions/runs/52748760005) | `Moku-Test_0.16.0_x64-setup.exe` | `a6d69dfcd574248b559759fad418bdad08677eae2683f069d924ea73a0150e9f` | Entregue para teste; comportamento manual relatado como regressivo pelo usuário em 30/12/2026. |
| 31/12/2026 | 0.17.1 | `0aea6bb254629ce4c2cdee75e861f5921fa2deaa` | `296015172b9d55404c51c20244ed03c43e743aa2` | [52897308471](https://github.com/mYagoSec/Moku/actions/runs/52897308471) | `Moku-Test_0.17.1_x64-setup.exe` | `9ea125dcae2c3d8014a763bdd7681016c9e0521473d0f61506ad26c50fe9b831` | Gerado e testado pelo usuário; reprovado funcionalmente em 31/12/2026. Versão consumida; não reutilizar. |
| 31/12/2026 | 0.17.2 | `ec582d6fda1347aca4c7f9a31cb616e6e88227d7` | `296015172b9d55404c51c20244ed03c43e743aa2` | [52924743080](https://github.com/mYagoSec/Moku/actions/runs/52924743080) | `Moku-Test_0.17.2_x64-setup.exe` | `b0e4f4dc3847c39abdb3bab6753992f5d7a9ea5edb76b788fd6ac816a7f995c3` | Gerado; manifesto/sidecar e checksum recalculado conferem; aguarda validação funcional do usuário. Versão consumida. |
| 31/12/2026 | 0.17.3 | `2b4887617fafa06d715d9c2603bb64db6d939f99` | `296015172b9d55404c51c20244ed03c43e743aa2` | [52954513964](https://github.com/mYagoSec/Moku/actions/runs/52954513964) | `Moku-Test_0.17.3_x64-setup.exe` | `55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e` | Gerado e verificado; entregue para teste manual; aceite funcional ainda pendente. Versão consumida. |

## 5. Próxima numeração

- A versão `0.17.1` foi gerada, entregue e reprovada funcionalmente; está consumida.
- A versão `0.17.2` foi gerada em 31/12/2026 e está consumida; aguarda validação funcional do usuário.
- O Setup 0.17.3 foi gerado em 31/12/2026 e está consumido; não reutilizar `0.17.1`, `0.17.2` ou `0.17.3`. Próximo PATCH: **`0.17.4`**.
- Mudanças de funcionalidade mais amplas continuam sujeitas às regras SemVer da seção 1.

## 6. Responsabilidade de continuidade

Toda nova conversa deve ler este documento e conferir o último registro antes de compilar, renomear ou entregar um Setup. O usuário não deve precisar descobrir a versão pelo horário, nome genérico do arquivo, workflow ou memória da conversa. A versão visível no aplicativo, o nome do Setup, o manifesto e o SHA-256 precisam apontar para um único artefato inequívoco.

## Registro de verificação adicional — Setup 0.17.3

- Workflow 52954513964 completed/success; artifact id 18326740761.
- Moku: 2b4887617fafa06d715d9c2603bb64db6d939f99; Desktop 52954520607 640/640; Rust 52954520609 13/13.
- Tsunagu: 296015172b9d55404c51c20244ed03c43e743aa2; CI 52856369118 success.
- Setup size: 125083787 bytes. SHA-256 independente: 55e32271932c4ed8ac01837ac4d2e0ead2a7de8f683a6732fcf308565d6ae70e.
- ZIP size: 124820508 bytes; SHA-256: facc95f57018f097b8bf409f3219a12d7ce520dde9601b4fe64545084007ee29. Conteúdo exatamente Setup, sidecar e manifesto.
- O artefato foi entregue para avaliação manual; isso não implica aceite funcional. Próximo PATCH: 0.17.4.
