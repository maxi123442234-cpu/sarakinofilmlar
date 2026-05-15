'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateMovie() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, coverImage })
    });

    if (res.ok) {
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="container" style={{maxWidth: '600px', marginTop: '2rem'}}>
      <div className="glass-panel" style={{padding: '3rem'}}>
        <h1 style={{marginBottom: '2rem'}}>Yangi kino qoshish</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nomi</label>
            <input 
              type="text" 
              className="input" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Ta'rif (Ma'lumot)</label>
            <textarea 
              className="input" 
              style={{minHeight: '100px', resize: 'vertical'}}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Rasm URL (Cover)</label>
            <input 
              type="text" 
              className="input" 
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://..."
            />
          </div>
          
          <div style={{display: 'flex', gap: '1rem', marginTop: '2rem'}}>
            <button type="submit" className="btn">Saqlash</button>
            <button type="button" className="btn btn-secondary" onClick={() => router.back()}>Bekor qilish</button>
          </div>
        </form>
      </div>
    </div>
  );
}
