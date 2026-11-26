/**
 * Central portfolio data — ASHWIN MV: THE SERIES
 * Cybersecurity Engineer & Autonomous AI Systems Builder
 * Nirmala College of Engineering, Chalakudy, Kerala, India
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Ashwin M V',
  displayName: 'Ashwin MV',
  firstName: 'ASHWIN MV',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN ASHWIN MV ORIGINAL',
  role: 'Cybersecurity Engineer & Autonomous AI Builder',
  tagline: ['Cybersecurity Engineer', 'Autonomous AI', 'Zero-Trust Systems'],
  intro:
    'A Cybersecurity Engineering student at Nirmala College of Engineering (Chalakudy, Kerala) building autonomous developer agents, deterministic AST code pruning frameworks, and hardened defense architectures for modern software systems.',
  location: 'Chalakudy, Thrissur, Kerala, India',
  email: 'ashwinmv67@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/ashwin-mv112',
    github: 'https://github.com/Ashwinmv123',
  },
  resumePdf: '/assets/certs/cert-cisco-cybersecurity.jpg',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Ashwin MV in black suit and navy blue tie',
  },
  interests: ['Autonomous Developer Agents', 'Zero-Trust Architecture', 'LLM Threat Defense', 'Kernel eBPF Telemetry'],
};

export const education = [
  {
    school: 'Nirmala College of Engineering',
    place: 'Chalakudy, Thrissur, Kerala',
    degree: 'Bachelor of Technology — Cybersecurity & Computer Engineering',
    period: '2023 – Present',
    score: 'Active Academic Scholar',
  },
];

export const experience = [
  {
    company: 'Figmark Infotek Pvt Ltd',
    role: 'Web Development (React) Intern',
    place: 'Edappally North, Kochi',
    period: 'June 15, 2026 – June 30, 2026',
    points: [
      'Completed intensive industrial internship on Web Development using React, mastering component architecture, reactive state management, and modern ESNext patterns.',
      'Developed responsive, high-performance web applications with modular components and robust state flows.',
      'Certified by Jiso Augustine, Director, Figmark Infotek Pvt Ltd.',
    ],
  },
  {
    company: 'PACE LAB',
    role: 'Mobile Application Development (Flutter) Intern',
    place: 'Kadavanthra, Kochi',
    period: 'June 26, 2026 – July 9, 2026',
    points: [
      'Completed two-week intensive industrial internship in cross-platform mobile application development with Flutter & Dart.',
      'Engineered reactive client interfaces, state management pipelines, and native OS device integrations.',
      'Authenticated with official QR credential verification, certified by Rajath Navas, CEO, PACE LAB.',
    ],
  },
  {
    company: 'SaNDS Lab @ Trichur Infopark',
    role: 'Backend & Database Systems Intern',
    place: 'Infopark, Koratty, Thrissur',
    period: 'July 8, 2024 – July 12, 2024',
    points: [
      'Attended hands-on PHP & MySQL backend engineering internship at Chandanam Block, Trichur Infopark.',
      'Architected normalized relational database schemas, parameterized SQL queries, and secure database transaction handling.',
      'Signed and certified by Ajit Kumar KV, Managing Partner, SaNDS Lab (Ref: SAN/INTL/190/24-9).',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'flag-buster',
    title: 'Flag Buster',
    year: '2026',
    genre: 'Autonomous Agent • AST Pruning • IBM Bob',
    logline: 'An autonomous developer agent on IBM Bob & Claude 3.5 that parses repository ASTs to eliminate technical debt and prune stale feature flags.',
    stack: ['JavaScript', 'Babel AST', 'IBM Bob', 'Claude 3.5', 'Git API'],
    build: [
      'Engineered an autonomous developer agent for the IBM Bob 2.0 Global Hackathon utilizing Anthropic Claude and Antigravity to eradicate technical debt.',
      'Parses repository Abstract Syntax Trees (AST) to identify stale feature flags, prune dead conditional branches, and safely purge orphan code without syntax regressions.',
      'Generates automated, verified clean Pull Requests with verifiable AST diffs and clean commit history.',
    ],
    features: [
      'AST-level dead branch pruning',
      'Stale feature flag identification',
      'Zero syntax regression guarantee',
      'Automated PR generation with signed commits',
    ],
    metrics: [
      { value: '100%', label: 'syntax regression-free' },
      { value: '1-click', label: 'automated PR generation' },
      { value: 'AST', label: 'deterministic code parser' },
      { value: 'Global', label: 'IBM Bob Hackathon solution' },
    ],
    github: 'https://github.com/Ashwinmv123/FLAG-CLEANUP-AGENT',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffaa22' },
    motif: 'shield',
  },
  {
    id: 'jarvis-voice',
    title: 'Jarvis Voice Engine',
    year: '2026',
    genre: 'Voice AI • OS Automation • Speech Inference',
    logline: 'Cross-platform voice artificial intelligence assistant with direct operating system control, wake-word activation, and live telemetry.',
    stack: ['Python', 'Whisper', 'Kokoro TTS', 'PySide6', 'Audio Processing'],
    build: [
      'Engineered a cross-platform voice artificial intelligence assistant featuring native OS automation and high-speed local inference.',
      'Implemented low-latency wake-word detection, dynamic speech synthesis, modular LLM backends, and live canvas waveform spectrum visualizers.',
    ],
    features: [
      'Low-latency wake-word activation',
      'Native OS shell automation & control',
      'Live audio waveform visualizer spectrum',
      'Local private offline inference capability',
    ],
    metrics: [
      { value: '<250ms', label: 'voice response latency' },
      { value: 'Cross-OS', label: 'platform compatibility' },
      { value: '100%', label: 'private local inference' },
    ],
    github: 'https://github.com/Ashwinmv123/jarvis',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'sage-ai',
    title: 'Sage AI — Digital Safety',
    year: '2026',
    genre: 'Defensive Security • Incident Triage • Cryptography',
    logline: 'Platform engineered to combat online harassment through real-time incident triage and cryptographic evidence preservation.',
    stack: ['Node.js', 'Express', 'Cryptographic Hash Chaining', 'React'],
    build: [
      'Architected emergency incident response and digital safety platform designed to protect vulnerable users against cyber harassment.',
      'Features automated real-time incident triage, tamper-evident cryptographic evidence logging, and swift risk mitigation pipelines.',
    ],
    features: [
      'Cryptographic tamper-evident evidence logging',
      'Real-time automated incident triage',
      'Tamper-evident hash chaining',
      'Forensic evidence reporting',
    ],
    metrics: [
      { value: 'SHA-256', label: 'cryptographic evidence chain' },
      { value: 'Instant', label: 'incident triage' },
      { value: 'Zero-Trust', label: 'data protection' },
    ],
    github: 'https://github.com/Ashwinmv123/sage-ai',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ibm-bob',
    title: 'IBM Bob 2.0 Global Hackathon',
    org: 'Lablab.ai & Anthropic Claude',
    detail: 'Awarded for outstanding performance, submitting an autonomous agent architecture based on Anthropic Claude and Antigravity (Foundation of Flag Buster). Cert ID: CMULAQFW40119S601ZFCNEQHO.',
    laurel: 'Global Hackathon',
    link: '/assets/certs/cert-ibm-bob-lablab.jpg',
  },
  {
    id: 'kerala-police-cfr',
    title: 'Cyber First Responder',
    org: 'Kerala Police Cyber Division & CL!CKS',
    detail: 'In recognition of completing the Cyber First Responder awareness programme and taking the official Cyber Safety Pledge. Signed by ADGP and DGP & State Police Chief.',
    laurel: 'State Police Official',
    link: '/assets/certs/cert-kerala-police-cfr.jpg',
  },
  {
    id: 'cisco-academy',
    title: 'Introduction to Cybersecurity',
    org: 'Cisco Networking Academy',
    detail: 'Achieved student level credential demonstrating proficiency in cyber vulnerabilities, enterprise attack vectors, and defensive network posture.',
    laurel: 'Cisco Verified',
    link: '/assets/certs/cert-cisco-cybersecurity.jpg',
  },
  {
    id: 'hack2pitch',
    title: 'Hack2Pitch Innovation',
    org: 'FISAT (Autonomous) & IEDC',
    detail: 'Certificate of Achievement for creative technical problem-solving, rapid prototyping, and collaborative engineering defense in competitive hackathon setting.',
    laurel: 'Achievement Award',
    link: '/assets/certs/cert-hack2pitch-fisat.jpg',
  },
  {
    id: 'figmark-react',
    title: 'React Web Development',
    org: 'Figmark Infotek Pvt Ltd',
    detail: 'Intensive industrial internship mastering production React component paradigms, reactive state flows, modern JavaScript, and web architecture.',
    laurel: 'Industry Internship',
    link: '/assets/certs/internship-figmark-react.jpg',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Lablab.ai', name: 'IBM Bob 2.0 Hackathon (Claude & Antigravity)', link: '/assets/certs/cert-ibm-bob-lablab.jpg' },
  { issuer: 'Kerala Police', name: 'Cyber First Responder (CL!CKS Initiative)', link: '/assets/certs/cert-kerala-police-cfr.jpg' },
  { issuer: 'Cisco', name: 'Introduction to Cybersecurity Credential', link: '/assets/certs/cert-cisco-cybersecurity.jpg' },
  { issuer: 'FISAT IEDC', name: 'Hack2Pitch Certificate of Achievement', link: '/assets/certs/cert-hack2pitch-fisat.jpg' },
  { issuer: 'Figmark Infotek', name: 'Web Development with React Industrial Internship', link: '/assets/certs/internship-figmark-react.jpg' },
  { issuer: 'PACE LAB', name: 'Flutter Mobile App Development (QR Verified)', link: '/assets/certs/internship-pacelab-flutter.jpg' },
  { issuer: 'SaNDS Lab', name: 'PHP & MySQL Database Backend @ Trichur Infopark', link: '/assets/certs/internship-sandslab-infopark.jpg' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'security',
    title: 'Cybersecurity & Defense',
    subtitle: 'Hardened postures & network analysis',
    skills: [
      { name: 'Threat Modeling', mono: 'Tm', note: 'Primary' },
      { name: 'Wireshark', mono: 'Ws' },
      { name: 'Nmap', mono: 'Nm' },
      { name: 'Firewalls & Rules', mono: 'Fw' },
      { name: 'Zero-Trust', mono: 'Zt' },
    ],
  },
  {
    id: 'ai-agents',
    title: 'Autonomous AI & Agents',
    subtitle: 'Deterministic AST analysis & LLMs',
    skills: [
      { name: 'Claude 3.5', mono: 'Cl', note: 'IBM Bob' },
      { name: 'AST Pruning', mono: 'As' },
      { name: 'Babel Transpiler', mono: 'Ba' },
      { name: 'Prompt Engineering', mono: 'Pe' },
      { name: 'Whisper AI', mono: 'Wh' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    subtitle: 'Reactive web & cross-platform apps',
    skills: [
      { name: 'React', mono: 'Re', note: 'Figmark' },
      { name: 'Flutter', mono: 'Fl', note: 'PACE LAB' },
      { name: 'Dart', mono: 'Da' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML / CSS', mono: 'Hc' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'APIs & relational databases',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'Node.js', mono: 'No' },
      { name: 'MySQL', mono: 'My', note: 'SaNDS Lab' },
      { name: 'PHP', mono: 'Ph' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'systems',
    title: 'Systems & Tooling',
    subtitle: 'Linux, Git & cryptography',
    skills: [
      { name: 'Linux / Bash', mono: 'Lx' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Cryptographic Hashing', mono: 'Cr' },
      { name: 'PySide6 GUI', mono: 'Ps' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'Threat Modeling': ['Cisco Introduction to Cybersecurity', 'Kerala Police Cyber First Responder'],
  Wireshark: ['Cisco Introduction to Cybersecurity', 'Packet analysis lab'],
  Nmap: ['Network mapping & threat discovery'],
  'Zero-Trust': ['Sage AI Incident Response Platform'],
  'Claude 3.5': ['IBM Bob 2.0 Hackathon', 'Flag Buster AST Agent'],
  'AST Pruning': ['Flag Buster', 'Babel Transpiler integration'],
  'Whisper AI': ['Jarvis Voice Engine'],
  React: ['Figmark Infotek Industrial Internship', 'Sage AI interface'],
  Flutter: ['PACE LAB Industrial Internship', 'QR Verified Mobile App'],
  Python: ['Jarvis Voice Engine', 'Automation scripts'],
  'Node.js': ['Sage AI Incident Response Backend'],
  MySQL: ['SaNDS Lab @ Trichur Infopark Internship'],
  'Git / GitHub': ['All open-source repositories on Ashwinmv123'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2023 – Present',
    synopsis: 'Computer Science and Cybersecurity Engineering at Nirmala College of Engineering, Chalakudy.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Core',
        description: 'B.Tech in Cybersecurity at Nirmala College of Engineering, Chalakudy — systems architectures and security theory.',
        tags: ['Cybersecurity', 'Nirmala College', 'B.Tech'],
        runtime: '2023 – Present',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Wire Inspector',
        description: 'Deep dive into network protocols, packet inspection with Wireshark, active reconnaissance with Nmap, and firewall configurations.',
        tags: ['Wireshark', 'Nmap', 'Protocols'],
        runtime: 'Active Field',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'The Industrial Arc',
    period: '2024 – 2026',
    synopsis: 'Three intensive industry internships across Infopark, web frameworks, and mobile engineering.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Infopark Databases',
        description: 'SaNDS Lab @ Trichur Infopark. Normalized relational schema design, SQL optimization, and backend transactions.',
        tags: ['Infopark', 'PHP', 'MySQL'],
        runtime: 'July 2024',
        palette: jade,
      },
      {
        code: 'S02 E02',
        title: 'The Reactive Frontend',
        description: 'Figmark Infotek, Kochi. Intensive React industrial training, component paradigms, and responsive UI architecture.',
        tags: ['React', 'ESNext', 'Kochi'],
        runtime: 'June 2026',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Cross-Platform Mobile',
        description: 'PACE LAB, Kochi. Cross-platform mobile development with Flutter & Dart, device APIs, and QR-authenticated credential.',
        tags: ['Flutter', 'Dart', 'PACE LAB'],
        runtime: 'June – July 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Autonomous Warfare',
    period: '2026',
    synopsis: 'Global hackathons, autonomous AST developer agents, and incident defense platforms.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Flag Buster',
        description: 'IBM Bob 2.0 Global Hackathon submission. Claude 3.5-powered AST parsing to safely prune dead branches and eradicate technical debt.',
        tags: ['IBM Bob 2.0', 'AST Agent', 'Claude 3.5'],
        runtime: 'Sep 2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'Jarvis Voice Engine',
        description: 'Cross-platform voice artificial intelligence assistant with direct OS interaction, wake-word activation, and waveform visualizer.',
        tags: ['Voice AI', 'Python', 'Whisper'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Cyber First Responder',
        description: 'Authorized awareness certification under Kerala Police Cyber Division & CL!CKS, plus Sage AI cryptographic incident logging.',
        tags: ['Kerala Police', 'CL!CKS', 'Sage AI'],
        runtime: 'Official Credential',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'What Lies Ahead',
    period: 'Now streaming',
    synopsis: 'Pioneering zero-trust autonomous agent workflows and proactive defense pipelines.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Deterministic Security',
        description: 'Exploring multi-agent consensus, LLM threat detection, and automated vulnerability pruning frameworks.',
        tags: ['Zero-Trust', 'Multi-Agent', 'LLM Defense'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Global Hackathon', title: 'IBM Bob 2.0', detail: 'Autonomous Flag Buster agent submission with Claude 3.5', palette: amber },
  { label: 'Police Credential', title: 'Cyber First Responder', detail: 'Kerala Police Cyber Division & CL!CKS certified', palette: crimson },
  { label: 'Networking Academy', title: 'Cisco Cybersecurity', detail: 'Introduction to Cybersecurity verified credential', palette: ocean },
  { label: 'Web Internship', title: 'Figmark Infotek', detail: 'Web Development using React • Edappally, Kochi', palette: violet },
  { label: 'Mobile Internship', title: 'PACE LAB', detail: 'Flutter mobile app development • QR authenticated', palette: jade },
  { label: 'Infopark Internship', title: 'SaNDS Lab', detail: 'PHP & MySQL databases @ Trichur Infopark, Koratty', palette: amber },
  { label: 'Flagship Agent', title: 'Flag Buster', detail: 'Deterministic AST dead branch cleanup & PR generator', palette: crimson },
  { label: 'Voice AI Engine', title: 'Jarvis Voice', detail: 'Cross-platform OS voice assistant with Whisper & Kokoro', palette: ocean },
  { label: 'Innovation Award', title: 'Hack2Pitch', detail: 'FISAT (Autonomous) & IEDC achievement award', palette: jade },
  { label: 'Academic Station', title: 'Nirmala College', detail: 'Chalakudy, Thrissur, Kerala', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Origin',
    title: 'Ashwin MV',
    lines: ['Nirmala College of Engineering, Chalakudy', 'Cybersecurity Engineer & Autonomous AI Systems Builder'],
    chips: ['Cyber Defense', 'AI Agents', 'Kerala, IN'],
  },
  {
    kicker: 'Core Focus',
    title: 'Autonomous Defense',
    lines: ['Deterministic AST pruning, Claude 3.5 pipelines', 'Zero-trust network architecture, packet analysis & threat modeling'],
    chips: ['Babel AST', 'Python', 'React', 'Flutter', 'Wireshark', 'MySQL'],
  },
  {
    kicker: 'Fieldwork',
    title: '3 Industry Internships',
    lines: ['Figmark Infotek — React Web Development (Kochi)', 'PACE LAB — Flutter Mobile Application Engineering (Kochi)', 'SaNDS Lab @ Infopark — PHP & MySQL Database Engineering (Koratty)'],
  },
  {
    kicker: 'Flagship Originals',
    title: '3 Major Platforms',
    lines: ['Flag Buster — IBM Bob 2.0 autonomous AST dead branch pruner', 'Jarvis Voice Engine — Cross-platform voice OS assistant', 'Sage AI — Cryptographic incident response & digital safety'],
  },
  {
    kicker: 'Verified Credentials',
    title: '7 Authenticated Proofs',
    lines: ['IBM Bob 2.0 Hackathon · Kerala Police Cyber Division CFR', 'Cisco Networking Academy · FISAT Hack2Pitch Innovation', '3 Industry Internship Certificates'],
  },
];

export type ProfileId = 'ashwin' | 'recruiter' | 'developer' | 'security';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'ashwin',
    name: 'Ashwin',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Internships, credentials & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Flag Buster, Jarvis & GitHub code first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'security',
    name: 'Security Lead',
    blurb: 'Police CFR, zero-trust & network defense first',
    color: '#ffaa22',
    order: ['moments', 'skills', 'originals', 'journey', 'about', 'picks', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & origin', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 in Tech & Defense', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Credentials', card: 'The Full Story', meta: 'Credentials • Verified proofs', palette: violet },
};
