import React from 'react';

export const SkillBar: React.FC<{ name: string, level: number }> = ({ name, level }) => {
  const bars = '█'.repeat(level) + '░'.repeat(10 - level);
  return (
    <div className="flex gap-4 items-center">
      <span className="w-24">{name}</span>
      <span className="text-tokyo-night-accent">{bars}</span>
    </div>
  );
};

export const ProjectCard: React.FC<{ name: string, tech: string[], desc: string, link: string }> = ({ name, tech, desc, link }) => (
  <div className="border border-white/10 p-4 rounded bg-white/5 my-2 max-w-xl">
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-tokyo-night-accent font-bold underline">{name}</h3>
      <div className="flex gap-2">
        {tech.map(t => <span key={t} className="text-[10px] bg-tokyo-night-accent/20 px-1 rounded">{t}</span>)}
      </div>
    </div>
    <p className="text-sm opacity-80 mb-3">{desc}</p>
    <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
      [view project →]
    </a>
  </div>
);

export const ExperienceItem: React.FC<{ role: string, company: string, period: string, bullets: string[] }> = ({ role, company, period, bullets }) => (
  <div className="relative pl-6 border-l border-tokyo-night-accent/30 my-4">
    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-tokyo-night-accent" />
    <div className="font-bold text-tokyo-night-accent">{role} @ {company}</div>
    <div className="text-xs opacity-50 mb-2">{period}</div>
    <ul className="list-disc list-inside space-y-1 text-sm opacity-80">
      {bullets.map((b, i) => <li key={i}>{b}</li>)}
    </ul>
  </div>
);
