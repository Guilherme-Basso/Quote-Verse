
import { useEffect, useState } from 'react';
import { Shuffle, LoaderCircle, AlertCircle } from 'lucide-react';

import Header from '../components/Header';
import CharacterDisplay from '../components/CharacterDisplay';
import QuoteDisplay from '../components/QuoteDisplay';

import { buscarFraseAleatoria } from '../services/quoteService';
import { buscarPersonagemAleatorio } from '../services/characterService';
import { traduzirFrase } from '../services/translationService';

function Home({ tema, onTemaChange }) {

  const [frase, setFrase] = useState(null);
  const [personagem, setPersonagem] = useState(null);
  const [traducao, setTraducao] = useState('');

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [avisoTraducao, setAvisoTraducao] = useState('');

  async function carregarCombinacao() {
    setCarregando(true);
    setErro('');
    setAvisoTraducao('');

    try {
      // Buscamos a frase e o personagem simultaneamente.
      const [novaFrase, novoPersonagem] = await Promise.all([
        buscarFraseAleatoria(),
        buscarPersonagemAleatorio()
      ]);

      setFrase(novaFrase);
      setPersonagem(novoPersonagem);

      // Traduzimos a frase recebida.
      try {
        const textoTraduzido = await traduzirFrase(novaFrase.quote);
        setTraducao(textoTraduzido);
      } catch (erroTraducao) {
        console.error(erroTraducao);
        setTraducao('');
        setAvisoTraducao(
          'Não foi possível traduzir esta frase. Tente gerar outra combinação.'
        );
      }

    } catch (erro) {
      console.error(erro);

      setErro(
        'Não foi possível carregar a combinação. Verifique sua conexão e tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  }

  // Executa quando a página é carregada.
  useEffect(() => {
    carregarCombinacao();
  }, []);

  return (
    <>
      <Header
        tema={tema}
        onTemaChange={onTemaChange}
      />

      <main className="home">
        <div className="home-heading">
          <span className="subtitle">DISNEY + INSPIRAÇÃO</span>

          <h1>Uma combinação inesperada!</h1>

          <p>
            Personagens e frases aleatórias para
            deixar seu dia mais divertido.
          </p>
        </div>

        {carregando && !frase && (
          <div className="loading">
            <LoaderCircle className="loading-icon" size={35} />

            <p>Preparando uma combinação mágica...</p>
          </div>
        )}

        {erro && (
          <div className="error-message" role="alert">
            <AlertCircle size={22} />

            <p>{erro}</p>

            <button onClick={carregarCombinacao}>
              Tentar novamente
            </button>
          </div>
        )}

        {!erro && frase && personagem && (
          <div className="combination">

            <CharacterDisplay personagem={personagem} />

            <QuoteDisplay
              frase={frase}
              traducao={traducao}
            />

            {avisoTraducao && (
              <p className="translation-warning" role="status">
                {avisoTraducao}
              </p>
            )}

          </div>
        )}

        <button
          className="generate-button"
          onClick={carregarCombinacao}
          disabled={carregando}
        >
          {carregando ? (
            <>
              <LoaderCircle className="loading-icon" size={19} />
              Gerando combinação...
            </>
          ) : (
            <>
              <Shuffle size={19} />
              Gerar outra combinação
            </>
          )}
        </button>

      </main>
    </>
  );
}

export default Home;
