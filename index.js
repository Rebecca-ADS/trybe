// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Importa o arquivo App.js que contém as rotas
import './App.css'; // Estilos globais

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
