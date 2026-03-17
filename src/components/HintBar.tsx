import React from 'react';

const HintBar: React.FC = () => {
  const hints = [
    { key: 'Tab', action: 'quick nav' },
    { key: '↑↓', action: 'history' },
    { key: 'help', action: 'all commands' },
    { key: 'clear', action: 'reset' },
  ];

  return (
    <div className="h-10 bg-black/30 border-t border-white/5 flex items-center px-4 justify-between text-xs text-tokyo-night-text opacity-60">
      <div className="flex gap-4">
        {hints.map(hint => (
          <div key={hint.key} className="flex gap-1">
            <span className="text-tokyo-night-accent font-bold">[{hint.key}]</span>
            <span>{hint.action}</span>
          </div>
        ))}
      </div>
      <div className="hidden sm:block">
        atharva-os — 2026
      </div>
    </div>
  );
};

export default HintBar;
