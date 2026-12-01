
const API_URL = 'https://dummyjson.com/quotes';

export async function buscarFraseAleatoria() {
  const resposta = await fetch(`${API_URL}/random`);

  if (!resposta.ok) {
    throw new Error('Não foi possível buscar uma frase.');
  }

  const dados = await resposta.json();

  return dados;
}
