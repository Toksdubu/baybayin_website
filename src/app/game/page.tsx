"use client";

import { useState, useEffect } from 'react';
import { BAYBAYIN_DATA, BaybayinCharacter } from '@/data/baybayin';
import Link from 'next/link';

export default function GamePage() {
  const [target, setTarget] = useState<BaybayinCharacter | null>(null);
  const [options, setOptions] = useState<BaybayinCharacter[]>([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('');
  
  const generateQuestion = () => {
    const randomTarget = BAYBAYIN_DATA[Math.floor(Math.random() * BAYBAYIN_DATA.length)];
    setTarget(randomTarget);
    
    const others = BAYBAYIN_DATA.filter(c => c.id !== randomTarget.id);
    const shuffledOthers = others.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    const allOptions = [randomTarget, ...shuffledOthers].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setMessage('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSelect = (option: BaybayinCharacter) => {
    if (message !== '') return;
    
    if (option.id === target?.id) {
      setMessage('Correct!');
      setScore(s => s + 1);
      setTimeout(generateQuestion, 1000);
    } else {
      setMessage('Incorrect!');
      setTimeout(generateQuestion, 1500);
    }
  };

  if (!target) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, fontSize: '1.5rem' }}>Loading...</div>;

  return (
    <main style={{ padding: '2rem 0', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '2rem', position: 'absolute', top: '2rem', maxWidth: '1200px', right: '2rem', gap: '1rem' }}>
        <Link href="/game/modifiers" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '1.25rem' }}>
          Play Advanced Mode
        </Link>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)', background: 'var(--card-bg)', padding: '0.5rem 1.5rem', borderRadius: '99px', backdropFilter: 'blur(10px)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
          Score: {score}
        </div>
      </div>

      <div className="glass-panel animate-pop-in" style={{ padding: '3rem', width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-light)' }}>Which character is this?</h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '6rem', lineHeight: 1 }}>{target.baybayin}</span>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {options.map((opt) => (
            <button
              key={opt.id}
              className="btn btn-secondary"
              style={{ padding: '1.5rem', fontSize: '1.5rem' }}
              onClick={() => handleSelect(opt)}
            >
              {opt.latin}
            </button>
          ))}
        </div>
        
        <div style={{ 
          height: '2rem', 
          marginTop: '2rem', 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          color: message === 'Correct!' ? '#38a169' : '#e53e3e',
          opacity: message ? 1 : 0,
          transform: message ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.3s ease'
        }}>
          {message}
        </div>
      </div>
    </main>
  );
}
