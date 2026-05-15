'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMovies();
  }, [search]);

  const fetchMovies = async () => {
    const res = await fetch(`/api/movies${search ? `?q=${search}` : ''}`);
    if (res.ok) {
      const data = await res.json();
      setMovies(data);
    }
  };

  return (
    <div className="container">
      <div className="hero-section">
        <h1 className="hero-title">Sarakinofilmlar</h1>
        <p style={{marginBottom: '2rem', fontSize: '1.2rem', color: '#cbd5e1'}}>Eng so'nggi va qiziqarli kinolarni tomosha qiling</p>
        <div className="search-bar">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Kinoni qidiring..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <h2 style={{fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 600}}>Barcha kinolar</h2>
      
      <div className="movie-grid">
        {movies.map((movie) => (
          <Link href={`/movies/${movie.id}`} key={movie.id}>
            <div className="movie-card">
              <img 
                src={movie.coverImage || 'https://via.placeholder.com/300x450?text=Rasm+yoq'} 
                alt={movie.title} 
                className="movie-poster"
              />
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>{movie.episodes?.length || 0} qism</p>
              </div>
            </div>
          </Link>
        ))}
        {movies.length === 0 && (
          <p style={{color: '#94a3b8'}}>Kino topilmadi</p>
        )}
      </div>
    </div>
  );
}
