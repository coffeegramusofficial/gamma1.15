import { GameCard, UnitCard, BonusCard } from '@shared/cardGame';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Info, Sword, Shield, Heart, Building2, Sparkles } from 'lucide-react';

interface CardProps {
  card: GameCard;
  onClick?: () => void;
  isSelected?: boolean;
  disabled?: boolean;
}

export function Card({ card, onClick, isSelected, disabled }: CardProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isUnit = card.type === 'unit';
  const unitCard = isUnit ? (card as UnitCard) : null;
  const bonusCard = !isUnit ? (card as BonusCard) : null;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#4A4A4A';
      case 'rare': return '#5A4A3A';
      case 'epic': return '#6B4423';
      case 'legendary': return '#8B6914';
      default: return '#3A3A3A';
    }
  };

  const getCharacterIcon = (cardName: string) => {
    const iconMap: { [key: string]: string } = {
      'Baba Yaga': '🧙‍♀️',
      'Leshy': '🌲',
      'Domovoi': '🏠',
      'Firebird': '🔥🦅',
      'Rusalka': '🧜‍♀️',
      'Vodyanoy': '🌊',
      'Odin': '👑',
      'Thor': '⚡',
      'Valkyrie': '🗡️',
      'Fenrir': '🐺',
      'Draugr': '💀',
      'Frost Giant': '❄️',
      'Zmey Gorynych': '🐉',
      'Kikimora': '🦆',
      'Loki': '🎭',
      'Berserker': '⚔️',
      'Bannik': '💨',
      'Troll': '🗿'
    };
    return iconMap[cardName] || '⚔️';
  };

  return (
    <>
      <motion.div
        whileHover={!disabled ? { scale: 1.05, y: -5 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        onClick={!disabled ? onClick : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          relative cursor-pointer select-none
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${isSelected ? 'ring-4 ring-amber-500' : ''}
        `}
        style={{ width: '110px', height: '150px' }}
      >
        <div 
          className="w-full h-full rounded-lg shadow-lg overflow-hidden border-3 transition-all"
          style={{ 
            borderColor: getRarityColor(card.rarity),
            background: `linear-gradient(135deg, ${card.imageColor}dd 0%, ${card.imageColor}99 100%)`,
            boxShadow: isHovered 
              ? `0 8px 16px rgba(0,0,0,0.5), 0 0 20px ${getRarityColor(card.rarity)}66` 
              : '0 4px 6px rgba(0,0,0,0.3)'
          }}
        >
          <div className="p-1.5 h-full flex flex-col">
            <div className="bg-gray-900/80 backdrop-blur-sm rounded px-1.5 py-0.5 mb-1.5 border border-gray-700">
              <div className="text-[10px] font-bold text-gray-100 truncate text-center">{card.name}</div>
            </div>

            <div className="flex-1 flex items-center justify-center mb-1.5 relative">
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl transition-all"
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.25)',
                  border: '2px solid rgba(255,255,255,0.2)'
                }}
              >
                {isUnit ? getCharacterIcon(card.name) : <Sparkles className="w-8 h-8 text-amber-300" />}
              </div>
            </div>

            {isUnit && unitCard && (
              <div className="flex justify-between items-center gap-1 px-1">
                <div className="flex items-center gap-0.5">
                  <Sword className="w-3 h-3 text-red-400" />
                  <span className="text-xs font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{unitCard.attack}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Shield className="w-3 h-3 text-blue-400" />
                  <span className="text-xs font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{unitCard.defense}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Heart className="w-3 h-3 text-green-400" />
                  <span className="text-xs font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{unitCard.health}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Building2 className="w-3 h-3 text-amber-400" />
                  <span className="text-xs font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{unitCard.buildingDamage}</span>
                </div>
              </div>
            )}

            {!isUnit && bonusCard && (
              <div className="bg-gradient-to-br from-amber-900 to-amber-950 rounded-lg px-2 py-1.5 text-center shadow-lg border border-amber-700/50">
                <div className="text-base font-bold text-amber-100">+{bonusCard.bonusAmount}</div>
                <div className="text-[9px] text-amber-300 uppercase font-semibold">{bonusCard.bonusType.replace('_', ' ')}</div>
              </div>
            )}

            <div className="absolute top-1.5 right-1.5 bg-gradient-to-br from-amber-900 to-amber-950 rounded-full w-6 h-6 flex items-center justify-center shadow-lg border-2 border-amber-700/50">
              <span className="text-xs font-bold text-amber-100">{card.supplyCost}</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowInfo(true);
              }}
              className="absolute bottom-1.5 right-1.5 bg-gray-900/90 hover:bg-gray-800 backdrop-blur-sm rounded-full w-5 h-5 flex items-center justify-center shadow-md border border-gray-600 transition-colors z-10"
              aria-label="Card information"
            >
              <Info className="w-3 h-3 text-gray-200" />
            </button>
          </div>

          {isHovered && (
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full bg-gray-900/95 backdrop-blur-sm text-white text-[10px] px-2 py-1.5 rounded-md shadow-xl border border-gray-700 whitespace-nowrap z-50 pointer-events-none">
              <div className="font-semibold mb-1 text-gray-300">{card.description}</div>
              {isUnit && unitCard?.ability && (
                <div className="text-amber-400 font-bold">
                  {unitCard.ability.name}: <span className="text-gray-300 font-normal">{unitCard.ability.description}</span>
                </div>
              )}
              {!isUnit && bonusCard && (
                <div className="text-amber-400 font-bold">
                  Target: <span className="text-gray-300 font-normal capitalize">{bonusCard.targetType}</span>
                </div>
              )}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 border-l border-t border-gray-700 rotate-45"></div>
            </div>
          )}
        </div>
      </motion.div>

      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="bg-gray-900 border-gray-700 text-gray-100 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <span className="text-3xl">{isUnit ? getCharacterIcon(card.name) : <Sparkles className="w-8 h-8 text-amber-300" />}</span>
              {card.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase`}
                style={{ 
                  backgroundColor: getRarityColor(card.rarity),
                  color: 'white'
                }}
              >
                {card.rarity}
              </span>
              <span className="text-gray-400">Cost: <span className="text-amber-400 font-bold">{card.supplyCost}</span></span>
            </div>

            <div className="text-sm text-gray-300">
              {card.description}
            </div>

            {isUnit && unitCard && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Sword className="w-3 h-3" /> Attack</div>
                    <div className="text-2xl font-bold text-red-400">{unitCard.attack}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Shield className="w-3 h-3" /> Defense</div>
                    <div className="text-2xl font-bold text-blue-400">{unitCard.defense}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Heart className="w-3 h-3" /> Health</div>
                    <div className="text-2xl font-bold text-green-400">{unitCard.health}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <div className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Building2 className="w-3 h-3" /> Building Damage</div>
                    <div className="text-2xl font-bold text-amber-400">{unitCard.buildingDamage}</div>
                  </div>
                </div>

                {unitCard.ability && (
                  <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 p-3 rounded-lg border border-amber-700/50">
                    <div className="text-sm font-bold text-amber-400 mb-1">{unitCard.ability.name}</div>
                    <div className="text-xs text-gray-300">{unitCard.ability.description}</div>
                  </div>
                )}
              </div>
            )}

            {!isUnit && bonusCard && (
              <div className="space-y-3">
                <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 p-4 rounded-lg border border-amber-700/50">
                  <div className="text-xs text-gray-400 mb-1">Bonus Amount</div>
                  <div className="text-3xl font-bold text-amber-400">+{bonusCard.bonusAmount}</div>
                  <div className="text-sm text-amber-300 mt-2 uppercase font-semibold">
                    {bonusCard.bonusType.replace('_', ' ')}
                  </div>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                  <div className="text-xs text-gray-400 mb-1">Target Type</div>
                  <div className="text-lg font-bold text-gray-200 capitalize">{bonusCard.targetType}</div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
