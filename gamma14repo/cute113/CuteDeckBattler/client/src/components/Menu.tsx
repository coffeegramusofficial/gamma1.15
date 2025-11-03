import { useCardGame } from '@/lib/stores/useCardGame';
import { useDeckBuilder } from '@/lib/stores/useDeckBuilder';
import { useAudio } from '@/lib/stores/useAudio';
import { motion } from 'framer-motion';
import { Target, Swords, Castle, Sparkles, Zap } from 'lucide-react';

export function Menu() {
  const { startGame, openDeckBuilder } = useCardGame();
  const { getActiveDeck } = useDeckBuilder();
  const { backgroundMusic, isMuted } = useAudio();

  const handleStartGame = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    startGame(getActiveDeck());
  };

  const handleOpenDeckBuilder = () => {
    if (backgroundMusic && isMuted === false && backgroundMusic.paused) {
      backgroundMusic.play().catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
    openDeckBuilder();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at center, #1a0f0f 0%, #000000 100%)' }}>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="text-7xl mb-4"
          style={{ 
            fontFamily: 'var(--font-title)',
            background: 'linear-gradient(135deg, #8B4513 0%, #CD853F 50%, #D4A574 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(139, 69, 19, 0.6)',
            fontWeight: 900,
            letterSpacing: '4px'
          }}
        >
          TOWER TACTICS
        </motion.h1>
        
        <p className="text-xl mb-8" style={{ fontFamily: 'var(--font-menu)', color: '#9B8B7E', letterSpacing: '3px' }}>
          Slavic & Norse Mythology Card Battle
        </p>

        <div className="bg-black/60 backdrop-blur-sm rounded p-8 mb-8 max-w-md mx-auto shadow-2xl border border-amber-900/40">
          <h2 className="text-lg mb-4" style={{ fontFamily: 'var(--font-menu)', color: '#CD853F', letterSpacing: '2px' }}>HOW TO PLAY</h2>
          <div className="text-left text-sm space-y-2" style={{ fontFamily: 'var(--font-body)', color: '#B8A99A' }}>
            <p className="flex items-center gap-2"><Target size={16} className="text-amber-700" /> <strong className="text-amber-600">Goal:</strong> Destroy enemy's main tower</p>
            <p className="flex items-center gap-2"><Swords size={16} className="text-amber-700" /> <strong className="text-amber-600">Strategy:</strong> Deploy units and attack</p>
            <p className="flex items-center gap-2"><Castle size={16} className="text-amber-700" /> <strong className="text-amber-600">Towers:</strong> Destroy side towers first</p>
            <p className="flex items-center gap-2"><Sparkles size={16} className="text-amber-700" /> <strong className="text-amber-600">Bonus Cards:</strong> Buff your units</p>
            <p className="flex items-center gap-2"><Zap size={16} className="text-amber-700" /> <strong className="text-amber-600">Supply:</strong> Increases each turn</p>
          </div>
        </div>

        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartGame}
            className="px-12 py-6 text-2xl font-bold text-amber-100 rounded shadow-2xl border-2 border-amber-900/60"
            style={{ 
              fontFamily: 'var(--font-menu)',
              background: 'linear-gradient(135deg, #4A2C2A 0%, #6B3E3E 100%)',
              boxShadow: '0 4px 20px rgba(139, 69, 19, 0.5)',
              letterSpacing: '2px'
            }}
          >
            QUICK PLAY
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenDeckBuilder}
            className="px-12 py-6 text-2xl font-bold text-amber-100 rounded shadow-2xl border-2 border-amber-900/60"
            style={{ 
              fontFamily: 'var(--font-menu)',
              background: 'linear-gradient(135deg, #2C1810 0%, #4A2C2A 100%)',
              boxShadow: '0 4px 20px rgba(139, 69, 19, 0.5)',
              letterSpacing: '2px'
            }}
          >
            DECK BUILDER
          </motion.button>
        </div>

        <div className="mt-8" style={{ color: '#6B5B4F', fontFamily: 'var(--font-body)' }}>
          <p className="text-sm">Featuring creatures from Slavic and Scandinavian mythology</p>
          <p className="text-xs mt-2">Baba Yaga • Leshy • Odin • Thor • Fenrir • Valkyrie & more</p>
        </div>
      </motion.div>
    </div>
  );
}
