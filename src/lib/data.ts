import type { Project, CareerItem, EducationItem, SkillCategory } from './types';

export const GITHUB_USERNAME = 'ayushpatra11';
export const GITHUB_WORK_USERNAME = 'canonicalayush';
export const LEETCODE_USERNAME = 'ayushpatra11';

export const projects: Project[] = [
  {
    title: 'Canonical',
    description: 'Exploring networking possibilities at the OS level inspired by Kubernetes.',
    tags: ['Kubernetes', 'Linux', 'Networking'],
    featured: true,
  },
  {
    title: 'Neuromorphic Routing on Network-on-Chip',
    description:
      'My MSc dissertation. I built a C++ pipeline to compare two spike routing algorithms on speed, accuracy and energy use, with the spiking neural networks modelled in SNNTorch.',
    tags: ['C++', 'Python', 'SNNTorch', 'NoC', 'Neuromorphic Computing', 'Systems'],
    github: 'https://github.com/ayushpatra11/NeuromorphicModelling',
    featured: true,
  },
  {
    title: 'Intrusion Detection with ML',
    description:
      'A model that tells benign network traffic from malicious, trained on UNSW-NB15. It reached 87% test accuracy with a false alarm rate of 0.009.',
    tags: ['Python', 'Scikit-Learn', 'ML', 'Network Security', 'UNSW-NB15'],
    featured: true,
  },
  {
    title: 'netvisor: Kernel Networking CLI',
    description:
      'A CLI I am building to manage kernel network config on machines running LXD, MAAS, OVN and Kubernetes, and to catch clashes between them early.',
    tags: ['Go', 'Linux Kernel', 'LXD', 'MAAS', 'OVN', 'Kubernetes', 'Networking', 'CLI'],
    github: 'https://github.com/ayushpatra11/netvisor',
    featured: true,
  },
];

export const career: CareerItem[] = [
  {
    company: 'Canonical',
    role: 'Software Engineer 1 (Prof 1)',
    period: 'Aug 2026 – Present',
    location: 'Remote, UK',
    description: [
      'First member on the team, hired by Mark Shuttleworth. I work on Kubernetes networking and look at ways to improve the Linux networking stack.',
    ],
    tags: ['Kubernetes', 'Linux Kernel', 'Networking', 'Go'],
    current: true,
  },
  {
    company: 'Hughes Systique Corporation',
    role: 'Software Developer Engineer',
    period: 'Jul 2022 – Aug 2024',
    location: 'Gurgaon, India',
    description: [
      'Wrote a low-latency call resource allocation algorithm for Layer 4 in C++. It reached a 97% call success rate and made calibration about 30% more efficient.',
      'Extended our in-house telecom simulators in Python to handle heavy call loads, reaching a 99.1% call completion rate.',
      'Profiled, debugged and tuned the stack at peaks of 2,500 calls per second.',
      'Built a live dashboard for xApp traffic with ReactJS and SQLite3, and containerised custom xApps to work with the OAI 5G core.',
    ],
    tags: ['C++', 'Python', '5G / OAI', 'ORAN', 'ReactJS', 'SQLite3', 'System Design', 'Unit Testing', 'GDB / Valgrind', 'Fault Analysis', 'CI / CD'],
    current: false,
  },
  {
    company: 'SaudaTech',
    role: 'Front-End Developer',
    period: 'Aug 2021 – Nov 2021',
    location: 'Gurgaon, India',
    description: [
      'Designed the mobile and web screens for the Broker Mitra app in Figma.',
      'Added OTP login and tidied up the UI for 50+ monthly users.',
    ],
    tags: ['React', 'HTML / CSS', 'JavaScript', 'Figma', 'UI / UX', 'Component Design'],
    current: false,
  },
];

export const education: EducationItem[] = [
  {
    institution: 'The University of Manchester',
    degree: 'Master of Science',
    field: 'Advanced Computer Science',
    period: 'Sep 2024 – Sep 2025',
    achievements: [
      'Grade: 72.5%',
      'Manchester, United Kingdom',
      'Focus: Networking, Neuromorphic Computing, ML, Distributed Systems',
      'Built HireAI at GreatUniHackathon',
    ],
    logo: '/images/muj.png',
  },
  {
    institution: 'Manipal University Jaipur',
    degree: 'Bachelor of Technology',
    field: 'Computer Science Engineering',
    period: 'Jul 2018 – Jun 2022',
    achievements: [
      'Grade: 88.00%',
      'TMA-Pai Merit Scholar',
      'ACM Student Chapter, Aperture Photography Club',
    ],
    logo: '/images/muj.png',
  },
  {
    institution: 'Heritage Xperiential Learning School',
    degree: 'High School Diploma',
    field: 'Science (CBSE)',
    period: '2004 – 2018',
    achievements: [
      'Grade: 96.2% (12th, CBSE)',
      'Click Photography Club, Cinephilia Videography Club',
    ],
    logo: '/images/hxls.png',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: '⚙️',
    skills: ['C++', 'Python', 'Go', 'TypeScript', 'JavaScript', 'Bash / Expect', 'SQL'],
  },
  {
    name: 'Networking & Systems',
    icon: '🌐',
    skills: ['TCP / IP', 'BGP', 'OSPF', 'SDN', '5G / ORAN', 'OVN', 'eBPF', 'Wireshark'],
  },
  {
    name: 'Engineering Practices',
    icon: '🛠️',
    skills: ['System Design', 'SOLID Principles', 'Unit Testing', 'Integration Testing', 'CI / CD', 'Runtime Profiling', 'Code Review', 'GDB / Valgrind'],
  },
  {
    name: 'Frameworks & Tools',
    icon: '🚀',
    skills: ['Linux / Unix', 'Git / GitLab', 'ReactJS', 'PyTorch', 'LangChain', 'SNNTorch', 'FastAPI', 'PostgreSQL'],
  },
];
