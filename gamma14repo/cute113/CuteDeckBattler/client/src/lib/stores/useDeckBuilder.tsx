import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameCard, UnitCard, BonusCard } from '@shared/cardGame';
import { ALL_CARDS, UNIT_CARDS, BONUS_CARDS, getDefaultDeck } from '@shared/cardDatabase';
import { PlayerCollection, DEFAULT_DECK_ID, isValidDeck } from '@shared/deckBuilder';

interface DeckBuilderState {
  collection: PlayerCollection;
  currentDeck: GameCard[];
  lootboxCount: number;
  
  initializeCollection: () => void;
  addCardToDeck: (card: GameCard) => boolean;
  removeCardFromDeck: (card: GameCard) => void;
  saveDeck: (name: string) => void;
  loadDeck: (deckId: string) => void;
  resetDeck: () => void;
  getActiveDeck: () => GameCard[];
  openLootbox: () => GameCard[];
  unlockCard: (cardId: string) => void;
  isCardUnlocked: (cardId: string) => boolean;
  addLootbox: () => void;
}

const INITIAL_UNLOCKED_CARDS = getDefaultDeck().map(c => c.id);

export const useDeckBuilder = create<DeckBuilderState>()(
  persist(
    (set, get) => ({
      collection: {
        unlockedCards: INITIAL_UNLOCKED_CARDS,
        customDecks: {
          [DEFAULT_DECK_ID]: getDefaultDeck()
        },
        activeDeckId: DEFAULT_DECK_ID
      },
      currentDeck: [],
      lootboxCount: 1,

      initializeCollection: () => {
        const defaultDeck = getDefaultDeck();
        set({
          collection: {
            unlockedCards: INITIAL_UNLOCKED_CARDS,
            customDecks: {
              [DEFAULT_DECK_ID]: defaultDeck
            },
            activeDeckId: DEFAULT_DECK_ID
          },
          currentDeck: [...defaultDeck],
          lootboxCount: 1
        });
      },

      addCardToDeck: (card: GameCard): boolean => {
        const state = get();
        const currentCount = state.currentDeck.filter(c => c.id === card.id).length;
        const maxCopies = 2;
        
        if (currentCount >= maxCopies) return false;
        
        const unitCount = state.currentDeck.filter(c => c.type === 'unit').length;
        const bonusCount = state.currentDeck.filter(c => c.type === 'bonus').length;
        
        if (card.type === 'unit' && unitCount >= 12) return false;
        if (card.type === 'bonus' && bonusCount >= 4) return false;
        
        set({
          currentDeck: [...state.currentDeck, card]
        });
        return true;
      },

      removeCardFromDeck: (card: GameCard) => {
        set((state) => {
          const index = state.currentDeck.findIndex(c => c.id === card.id);
          if (index === -1) return state;
          
          const newDeck = [...state.currentDeck];
          newDeck.splice(index, 1);
          return { currentDeck: newDeck };
        });
      },

      saveDeck: (name: string) => {
        const state = get();
        if (!isValidDeck(state.currentDeck)) {
          console.error('Invalid deck: must have 12 units and 4 bonus cards');
          return;
        }
        
        const deckId = name.toLowerCase().replace(/\s+/g, '_');
        
        set((state) => ({
          collection: {
            ...state.collection,
            customDecks: {
              ...state.collection.customDecks,
              [deckId]: [...state.currentDeck]
            },
            activeDeckId: deckId
          }
        }));
      },

      loadDeck: (deckId: string) => {
        const state = get();
        const deck = state.collection.customDecks[deckId];
        
        if (deck) {
          set({
            currentDeck: [...deck],
            collection: {
              ...state.collection,
              activeDeckId: deckId
            }
          });
        }
      },

      resetDeck: () => {
        set({ currentDeck: [] });
      },

      getActiveDeck: () => {
        const state = get();
        const activeDeck = state.collection.customDecks[state.collection.activeDeckId];
        return activeDeck || getDefaultDeck();
      },

      openLootbox: () => {
        const state = get();
        if (state.lootboxCount <= 0) return [];
        
        const lockedCards = ALL_CARDS.filter(c => !state.collection.unlockedCards.includes(c.id));
        if (lockedCards.length === 0) return [];
        
        const cardsToUnlock: GameCard[] = [];
        const numCards = Math.min(3, lockedCards.length);
        
        const rarityWeights = {
          common: 50,
          rare: 30,
          epic: 15,
          legendary: 5
        };
        
        for (let i = 0; i < numCards; i++) {
          const totalWeight = lockedCards.reduce((sum, card) => sum + rarityWeights[card.rarity], 0);
          let random = Math.random() * totalWeight;
          
          let selectedCard = lockedCards[0];
          for (const card of lockedCards) {
            random -= rarityWeights[card.rarity];
            if (random <= 0) {
              selectedCard = card;
              break;
            }
          }
          
          if (!state.collection.unlockedCards.includes(selectedCard.id)) {
            cardsToUnlock.push(selectedCard);
            set((state) => ({
              collection: {
                ...state.collection,
                unlockedCards: [...state.collection.unlockedCards, selectedCard.id]
              }
            }));
          }
        }
        
        set((state) => ({ lootboxCount: state.lootboxCount - 1 }));
        return cardsToUnlock;
      },

      unlockCard: (cardId: string) => {
        set((state) => ({
          collection: {
            ...state.collection,
            unlockedCards: [...state.collection.unlockedCards, cardId]
          }
        }));
      },

      isCardUnlocked: (cardId: string) => {
        const state = get();
        return state.collection.unlockedCards.includes(cardId);
      },

      addLootbox: () => {
        set((state) => ({ lootboxCount: state.lootboxCount + 1 }));
      }
    }),
    {
      name: 'deck-builder-storage'
    }
  )
);
