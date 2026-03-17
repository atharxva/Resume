import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const bootText = [
    "AtharvaOS v1.0 (x86_64-pc-linux-gnu)",
    "Initializing kernel symbols... OK",
    "Checking CPU: 12th Gen Intel(R) Core(TM) i7-12700H @ 2.30GHz",
    "Allocating system memory: 16384 MB... OK",
    "Scanning Virtual File System... OK",
    "Detected Projects: Trading-App, Script-Trimmer, Kindle-Extractor...",
    "Detected Experience: Winvesta, LetsUpgrade, Playbox TV...",
    "Booting user session: atharva@portfolio",
    "Type 'help' to get started or press Tab for quick nav",
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootText.length) {
        setLines(prev => [...prev, bootText[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-tokyo-night-bg text-tokyo-night-text font-mono p-8 overflow-hidden z-50">
      <div className="max-w-3xl mx-auto space-y-1">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.1 }}
          >
            <span className="text-tokyo-night-accent opacity-50 mr-2">[{ (i + 1).toString().padStart(2, '0') }]</span>
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BootSequence;
