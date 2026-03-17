import React from 'react';
import { getPath, getNode } from './vfs';
import { SkillBar, ProjectCard, ExperienceItem } from '../components/OutputCards';

export type CommandResponse = {
  output: React.ReactNode;
  newPath?: string[];
  clear?: boolean;
  xpAdd?: number;
};

export const parseCommand = (
  input: string, 
  currentPath: string[], 
  pushOutput: (node: React.ReactNode) => void,
  setCurrentPath: (path: string[]) => void,
  clearOutput: () => void,
  setTheme: (theme: string) => void,
  addXP: (amount: number) => void
): void => {
  const trimmed = input.trim();
  if (!trimmed) return;

  const [cmd, ...args] = trimmed.split(' ');
  
  // XP logic
  addXP(2);

  switch (cmd.toLowerCase()) {
    case 'help':
      pushOutput(
        <div className="mt-2">
          <p className="text-tokyo-night-accent font-bold">Available Commands:</p>
          <div className="grid grid-cols-2 gap-2 mt-1">
            <p>whoami - About Atharva</p>
            <p>skills - View skill set</p>
            <p>experience - Professional history</p>
            <p>projects - Featured work</p>
            <p>contact - Get in touch</p>
            <p>resume - Download PDF</p>
            <p>ls - List files</p>
            <p>cd [dir] - Change directory</p>
            <p>cat [file] - View file content</p>
            <p>theme [name] - Change theme</p>
            <p>clear - Clear terminal</p>
          </div>
        </div>
      );
      break;

    case 'ls': {
      const node = getNode(currentPath);
      if (node && node.children) {
        pushOutput(
          <div className="flex flex-wrap gap-4 mt-1">
            {node.children.map(child => (
              <span key={child.name} className={child.type === 'directory' ? 'text-blue-400' : 'text-gray-300'}>
                {child.name}{child.type === 'directory' ? '/' : ''}
              </span>
            ))}
          </div>
        );
      }
      break;
    }

    case 'cd': {
      const target = args[0] || '~';
      const newPath = getPath(currentPath, target);
      if (newPath !== null) {
        setCurrentPath(newPath);
      } else {
        pushOutput(<p className="text-red-400">cd: no such directory: {target}</p>);
      }
      break;
    }

    case 'cat': {
      const target = args[0];
      if (!target) {
        pushOutput(<p className="text-red-400">cat: specify a file</p>);
        break;
      }
      const node = getNode(currentPath);
      const file = node?.children?.find(c => c.name === target);
      if (file && file.type === 'file') {
        pushOutput(<div className="mt-1 whitespace-pre-wrap">{file.content}</div>);
      } else {
        pushOutput(<p className="text-red-400">cat: {target}: No such file</p>);
      }
      break;
    }

    case 'clear':
      clearOutput();
      break;

    case 'whoami':
      pushOutput(
        <div className="border border-tokyo-night-accent p-4 rounded mt-2 max-w-lg">
          <h2 className="text-xl font-bold mb-2 underline decoration-tokyo-night-accent">Atharva Jadhav</h2>
          <p>Full-Stack Developer | Open to Internships & Full-time</p>
          <p className="mt-2 text-sm">3rd-year CS student at ITM Skills University (2023–2027).</p>
        </div>
      );
      break;

    case 'skills':
      pushOutput(
        <div className="mt-2 space-y-4">
          <div>
            <p className="text-tokyo-night-accent font-bold mb-1">Frontend</p>
            <SkillBar name="React/Next" level={9} />
            <SkillBar name="JS/TS" level={9} />
            <SkillBar name="Tailwind" level={9} />
          </div>
          <div>
            <p className="text-tokyo-night-accent font-bold mb-1">Backend</p>
            <SkillBar name="Node/Exp" level={8} />
            <SkillBar name="Python" level={8} />
          </div>
          <div>
            <p className="text-tokyo-night-accent font-bold mb-1">Databases</p>
            <SkillBar name="SQL/NoSQL" level={7} />
          </div>
        </div>
      );
      break;

    case 'experience':
      pushOutput(
        <div className="mt-2">
          <ExperienceItem 
            role="Software Development Intern" 
            company="Winvesta" 
            period="Sept 2025 – Dec 2025" 
            bullets={[
              "Worked on a US stock market investment trading application",
              "Owned end-to-end user onboarding compliant with US regulations",
              "Built a microservice for efficient email management"
            ]} 
          />
          <ExperienceItem 
            role="Software Intern" 
            company="LetsUpgrade" 
            period="May 2025 – Sept 2025" 
            bullets={[
              "Automated content generation pipelines, reducing manual effort by 40%",
              "Developed Script Trimmer — Python tool improving efficiency by 80%",
              "Built AI-driven automation workflows using n8n and Python"
            ]} 
          />
        </div>
      );
      break;

    case 'projects':
      pushOutput(
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProjectCard 
            name="Investment Trading App" 
            tech={['React', 'Node', 'AWS']} 
            desc="Secure, regulation-compliant onboarding for a US-based platform." 
            link="#" 
          />
          <ProjectCard 
            name="Script Trimmer" 
            tech={['Python', 'OpenCV']} 
            desc="Automation tool for video/audio trimming by topic." 
            link="#" 
          />
          <ProjectCard 
            name="Sight Shop" 
            tech={['React', 'Express', 'Stripe']} 
            desc="E-commerce platform with catalog and secure checkout." 
            link="#" 
          />
        </div>
      );
      break;

    case 'contact':
      pushOutput(
        <div className="mt-2 space-y-1">
          <p>Email: <a href="mailto:atharvajadhavlm10@gmail.com" className="text-blue-400">atharvajadhavlm10@gmail.com</a></p>
          <p>LinkedIn: <a href="https://linkedin.com/in/atharva12" target="_blank" className="text-blue-400">linkedin.com/in/atharva12</a></p>
          <p>GitHub: <a href="https://github.com/atharxva" target="_blank" className="text-blue-400">github.com/atharxva</a></p>
        </div>
      );
      break;

    case 'resume':
      pushOutput(
        <div className="mt-2">
          <a 
            href="/resume.pdf" 
            download 
            className="px-4 py-2 bg-tokyo-night-accent text-tokyo-night-bg font-bold rounded hover:opacity-90 inline-block"
          >
            Download Resume (PDF)
          </a>
        </div>
      );
      break;

    case 'certifications':
      pushOutput(
        <div className="mt-2 space-y-2">
          <p>📜 Java Programming — IIT Bombay</p>
          <p>📜 AWS Cloud Practitioner</p>
        </div>
      );
      break;

    case 'matrix':
      (window as any).triggerMatrix?.();
      break;

    case 'sudo':
      if (args[0] === 'hire' && args[1] === 'atharva') {
        (window as any).triggerHireMe?.();
      } else {
        pushOutput(<p className="text-red-400">sudo: permission denied</p>);
      }
      break;

    case 'theme': {
      const theme = args[0];
      const validThemes = ['dracula', 'nord', 'gruvbox', 'matrix'];
      if (validThemes.includes(theme)) {
        setTheme(theme);
        pushOutput(<p>Theme switched to {theme}.</p>);
      } else {
        pushOutput(<p className="text-red-400">Valid themes: {validThemes.join(', ')}</p>);
      }
      break;
    }

    default:
      // Basic fuzzy matching
      const commands = ['help', 'whoami', 'skills', 'experience', 'projects', 'contact', 'resume', 'ls', 'cd', 'cat', 'clear', 'theme'];
      const suggestion = commands.find(c => c.startsWith(cmd.substring(0, 3)));
      pushOutput(
        <p className="text-red-400">
          Command not found: {cmd}. {suggestion ? `Did you mean '${suggestion}'?` : "Type 'help' for commands."}
        </p>
      );
  }
};
