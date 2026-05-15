'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    if (res.ok) {
      setUsers(await res.json());
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (res.ok) {
      setUsername('');
      setPassword('');
      fetchUsers();
    } else {
      const data = await res.json();
      setError(data.error);
    }
  };

  return (
    <div className="container" style={{marginTop: '2rem'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1>Adminlarni Boshqarish</h1>
        <Link href="/admin/dashboard" className="btn btn-secondary">Ortga</Link>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
        <div className="glass-panel" style={{padding: '2rem'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Yangi admin qoshish</h2>
          {error && <div style={{color: 'var(--danger)', marginBottom: '1rem'}}>{error}</div>}
          <form onSubmit={handleCreate}>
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
              Qoshish
            </button>
          </form>
        </div>

        <div className="glass-panel" style={{padding: '2rem'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Adminlar ro'yxati</h2>
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            {users.map(u => (
              <div key={u.id} style={{padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between'}}>
                <div>
                  <strong>{u.username}</strong>
                </div>
                <div style={{color: '#94a3b8'}}>{u.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
