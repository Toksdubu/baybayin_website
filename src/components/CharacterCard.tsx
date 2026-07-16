import React from 'react';

type Props = {
  baybayin: string;
  latin?: string;
  onClick?: () => void;
  interactive?: boolean;
  selected?: boolean;
  correct?: boolean;
  wrong?: boolean;
};

export default function CharacterCard({ baybayin, latin, onClick, interactive = false, selected = false, correct = false, wrong = false }: Props) {
  let extraStyle = {};
  if (selected) extraStyle = { border: '2px solid var(--pastel-blue)', transform: 'scale(1.05)' };
  if (correct) extraStyle = { border: '2px solid var(--pastel-green)', background: 'rgba(178, 228, 213, 0.3)' };
  if (wrong) extraStyle = { border: '2px solid var(--pastel-pink)', background: 'rgba(255, 183, 178, 0.3)' };
  
  return (
    <div 
      className={`glass-panel ${interactive ? 'interactive' : ''}`}
      onClick={interactive ? onClick : undefined}
      style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: interactive ? 'pointer' : 'default',
        minWidth: '120px',
        minHeight: '140px',
        ...extraStyle,
        transition: 'all 0.3s ease',
      }}
    >
      <span style={{ fontSize: '4rem', lineHeight: 1, marginBottom: latin ? '1rem' : '0' }}>
        {baybayin}
      </span>
      {latin && (
        <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-light)' }}>
          {latin}
        </span>
      )}
    </div>
  );
}
