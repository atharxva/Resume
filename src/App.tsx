import React, { useState, useEffect } from 'react';
import Shell from './components/Shell';
import HintBar from './components/HintBar';
import BootSequence from './components/BootSequence';
import QuickNav from './components/QuickNav';
import MatrixRain from './components/MatrixRain';
import HireMeSequence from './components/HireMeSequence';
import { useTerminal } from './context/TerminalContext';

function App() {
  const { booting, setBooting, theme, pushOutput } = useTerminal();
  const [showMatrix, setShowMatrix] = useState(false);
  const [showHireMe, setShowHireMe] = useState(false);

  useEffect(() => {
    (window as any).triggerMatrix = () => setShowMatrix(true);
    (window as any).triggerHireMe = () => setShowHireMe(true);
  }, []);
  
  useEffect(() => {
    // Add theme class to body and remove previous ones
    const validThemes = ['dracula', 'nord', 'gruvbox', 'matrix'];
    document.body.classList.remove(...validThemes);
    if (theme && validThemes.includes(theme)) {
      document.body.classList.add(theme);
    }
  }, [theme]);

  return (
    <div className={`h-screen w-full flex flex-col bg-tokyo-night-bg selection:bg-tokyo-night-accent/30 transition-colors duration-300`}>
      {booting ? (
        <BootSequence onComplete={() => setBooting(false)} />
      ) : (
        <>
          {/* Window Chrome */}
          <div className="h-8 bg-black/40 flex items-center px-4 gap-2 border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="flex-1 text-center text-xs font-mono opacity-50">
              atharva-os — bash
            </div>
          </div>
          
          <Shell />
          {showHireMe && <HireMeSequence onComplete={() => setShowHireMe(false)} />}
          <QuickNav />
          <HintBar />
          {showMatrix && <MatrixRain onComplete={() => setShowMatrix(false)} />}
        </>
      )}
    </div>
  );
}

export default App;
