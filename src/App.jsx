import React from 'react';
import './App.css';
import GerarCracha from './GerarCracha';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Sistema de Credenciamento 🏷️</h1>
        <p>Preencha os dados abaixo para gerar seu crachá oficial.</p>
      </header>
      
      <main className="app-main">
        <GerarCracha />
      </main>
    </div>
  );
}

export default App;