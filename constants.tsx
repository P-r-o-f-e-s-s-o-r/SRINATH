import { Track, EventSession, Host } from './types';

export const TRACKS: Track[] = [
  {
    id: 'T1',
    title: 'FUTURE TECH FRONTIER',
    iconName: 'Cpu',
    description: 'Quantum Computing, Big Data, Web5, Advanced Tech',
    color: 'cyber-cyan'
  },
  {
    id: 'T2',
    title: 'AI CREATIVE REVOLUTION',
    iconName: 'Brain',
    description: 'Generative AI, Creative Applications, Multimedia',
    color: 'cyber-purple'
  },
  {
    id: 'T3',
    title: 'BUILD & DEPLOY POWER TRACK',
    iconName: 'Rocket',
    description: 'Hands-on Building, Deployment, Entrepreneurship',
    color: 'cyber-green'
  }
];

export const SCHEDULE: Record<string, EventSession[]> = {
  Morning: [
    {
      id: 'm1', timeStart: '9:00 AM', timeEnd: '10:30 AM', trackId: 'T1', type: 'Speaking Session',
      title: 'Quantum Computing', hostName: 'Mukeshwar Raudra', description: 'Exploring quantum algorithms and real-world applications.', image: 'https://picsum.photos/400/200?random=1'
    },
    {
      id: 'm2', timeStart: '9:00 AM', timeEnd: '10:30 AM', trackId: 'T2', type: 'Speaking Session',
      title: 'Generative AI Beyond Content Creation', hostName: 'Pranav A', description: 'Pushing boundaries of AI creativity.', image: 'https://picsum.photos/400/200?random=2'
    },
    {
      id: 'm3', timeStart: '9:00 AM', timeEnd: '10:30 AM', trackId: 'T3', type: 'Speaking Session',
      title: 'Entrepreneurship', hostName: 'Seein', description: 'Building startups in the AI era.', image: 'https://picsum.photos/400/200?random=3'
    },
    {
      id: 'm4', timeStart: '11:00 AM', timeEnd: '12:30 PM', trackId: 'T1', type: 'Speaking Session',
      title: 'Tech Entrepreneurship', hostName: 'Sandhya P', description: 'From idea to market - Tech founder journey.', image: 'https://picsum.photos/400/200?random=4'
    },
    {
      id: 'm5', timeStart: '11:00 AM', timeEnd: '12:30 PM', trackId: 'T2', type: 'Speaking Session',
      title: 'Big Data', hostName: 'G Surendar Thina', description: 'Processing massive datasets in modern infrastructure.', image: 'https://picsum.photos/400/200?random=5'
    },
    {
      id: 'm6', timeStart: '11:00 AM', timeEnd: '12:30 PM', trackId: 'T3', type: 'Contest',
      title: 'AI Image Generation Battle Royale', hostName: 'Srinath R', description: 'Create stunning visuals in real-time.', image: 'https://picsum.photos/400/200?random=6'
    }
  ],
  Afternoon: [
    {
      id: 'a1', timeStart: '1:00 PM', timeEnd: '2:30 PM', trackId: 'T1', type: 'Workshop',
      title: 'Prompting Master Showdown', hostName: 'Satya Dhanush', description: 'Deploy live camera feed detection systems.', image: 'https://picsum.photos/400/200?random=7'
    },
    {
      id: 'a2', timeStart: '1:00 PM', timeEnd: '2:30 PM', trackId: 'T2', type: 'Workshop',
      title: 'Create Music & Videos Using AI', hostName: 'Pranav A', description: 'Transform ideas into multimedia content.', image: 'https://picsum.photos/400/200?random=8'
    },
    {
      id: 'a3', timeStart: '1:00 PM', timeEnd: '2:30 PM', trackId: 'T3', type: 'Workshop',
      title: 'Short Film AI Creation', hostName: 'Srinath R', description: 'Script to screen with AI tools.', image: 'https://picsum.photos/400/200?random=9'
    },
    {
      id: 'a4', timeStart: '2:45 PM', timeEnd: '3:45 PM', trackId: 'T1', type: 'Speaking Session',
      title: 'Build an App and Deploy It', hostName: 'Ashik D', description: 'The future of information discovery.', image: 'https://picsum.photos/400/200?random=10'
    },
    {
      id: 'a5', timeStart: '2:45 PM', timeEnd: '3:45 PM', trackId: 'T2', type: 'Workshop',
      title: 'Advanced Prompt Engineering & RAG: Moving Beyond Basic Prompts to Chain of Thought Workflows', hostName: 'Sakthi Sreya S', description: 'Launch a functional AI-powered MVP in 120 minutes.', image: 'https://picsum.photos/400/200?random=11'
    },
    {
      id: 'a6', timeStart: '2:45 PM', timeEnd: '3:45 PM', trackId: 'T3', type: 'Contest',
      title: 'AI Meme Creation Battle', hostName: 'Sandhya P', description: 'Viral creativity meets AI humor.', image: 'https://picsum.photos/400/200?random=12'
    }
  ],
  Evening: [
    {
      id: 'e1', timeStart: '5:00 PM', timeEnd: '6:30 PM', trackId: 'T1', type: 'Speaking Session',
      title: 'Web5 & Decentralized Intelligence', hostName: 'Yogashree J', description: 'The End of Centralized Data Silos. Future of decentralized systems.', image: 'https://picsum.photos/400/200?random=13'
    },
    {
      id: 'e2', timeStart: '5:00 PM', timeEnd: '6:30 PM', trackId: 'T2', type: 'Speaking Session',
      title: '2035-2050: The Great Merge', hostName: 'Sakthi Sreya S', description: 'The Great Merge of Humans, Machines & Biology.', image: 'https://picsum.photos/400/200?random=14'
    },
    {
      id: 'e3', timeStart: '5:00 PM', timeEnd: '6:30 PM', trackId: 'T3', type: 'Contest',
      title: 'Post-Search Internet', hostName: 'Kheerthana Ganesan', description: 'Life After Google-Style Discovery. Full-stack challenge from zero to live deployment.', image: 'https://picsum.photos/400/200?random=15'
    },
    {
      id: 'e4', timeStart: '7:00 PM', timeEnd: '8:30 PM', trackId: 'T1', type: 'Workshop',
      title: 'Blockchain', hostName: 'Srinath R', description: 'Create intelligent retrieval-augmented generation systems.', image: 'https://picsum.photos/400/200?random=16'
    },
    {
      id: 'e5', timeStart: '7:00 PM', timeEnd: '8:30 PM', trackId: 'T2', type: 'Workshop',
      title: 'AI-Powered Life OS', hostName: 'Kheerthana Ganesan', description: 'Create a personal productivity AI dashboard.', image: 'https://picsum.photos/400/200?random=17'
    },
    {
      id: 'e6', timeStart: '7:00 PM', timeEnd: '8:30 PM', trackId: 'T3', type: 'Contest',
      title: 'Generative Art Battle Royale', hostName: 'Yogashree J', description: 'Create the most stunning visual masterpiece.', image: 'https://picsum.photos/400/200?random=18'
    }
  ]
};

export const HOSTS: Host[] = [
  { id: 'h1', name: 'Srinath R', role: 'Track Lead', eventsCount: 3, imageUrl: 'https://picsum.photos/100/100?random=20' },
  { id: 'h2', name: 'Yogashree J', role: 'Speaker & Host', eventsCount: 2, imageUrl: 'https://picsum.photos/100/100?random=21' },
  { id: 'h3', name: 'Pranav A', role: 'AI Creative', eventsCount: 2, imageUrl: 'https://picsum.photos/100/100?random=22' },
  { id: 'h4', name: 'Sandhya P', role: 'Tech Founder', eventsCount: 2, imageUrl: 'https://picsum.photos/100/100?random=23' },
  { id: 'h5', name: 'Sakthi Sreya S', role: 'Futurist', eventsCount: 2, imageUrl: 'https://picsum.photos/100/100?random=24' },
  { id: 'h6', name: 'Kheerthana Ganesan', role: 'Full Stack Dev', eventsCount: 2, imageUrl: 'https://picsum.photos/100/100?random=25' },
  { id: 'h7', name: 'Mukeshwar Raudra', role: 'Quantum Researcher', eventsCount: 1, imageUrl: 'https://picsum.photos/100/100?random=26' },
  { id: 'h8', name: 'G Surendar Thina', role: 'Data Engineer', eventsCount: 1, imageUrl: 'https://picsum.photos/100/100?random=27' },
  { id: 'h9', name: 'Seein', role: 'Entrepreneur', eventsCount: 1, imageUrl: 'https://picsum.photos/100/100?random=28' },
  { id: 'h10', name: 'Ashik D', role: 'App Developer', eventsCount: 1, imageUrl: 'https://picsum.photos/100/100?random=29' },
  { id: 'h11', name: 'Satya Dhanush', role: 'System Architect', eventsCount: 1, imageUrl: 'https://picsum.photos/100/100?random=30' }
];

export const REGISTRATION_TRACKS_DATA = [
  {
    id: 'track1',
    title: 'TRACK 1',
    colorName: 'Red',
    glowClass: 'hover:shadow-[0_0_30px_#ef4444] border-red-500 text-red-500 hover:bg-red-500/10',
    titleColor: 'text-red-500',
    events: [
      { 
        time: '9:00 AM - 10:30 AM', 
        title: 'Quantum Computing', 
        gformUrl: 'https://forms.gle/q3rVeaeFMkYpJXsB8' 
      },
      { 
        time: '11:00 AM - 12:30 PM', 
        title: 'Tech Entrepreneurship', 
        gformUrl: 'https://forms.gle/LVgtP3guwkox8cvk7' 
      },
      { 
        time: '1:00 PM - 2:30 PM', 
        title: 'Prompting Master Showdown', 
        gformUrl: 'https://forms.gle/mjGmfSPWAv6vZLZ57' 
      },
      { 
        time: '2:45 PM - 3:45 PM', 
        title: 'Build an App and Deploy It', 
        gformUrl: 'https://forms.gle/U43AHwGxfY5K3i729' 
      },
      { 
        time: '5:00 PM - 6:30 PM', 
        title: 'Web5 & Decentralized Intelligence - The End of Centralized Data Silos', 
        gformUrl: 'https://forms.gle/9f1JcNztZzTfNhRf6' 
      },
      { 
        time: '7:00 PM - 8:30 PM', 
        title: 'Block chain', 
        gformUrl: 'https://forms.gle/vBBkJeRJZ69JBcXi9' 
      },
    ]
  },
  {
    id: 'track2',
    title: 'TRACK 2',
    colorName: 'Blue',
    glowClass: 'hover:shadow-[0_0_30px_#3b82f6] border-blue-500 text-blue-500 hover:bg-blue-500/10',
    titleColor: 'text-blue-500',
    events: [
      { 
        time: '9:00 AM - 10:30 AM', 
        title: 'Generative AI Beyond Content Creation',
        gformUrl: 'https://forms.gle/QysXNj9m78siNT916'
      },
      { 
        time: '11:00 AM - 12:30 PM', 
        title: 'Big Data',
        gformUrl: 'https://forms.gle/JQeUBBigFBaaPmpC7'
      },
      { 
        time: '1:00 PM - 2:30 PM', 
        title: 'Create Music & Videos Using AI',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfqwZTCAPRUx-gB1F876zZuuFCci7SSYAVtKjKNKzZ2cOHMaQ/viewform'
      },
      { 
        time: '2:45 PM - 3:45 PM', 
        title: 'Advanced Prompt Engineering & RAG: Moving Beyond Basic Prompts to Chain of Thought Workflows',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd2xljSE3jbxxY5-mX8CZgVMayFrQPV2uqjFtM0NyPHfEWaeg/viewform'
      },
      { 
        time: '5:00 PM - 6:30 PM', 
        title: '2035-2050 - The Great Merge of Humans, Machines & Biology',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSewbpWjthuhfNyP2-ymCfseIuJSo7hB_gTpFh-FhJANr-U3CA/viewform'
      },
      { 
        time: '7:00 PM - 8:30 PM', 
        title: 'Create an AI-Powered Life Operating System',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdlev_OWfNI6iRNkc2oNcQK3z-OFnH7b1nsFlBAgXOF1-g1Ww/viewform'
      },
    ]
  },
  {
    id: 'track3',
    title: 'TRACK 3',
    colorName: 'Green',
    glowClass: 'hover:shadow-[0_0_30px_#22c55e] border-green-500 text-green-500 hover:bg-green-500/10',
    titleColor: 'text-green-500',
    events: [
      { 
        time: '9:00 AM - 10:30 AM', 
        title: 'Entrepreneurship',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdgeb5BtYLFtGJFDHV6zmH_tvZmTz-rdMzUWJ_Y-kJQHwNtOw/viewform?usp=header'
      },
      { 
        time: '11:00 AM - 12:30 PM', 
        title: 'AI Image Generation Battle Royale',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeru_4g646Eusvrsj_2hI3JvBsl14ICHi4EZXPq1ZMjpDNzdA/viewform?usp=header'
      },
      { 
        time: '1:00 PM - 2:30 PM', 
        title: 'Short Film AI Creation',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScf3yI-QEOQ-yOJrLo-HgiiMlMGDA0NngtVInSTyWmh5mIU7w/viewform?usp=header'
      },
      { 
        time: '2:45 PM - 3:45 PM', 
        title: 'AI Meme Creation Battle',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSemiruit7iRDW9dQwE9Jf4FEK3JLPY81NL9pWR2RMk_GGzaLw/viewform?usp=header'
      },
      { 
        time: '5:00 PM - 6:30 PM', 
        title: 'Post-Search Internet - Life After Google-Style Discovery',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScX4i2sC0yKY-qHrVo9gUe0fj6STsJkWVXZmeINfmiUWDXE7Q/viewform?usp=header'
      },
      { 
        time: '7:00 PM - 8:30 PM', 
        title: 'Generative Art Battle Royale',
        gformUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSecC2gt9Yy1w6B1TmpCYuX7Qal0K3m8PB9lzDICD3o1aptdMQ/viewform?usp=header'
      },
    ]
  }
];

export const TEAM_MEMBERS = [
  { name: 'Mukeshwar Raudra', linkedin: 'https://www.linkedin.com/in/mukeshwar-raudra/' },
  { name: 'Pranav A', linkedin: 'https://www.linkedin.com/in/pranava6/' },
  { name: 'Srinath R', linkedin: 'https://www.linkedin.com/in/srinath-javafullstack/' },
  { name: 'Shajitha', linkedin: 'https://www.linkedin.com/in/shajitha-n18/' },
  { name: 'Ashik D', linkedin: 'https://www.linkedin.com/in/ashikpy/' },
  { name: 'Satya Dhanush Gundu', linkedin: 'https://www.linkedin.com/in/gundu-satya-dhanush-/' },
  { name: 'Sandhiya P', linkedin: 'https://www.linkedin.com/in/sandhiya-p-25a00a350/' },
  { name: 'Sakthi Sreya S', linkedin: 'https://www.linkedin.com/in/sakthi-sreya-s/' },
  { name: 'Yogashree J', linkedin: 'https://www.linkedin.com/in/yogashreej/' },
  { name: 'Mohammed Assrarullah', linkedin: 'https://www.linkedin.com/in/mohammed-assrar/' },
  { name: 'Vinodhan V A', linkedin: 'https://www.linkedin.com/in/vavinodhan/' },
  { name: 'Mohamed Ibrahim A', linkedin: 'https://www.linkedin.com/in/mohamedibrahimbinabdullah/' },
  { name: 'Rashil Kumar Suresh Kumar', linkedin: 'https://www.linkedin.com/in/rashil-kumar-suresh-kumar/' },
  { name: 'Soundarya S', linkedin: 'https://www.linkedin.com/in/soundarya-s-5a2440319/' },
  { name: 'Kheerthana Ganesan', linkedin: 'https://www.linkedin.com/in/kheerthna-ganesan/' },
];