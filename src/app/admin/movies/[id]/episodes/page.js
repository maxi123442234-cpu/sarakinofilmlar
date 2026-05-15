'use client';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ManageEpisodes({ params }) {
  const unwrappedParams = use(params);
  const movieId = unwrappedParams.id;
  
  const [movie, setMovie] = useState(null);
  const [partNumber, setPartNumber] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchMovie();
  }, [movieId]);

  const fetchMovie = async () => {
    const res = await fetch(`/api/movies/${movieId}`);
    if (res.ok) {
      const data = await res.json();
      setMovie(data);
      if (data.episodes) {
        setPartNumber(data.episodes.length + 1);
      }
    }
  };

  const handleUploadAndSave = async (e) => {
    e.preventDefault();
    if (!videoFile) return alert('Video faylni tanlang!');
    
    setUploading(true);
    
    try {
      // 1. Upload file
      const formData = new FormData();
      formData.append('file', videoFile);
      
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!uploadRes.ok) throw new Error('Yuklashda xatolik');
      
      const { url } = await uploadRes.json();
      
      // 2. Save episode
      const epRes = await fetch('/api/episodes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieId,
          partNumber: parseInt(partNumber),
          videoUrl: url
        })
      });
      
      if (!epRes.ok) throw new Error('Saqlashda xatolik');
      
      setVideoFile(null);
      await fetchMovie(); // refresh
    } catch (error) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  if (!movie) return <div className="container">Yuklanmoqda...</div>;

  return (
    <div className="container" style={{marginTop: '2rem'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1>"{movie.title}" qismlarini boshqarish</h1>
        <Link href="/admin/dashboard" className="btn btn-secondary">
          Ortga
        </Link>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
        <div className="glass-panel" style={{padding: '2rem'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Yangi qism qoshish</h2>
          <form onSubmit={handleUploadAndSave}>
            <div className="input-group">
              <label>Qism raqami</label>
              <input 
                type="number" 
                className="input" 
                value={partNumber}
                onChange={(e) => setPartNumber(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Video fayl (qurilmadan tanlang)</label>
              <input 
                type="file" 
                accept="video/*"
                className="input" 
                style={{padding: '0.6rem'}}
                onChange={(e) => setVideoFile(e.target.files[0])}
                required
              />
            </div>
            <button type="submit" className="btn" disabled={uploading} style={{width: '100%', marginTop: '1rem'}}>
              {uploading ? 'Yuklanmoqda... Iltimos kuting' : 'Saqlash va Yuklash'}
            </button>
          </form>
        </div>

        <div className="glass-panel" style={{padding: '2rem'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Mavjud qismlar</h2>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            {movie.episodes?.length === 0 && <p style={{color: '#94a3b8'}}>Hali qismlar yo'q</p>}
            {movie.episodes?.map(ep => (
              <div key={ep.id} style={{padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between'}}>
                <span>{ep.partNumber}-qism</span>
                <span style={{color: '#94a3b8', fontSize: '0.9rem'}}>Yuklangan</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
