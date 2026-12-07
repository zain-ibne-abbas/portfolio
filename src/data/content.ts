/**
 * ALL personal content lives in this file. Edit here, nothing else needs to change.
 *
 * Rules used when writing it: every claim below comes from the project's own
 * paper, README and result files. Nothing is invented. Add new projects,
 * skills, or timeline entries by adding objects to the arrays.
 */

export const profile = {
  name: 'Zain Ibn-e-Abbas',
  firstName: 'Zain',
  lastName: 'Ibn-e-Abbas',
  role: 'AI student',
  school: 'FAST-NUCES Islamabad',
  location: 'Islamabad, Pakistan',
  tagline: 'Building learning systems, then testing where they break.',
  focus: ['Machine learning', 'Computer vision', 'Full-stack development'],

  email: 'zainalimalik295@gmail.com',
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to send the
  // form without opening the visitor's mail app. Leave empty to use mailto.
  formEndpoint: '',

  links: {
    github: 'https://github.com/zain-ibne-abbas',
    linkedin: 'https://www.linkedin.com/in/zain-ibn-e-abbas-534b61322/',
  },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'design', label: 'UI/UX' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export const aboutContent = {
  statement: 'I build learning systems, then try hard to break them.',
  body: [
    `I'm a BS Artificial Intelligence student at FAST-NUCES Islamabad, on the Dean's List. I've interned in an AI lab, tested web and mobile apps for a startup, and built projects that range from a YOLO obstacle-detection module for a smart glove to a full-stack hostel platform and a research simulator for edge-cloud scheduling.`,
    `I care about results other people can check. My reports are generated from result files, my experiments are seeded, and failures get their own section. Outside code, I co-led a 13-person team for an AI project exhibition and ran marketing for the FAST AI Society.`,
  ],
  principles: [
    {
      title: 'Measure first',
      text: 'Tables and figures are generated from CSV files by scripts, so the paper cannot drift from the data.',
    },
    {
      title: 'Report the failures',
      text: 'My scheduler is slower than Least Loaded under bursts. The paper says so, and says why.',
    },
    {
      title: 'Make it reproducible',
      text: 'Fixed seeds, one command per experiment, and the environment versions written down.',
    },
  ],
  // Use `count` for numbers that count up, or `display` for text such as a GPA.
  stats: [
    { display: '3.25', label: `GPA, Dean's List` },
    { count: 2, label: 'internships completed' },
    { count: 13, label: `people co-led at NASCON'26` },
    { count: 3, label: 'major events run as Marketing Head' },
  ] as { count?: number; display?: string; label: string }[],
  statsCaption: 'At a glance',
}

export type Project = {
  slug: string
  index: string
  title: string
  tagline: string
  kind: string
  period: string
  tags: string[]
  cover?: { src: string; w: number; h: number; alt: string; caption?: string }
  overview: string
  problem: string
  objectives: string[]
  role: string
  tech: string[]
  processTitle?: string
  process?: { title: string; text: string }[]
  challenges?: { challenge: string; solution: string }[]
  visuals?: { src: string; w: number; h: number; caption: string; wide?: boolean }[]
  outcome: string
  metrics: { value: string; label: string; note?: string }[]
  links: { label: string; href: string }[]
}

// Intrinsic sizes let the browser reserve space before an image loads (no layout shift).
const figSizes: Record<string, [number, number]> = {"fig_ablation": [1431, 593], "fig_latency_misses": [1637, 918], "fig_node_share": [785, 454], "fig_sensitivity": [1638, 523], "fig_timeseries": [1639, 579], "fig_tradeoff": [785, 589]}

const fig = (name: string) => ({ src: `img/cmab/${name}.png`, w: figSizes[name][0], h: figSizes[name][1] })

export const projects: Project[] = [
  {
    slug: 'edge-cloud-cmab-load-balancer',
    index: '01',
    title: 'Edge-Cloud CMAB Load Balancer',
    tagline:
      'A contextual-bandit scheduler for heterogeneous edge, fog, and cloud nodes, compared against four baselines and a QEdgeProxy re-implementation.',
    kind: 'Machine learning · Simulation study',
    period: '2026',
    tags: ['Contextual bandits', 'LinUCB', 'Discrete-event simulation', 'IEEE-style paper'],
    cover: { ...fig('fig_latency_misses'), alt: 'Latency and deadline misses across eight scheduling scenarios' },
    overview:
      'Edge-cloud systems mix devices whose speed, network distance, energy cost, and availability differ by an order of magnitude. This project formulates task dispatch as a contextual multi-armed bandit solved with LinUCB, using a 13-feature context and a reward that balances latency, energy, queue delay, and deadline failure. It is evaluated in a discrete-event simulator of six edge, fog, and cloud nodes.',
    problem:
      'A dispatcher that minimises only queue length or only latency can miss deadlines or waste energy elsewhere. The studies this work builds on (P4WISE, QEdgeProxy, S-Edge) each optimise one tier and mostly one objective, and none reports latency, energy, fairness, and reliability together on heterogeneous nodes under identical conditions.',
    objectives: [
      'Compare an adaptive scheduler with conventional algorithms on heterogeneous nodes (RQ1).',
      'Expose the trade-offs between latency, energy, utilisation, and reliability (RQ2).',
      'Test behaviour under bursts, network variation, stale state, and node failure (RQ3).',
    ],
    role: 'Co-author and developer, working with Syeda Dua Zainab at FAST-NUCES Islamabad.',
    tech: ['Python', 'NumPy', 'pandas', 'SciPy', 'Matplotlib', 'LaTeX (IEEEtran)', 'Jupyter'],
    process: [
      {
        title: 'Phases 1–2: literature review',
        text: 'Reviewed recent learning-based load balancers and identified the gap: evaluations use different scenarios and baselines, and energy and reliability are rarely measured next to latency.',
      },
      {
        title: 'Phase 3: simulator and schedulers',
        text: 'Built the discrete-event simulator, eight workload traces, and five schedulers (CMAB, Round Robin, Weighted Round Robin, Least Loaded, Q-learning), each run over five seeds.',
      },
      {
        title: 'Phase 3 correction pass',
        text: 'Audited the first report against the result files, found the tables did not match the CSVs, and regenerated every table from the data. Q-learning was also made reproducible with its own seeded random generator.',
      },
      {
        title: 'Phase 4: depth and paper',
        text: 'Added reward-weight and exploration sensitivity, workload resampling, a simplified QEdgeProxy re-implementation, and wrote the IEEE-style paper with every figure and table generated by scripts.',
      },
    ],
    challenges: [
      {
        challenge: 'Report numbers disagreed with the result files.',
        solution:
          'Replaced hand-copied values with tables generated from the CSVs, and corrected statements that the real numbers did not support.',
      },
      {
        challenge: 'Q-learning gave different results on every run.',
        solution:
          'Its exploration used an unseeded global generator. It now uses its own seeded RandomState, so results are deterministic.',
      },
      {
        challenge: 'The scheduler fails under traffic bursts.',
        solution:
          'Kept the result and analysed it instead of hiding it. The paper proposes queue-aware fallback or sliding-window discounting as future work.',
      },
      {
        challenge: 'Comparing fairly with the three base papers.',
        solution:
          'Separated re-implemented results (same traces) from numbers reported in the original papers under their own settings.',
      },
    ],
    visuals: [
      {
        ...fig('fig_latency_misses'),
        caption:
          'Mean latency (log scale, top) and deadline-miss rate (bottom) per scenario. Error bars are one standard deviation over five seeds.',
        wide: true,
      },
      {
        ...fig('fig_tradeoff'),
        caption: 'Total task energy versus mean latency, one point per non-burst scenario.',
      },
      {
        ...fig('fig_timeseries'),
        caption:
          'Mean latency per 2-second window. (a) The burst scenario, where CMAB struggles. (b) Node-outage windows.',
        wide: true,
      },
      {
        ...fig('fig_ablation'),
        caption: 'Change of each ablated variant relative to the full CMAB scheduler.',
      },
      {
        ...fig('fig_sensitivity'),
        caption: 'Sensitivity to reward weights (a) and to the exploration coefficient (b).',
        wide: true,
      },
      {
        ...fig('fig_node_share'),
        caption: 'Share of tasks sent to each node in the stable scenario.',
      },
    ],
    outcome:
      'In the seven non-burst scenarios CMAB cut mean latency by 4.4–10.8% and 95th-percentile latency by 23.2–33.2% relative to the strongest baseline, Least Loaded, and lowered the deadline-miss rate from 4.54–5.34% to 1.22–1.54% (paired t-tests, p < 0.001), at an energy cost between −0.3% and +5.5% and with lower load fairness. Under bursts it fails: its mean latency is 3.9 times that of Least Loaded, although it misses fewer deadlines (33.6% versus 44.1%). The results support lightweight contextual bandits for steady workloads, but not for bursty ones without added congestion awareness.',
    metrics: [
      { value: '23–33%', label: 'lower p95 latency', note: 'vs Least Loaded, non-burst scenarios' },
      { value: '4–11%', label: 'lower mean latency', note: 'same comparison' },
      { value: '≈1.3%', label: 'deadline misses', note: 'down from about 5%' },
      { value: '3.9×', label: 'slower under bursts', note: 'the honest failure case' },
    ],
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/zain-ibne-abbas/edge-cloud-cmab-load-balancer',
      },
    ],
  },
  {
    slug: 'dastana-smart-glove',
    index: '02',
    title: 'Dastana: AI Smart Glove',
    cover: { src: 'img/dastana/system.png', w: 1200, h: 690, alt: 'Raspberry Pi Zero 2 W runs scene description, face recognition, and YOLO obstacle detection with depth estimation', caption: 'Dastana system diagram' },
    tagline:
      'A wearable assistive glove for visually impaired users, running scene description, face recognition, and obstacle detection on a Raspberry Pi Zero 2 W.',
    kind: 'Computer vision · Embedded · Team project',
    period: '2026',
    tags: ['YOLO', 'Computer vision', 'Raspberry Pi Zero 2 W', 'Depth estimation'],
    overview:
      'Dastana is a smart glove for people with visual impairments. It is built as three cooperating modules on a Raspberry Pi Zero 2 W: scene description, face recognition, and obstacle detection. The team of five split the modules between us, and I built the obstacle-detection module.',
    problem:
      'A wearable assistive device has to be useful in real time on very small hardware. It needs to tell the wearer what is around them, who is in front of them, and, above all, what could be in their way.',
    objectives: [
      'Describe the scene around the wearer (scene description module).',
      'Recognise familiar faces (face recognition module).',
      'Warn of obstacles ahead, with the most important objects reported first (obstacle detection module).',
    ],
    role: 'Built the YOLO-based obstacle-detection module, prioritising detected objects to warn of obstacles ahead, and added depth estimation. Worked with four teammates on the three-module system.',
    tech: ['YOLO', 'Computer vision', 'Depth estimation', 'Raspberry Pi Zero 2 W'],
    processTitle: 'System design',
    process: [
      {
        title: 'Three modules, one device',
        text: 'The system is split into scene description, face recognition, and obstacle detection, so each part could be built and tested by a different teammate.',
      },
      {
        title: 'Obstacle detection with YOLO',
        text: 'My module runs a YOLO detector on the camera feed and ranks the detected objects so the most relevant obstacles ahead are warned about first.',
      },
      {
        title: 'Depth estimation',
        text: 'I added depth estimation to the detector so a warning can reflect how far away an object is, not just that it is there.',
      },
    ],
    outcome:
      'A three-module assistive system built by a team of five as a 2026 course project. My contribution was the obstacle-detection module and its depth estimation.',
    metrics: [
      { value: 'Team of 5', label: 'course project, 2026' },
      { value: '3', label: 'modules', note: 'scene description, face recognition, obstacle detection' },
      { value: 'YOLO', label: 'obstacle detection', note: 'with depth estimation' },
      { value: 'Pi Zero 2 W', label: 'target hardware' },
    ],
    links: [],
  },
  {
    slug: 'aasra-hostel-management',
    index: '03',
    title: 'Aasra: Hostel Management Platform',
    cover: { src: 'img/aasra/hostel.png', w: 1024, h: 1024, alt: 'Cutaway illustration of a hostel with student rooms and residents at the entrance', caption: 'Artwork from the Aasra application' },
    tagline:
      'A full-stack platform that connects students and hostel owners in Pakistan, with a complete owner dashboard for rooms, payments, complaints, and notices.',
    kind: 'Full-stack web · Team project',
    period: 'In development',
    tags: ['React', 'TypeScript', 'Express.js', 'Tailwind CSS'],
    overview:
      'Aasra is a hostel management platform for Pakistan. Students can browse hostels, manage payments, file complaints, receive notices, and rate their experience. Owners get a dashboard to manage rooms, students, payments, complaints, and announcements. I worked on it as the frontend engineer in a team of three.',
    problem:
      'Students and bachelors in Pakistan have no single place to find hostels near their university or office, and owners have no simple way to run their hostel day to day.',
    objectives: [
      'Let students find hostels near their university or office in one place.',
      'Give owners one dashboard for rooms, students, payments, complaints, and announcements.',
      'Give students payments, complaints, notices, reviews, and messaging inside the same app.',
    ],
    role: 'Frontend engineer in a team of three, with Subhan Ahmed (backend) and Dua Zainab (implementation). I designed the UI and UX with Tailwind CSS and CSS, and integrated the database with the Express backend.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express.js', 'SQLite', 'JWT authentication'],
    processTitle: 'How it is built',
    process: [
      {
        title: 'Express API',
        text: 'A backend with route modules for authentication, rooms, students, payments, complaints, notices, reviews, messages, and owner statistics, protected by JWT middleware.',
      },
      {
        title: 'React frontend',
        text: 'A React and TypeScript app built with Vite and styled with Tailwind CSS, with separate flows for students and owners.',
      },
      {
        title: 'Two roles, one platform',
        text: 'Owners create rooms and assign students; students then use payments, complaints, notices, and reviews. Both sides are covered end to end.',
      },
    ],
    outcome:
      'A working full-stack platform, still in development, with student and owner flows across the main hostel tasks. The repository documents setup and the API structure.',
    metrics: [
      { value: 'Team of 3', label: 'frontend engineer', note: 'with Subhan Ahmed and Dua Zainab' },
      { value: '9', label: 'API route modules', note: 'auth, rooms, students, payments, complaints, notices, reviews, messages, stats' },
      { value: '2', label: 'user roles', note: 'students and hostel owners' },
      { value: 'In dev', label: 'status' },
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/zain-ibne-abbas/aasra-home-hub' }],
  },
  {
    slug: 'pm25-network-calibration',
    index: '04',
    title: 'PM2.5 Network Calibration',
    tagline: 'Can one reference station calibrate a network of low-cost air sensors when each location sees a different particle concentration?',
    kind: 'Machine learning · Air quality research',
    period: '2026',
    tags: ['Sensor calibration', 'Online regression', 'Air quality'],
    cover: { src: 'img/pm25/rmse-methods.png', w: 2145, h: 759, alt: 'Mean calibration error by method for co-located sensors and sensors exposed to different concentrations' },
    overview: 'We tested how well a calibration learned beside a reference instrument transfers to other SPS30 particulate sensors. The benchmark uses chamber measurements of four aerosols, including wood smoke and road dust.',
    problem: 'A reference sensor can report a large error simply because its location has more particles. Applying that same correction elsewhere can make a remote reading less accurate.',
    objectives: [
      'Compare calibration methods when the reference and remote sensors see different concentrations.',
      'Test whether a calibration equation learned from readings available so far transfers across aerosols.',
    ],
    role: 'I co-authored the study and technical report with Dua Zainab.',
    tech: ['Python', 'Linear regression', 'Random forests', 'Gradient boosting'],
    outcome: 'Across 12 ordered aerosol transfer pairs in the concentration-decoupled benchmark, sharing the fitted calibration equation reduced mean RMSE from 170.7 to 17.6 µg/m³ compared with transferring the reference error.',
    metrics: [
      { value: '17.6', label: 'mean RMSE (µg/m³)', note: 'mapping transfer under different concentrations' },
      { value: '12', label: 'aerosol transfer pairs' },
    ],
    visuals: [{ src: 'img/pm25/rmse-methods.png', w: 2145, h: 759, caption: 'Mean root mean squared error across the 12 transfer pairs. Lower values indicate more accurate concentration estimates.', wide: true }],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/zain-ibne-abbas/pm25-network-calibration' },
      { label: 'Technical report (PDF)', href: 'https://github.com/zain-ibne-abbas/pm25-network-calibration/blob/HEAD/paper/main.pdf' },
    ],
  },
  {
    slug: 'movie-data-manager',
    index: '05',
    title: 'Movie Data Manager',
    cover: { src: 'img/movie/shortest-path.png', w: 1200, h: 690, alt: 'The movie graph connects Signal at Dawn to Waypoint Nine in two steps through Glass Horizon', caption: 'Shortest-path example from the bundled demo' },
    tagline: 'A C++ command-line tool for finding films, exploring co-stars, and tracing the shortest connection between two titles.',
    kind: 'Data structures · Team project',
    period: 'Fall 2025',
    tags: ['C++17', 'Graph traversal', 'Hash tables'],
    overview: 'The application reads movie metadata from a CSV and builds two ways to explore the catalog. Search indexes answer questions about a title, actor, or genre. A graph connects films that share an actor or genre.',
    problem: 'Looking up a film by title and finding how two films connect require different ways of organising the same records.',
    objectives: [
      'Implement the search indexes and graph using custom data structures.',
      'Let users follow cast and genre connections from one film to the next.',
    ],
    role: 'I co-developed the application with Raheen Adeeb for our Data Structures course at FAST-NUCES Islamabad.',
    tech: ['C++17', 'Binary search trees', 'Separate-chaining hash tables', 'Linked lists', 'Breadth-first search'],
    outcome: 'In the bundled demo, Signal at Dawn and Waypoint Nine connect in two steps through Glass Horizon. The same application accepts the IMDb 5000 metadata file and indexes up to 1,999 cleaned records.',
    metrics: [
      { value: '5', label: 'search criteria', note: 'title, actor, genre, year, and minimum rating' },
      { value: '2', label: 'project teammates' },
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/zain-ibne-abbas/movie-data-manager' }],
  },
]

export const moreProjects: { title: string; text: string; tags: string[]; href?: string }[] = [
  {
    title: 'Rush Hour Taxi Game (x86 Assembly)',
    text: 'A taxi game written in MASM x86 assembly, with a leaderboard, audio, and multiple game modes.',
    tags: ['x86 Assembly', 'MASM'],
    href: 'https://github.com/zain-ibne-abbas/rush-hour-assembly-game-',
  },
  {
    title: 'Rush Hour Game (C++)',
    text: 'A Rush Hour game built with object-oriented C++ and OpenGL GLUT.',
    tags: ['C++', 'OOP', 'OpenGL'],
    href: 'https://github.com/zain-ibne-abbas/rush-hour-game',
  },
  {
    title: 'Handwritten Digit Recognition',
    text: 'A machine learning model that recognises handwritten digits, trained on the MNIST dataset.',
    tags: ['Machine learning', 'MNIST'],
  },
]

export const designSystem = {
  intro:
    'Colour, type, and motion rules used across this site. Pick an accent and the 3D scene and every highlight follow it.',
  colors: [
    { name: 'Ink', hex: '#0b0c0e', role: 'Page background' },
    { name: 'Coal', hex: '#121417', role: 'Surfaces' },
    { name: 'Line', hex: '#262a30', role: 'Borders' },
    { name: 'Mist', hex: '#8a9099', role: 'Secondary text' },
    { name: 'Bone', hex: '#ecebe7', role: 'Primary text' },
  ],
  accents: [
    { name: 'Ember', hex: '#ff8a3d' },
    { name: 'Cyan', hex: '#37d6e6' },
    { name: 'Emerald', hex: '#3ddc97' },
    { name: 'Silver', hex: '#c9ced6' },
  ],
  type: [
    { name: 'Manrope', role: 'Interface and headlines', sample: 'Aa', cls: 'font-sans font-semibold' },
    { name: 'Roboto Mono', role: 'Labels, data, and code', sample: 'Aa', cls: 'font-mono' },
  ],
  principles: [
    { title: 'One accent', text: 'A single warm light against a dark room. Everything else stays neutral.' },
    { title: 'Motion with a reason', text: 'Ease-out reveals that guide the eye. Reduced-motion preferences are respected.' },
    { title: 'Content first', text: 'The 3D scene stays beside the content and never behind a paragraph that needs reading.' },
  ],
}

export type SkillGroup = {
  title: string
  items: { name: string; note?: string }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    items: [
      { name: 'Python', note: 'ML projects, simulator, experiments' },
      { name: 'JavaScript' },
      { name: 'TypeScript', note: 'Aasra frontend' },
      { name: 'C++', note: 'Rush Hour game (OOP, OpenGL)' },
      { name: 'SQL' },
      { name: 'x86 Assembly', note: 'Rush Hour Taxi Game (MASM)' },
    ],
  },
  {
    title: 'Machine learning',
    items: [
      { name: 'Regression' },
      { name: 'Decision trees' },
      { name: 'Random forests' },
      { name: 'Naive Bayes' },
      { name: 'PCA' },
      { name: 'CNNs', note: 'Explored during the AI Diagnostics Lab internship' },
      { name: 'YOLO', note: 'Obstacle detection in Dastana' },
      { name: 'PyTorch', note: 'Basic' },
      { name: 'OpenCV' },
      { name: 'Contextual bandits', note: 'LinUCB scheduler' },
      { name: 'Q-learning', note: 'Baseline scheduler' },
    ],
  },
  {
    title: 'Web & data',
    items: [
      { name: 'React', note: 'Aasra' },
      { name: 'Express.js', note: 'Aasra backend integration' },
      { name: 'Tailwind CSS', note: 'Aasra UI' },
      { name: 'HTML/CSS' },
      { name: 'MongoDB' },
      { name: 'NumPy' },
      { name: 'pandas' },
      { name: 'SciPy', note: 'Paired t-tests' },
      { name: 'Matplotlib', note: 'Paper figures' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Linux' },
      { name: 'Raspberry Pi', note: 'Dastana smart glove' },
      { name: 'Jupyter' },
      { name: 'Google Colab' },
      { name: 'Kaggle' },
      { name: 'LaTeX', note: 'IEEE-style paper' },
    ],
  },
  {
    title: 'Professional',
    items: [
      { name: 'Beta testing', note: 'Farm to Home internship' },
      { name: 'Technical documentation' },
      { name: 'Teamwork' },
      { name: 'Event leadership', note: `NASCON'26 and FAST AI Society` },
      { name: 'Communication' },
      { name: 'Problem solving' },
    ],
  },
]

export type TimelineItem = {
  period: string
  title: string
  place: string
  text: string
  tag: string
}

export const timeline: TimelineItem[] = [
  {
    period: '2024 – 2028 (expected)',
    title: 'BS Artificial Intelligence',
    place: 'FAST-NUCES, Islamabad',
    text: `GPA 3.25, Dean's List. Coursework includes Machine Learning, Design and Analysis of Algorithms, and Computer Networks.`,
    tag: 'Education',
  },
  {
    period: 'Jul – Aug 2026',
    title: 'Machine Learning Intern',
    place: 'AI Diagnostics Lab, FAST-NUCES',
    text: 'Six-week internship covering regression, decision trees, random forests, Naive Bayes, and PCA, building the AI/ML fundamentals the role needs. Explored convolutional neural networks and basic PyTorch to extend my toolkit toward deep learning.',
    tag: 'Internship',
  },
  {
    period: '2026',
    title: 'Co-Lead, NumAIsh AI Project Exhibition',
    place: `NASCON'26, FAST-NUCES`,
    text: 'Co-led a team of 13 to plan and run an AI project exhibition, from initial planning to event day.',
    tag: 'Leadership',
  },
  {
    period: 'Jun – Aug 2025',
    title: 'App & Web Tester Intern',
    place: 'Farm to Home, Islamabad',
    text: 'Found and documented about 20 bugs in web and mobile applications through beta testing, and worked with developers to verify the fixes before release.',
    tag: 'Internship',
  },
  {
    period: '2024 – 2025',
    title: 'Marketing Head',
    place: 'FAST AI Society',
    text: `Led marketing for three major events: Future Forum (a panel talk), the new batch welcome, and the graduating batch farewell.`,
    tag: 'Leadership',
  },
]
