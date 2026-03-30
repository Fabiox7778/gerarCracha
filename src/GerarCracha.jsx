import React, { useState } from 'react';
import styles from './GerarCracha.module.css';

function GerarCracha() {
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');

  const handleLimpar = () => {
    setNome('');
    setCargo('');
  };

  return (
    <div className={styles.cardPrincipal}>

      <section className={styles.configuracoes}>
        <h2>Configurações</h2>
        
        <div className={styles.inputGroup}>
          <label>Nome do Visitante:</label>
          <input 
            type="text" 
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
            placeholder="Digite seu nome"
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Cargo/Empresa:</label>
          <input 
            type="text" 
            value={cargo} 
            onChange={(e) => setCargo(e.target.value)} 
            placeholder="Digite seu cargo"
          />
        </div>

        <button className={styles.btnLimpar} onClick={handleLimpar}>
          Limpar Tudo
        </button>
      </section>

      <section className={styles.previewContainer}>
        <div className={styles.cracha}>
          <div className={styles.crachaHeader}>
            EVENTO TECH 2024
          </div>
          
          <div className={styles.crachaBody}>
            <h3>{nome || 'Nome Aqui'}</h3>
            <p>{cargo || 'Cargo Aqui'}</p>
          </div>
          
          <div className={styles.crachaFooter}>
            VISITANTE
          </div>
        </div>
      </section>

    </div>
  );
}

export default GerarCracha;