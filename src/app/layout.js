import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Sarakinofilmlar - Eng sara kinolar',
  description: 'Sarakinofilmlar - eng so\'nggi va qiziqarli kinolarni tomosha qiling.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body>
        <nav className="navbar">
          <Link href="/" className="nav-brand">Sarakinofilmlar</Link>
          <div className="nav-links">
            <Link href="/" className="btn btn-secondary" style={{padding: '0.5rem 1rem', fontSize: '0.9rem'}}>Bosh sahifa</Link>
            <Link href="/admin/login" className="btn" style={{padding: '0.5rem 1rem', fontSize: '0.9rem'}}>Admin</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
