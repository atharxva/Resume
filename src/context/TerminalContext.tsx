import React, { createContext, useContext, useState, useEffect } from 'react';
import { type FileSystemNode, getNode } from '../utils/vfs';

interface TerminalState {
  history: string[];
  currentPath: string[];
  theme: string;
  xp: number;
  output: React.ReactNode[];
  booting: boolean;
}

interface TerminalContextType extends TerminalState {
  pushHistory: (cmd: string) => void;
  pushOutput: (node: React.ReactNode) => void;
  clearOutput: () => void;
  setCurrentPath: (path: string[]) => void;
  setTheme: (theme: string) => void;
  addXP: (amount: number) => void;
  setBooting: (status: boolean) => void;
}

const TerminalContext = createContext<TerminalContextType | undefined>(undefined);

export const TerminalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dracula');
  const [xp, setXP] = useState(parseInt(localStorage.getItem('xp') || '0', 10));
  const [output, setOutput] = useState<React.ReactNode[]>([]);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('xp', xp.toString());
  }, [xp]);

  const pushHistory = (cmd: string) => setHistory((prev) => [...prev, cmd]);
  const pushOutput = (node: React.ReactNode) => setOutput((prev) => [...prev, node]);
  const clearOutput = () => setOutput([]);
  const addXP = (amount: number) => setXP((prev) => prev + amount);

  return (
    <TerminalContext.Provider
      value={{
        history,
        currentPath,
        theme,
        xp,
        output,
        booting,
        pushHistory,
        pushOutput,
        clearOutput,
        setCurrentPath,
        setTheme,
        addXP,
        setBooting,
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
};

export const useTerminal = () => {
  const context = useContext(TerminalContext);
  if (!context) throw new Error('useTerminal must be used within a TerminalProvider');
  return context;
};
