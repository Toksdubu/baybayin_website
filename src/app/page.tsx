import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-panel animate-pop-in" style={{ padding: '4rem', textAlign: 'center', maxWidth: '600px', width: '100%' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(135deg, var(--pastel-blue), var(--pastel-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2 }}>
          Learn Baybayin
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', marginBottom: '3rem' }}>
          Discover the beauty of the ancient Philippine script through interactive, fun games.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/game" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.25rem' }}>
            Play Game
          </Link>
          <Link href="/learn" className="btn btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.25rem' }}>
            Reference
          </Link>
        </div>
      </div>
    </main>
  );
}
