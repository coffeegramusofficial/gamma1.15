import { useCardGame } from '@/lib/stores/useCardGame';
import { Card } from './Card';
import { BattlefieldUnit } from './BattlefieldUnit';
import { Tower } from './Tower';
import { BonusCard, Tower as TowerType } from '@shared/cardGame';
import { motion, AnimatePresence } from 'framer-motion';

export function GameUI() {
  const {
    phase,
    turn,
    turnNumber,
    player,
    ai,
    battlefield,
    selectedCard,
    selectedUnit,
    combatLog,
    selectCard,
    selectUnit,
    playCard,
    playBonusCard,
    attackWithUnit,
    endTurn
  } = useCardGame();

  if (phase !== 'playing' && phase !== 'victory' && phase !== 'defeat') {
    return null;
  }

  const playerUnits = battlefield.filter(u => u.owner === 'player');
  const aiUnits = battlefield.filter(u => u.owner === 'ai');
  const canEndTurn = turn === 'player';

  const handleCardClick = (card: typeof selectedCard) => {
    if (!card || turn !== 'player') return;
    
    if (player.currentSupply < card.supplyCost) {
      return;
    }

    if (card.type === 'unit') {
      selectCard(selectedCard?.id === card.id ? null : card);
    } else {
      selectCard(card);
    }
  };

  const handlePlayCard = () => {
    if (!selectedCard || turn !== 'player') return;
    
    if (selectedCard.type === 'unit') {
      playCard(selectedCard);
    }
  };

  const handleUnitClick = (unit: typeof selectedUnit) => {
    if (!unit || turn !== 'player') return;

    if (selectedCard?.type === 'bonus') {
      if (unit.owner === 'player') {
        playBonusCard(selectedCard as BonusCard, unit);
      }
      return;
    }

    if (unit.owner === 'player' && !unit.hasAttacked) {
      selectUnit(selectedUnit?.instanceId === unit.instanceId ? null : unit);
    } else if (unit.owner === 'ai' && selectedUnit) {
      attackWithUnit(selectedUnit, unit);
    }
  };

  const handleTowerClick = (tower: TowerType) => {
    if (!selectedUnit || turn !== 'player' || selectedUnit.hasAttacked) return;
    attackWithUnit(selectedUnit, tower);
  };

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at center, #1a0f0f 0%, #000000 100%)' }}>
      <div className="flex-1 flex flex-col">
        <div className="p-4 bg-black/80 backdrop-blur-sm shadow-lg flex justify-between items-center border-b border-amber-900/30">
          <div className="flex gap-4">
            <div className="bg-amber-950/50 border border-amber-900/40 rounded px-4 py-2">
              <div className="text-xs text-amber-600 font-semibold" style={{ fontFamily: 'var(--font-menu)' }}>TURN</div>
              <div className="text-lg font-bold text-amber-200">{turnNumber}</div>
            </div>
            <div className="bg-amber-950/50 border border-amber-900/40 rounded px-4 py-2">
              <div className="text-xs text-amber-600 font-semibold" style={{ fontFamily: 'var(--font-menu)' }}>SUPPLY</div>
              <div className="text-lg font-bold text-amber-200">{player.currentSupply}/{player.maxSupply}</div>
            </div>
            <div className="bg-amber-950/50 border border-amber-900/40 rounded px-4 py-2">
              <div className="text-xs text-amber-600 font-semibold" style={{ fontFamily: 'var(--font-menu)' }}>DECK</div>
              <div className="text-lg font-bold text-amber-200">{player.deck.length}</div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-menu)', color: turn === 'player' ? '#D4A574' : '#8B4513', letterSpacing: '2px' }}>
              {turn === 'player' ? 'YOUR TURN' : "AI'S TURN"}
            </div>
          </div>

          <button
            onClick={endTurn}
            disabled={!canEndTurn}
            className={`
              px-6 py-3 rounded font-bold text-amber-100 shadow-lg border
              ${canEndTurn 
                ? 'bg-gradient-to-r from-amber-900 to-amber-950 hover:from-amber-800 hover:to-amber-900 border-amber-700/50 cursor-pointer' 
                : 'bg-gray-900 border-gray-800 cursor-not-allowed opacity-50'
              }
            `}
            style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
          >
            End Turn
          </button>
        </div>

        <div className="flex-1 flex flex-col px-4 py-2">
          <div className="flex justify-center gap-4 mb-4">
            {ai.towers.map(tower => (
              <Tower 
                key={tower.id} 
                tower={tower} 
                owner="ai"
                onClick={() => handleTowerClick(tower)}
                canAttack={!!selectedUnit && !selectedUnit.hasAttacked && aiUnits.length === 0}
              />
            ))}
          </div>

          <div className="flex justify-center gap-2 mb-4 min-h-[110px]">
            <AnimatePresence>
              {aiUnits.map(unit => (
                <BattlefieldUnit
                  key={unit.instanceId}
                  unit={unit}
                  onClick={() => handleUnitClick(unit)}
                  canAttack={!!selectedUnit && !selectedUnit.hasAttacked}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="flex-1 flex items-center justify-center">
            {selectedCard?.type === 'unit' && (
              <button
                onClick={handlePlayCard}
                className="px-8 py-4 bg-gradient-to-r from-amber-900 to-amber-950 text-amber-100 rounded font-bold shadow-lg hover:from-amber-800 hover:to-amber-900 border border-amber-700/50"
                style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
              >
                DEPLOY {selectedCard.name.toUpperCase()}
              </button>
            )}
            {selectedCard?.type === 'bonus' && (
              <div className="text-lg font-bold text-amber-300" style={{ fontFamily: 'var(--font-body)' }}>
                Select a friendly unit to buff
              </div>
            )}
          </div>

          <div className="flex justify-center gap-2 mb-4 min-h-[110px]">
            <AnimatePresence>
              {playerUnits.map(unit => (
                <BattlefieldUnit
                  key={unit.instanceId}
                  unit={unit}
                  onClick={() => handleUnitClick(unit)}
                  isSelected={selectedUnit?.instanceId === unit.instanceId}
                  canAttack={!unit.hasAttacked && turn === 'player'}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mb-4">
            {player.towers.map(tower => (
              <Tower key={tower.id} tower={tower} owner="player" />
            ))}
          </div>
        </div>

        <div className="bg-black/80 backdrop-blur-sm shadow-lg p-4 border-t border-amber-900/30">
          <div className="flex gap-2 justify-center mb-2">
            {player.hand.map((card, idx) => (
              <Card
                key={`${card.id}-${idx}`}
                card={card}
                onClick={() => handleCardClick(card)}
                isSelected={selectedCard?.id === card.id}
                disabled={player.currentSupply < card.supplyCost || turn !== 'player'}
              />
            ))}
          </div>
          
          <div className="bg-gray-800/70 border border-gray-700 rounded-lg p-2 h-20 overflow-y-auto">
            <div className="text-xs text-gray-300 space-y-0.5">
              {combatLog.slice(-5).map((log, idx) => (
                <div key={idx}>{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {(phase === 'victory' || phase === 'defeat') && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-gray-900 border-2 rounded-2xl p-8 shadow-2xl text-center"
            style={{ borderColor: phase === 'victory' ? '#10b981' : '#ef4444' }}
          >
            <div className={`text-6xl font-bold mb-4 ${phase === 'victory' ? 'text-amber-400' : 'text-red-600'}`} style={{ fontFamily: 'var(--font-title)', letterSpacing: '4px' }}>
              {phase === 'victory' ? 'VICTORY!' : 'DEFEAT!'}
            </div>
            <div className="text-2xl mb-6 text-amber-200" style={{ fontFamily: 'var(--font-body)' }}>
              {phase === 'victory' 
                ? 'You destroyed the enemy main tower!' 
                : 'Your main tower was destroyed!'
              }
            </div>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-gradient-to-r from-amber-900 to-amber-950 text-amber-100 rounded font-bold shadow-lg hover:from-amber-800 hover:to-amber-900 border border-amber-700/50"
              style={{ fontFamily: 'var(--font-menu)', letterSpacing: '2px' }}
            >
              PLAY AGAIN
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
