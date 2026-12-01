
import { Quote } from 'lucide-react';

function QuoteDisplay({ frase, traducao }) {
  if (!frase) {
    return null;
  }

  return (
    <section className="quote-display">

      <div className="quote-original">
        <span className="language-label">
          ENGLISH
        </span>

        <Quote size={22} />

        <p>{frase.quote}</p>

        <span className="quote-author">
          — {frase.author}
        </span>
      </div>

      <div className="quote-translation">
        <span className="language-label">
          PORTUGUÊS
        </span>

        <p>{traducao || 'Tradução indisponível.'}</p>
      </div>

    </section>
  );
}

export default QuoteDisplay;
