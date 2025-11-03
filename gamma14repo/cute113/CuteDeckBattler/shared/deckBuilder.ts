import { GameCard, UnitCard, BonusCard } from './cardGame';

export interface PlayerCollection {
  unlockedCards: string[];
  customDecks: {
    [key: string]: GameCard[];
  };
  activeDeckId: string;
}

export const DEFAULT_DECK_ID = 'starter';

export function isValidDeck(deck: GameCard[]): boolean {
  if (deck.length !== 16) return false;
  
  const unitCards = deck.filter(c => c.type === 'unit');
  const bonusCards = deck.filter(c => c.type === 'bonus');
  
  return unitCards.length === 12 && bonusCards.length === 4;
}

export function createEmptyDeck(): GameCard[] {
  return [];
}
