# ADR-0002 — Variantes de scan de capítulo são locais à Source selecionada

**Status:** decisão aprovada pelo usuário  
**Data:** 02/01/2027  
**Escopo:** Moku + Tsunagu, branch `work/windows-desktop`

## Decisão

Uma variante de capítulo é uma versão/scan oferecida pelo próprio site por meio da **mesma extensão e da mesma Source que o usuário já abriu**. Exemplos de diferenças entre variantes incluem scanlator, tradução, edição ou qualidade da imagem, conforme os metadados que o site realmente fornece.

O agrupamento de variantes de um capítulo nunca consulta, importa ou mistura versões de outra extensão, outro repositório ou outra Source. Não se deve transformar uma obra associada a várias Sources em um único conjunto global de alternativas de capítulo.

## Modelo de navegação

- O usuário entra em uma extensão/Source e abre uma obra dentro daquele contexto.
- A lista apresenta um único capítulo lógico (por exemplo, Capítulo 25).
- O expansor desse capítulo apresenta somente as versões/scan variantes do Capítulo 25 que a **mesma Source selecionada** disponibiliza.
- A escolha abre exatamente a variante selecionada dentro dessa Source.
- Outra extensão/Source é um contexto de navegação separado. Para ler a versão oferecida por outra Source, o usuário precisa navegar explicitamente até ela.
- A possibilidade de associar várias Sources a uma mesma obra lógica no Lote 2 é uma funcionalidade separada. Ela não autoriza combinar capítulos nem variantes entre essas Sources.

## Apresentação das variantes

Cada alternativa deve mostrar, quando disponível:

- idioma efetivo do scan;
- nome do scanlator, grupo, edição ou rótulo de versão fornecido pelo próprio site;
- outros atributos úteis que a Source realmente forneça e que ajudem a diferenciar as versões.

A linha de variante **não deve repetir o nome da Source, extensão, package ou repositório**. O usuário já está dentro da Source que fornece aquela lista; repetir a origem em cada alternativa é desnecessário e sugere incorretamente que opções de outras Sources participam do grupo.

Não inventar idiomas, scanlators ou nomes de edição. Quando o idioma não puder ser identificado, usar um estado explícito como “Idioma não identificado”, sem inferência baseada no nome do capítulo, scanlator ou extensão. Em particular, quando a Source selecionada for ALL/Multi, não copiar o idioma da Source para todas as variantes: o idioma precisa vir de metadado individual confiável de cada scan. O modelo `Chapter` atual do Moku ainda não possui campo explícito de idioma por capítulo, portanto essa parte exige auditoria/expansão do contrato de dados no Lote 2.

## Ordenação por idioma

- Agrupar as variantes por idioma normalizado, para que variantes EN fiquem juntas e variantes PT-BR fiquem juntas, sem intercalar idiomas linha a linha.
- Dentro de cada grupo de idioma, preservar uma ordenação estável e útil, preferencialmente a ordem fornecida pela Source, salvo quando o usuário escolher outro critério de ordenação disponível.
- A ordem dos grupos de idioma deve ser estável. Não presumir que PT-BR sempre vem antes de EN, nem usar uma preferência global inexistente para mudar a identidade das variantes.
- ALL mostra as variantes retornadas pela Source atualmente selecionada dentro do escopo de idiomas configurado para aquela extensão. PT-BR mostra somente as variantes identificadas como PT-BR; EN somente EN. O filtro não busca alternativas em outras Sources.
- Mesmo quando o filtro está em PT-BR ou EN, o expansor continua disponível se houver mais de um scan naquele idioma.

## Identidade e limites

- Cada variante mantém a identidade técnica necessária para abrir o scan exato dentro da Source selecionada.
- **Nota de auditoria do código atual:** `groupVersions()` agrupa pela numeração do capítulo (ou pelo ID quando não há número), sem uma chave de Source explícita; o tipo `Chapter` do frontend também não expõe Source ID/package por capítulo. Isso não prova mistura entre Sources: a lista recebida pode já estar limitada à Source ativa. Antes de mudar a chave ou afirmar que há mistura, rastrear `SeriesDetail` → `loadSeries` → `libraryEntry`/Tsunagu → `activeChapterList` e demonstrar qual Source cada capítulo representa. Se a lista não estiver limitada a uma Source, corrigir o escopo/proveniência na camada de dados antes de agrupar. Nunca usar nome exibido ou número do capítulo como substituto de identidade de Source.
- Esta decisão não muda nem presume a regra de progresso/lido/não lido entre scans do mesmo capítulo; esse comportamento deve seguir o contrato funcional já aprovado e não ser alterado por inferência durante esta correção documental.
- Agrupar variantes exige evidência de que representam o mesmo capítulo lógico dentro da mesma Source. Número igual, sozinho, não basta para fundir especiais, extras ou entradas sem relação comprovada.
- Esta decisão não especifica se a escolha de scanlator deve ser automaticamente repetida nos capítulos seguintes durante o autoavanço. Não inventar essa regra sem confirmação.

## Não fazer

- Não exibir Manga Ball, XComic ou qualquer outra Source dentro da lista de variantes de outra Source.
- Não procurar alternativas em todas as extensões instaladas.
- Não combinar scans de fontes diferentes em um único expansor.
- Não converter uma associação de Sources da ficha em um mecanismo de agregação de capítulos.
- Não duplicar o capítulo lógico em várias linhas apenas porque ele possui scans em idiomas diferentes; manter um capítulo com expansor de variantes, conforme o modelo já apresentado pelo Moku.

## Alocação

A preservação do agrupamento nativo, os rótulos e a ordenação por idioma pertencem ao **Lote 2 — Ficha, associação de Sources, inventário de capítulos e progresso**. Correções de identidade do Source/idioma que impeçam o Lote 1 de funcionar continuam no Lote 1, mas não alteram este limite: variantes de scan são sempre locais à Source selecionada.
