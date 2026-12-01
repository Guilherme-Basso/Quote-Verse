
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <Sparkles size={24} />
        <span>QuoteVerse</span>
      </Link>
    </header>
  );
}

export default Header;
