'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchMovies();
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const res = await fetch('/api/auth/me');
    if (res.ok) {
      setUser(await res.json());
    }
  };

  const fetchMovies = async () => {
    const res = await fetch('/api/movies');
    if (res.ok) {
      const data = await res.json();
      setMovies(data);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  };

  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1>Admin Boshqaruv</h1>
        <div>
          {user?.role === 'SUPERADMIN' && (
            <Link href="/admin/users" className="btn btn-secondary" style={{marginRight: '1rem'}}>
              Adminlarni Boshqarish
            </Link>
          )}
          <Link href="/admin/movies/create" className="btn" style={{marginRight: '1rem'}}>
            Yangi Kino Qoshish
          </Link>
          <button onClick={handleLogout} className="btn btn-danger">Chiqish</button>
        </div>
      </div>

      <div className="glass-panel" style={{padding: '2rem'}}>
        <h2 style={{marginBottom: '1rem'}}>Kinolar ro'yxati</h2>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          {movies.map(movie => (
            <div key={movie.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                <img src={movie.coverImage || 'https://via.placeholder.com/50'} style={{width: '50px', height: '75px', objectFit: 'cover', borderRadius: '4px'}} />
                <div>
                  <h3 style={{fontSize: '1.2rem', marginBottom: '0.2rem'}}>{movie.title}</h3>
                  <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>{movie.episodes?.length || 0} ta qism</p>
                </div>
              </div>
              <div>
                <Link href={`/admin/movies/${movie.id}/episodes`} className="btn btn-secondary">
                  Qismlarni boshqarish
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
