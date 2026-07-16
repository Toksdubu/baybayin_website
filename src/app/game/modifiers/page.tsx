"use client";

import { useState, useEffect } from 'react';
import { BAYBAYIN_DATA, BaybayinCharacter, VowelModifier, applyKudlit, getModifiedLatin } from '@/data/baybayin';
import Link from 'next/link';

type QuizOption = {
  id: string;
  baybayin: string;
  latin: string;
};

export default function ModifiersGamePage() {
  const [target, setTarget] = useState<QuizOption | null>(null);
  const [options, setOptions] = useState<QuizOption[]>([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('');
  
  const generateRandomOption = (): QuizOption => {
    const syllables = BAYBAYIN_DATA.filter(c => c.type === 'syllable');
    const randomBase = syllables[Math.floor(Math.random() * syllables.length)];
    const modifiers: VowelModifier[] = ['a', 'e/i', 'o/u', 'none'];
    const randomMod = modifiers[Math.floor(Math.random() * modifiers.length)];
    
    return {
      id: `${randomBase.id}-${randomMod}`,
      baybayin: applyKudlit(randomBase.baybayin, randomMod),
      latin: getModifiedLatin(randomBase.latin, randomMod)
    };
  };
  
  const generateQuestion = () => {
    const newTarget = generateRandomOption();
    setTarget(newTarget);
    
    const otherOptions: QuizOption[] = [];
    while(otherOptions.length < 3) {
      const opt = generateRandomOption();
      if (opt.id !== newTarget.id && !otherOptions.some(o => o.id === opt.id)) {
        otherOptions.push(opt);
      }
    }
    
    const allOptions = [newTarget, ...otherOptions].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setMessage('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSelect = (option: QuizOption) => {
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
    <main style={{ padding: '2rem 0', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', position: 'absolute', top: '2rem', maxWidth: '1200px' }}>
        <Link href="/game" className="btn btn-secondary">Back to Games</Link>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)', background: 'var(--card-bg)', padding: '0.5rem 1.5rem', borderRadius: '99px', backdropFilter: 'blur(10px)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
          Score: {score}
        </div>
      </div>

      <div className="glass-panel animate-pop-in" style={{ padding: '3rem', width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-light)' }}>Which modified character is this?</h2>
        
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
