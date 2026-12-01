
const API_URL = 'https://api.mymemory.translated.net/get';

export async function traduzirFrase(texto) {
  if (!texto || !texto.trim()) {
    throw new Error('Não existe texto para traduzir.');
  }

  // A API aceita no máximo 500 bytes por requisição.
  const tamanhoTexto = new TextEncoder().encode(texto).length;

  if (tamanhoTexto > 500) {
    throw new Error('A frase ultrapassa o limite de tradução.');
  }

  const parametros = new URLSearchParams({
    q: texto,
    langpair: 'en|pt-BR'
  });

  const resposta = await fetch(`${API_URL}?${parametros}`);

  if (!resposta.ok) {
    throw new Error('Não foi possível traduzir a frase.');
  }

  const dados = await resposta.json();

  if (dados.responseStatus !== 200) {
    throw new Error('O serviço de tradução não conseguiu traduzir.');
  }

  return dados.responseData.translatedText;
}
