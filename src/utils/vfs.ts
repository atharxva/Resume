export type FileSystemNode = {
  name: string;
  type: 'file' | 'directory';
  content?: string;
  children?: FileSystemNode[];
};

export const vfs: FileSystemNode = {
  name: '~',
  type: 'directory',
  children: [
    {
      name: 'about',
      type: 'directory',
      children: [
        { name: 'whoami.md', type: 'file', content: 'Name: Atharva Jadhav\nRole: Full-Stack Developer\nCollege: ITM Skills University\nStatus: 3rd Year CS Student' },
        { name: 'story.md', type: 'file', content: 'Developing since 2023. Passionate about AI automation and full-stack development.' },
      ],
    },
    {
      name: 'skills',
      type: 'directory',
      children: [
        { name: 'frontend.md', type: 'file', content: 'React, Next.js, HTML/CSS, ShadCN UI' },
        { name: 'backend.md', type: 'file', content: 'Node.js, Express, Python' },
        { name: 'databases.md', type: 'file', content: 'MySQL, MongoDB, Supabase, PostgreSQL' },
        { name: 'languages.md', type: 'file', content: 'C++, Python, Java, JS, Kotlin' },
        { name: 'tools.md', type: 'file', content: 'AWS, Docker, Git, n8n, System Design' },
      ],
    },
    {
      name: 'experience',
      type: 'directory',
      children: [
        { name: 'winvesta.md', type: 'file', content: 'Software Development Intern (Sept–Dec 2025)\n- Worked on US stock investment trading app.\n- Owned end-to-end user onboarding.' },
        { name: 'letsupgrade.md', type: 'file', content: 'Software Intern (May–Sept 2025)\n- Automated content generation pipelines.\n- Built Script Trimmer tool.' },
        { name: 'playbox-tv.md', type: 'file', content: 'Intern (June–Sept 2024)\n- Developed reusable React.js components for CMS.' },
      ],
    },
    {
      name: 'projects',
      type: 'directory',
      children: [
        { name: 'trading-app.md', type: 'file', content: 'Investment Trading App (US Market)\n- Secure onboarding platform.' },
        { name: 'script-trimmer.md', type: 'file', content: 'Script Trimmer\n- Video/audio trimming automation tool.' },
        { name: 'kindle-extractor.md', type: 'file', content: 'Kindle Books Extractor\n- Automated text extraction system.' },
        { name: 'sight-shop.md', type: 'file', content: 'Sight Shop\n- E-commerce platform.' },
        { name: 'ai-content-pipeline.md', type: 'file', content: 'AI Content Automation Pipeline\n- Automated article scraping & summarization.' },
      ],
    },
    {
      name: 'certifications',
      type: 'directory',
      children: [
        { name: 'iit-bombay-java.md', type: 'file', content: 'Java Programming — IIT Bombay' },
        { name: 'aws-cloud-practitioner.md', type: 'file', content: 'AWS Cloud Practitioner' },
      ],
    },
    {
      name: 'contact',
      type: 'directory',
      children: [
        { name: 'email.md', type: 'file', content: 'atharvajadhavlm10@gmail.com' },
        { name: 'linkedin.md', type: 'file', content: 'linkedin.com/in/atharva12' },
        { name: 'github.md', type: 'file', content: 'github.com/atharxva' },
      ],
    },
    { name: 'resume.pdf', type: 'file', content: '[Download Resume Link]' },
  ],
};

export const getPath = (currentPath: string[], targetPath: string): string[] | null => {
  if (targetPath === '~' || targetPath === '/') return [];
  if (targetPath === '..') return currentPath.slice(0, -1);
  if (targetPath === '.') return currentPath;

  const parts = targetPath.split('/').filter(p => p !== '');
  let newPath = [...currentPath];

  for (const part of parts) {
    if (part === '..') {
      newPath.pop();
    } else if (part !== '.') {
      newPath.push(part);
    }
  }

  // Validate path
  let current: FileSystemNode = vfs;
  for (const segment of newPath) {
    const found = current.children?.find(c => c.name === segment);
    if (!found || found.type !== 'directory') return null;
    current = found;
  }

  return newPath;
};

export const getNode = (path: string[]): FileSystemNode | null => {
  let current: FileSystemNode = vfs;
  for (const segment of path) {
    const found = current.children?.find(c => c.name === segment);
    if (!found) return null;
    current = found;
  }
  return current;
};
