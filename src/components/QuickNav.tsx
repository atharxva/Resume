import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTerminal } from '../context/TerminalContext';
import { parseCommand } from '../utils/commandParser';

const QuickNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentPath, pushOutput, setCurrentPath, clearOutput, setTheme, addXP, pushHistory } = useTerminal();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const runCmd = (cmd: string) => {
    setIsOpen(false);
    pushOutput(
      <div className="flex gap-2">
        <span className="text-tokyo-night-accent font-bold">$</span>
        <span>{cmd}</span>
      </div>
    );
    parseCommand(cmd, currentPath, pushOutput, setCurrentPath, clearOutput, setTheme, addXP);
    pushHistory(cmd);
  };

  const buttons = [
    { label: 'About', cmd: 'whoami' },
    { label: 'Skills', cmd: 'skills' },
    { label: 'Experience', cmd: 'experience' },
    { label: 'Projects', cmd: 'projects' },
    { label: 'Contact', cmd: 'contact' },
    { label: 'Resume', cmd: 'resume' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-tokyo-night-bg/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-[#1e1f2b] border border-tokyo-night-accent/30 p-8 rounded-xl shadow-2xl max-w-2xl w-full"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6 text-center text-tokyo-night-accent underline decoration-tokyo-night-accent/50 underline-offset-8">
              Quick Navigation
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {buttons.map(btn => (
                <button
                  key={btn.label}
                  className="p-4 bg-white/5 hover:bg-tokyo-night-accent hover:text-tokyo-night-bg transition-all rounded-lg font-bold border border-white/10"
                  onClick={() => runCmd(btn.cmd)}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <p className="mt-8 text-center text-xs opacity-50">
              Press [Esc] or [Tab] to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuickNav;
