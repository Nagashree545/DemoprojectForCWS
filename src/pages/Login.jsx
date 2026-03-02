import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext.jsx';
import styles from './Login.module.css';

function Login() {
  const { login, auth } = useCms();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Redirect if already logged in
  if (auth.isLoggedIn) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    const success = login(email, password);
    if (success) {
      navigate('/admin');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Admin Login</h1>
        <p className={styles.subtitle}>Sign in to manage your content</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </div>
          <button type="submit" className={styles.submitBtn}>Sign In</button>
        </form>
        <Link to="/" className={styles.backLink}>← Back to Homepage</Link>
      </div>
    </div>
  );
}

export default Login;
