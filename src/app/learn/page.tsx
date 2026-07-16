"use client";

import { useState } from 'react';
import { BAYBAYIN_DATA, BaybayinCharacter, applyKudlit, getModifiedLatin } from '@/data/baybayin';
import CharacterCard from '@/components/CharacterCard';

export default function LearnPage() {
  const [selectedChar, setSelectedChar] = useState<BaybayinCharacter | null>(null);

  const vowels = BAYBAYIN_DATA.filter(c => c.type === 'vowel');
  const syllables = BAYBAYIN_DATA.filter(c => c.type === 'syllable');

  return (
    <main style={{ padding: '2rem 0', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', paddingBottom: '6rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-main)' }}>Baybayin Reference</h1>
      </div>
      
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-light)' }}>Vowels</h2>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {vowels.map(char => (
          <CharacterCard key={char.id} baybayin={char.baybayin} latin={char.latin} />
        ))}
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-light)' }}>Syllables (Click to see Kudlits)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1.5rem' }}>
        {syllables.map(char => (
          <CharacterCard 
            key={char.id} 
            baybayin={char.baybayin} 
            latin={char.latin} 
            interactive 
            onClick={() => setSelectedChar(char)}
            selected={selectedChar?.id === char.id}
          />
        ))}
      </div>

      {/* Modal Overlay */}
      {selectedChar && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(255,255,255,0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setSelectedChar(null)}
        >
          <div 
            className="glass-panel animate-pop-in" 
            style={{
              padding: '2rem',
              width: '100%',
              maxWidth: '600px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            <button 
              onClick={() => setSelectedChar(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-light)' }}
            >
              ✕
            </button>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Vowel Modifiers (Kudlit)</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', width: '100%' }}>
              <CharacterCard 
                baybayin={selectedChar.baybayin} 
                latin={selectedChar.latin} 
              />
              <CharacterCard 
                baybayin={applyKudlit(selectedChar.baybayin, 'e/i')} 
                latin={getModifiedLatin(selectedChar.latin, 'e/i')} 
              />
              <CharacterCard 
                baybayin={applyKudlit(selectedChar.baybayin, 'o/u')} 
                latin={getModifiedLatin(selectedChar.latin, 'o/u')} 
              />
              <CharacterCard 
                baybayin={applyKudlit(selectedChar.baybayin, 'none')} 
                latin={getModifiedLatin(selectedChar.latin, 'none')} 
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
