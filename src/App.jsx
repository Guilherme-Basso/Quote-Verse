
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';

function App() {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('quoteverse-theme') || 'claro';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('quoteverse-theme', tema);
  }, [tema]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            tema={tema}
            onTemaChange={setTema}
          />
        }
      />
    </Routes>
  );
}

export default App;
