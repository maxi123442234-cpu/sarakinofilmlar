'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function MovieDetails() {
  const params = useParams();
  const [movie, setMovie] = useState(null);
  const [activeEpisode, setActiveEpisode] = useState(null);

  useEffect(() => {
    fetchMovie();
  }, [params.id]);

  const fetchMovie = async () => {
    const res = await fetch(`/api/movies/${params.id}`);
    if (res.ok) {
      const data = await res.json();
      setMovie(data);
      if (data.episodes && data.episodes.length > 0) {
        setActiveEpisode(data.episodes[0]);
      }
    }
  };

  if (!movie) return <div className="container">Yuklanmoqda...</div>;

  return (
    <div className="container">
      <div className="glass-panel" style={{padding: '2rem'}}>
        <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap'}}>
          <img 
            src={movie.coverImage || 'https://via.placeholder.com/300x450?text=Rasm+yoq'} 
            alt={movie.title} 
            style={{width: '250px', borderRadius: '12px', objectFit: 'cover'}}
          />
          <div style={{flex: 1}}>
            <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>{movie.title}</h1>
            <p style={{color: '#cbd5e1', lineHeight: '1.6', marginBottom: '2rem'}}>{movie.description}</p>
          </div>
        </div>

        {activeEpisode ? (
          <div style={{marginTop: '3rem'}}>
            <h2 style={{fontSize: '1.5rem', marginBottom: '1rem'}}>
              {activeEpisode.partNumber}-qism
            </h2>
            <div style={{background: '#000', borderRadius: '12px', overflow: 'hidden', aspectRatio: '16/9'}}>
              <video 
                key={activeEpisode.id} 
                controls 
                style={{width: '100%', height: '100%'}}
                autoPlay={false}
              >
                <source src={activeEpisode.videoUrl} type="video/mp4" />
                Video yuklanmadi.
              </video>
            </div>
            
            <div style={{marginTop: '2rem'}}>
              <h3 style={{marginBottom: '1rem'}}>Qismlar:</h3>
              <div className="episode-nav">
                {movie.episodes.map(ep => (
                  <button 
                    key={ep.id}
                    className={`episode-btn ${activeEpisode.id === ep.id ? 'active' : ''}`}
                    onClick={() => setActiveEpisode(ep)}
                  >
                    {ep.partNumber}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{marginTop: '2rem', padding: '2rem', textAlign: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '12px'}}>
            Hali qismlar yuklanmagan.
          </div>
        )}
      </div>
    </div>
  );
}
