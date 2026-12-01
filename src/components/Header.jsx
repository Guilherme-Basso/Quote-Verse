
import { Link } from 'react-router-dom';
import { Sparkles, Sun, Moon, Rainbow } from 'lucide-react';

function Header({ tema, onTemaChange }) {
  const temas = [
    {
      id: 'claro',
      nome: 'Claro',
      Icone: Sun
    },
    {
      id: 'escuro',
      nome: 'Escuro',
      Icone: Moon
    },
    {
      id: 'super-claro',
      nome: 'Super Claro',
      Icone: Rainbow
    },
    { 
      id: 'super-escuro', 
      nome: 'Super Escuro', 
      Icone: Moon 
    }
  ];

  return (
    <header className="header">
      <Link to="/" className="logo">
        <Sparkles size={24} />
        <span>QuoteVerse</span>
      </Link>

      <div className="theme-selector">
        {temas.map(({ id, nome, Icone }) => (
          <button
            key={id}
            type="button"
            className={`theme-button ${tema === id ? 'active' : ''}`}
            onClick={() => onTemaChange(id)}
            aria-label={`Ativar tema ${nome}`}
            aria-pressed={tema === id}
            title={`Tema ${nome}`}
          >
            <Icone size={18} />
            <span>{nome}</span>
          </button>
        ))}
      </div>
    </header>
  );
}

export default Header;
