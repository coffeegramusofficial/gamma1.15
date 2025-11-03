export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type CardType = 'unit' | 'bonus';
export type BonusType = 'attack' | 'defense' | 'health' | 'building_damage';

export interface Card {
  id: string;
  name: string;
  type: CardType;
  rarity: CardRarity;
  supplyCost: number;
  description: string;
  imageColor: string;
}

export interface UnitCard extends Card {
  type: 'unit';
  attack: number;
  defense: number;
  health: number;
  buildingDamage: number;
  ability?: {
    name: string;
    description: string;
    effect: string;
  };
}

export interface BonusCard extends Card {
  type: 'bonus';
  bonusType: BonusType;
  bonusAmount: number;
  targetType: 'single' | 'all';
}

export type GameCard = UnitCard | BonusCard;

export interface PlayedUnit {
  instanceId: string;
  card: UnitCard;
  currentHealth: number;
  currentAttack: number;
  currentDefense: number;
  currentBuildingDamage: number;
  hasAttacked: boolean;
  owner: 'player' | 'ai';
}

export interface Tower {
  id: string;
  type: 'main' | 'side';
  position: 'left' | 'right' | 'center';
  maxHealth: number;
  currentHealth: number;
  isDestroyed: boolean;
}

export interface PlayerState {
  currentSupply: number;
  maxSupply: number;
  hand: GameCard[];
  deck: GameCard[];
  towers: Tower[];
}

export interface GameState {
  phase: 'menu' | 'deck_builder' | 'playing' | 'victory' | 'defeat';
  turn: 'player' | 'ai';
  turnNumber: number;
  player: PlayerState;
  ai: PlayerState;
  battlefield: PlayedUnit[];
  selectedCard: GameCard | null;
  selectedUnit: PlayedUnit | null;
  combatLog: string[];
}
