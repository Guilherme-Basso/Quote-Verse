
const API_URL = 'https://api.disneyapi.dev/character';
const TAMANHO_PAGINA = 50;
const MAX_TENTATIVAS = 10;

export async function buscarPersonagemAleatorio() {
  // Consulta a primeira página para descobrir quantas páginas existem.
  const respostaInicial = await fetch(
    `${API_URL}?page=1&pageSize=${TAMANHO_PAGINA}`
  );

  if (!respostaInicial.ok) {
    throw new Error(
      `Erro na Disney API: ${respostaInicial.status}`
    );
  }

  const dadosIniciais = await respostaInicial.json();
  const totalPaginas = dadosIniciais.info?.totalPages;

  if (!totalPaginas || totalPaginas < 1) {
    throw new Error('A API não informou páginas disponíveis.');
  }

  // Tenta páginas aleatórias até encontrar personagens com imagem.
  const paginasTentadas = new Set();

  for (let tentativa = 0; tentativa < MAX_TENTATIVAS; tentativa++) {
    let paginaAleatoria;

    do {
      paginaAleatoria =
        Math.floor(Math.random() * totalPaginas) + 1;
    } while (
      paginasTentadas.has(paginaAleatoria) &&
      paginasTentadas.size < totalPaginas
    );

    paginasTentadas.add(paginaAleatoria);

    const resposta = await fetch(
      `${API_URL}?page=${paginaAleatoria}&pageSize=${TAMANHO_PAGINA}`
    );

    if (!resposta.ok) {
      continue;
    }

    const dados = await resposta.json();

    const personagens = Array.isArray(dados.data)
      ? dados.data
      : dados.data
        ? [dados.data]
        : [];

    const personagensComImagem = personagens.filter(
      personagem =>
        personagem &&
        personagem.name &&
        typeof personagem.imageUrl === 'string' &&
        personagem.imageUrl.trim() !== ''
    );

    if (personagensComImagem.length > 0) {
      const indiceAleatorio = Math.floor(
        Math.random() * personagensComImagem.length
      );

      return personagensComImagem[indiceAleatorio];
    }
  }

  throw new Error(
    'Não foi possível encontrar personagens com imagens após várias tentativas.'
  );
}
