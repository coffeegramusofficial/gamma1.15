import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { GameState, PlayerState, GameCard, UnitCard, PlayedUnit, Tower, BonusCard } from '@shared/cardGame';
import { getDefaultDeck } from '@shared/cardDatabase';

function shuffleDeck(deck: GameCard[]): GameCard[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function createTowers(): Tower[] {
  return [
    {
      id: 'left',
      type: 'side',
      position: 'left',
      maxHealth: 15,
      currentHealth: 15,
      isDestroyed: false
    },
    {
      id: 'center',
      type: 'main',
      position: 'center',
      maxHealth: 25,
      currentHealth: 25,
      isDestroyed: false
    },
    {
      id: 'right',
      type: 'side',
      position: 'right',
      maxHealth: 15,
      currentHealth: 15,
      isDestroyed: false
    }
  ];
}

function createInitialPlayerState(customDeck?: GameCard[]): PlayerState {
  const deckToUse = customDeck || getDefaultDeck();
  const deck = shuffleDeck(deckToUse);
  const hand = deck.slice(0, 4);
  const remainingDeck = deck.slice(4);
  
  return {
    currentSupply: 3,
    maxSupply: 3,
    hand,
    deck: remainingDeck,
    towers: createTowers()
  };
}

interface CardGameState extends GameState {
  startGame: (customDeck?: GameCard[]) => void;
  openDeckBuilder: () => void;
  backToMenu: () => void;
  endTurn: () => void;
  playCard: (card: GameCard) => void;
  playBonusCard: (bonus: BonusCard, target: PlayedUnit) => void;
  selectCard: (card: GameCard | null) => void;
  selectUnit: (unit: PlayedUnit | null) => void;
  attackWithUnit: (unit: PlayedUnit, target: PlayedUnit | Tower) => void;
  aiTakeTurn: () => void;
  addLog: (message: string) => void;
  resetGame: () => void;
}

export const useCardGame = create<CardGameState>()(
  subscribeWithSelector((set, get) => ({
    phase: 'menu',
    turn: 'player',
    turnNumber: 1,
    player: createInitialPlayerState(),
    ai: createInitialPlayerState(),
    battlefield: [],
    selectedCard: null,
    selectedUnit: null,
    combatLog: [],

    startGame: (customDeck?: GameCard[]) => {
      set({
        phase: 'playing',
        turn: 'player',
        turnNumber: 1,
        player: createInitialPlayerState(customDeck),
        ai: createInitialPlayerState(),
        battlefield: [],
        selectedCard: null,
        selectedUnit: null,
        combatLog: ['Game started! Your turn.']
      });
    },

    openDeckBuilder: () => {
      set({ phase: 'deck_builder' });
    },

    backToMenu: () => {
      set({ phase: 'menu' });
    },

    addLog: (message: string) => {
      set((state) => ({
        combatLog: [...state.combatLog.slice(-9), message]
      }));
    },

    selectCard: (card: GameCard | null) => {
      set({ selectedCard: card, selectedUnit: null });
    },

    selectUnit: (unit: PlayedUnit | null) => {
      set({ selectedUnit: unit, selectedCard: null });
    },

    playCard: (card: GameCard) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing') return;
      if (card.type !== 'unit') return;
      
      const unitCard = card as UnitCard;
      
      if (state.player.currentSupply < card.supplyCost) {
        get().addLog('Not enough supply!');
        return;
      }

      const newUnit: PlayedUnit = {
        instanceId: `unit_${Date.now()}_${Math.random()}`,
        card: unitCard,
        currentHealth: unitCard.health,
        currentAttack: unitCard.attack,
        currentDefense: unitCard.defense,
        currentBuildingDamage: unitCard.buildingDamage,
        hasAttacked: false,
        owner: 'player'
      };

      set((state) => ({
        player: {
          ...state.player,
          currentSupply: state.player.currentSupply - card.supplyCost,
          hand: state.player.hand.filter(c => c !== card)
        },
        battlefield: [...state.battlefield, newUnit],
        selectedCard: null
      }));

      get().addLog(`Played ${unitCard.name}`);
    },

    playBonusCard: (bonus: BonusCard, target: PlayedUnit) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing') return;
      if (target.owner !== 'player') return;
      
      if (state.player.currentSupply < bonus.supplyCost) {
        get().addLog('Not enough supply!');
        return;
      }

      set((state) => ({
        player: {
          ...state.player,
          currentSupply: state.player.currentSupply - bonus.supplyCost,
          hand: state.player.hand.filter(c => c !== bonus)
        },
        battlefield: state.battlefield.map(unit => {
          if (unit.instanceId === target.instanceId) {
            const updated = { ...unit };
            switch (bonus.bonusType) {
              case 'attack':
                updated.currentAttack += bonus.bonusAmount;
                break;
              case 'defense':
                updated.currentDefense += bonus.bonusAmount;
                break;
              case 'health':
                updated.currentHealth = Math.min(unit.card.health + 3, updated.currentHealth + bonus.bonusAmount);
                break;
              case 'building_damage':
                updated.currentBuildingDamage += bonus.bonusAmount;
                break;
            }
            return updated;
          }
          return unit;
        }),
        selectedCard: null
      }));

      get().addLog(`Used ${bonus.name} on ${target.card.name}`);
    },

    attackWithUnit: (attacker: PlayedUnit, target: PlayedUnit | Tower) => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing') return;
      if (attacker.owner !== 'player' || attacker.hasAttacked) return;

      if ('currentHealth' in target && 'card' in target) {
        const defender = target as PlayedUnit;
        if (defender.owner === 'player') return;

        const damageToDefender = Math.max(0, attacker.currentAttack - defender.currentDefense);
        const damageToAttacker = Math.max(0, defender.currentAttack - attacker.currentDefense);

        set((state) => ({
          battlefield: state.battlefield
            .map(unit => {
              if (unit.instanceId === attacker.instanceId) {
                return { ...unit, currentHealth: unit.currentHealth - damageToAttacker, hasAttacked: true };
              }
              if (unit.instanceId === defender.instanceId) {
                return { ...unit, currentHealth: unit.currentHealth - damageToDefender };
              }
              return unit;
            })
            .filter(unit => unit.currentHealth > 0),
          selectedUnit: null
        }));

        get().addLog(`${attacker.card.name} attacked ${defender.card.name}`);
      } else {
        const tower = target as Tower;
        const enemyUnits = state.battlefield.filter(u => u.owner === 'ai');
        
        if (enemyUnits.length > 0) {
          get().addLog('Clear enemy units first!');
          return;
        }

        if (tower.type === 'main') {
          const sideTowersDestroyed = state.ai.towers
            .filter(t => t.type === 'side')
            .every(t => t.isDestroyed);
          
          if (!sideTowersDestroyed) {
            get().addLog('Destroy side towers first!');
            return;
          }
        }

        const damage = attacker.currentBuildingDamage;

        set((state) => ({
          ai: {
            ...state.ai,
            towers: state.ai.towers.map(t => {
              if (t.id === tower.id) {
                const newHealth = Math.max(0, t.currentHealth - damage);
                return {
                  ...t,
                  currentHealth: newHealth,
                  isDestroyed: newHealth === 0
                };
              }
              return t;
            })
          },
          battlefield: state.battlefield.map(unit =>
            unit.instanceId === attacker.instanceId ? { ...unit, hasAttacked: true } : unit
          ),
          selectedUnit: null
        }));

        get().addLog(`${attacker.card.name} damaged ${tower.position} tower for ${damage}`);

        const mainTower = get().ai.towers.find(t => t.type === 'main');
        if (mainTower?.isDestroyed) {
          set({ phase: 'victory' });
          get().addLog('Victory! You destroyed the main tower!');
        }
      }
    },

    endTurn: () => {
      const state = get();
      if (state.turn !== 'player' || state.phase !== 'playing') return;

      set((state) => ({
        turn: 'ai',
        battlefield: state.battlefield.map(unit => ({ ...unit, hasAttacked: false })),
        selectedCard: null,
        selectedUnit: null
      }));

      get().addLog("AI's turn...");
      
      setTimeout(() => {
        get().aiTakeTurn();
      }, 1000);
    },

    aiTakeTurn: () => {
      let currentState = get();
      let attempts = 0;
      const maxAttempts = 10;
      
      while (attempts < maxAttempts) {
        currentState = get();
        const playableCards = currentState.ai.hand.filter(c => c.supplyCost <= currentState.ai.currentSupply && c.type === 'unit');
        
        if (playableCards.length === 0 || currentState.ai.currentSupply < 2) break;

        const cardToPlay = playableCards[Math.floor(Math.random() * playableCards.length)] as UnitCard;

        const newUnit: PlayedUnit = {
          instanceId: `ai_unit_${Date.now()}_${Math.random()}`,
          card: cardToPlay,
          currentHealth: cardToPlay.health,
          currentAttack: cardToPlay.attack,
          currentDefense: cardToPlay.defense,
          currentBuildingDamage: cardToPlay.buildingDamage,
          hasAttacked: false,
          owner: 'ai'
        };

        set((state) => ({
          ai: {
            ...state.ai,
            currentSupply: state.ai.currentSupply - cardToPlay.supplyCost,
            hand: state.ai.hand.filter(c => c !== cardToPlay)
          },
          battlefield: [...state.battlefield, newUnit]
        }));

        get().addLog(`AI played ${cardToPlay.name}`);
        attempts++;
      }

      const aiUnits = get().battlefield.filter(u => u.owner === 'ai' && !u.hasAttacked);
      const playerUnits = get().battlefield.filter(u => u.owner === 'player');

      for (const aiUnit of aiUnits) {
        if (playerUnits.length > 0) {
          const target = playerUnits[Math.floor(Math.random() * playerUnits.length)];
          const damageToTarget = Math.max(0, aiUnit.currentAttack - target.currentDefense);
          const damageToAI = Math.max(0, target.currentAttack - aiUnit.currentDefense);

          set((state) => ({
            battlefield: state.battlefield
              .map(unit => {
                if (unit.instanceId === aiUnit.instanceId) {
                  return { ...unit, currentHealth: unit.currentHealth - damageToAI, hasAttacked: true };
                }
                if (unit.instanceId === target.instanceId) {
                  return { ...unit, currentHealth: unit.currentHealth - damageToTarget };
                }
                return unit;
              })
              .filter(unit => unit.currentHealth > 0)
          }));

          get().addLog(`AI's ${aiUnit.card.name} attacked ${target.card.name}`);
        } else {
          const playerTowers = get().player.towers.filter(t => !t.isDestroyed);
          const sideTowers = playerTowers.filter(t => t.type === 'side');
          
          let targetTower: Tower | undefined;
          if (sideTowers.length > 0) {
            targetTower = sideTowers[Math.floor(Math.random() * sideTowers.length)];
          } else {
            targetTower = playerTowers.find(t => t.type === 'main');
          }

          if (targetTower) {
            const damage = aiUnit.currentBuildingDamage;

            set((state) => ({
              player: {
                ...state.player,
                towers: state.player.towers.map(t => {
                  if (t.id === targetTower.id) {
                    const newHealth = Math.max(0, t.currentHealth - damage);
                    return {
                      ...t,
                      currentHealth: newHealth,
                      isDestroyed: newHealth === 0
                    };
                  }
                  return t;
                })
              },
              battlefield: state.battlefield.map(unit =>
                unit.instanceId === aiUnit.instanceId ? { ...unit, hasAttacked: true } : unit
              )
            }));

            get().addLog(`AI attacked your ${targetTower.position} tower for ${damage}`);

            const mainTower = get().player.towers.find(t => t.type === 'main');
            if (mainTower?.isDestroyed) {
              set({ phase: 'defeat' });
              get().addLog('Defeat! Your main tower was destroyed!');
              return;
            }
          }
        }
      }

      setTimeout(() => {
        const newTurnNumber = get().turnNumber + 1;
        const newMaxSupply = Math.min(12, 3 + (newTurnNumber - 1) * 4);

        set((state) => {
          const playerDrawn = state.player.deck.length > 0 ? [state.player.deck[0]] : [];
          const aiDrawn = state.ai.deck.length > 0 ? [state.ai.deck[0]] : [];

          return {
            turn: 'player',
            turnNumber: newTurnNumber,
            player: {
              ...state.player,
              currentSupply: newMaxSupply,
              maxSupply: newMaxSupply,
              hand: [...state.player.hand, ...playerDrawn],
              deck: state.player.deck.slice(1)
            },
            ai: {
              ...state.ai,
              currentSupply: newMaxSupply,
              maxSupply: newMaxSupply,
              hand: [...state.ai.hand, ...aiDrawn],
              deck: state.ai.deck.slice(1)
            },
            battlefield: state.battlefield.map(unit => ({ ...unit, hasAttacked: false }))
          };
        });

        get().addLog(`Turn ${newTurnNumber} - Your turn`);
      }, 500);
    },

    resetGame: () => {
      set({
        phase: 'menu',
        turn: 'player',
        turnNumber: 1,
        player: createInitialPlayerState(),
        ai: createInitialPlayerState(),
        battlefield: [],
        selectedCard: null,
        selectedUnit: null,
        combatLog: []
      });
    }
  }))
);
