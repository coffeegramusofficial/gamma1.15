import { PlayedUnit } from '@shared/cardGame';
import { motion } from 'framer-motion';
import { Sword, Shield, Heart, Building2 } from 'lucide-react';

interface BattlefieldUnitProps {
  unit: PlayedUnit;
  onClick?: () => void;
  isSelected?: boolean;
  canAttack?: boolean;
}

export function BattlefieldUnit({ unit, onClick, isSelected, canAttack }: BattlefieldUnitProps) {
  const healthPercentage = (unit.currentHealth / unit.card.health) * 100;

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
    <motion.div
      initial={{ scale: 0, y: -50 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={canAttack ? { scale: 1.1 } : {}}
      onClick={onClick}
      className={`
        relative cursor-pointer
        ${isSelected ? 'ring-4 ring-yellow-400 rounded-lg' : ''}
        ${!canAttack && onClick ? 'cursor-not-allowed' : ''}
      `}
      style={{ width: '85px', height: '110px' }}
    >
      <div 
        className="w-full h-full rounded-lg shadow-lg overflow-hidden border-3"
        style={{ 
          borderColor: unit.owner === 'player' ? '#4A90E2' : '#E24A4A',
          background: `linear-gradient(135deg, ${unit.card.imageColor} 0%, ${unit.card.imageColor}cc 100%)`
        }}
      >
        <div className="p-1 h-full flex flex-col">
          <div className="bg-white/95 rounded px-1 py-0.5 mb-1">
            <div className="text-[9px] font-bold text-gray-800 truncate text-center">{unit.card.name}</div>
          </div>

          <div className="flex-1 flex items-center justify-center mb-1">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
            >
              {getCharacterIcon(unit.card.name)}
            </div>
          </div>

          <div className="flex justify-between items-center gap-0.5 px-0.5 mb-1">
            <div className="flex items-center gap-0.5">
              <Sword className="w-2.5 h-2.5 text-red-400" />
              <span className="text-[10px] font-bold text-white drop-shadow">{unit.currentAttack}</span>
            </div>
            <div className="flex items-center gap-0.5">
              <Shield className="w-2.5 h-2.5 text-blue-400" />
              <span className="text-[10px] font-bold text-white drop-shadow">{unit.currentDefense}</span>
            </div>
            <div className="flex items-center gap-0.5">
              <Heart className="w-2.5 h-2.5 text-green-400" />
              <span className="text-[10px] font-bold text-white drop-shadow">{unit.currentHealth}</span>
            </div>
            <div className="flex items-center gap-0.5">
              <Building2 className="w-2.5 h-2.5 text-amber-400" />
              <span className="text-[10px] font-bold text-white drop-shadow">{unit.currentBuildingDamage}</span>
            </div>
          </div>

          <div className="bg-gray-800 h-1.5 rounded-full overflow-hidden border border-gray-900">
            <div 
              className={`h-full transition-all ${
                healthPercentage > 50 ? 'bg-gradient-to-r from-green-400 to-green-600' : 
                healthPercentage > 25 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 
                'bg-gradient-to-r from-red-400 to-red-600'
              }`}
              style={{ width: `${healthPercentage}%` }}
            />
          </div>

          {unit.hasAttacked && (
            <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center rounded-lg">
              <div className="text-white text-[10px] font-bold bg-black/50 px-1.5 py-0.5 rounded">TIRED</div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
