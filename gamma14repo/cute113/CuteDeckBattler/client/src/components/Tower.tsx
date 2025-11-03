import { Tower as TowerType } from '@shared/cardGame';
import { motion } from 'framer-motion';
import { Castle, Building2, Skull } from 'lucide-react';

interface TowerProps {
  tower: TowerType;
  owner: 'player' | 'ai';
  onClick?: () => void;
  canAttack?: boolean;
}

export function Tower({ tower, owner, onClick, canAttack }: TowerProps) {
  const healthPercentage = (tower.currentHealth / tower.maxHealth) * 100;
  const isMain = tower.type === 'main';

  return (
    <motion.div
      whileHover={canAttack ? { scale: 1.05 } : {}}
      onClick={canAttack ? onClick : undefined}
      className={`
        relative
        ${canAttack ? 'cursor-pointer' : ''}
        ${tower.isDestroyed ? 'opacity-40' : ''}
      `}
      style={{ width: isMain ? '100px' : '70px', height: isMain ? '120px' : '90px' }}
    >
      <div 
        className="w-full h-full rounded-lg shadow-lg overflow-hidden border-4"
        style={{
          borderColor: owner === 'player' ? '#5A4A3A' : '#6B3E3E',
          background: `linear-gradient(135deg, ${owner === 'player' ? '#2C2416' : '#3A1F1F'} 0%, ${owner === 'player' ? '#3A2C1A' : '#4A2626'} 100%)`
        }}
      >
        <div className="p-2 h-full flex flex-col">
          <div className="bg-black/70 rounded px-2 py-1 mb-2 border border-amber-900/40">
            <div className="text-[10px] font-bold text-amber-200 text-center" style={{ fontFamily: 'var(--font-menu)', letterSpacing: '1px' }}>
              {isMain ? 'MAIN' : tower.position.toUpperCase()}
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            {tower.isDestroyed ? (
              <Skull className="w-10 h-10 text-red-600" />
            ) : isMain ? (
              <Castle className="w-10 h-10 text-amber-600" />
            ) : (
              <Building2 className="w-8 h-8 text-amber-700" />
            )}
          </div>

          {isMain && (
            <div className="bg-black/70 rounded px-2 py-1 text-center mb-1 border border-amber-900/40">
              <div className="text-xs font-bold text-amber-200">
                {tower.currentHealth}/{tower.maxHealth}
              </div>
            </div>
          )}

          <div className="bg-gray-800 h-3 rounded-full overflow-hidden border-2 border-gray-900 shadow-inner">
            <div 
              className={`h-full transition-all shadow-md ${
                healthPercentage > 50 ? 'bg-gradient-to-r from-green-400 to-green-600' : 
                healthPercentage > 25 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 
                'bg-gradient-to-r from-red-400 to-red-600'
              }`}
              style={{ width: `${healthPercentage}%` }}
            />
          </div>
          
          {!isMain && (
            <div className="text-[9px] text-center mt-0.5 font-bold text-amber-300">
              {tower.currentHealth}/{tower.maxHealth}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
