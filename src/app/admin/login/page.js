'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (res.ok) {
      router.push('/admin/dashboard');
    } else {
      const data = await res.json();
      setError(data.error || 'Xatolik yuz berdi');
    }
  };

  return (
    <div className="container" style={{display: 'flex', justifyContent: 'center', marginTop: '5rem'}}>
      <div className="glass-panel" style={{padding: '3rem', width: '100%', maxWidth: '400px'}}>
        <h1 style={{textAlign: 'center', marginBottom: '2rem'}}>Admin Kirish</h1>
        
        {error && <div style={{color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center'}}>{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Login</label>
            <input 
              type="text" 
              className="input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Parol</label>
            <input 
              type="password" 
              className="input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn" style={{width: '100%', marginTop: '1rem'}}>
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
}
