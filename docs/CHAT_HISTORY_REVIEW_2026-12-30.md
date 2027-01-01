# Revisão do histórico enviado — Moku + Tsunagu (30/12/2026)

## Origem e integridade dos arquivos

O usuário enviou dois arquivos ao repositório Moku:

- `conversa 1.md`
- `conversa 2.md`

A leitura dos arquivos completos confirmou que são **duas exportações do mesmo chat**, não duas conversas contínuas distintas. Os dois contêm o mesmo ID de conversa do ChatGPT (`6b348dd5-efd8-83b5-89c7-b468640a7eaa`), a mesma quantidade de linhas (5.498) e de caracteres (364.448); a comparação integral encontrou diferença apenas no horário de exportação no cabeçalho.

Portanto, o material disponível é um único histórico exportado duas vezes. Não se deve tratar a segunda cópia como uma segunda conversa nem inferir conteúdo que não está nos arquivos. Caso exista outra conversa independente, ela ainda não está incluída neste material.

## Contexto e referência registrados no histórico

O primeiro prompt do chat declarava Moku Test #28 como referência comportamental:

- Moku: `cf6d60f6fa3a2587f6b617ecace6433f65138837`
- Tsunagu: `2b49df858754d14a38e9929ca5cd04e9eaa09d40`
- Installer workflow: `50870716123`
- Build SHA: `810df29f0a189afd58abb07eafbc1870f164a641`

Isso foi definido como referência de comportamento, não como autorização para um rollback cego. A resposta inicial do chat indicava que os heads de trabalho naquele momento eram Moku `0b918d71342f5569372ca172387842106f5b6d31` e Tsunagu `6db13ada751152436cd2832763a579683cdc2b2c`. O histórico não identifica com segurança qual Setup exato o usuário considera o último build funcional posterior; os nomes repetidos `0.16.0` impediram essa identificação.

## Estado funcional que o usuário descreveu

O relato evoluiu durante a conversa. O ponto mais importante é não recomeçar a investigação das extensões como se tudo estivesse quebrado:

- O usuário afirmou que o retorno de resultados, a identificação de idiomas das fontes e a maior parte do fluxo de pesquisa, ficha e capítulos tinham sido recuperados. No teste limpo relatado em 30/12/2026, ele disse explicitamente que o idioma estava retornando corretamente nas extensões.
- O usuário pediu para não prejudicar esse estado nem tratar o problema como defeito geral das extensões.
- O problema mais grave remanescente foi a abertura do leitor em alguns capítulos: a obra, a ficha e a lista de capítulos abriam, mas o conteúdo falhava com mensagem como `This chapter has no pages`. O mesmo capítulo/fonte funcionava no Suwayomi. O erro persistiu depois de uma instalação limpa, então não dependia apenas do banco antigo.
- O fluxo de adição diretamente pela busca da fonte apresentou `The source returned a different title. Nothing was added.`; o usuário informou que adicionar pela ficha da obra funcionava. Essa falha precisa ser separada do problema de páginas.
- O usuário relatou lentidão pontual ao adicionar certas obras por fonte (XComic foi um exemplo), mas não disse que toda adição era lenta.
- O usuário disse que a Home parecia normal no teste manual. Uma falha de renderização de rota no log não foi percebida visualmente e não deve ser tratada como regressão visual confirmada.
- A extensão Kagane foi mencionada como possível problema próprio da extensão; não existe autorização para editar código ou dados de extensão de terceiros.
- A Biblioteca tinha comportamento de rolagem visualmente irregular, principalmente com bibliotecas maiores. Um teste de 30 obras não comprova desempenho com aproximadamente 200 obras.

## Requisitos do leitor descritos no histórico

Há dois defeitos diferentes e eles não devem ser confundidos:

1. **Troca de capítulo:** ao avançar ou voltar para outro capítulo, começar na página 1 daquele capítulo. Não transportar a página anterior nem procurar uma página equivalente. Ao reabrir o mesmo capítulo, a retomada salva deve continuar funcionando. Bookmark explícito deve continuar levando à página marcada.
2. **Retorno inesperado de páginas:** o Long Strip às vezes volta para páginas anteriores, inclusive perto do fim do capítulo e durante a passagem automática para o seguinte. O histórico contém uma sequência concreta de retorno/repetição de páginas. O usuário confirmou que o problema continuava acontecendo; não é apenas preferência visual nem pode ser considerado resolvido por testes unitários.

O contrato de página física também precisa ser preservado: número selecionado N deve abrir N; no Double, o spread deve conter N. A primeira, intermediária e última páginas precisam ser cobertas em Single, Double e Long Strip. Não inverter arrays ou alterar offsets sem comprovação.

## Identidade e idiomas das fontes

O histórico registra que as variantes PT-BR de fontes como Manga Ball e XCOMIC chegaram a ser carregadas no backend com Source IDs próprios. A presença de uma variante no registro não garante, por si só, que cada obra da Biblioteca esteja vinculada ao Source ID correto.

O usuário descreveu como requisito de comportamento que PT-BR e EN sejam tratados como variantes distintas, sem uma obra salva numa variante aparecer indevidamente como salva na outra. Não se deve substituir isso por uma preferência global de idioma nem assumir que o modelo atual de fontes agrupadas por título corresponde à semântica desejada pelo usuário. A equivalência com o Suwayomi deve ser testada no fluxo real de pesquisa, adição, Biblioteca, ficha, capítulos e leitura.

## Backups, repositórios e prioridades futuras

O usuário também pediu que o projeto preserve e evolua, com validação própria:

- Exportação/portabilidade de repositórios e extensões pelo `.mokuext`, incluindo os binários necessários e o estado de instalação.
- Importação de obras do Suwayomi com idioma, fonte, capítulos, progresso e identidade preservados.
- Round-trip de `.tachibk` incluindo última página lida, data/progresso e histórico de leitura, bookmarks, categorias vazias e ordem.
- Recuperação posterior de funcionalidades antigas que foram adiadas para priorizar a estabilidade.

A sequência que aparece no histórico é: estabilizar leitura e identidade sem regredir as fontes que funcionam; completar a portabilidade/migração e os backups; recuperar funcionalidades adiadas depois. O usuário não pediu redesign ou recursos novos durante a etapa de diagnóstico do leitor.

## Telemetria e qualidade da evidência

Os logs daquela build não tinham informação suficiente para reconstruir o retrocesso visual. O JSON podia registrar uma operação GraphQL como sucesso mesmo se a resposta trouxesse uma lista vazia de páginas. O backend log de inicialização não registrava a linha do tempo de navegação, carregamento, decode, âncora, scroll e mudança de capítulo.

A telemetria deve capturar eventos específicos do leitor e, quando relevante, da Biblioteca, com contexto antes/depois e identidade da página/capítulo. Não transformar o aplicativo inteiro num sistema de logs excessivo. Separar erros da extensão, resposta vazia, falha de resolução de página e falha de renderização.

## Regras para a continuidade

- Não reabrir a investigação geral de idiomas sem evidência nova.
- Não assumir que #28 é o último Setup funcional; ele foi definido como referência comportamental no prompt do chat.
- Não fazer rollback cego, nem aplicar merge amplo do upstream.
- Preservar a Home e os fluxos já relatados como funcionando.
- Não tocar em banco real, AppData, backups, Suwayomi ou extensões de terceiros durante auditoria e integração.
- Distinguir testes automatizados de validação visual no Windows; manter cada sintoma aberto até haver prova suficiente.
