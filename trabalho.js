import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const isEmailValid = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!isEmailValid(email)) {
      setError('Erro ao fazer login: E-mail inválido.');
      return;
    }
    if (email !== 'alguem@alguem.com') {
      setError('Erro ao fazer login: E-mail não cadastrado.');
      return;
    }
    if (password !== '123456') {
      setError('Erro ao fazer login: Senha incorreta.');
      return;
    }

    window.location.href = '/';
  };

  return (
    <div className="App">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Senha:</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={!isEmailValid(email)}>
          Entrar
        </button>

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

export default App;
