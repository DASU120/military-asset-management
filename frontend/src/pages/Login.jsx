import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate('/');
    } catch {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="mams-auth-wrapper">
      <div className="mams-auth-card">
        <div className="mams-auth-icon"><ShieldCheck size={48} /></div>
        <h2 className="mams-auth-title">MAMS Secure Login</h2>

        {error && <p className="mams-auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="mams-auth-form">
          <div>
            <label className="mams-label">Username</label>
            <input
              className="mams-input"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mams-label">Password</label>
            <input
              className="mams-input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="mams-btn mams-btn-primary mams-btn-block">
            Sign In
          </button>
        </form>

        <p className="mams-auth-hint">
          Test accounts: admin / cmd_alpha / logistics — password: password123
        </p>
      </div>
    </div>
  );
}