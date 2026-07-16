export type BaybayinCharacter = {
  id: string;
  baybayin: string;
  latin: string;
  type: 'vowel' | 'syllable';
};

export const BAYBAYIN_DATA: BaybayinCharacter[] = [
  { id: 'a', baybayin: 'ᜀ', latin: 'A', type: 'vowel' },
  { id: 'i', baybayin: 'ᜁ', latin: 'I/E', type: 'vowel' },
  { id: 'u', baybayin: 'ᜂ', latin: 'U/O', type: 'vowel' },
  { id: 'ba', baybayin: 'ᜊ', latin: 'Ba', type: 'syllable' },
  { id: 'ka', baybayin: 'ᜃ', latin: 'Ka', type: 'syllable' },
  { id: 'da', baybayin: 'ᜇ', latin: 'Da', type: 'syllable' },
  { id: 'ga', baybayin: 'ᜄ', latin: 'Ga', type: 'syllable' },
  { id: 'ha', baybayin: 'ᜑ', latin: 'Ha', type: 'syllable' },
  { id: 'la', baybayin: 'ᜎ', latin: 'La', type: 'syllable' },
  { id: 'ma', baybayin: 'ᜋ', latin: 'Ma', type: 'syllable' },
  { id: 'na', baybayin: 'ᜈ', latin: 'Na', type: 'syllable' },
  { id: 'nga', baybayin: 'ᜅ', latin: 'Nga', type: 'syllable' },
  { id: 'pa', baybayin: 'ᜉ', latin: 'Pa', type: 'syllable' },
  { id: 'sa', baybayin: 'ᜐ', latin: 'Sa', type: 'syllable' },
  { id: 'ta', baybayin: 'ᜆ', latin: 'Ta', type: 'syllable' },
  { id: 'wa', baybayin: 'ᜏ', latin: 'Wa', type: 'syllable' },
  { id: 'ya', baybayin: 'ᜌ', latin: 'Ya', type: 'syllable' },
];

export type VowelModifier = 'a' | 'e/i' | 'o/u' | 'none';

/**
 * Applies a kudlit (vowel modifier) to a Baybayin base character.
 * Base characters default to an 'a' sound.
 * 
 * - 'a': No modification
 * - 'e/i': Kudlit above (\u1712)
 * - 'o/u': Kudlit below (\u1713)
 * - 'none': Virama/Cross (\u1714) to cancel the vowel
 */
export function applyKudlit(baseChar: string, modifier: VowelModifier): string {
  switch (modifier) {
    case 'e/i':
      return baseChar + '\u1712';
    case 'o/u':
      return baseChar + '\u1713';
    case 'none':
      return baseChar + '\u1714';
    case 'a':
    default:
      return baseChar;
  }
}

/**
 * Helper to get the latin representation with applied modifier
 */
export function getModifiedLatin(baseLatin: string, modifier: VowelModifier): string {
  if (baseLatin.length <= 1) return baseLatin; // safety fallback for standalone vowels
  
  const consonant = baseLatin.slice(0, -1); // remove the trailing 'a'
  
  switch (modifier) {
    case 'e/i':
      return `${consonant}i/${consonant}e`;
    case 'o/u':
      return `${consonant}u/${consonant}o`;
    case 'none':
      return consonant;
    case 'a':
    default:
      return baseLatin;
  }
}
