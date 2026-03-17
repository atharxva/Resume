import React, { useState, useRef, useEffect } from 'react';
import { useTerminal } from '../context/TerminalContext';
import { parseCommand } from '../utils/commandParser';

const Shell: React.FC = () => {
  const { 
    output, 
    currentPath, 
    xp, 
    pushOutput, 
    setCurrentPath, 
    clearOutput, 
    setTheme, 
    addXP,
    pushHistory 
  } = useTerminal();
  
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const fullCmd = input.trim();
      pushOutput(
        <div className="flex gap-2">
          <span className="text-green-400 font-bold">atharva@portfolio:</span>
          <span className="text-blue-400 font-bold">~/{currentPath.join('/')}</span>
          <span className="text-tokyo-night-text opacity-50 text-xs"> [⚡{xp}xp]</span>
          <span className="text-tokyo-night-accent">$</span>
          <span>{fullCmd}</span>
        </div>
      );
      parseCommand(fullCmd, currentPath, pushOutput, setCurrentPath, clearOutput, setTheme, addXP);
      pushHistory(fullCmd);
      setInput('');
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  return (
    <div 
      className="flex-1 overflow-y-auto p-4 font-mono text-tokyo-night-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="space-y-2">
        {output.map((out, i) => (
          <div key={i}>{out}</div>
        ))}
        <div className="flex gap-2 items-start relative group">
          <span className="text-green-400 font-bold shrink-0">atharva@portfolio:</span>
          <span className="text-blue-400 font-bold shrink-0">~/{currentPath.join('/')}</span>
          <span className="text-tokyo-night-text opacity-50 text-xs shrink-0 mt-1"> [⚡{xp}xp]</span>
          <span className="text-tokyo-night-accent shrink-0">$</span>
          
          <div className="relative flex-1 min-h-[1.5rem] flex items-center">
            <input
              ref={inputRef}
              type="text"
              className="absolute inset-0 bg-transparent border-none outline-none text-transparent caret-transparent w-full z-10"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <div className="flex items-center whitespace-pre relative pointer-events-none z-20">
              <span className="text-tokyo-night-text text-base md:text-lg leading-none">{input}</span>
              <span 
                className="inline-block w-[6px] h-[1.1em] bg-[#c0caf5] animate-blink ml-0.5" 
                style={{ verticalAlign: 'middle' }}
              />
            </div>
          </div>
        </div>
        <div ref={scrollRef} />
      </div>
    </div>
  );
};

export default Shell;
