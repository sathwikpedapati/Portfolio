/* =========================================================
   Everything on the page comes from Sathwik's résumé,
   LinkedIn project posts and Revidd role details.
   It is told like a storybook, in plain words so anyone can follow it;
   `tech` adds the technical detail, shown on every screen size.
   ========================================================= */

export const person = {
  name: 'Sathwik Pedapati',
  first: 'Sathwik',
  last: 'Pedapati',
  email: 'sathwikpedapati275@gmail.com',
  phone: '+91 81438 33945',
  phoneHref: 'tel:+918143833945',
  linkedin: 'https://www.linkedin.com/in/sathwik-pedapati',
  linkedinLabel: 'in/sathwik-pedapati',
  github: 'https://github.com/sathwikpedapati',
  githubLabel: '@sathwikpedapati',
  location: 'Chodavaram, Anakapalli',
  resume: '/Sathwik-Pedapati-Resume.pdf',
  photo: '/sathwik.jpg',
};

/**
 * The chapters of the storybook. `story` is the page you read (plain words, for anyone);
 * the two pages after it hold the details (`more` is their title), including the technical notes.
 */
export const CHAPTERS = [
  { id: 'prologue', num: '0', short: 'Cover' },
  {
    id: 'education', num: '1', word: 'One', short: 'Education', when: '2019 – 2026',
    title: 'The boy from Chodavaram',
    story: 'Once upon a time, in a small town called Chodavaram, there lived a boy named Sathwik. At school he worked hard and scored 96%. At junior college he studied maths, physics and chemistry, and scored 91.9%. Then he set off for GMR Institute of Technology in Rajam, to learn how computers think and how to build software for them. In 2026 he finished his degree with a CGPA of 8.74.',
    caption: 'Home, then school, then college',
    details: 'School and college, in detail',
    more: 'The report card',
  },
  {
    id: 'builds', num: '2', word: 'Two', short: 'Projects', when: 'Seven builds',
    title: 'Seven little apps',
    story: 'Next, Sathwik began to build. Not with blocks or paint, but with code. One by one he made seven apps: a chat room where messages arrive instantly, a newspaper that is always up to date, a money diary, a recipe book that more than 250 people use, a quiz, a typing game and an address book. Every app has two halves: the screen you tap, and the hidden machinery that makes it work. He built both.',
    caption: 'Tap an app to jump to it',
    details: 'All seven apps, in detail',
    more: 'Meet the seven apps',
  },
  {
    id: 'experience', num: '3', word: 'Three', short: 'Experience', when: 'Dec 2025 – Present',
    title: 'The city by the sea',
    story: 'In December 2025 a new adventure began. Sathwik joined Revidd, a company in Visakhapatnam, the city by the sea, as an intern. Revidd makes streaming apps: you press play, and a film starts on your phone or TV. He helped with finding shows, paying for them, reports, the control panel and getting videos to every screen. In August 2026 he became a full-time Software Engineer.',
    caption: 'Revidd, Visakhapatnam',
    details: 'The job, in detail',
    more: 'The job at Revidd',
  },
  {
    id: 'toolbox', num: '4', word: 'Four', short: 'Skills', when: 'Tools I use',
    title: 'The magic toolbox',
    story: 'In every good story, the hero carries a few special tools. Sathwik’s tools are made of code. React draws the screens you see. Node.js and Spring Boot do the work behind them. MongoDB and MySQL remember everything. Java and Kotlin build apps for Android phones. And Git keeps every version safe, just in case.',
    caption: 'Tools of the trade',
    details: 'Every tool, sorted by what it does',
    more: 'Inside the toolbox',
  },
  {
    id: 'next', num: '5', word: 'Five', short: 'Contact', when: 'The last page',
    title: 'The next chapter could be yours', accent: ['yours'],
    story: 'And that is the story so far. The next chapter has not been written yet. Maybe it is one we write together: a role, a project or an idea. If you would like to be part of it, the letterbox is just below.',
    caption: 'To be continued…',
    details: 'How to reach me',
    more: 'The letterbox',
  },
];

export const chapterById = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

export const projects = [
  {
    id: 'talkeasy', title: 'TalkEasy', kind: 'Real-time chat app', icon: 'chat',
    brief: 'real-time chat · 200+ concurrent users',
    highlight: '200+ users at once',
    text: 'A chat app where messages arrive instantly, with group chats, photo sharing, online status and a dark mode. Messages are scrambled so only the right people can read them.',
    stack: ['React.js', 'Material UI', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Cloudinary'],
    tech: 'Socket.IO WebSocket chat: one-to-one and group chats, typing indicators, presence, image sharing, AES encryption and JWT auth.',
    links: { live: 'https://talk-easy-zjl5.vercel.app/login', code: 'https://github.com/sathwikpedapati/Talk-Easy' },
  },
  {
    id: 'news', title: 'News Today', kind: 'Live news platform', icon: 'news',
    brief: 'live news by category · email alerts',
    highlight: '80+ hours of work',
    text: 'Pick a category and read the latest stories, each with a picture, a summary and a link to the source. It emails you when you sign up, log in or change your profile.',
    stack: ['React.js', 'Bootstrap', 'Ant Design', 'Node.js', 'Express.js', 'JWT', 'MongoDB', 'Cloudinary'],
    tech: 'Category-based live news with JWT auth, email alerts on signup, login and profile changes, Cloudinary avatars, light/dark mode and profile CRUD.',
    links: { live: 'https://news-platform-sand.vercel.app/login', code: 'https://github.com/sathwikpedapati/News-Today' },
  },
  {
    id: 'money', title: 'Money Track', kind: 'Expense tracker', icon: 'wallet',
    brief: 'expense tracking with charts',
    highlight: '40% faster data loading',
    text: 'A personal money diary: note what you spend and see charts of where your money goes. A login keeps it private.',
    stack: ['React.js', 'Ant Design', 'Node.js', 'Express.js', 'MongoDB', 'Passport.js'],
    tech: 'Expense management with interactive spending dashboards, Passport.js authentication and optimized MongoDB queries (40% faster).',
    links: { live: 'https://budget-buddy-ashen.vercel.app/login', code: 'https://github.com/sathwikpedapati/Money-Track' },
  },
  {
    id: 'recipe', title: 'Recipe Box', kind: 'Recipe-sharing site', icon: 'bowl',
    brief: 'recipe sharing · 250+ users',
    highlight: '250+ users',
    text: 'A website where people share recipes, save their favourites and upload photos of their food.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Bootstrap'],
    tech: 'Recipe sharing with full CRUD, bookmarking, Cloudinary image uploads and 35% faster API responses after backend tuning.',
    links: { live: 'https://recipe-heaven-five.vercel.app/', code: 'https://github.com/sathwikpedapati/Recipe-Box' },
  },
  {
    id: 'quiz', title: 'Quiz Hub', kind: 'Trivia quiz', icon: 'quiz',
    brief: '10-question quiz with scoring',
    highlight: 'Instant percentage score',
    text: 'Ten multiple-choice questions to test what you know. At the end you see your score as a percentage and can try again.',
    stack: ['React.js', 'Ant Design', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    tech: 'Quiz app: 10 multiple-choice questions, percentage scoring, restart and logout, JWT login/signup and a responsive UI.',
    links: { live: 'https://quiz-hub-eight.vercel.app/login', code: 'https://github.com/sathwikpedapati/Quiz-Hub' },
  },
  {
    id: 'type', title: 'TypeNova', kind: 'Typing speed test', icon: 'keyboard',
    brief: 'typing test · live WPM',
    highlight: 'Live speed and accuracy',
    text: 'A typing test that measures your speed in words per minute and shows how accurate you were straight away.',
    stack: ['React.js', 'Ant Design', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    tech: 'Typing test with real-time WPM tracking, instant accuracy feedback and a progress bar, plus JWT auth and a responsive UI.',
    links: { live: 'https://typing-test-app-mocha.vercel.app/login', code: 'https://github.com/sathwikpedapati/typing-test-app' },
  },
  {
    id: 'address', title: 'Address Book', kind: 'Contact manager', icon: 'contact',
    brief: 'private contact manager',
    highlight: 'Private to each user',
    text: 'A private address book: save people’s address, email, phone and social links, then edit or delete them later. Only you see your own entries.',
    stack: ['Node.js', 'Express.js', 'Passport.js', 'MongoDB', 'EJS', 'Bootstrap'],
    tech: 'Server-rendered (EJS) app with Passport.js login, full CRUD on entries, user-scoped access, flash messages and a mobile-friendly Bootstrap UI.',
    links: { live: 'https://address-book-mv3s.onrender.com/alladdress', code: 'https://github.com/sathwikpedapati/address-store' },
  },
];

/** The opening screen: greeting, intro and the "currently" card. */
export const hero = {
  greetings: ['నమస్కారం', 'Hello', 'नमस्ते'],
  headline: 'I build full-stack apps, from the screen to the server.',
  intro: 'Software Engineer at Revidd, where I work across the back end and front end of an OTT streaming platform. Before that, I built seven complete apps of my own.',
  now: { place: 'Visakhapatnam', role: 'Software Engineer at Revidd' },
  stats: [
    { v: String(projects.length), k: 'full-stack apps' },
    { v: '250+', k: 'users on Recipe Box' },
    { v: '8.74', k: 'B.Tech CGPA' },
  ],
  stack: ['Java', 'Spring Boot', 'Kotlin', 'React.js', 'Node.js', 'MongoDB'],
};

export const shortVersion = [
  { k: 'Now', v: 'Software Engineer · Revidd, Visakhapatnam (Aug 2026 – present; intern from Dec 2025). OTT search, reports, billing, infra, admin panel and delivery' },
  { k: 'Built', v: projects.map((x) => [x.title, x.brief]) },
  { k: 'Education', v: 'B.Tech CSE · GMR Institute of Technology, Rajam · CGPA 8.74 (2022 – 2026)' },
  { k: 'Stack', v: 'React · Node.js · Express · Spring Boot · Java · Kotlin · MongoDB · MySQL' },
];

export const education = {
  hometown: 'Chodavaram, Anakapalli district, Andhra Pradesh',
  items: [
    {
      icon: 'cap', level: 'B.Tech, Computer Science & Engineering', place: 'GMR Institute of Technology, Rajam', when: '2022 – 2026',
      note: 'How computers work, and how to build software for them.', score: '8.74', unit: 'CGPA / 10',
    },
    {
      icon: 'book', level: 'Intermediate (MPC)', place: 'Sri Chaitanya Junior College', when: '2020 – 2022',
      note: 'Maths, Physics and Chemistry.', score: '91.9%', unit: 'Score',
    },
    {
      icon: 'school', level: 'Secondary education', place: 'Sri Chaitanya Techno School', when: '2019 – 2020',
      score: '96%', unit: 'Score',
    },
  ],
};

export const experience = {
  company: 'Revidd',
  place: 'Visakhapatnam',
  kind: 'OTT streaming platform',
  when: 'Dec 2025 – Present',
  summary: 'Revidd builds streaming platforms: apps where people watch films and shows over the internet. In both roles I’ve worked across the back end and the front end.',
  roles: [
    { title: 'Software Engineer', type: 'Full-time', when: 'Aug 2026 – Present', current: true },
    { title: 'Software Engineer Intern', type: 'Internship', when: 'Dec 2025 – Jul 2026' },
  ],
  areas: [
    { name: 'Search', note: 'Helping viewers find something to watch' },
    { name: 'Reports', note: 'Who watched what' },
    { name: 'Billing', note: 'Subscriptions and payments' },
    { name: 'Infra', note: 'The servers that keep it running' },
    { name: 'Admin panel', note: 'The control room for the team' },
    { name: 'Delivery', note: 'Getting the video to every screen' },
  ],
  work: [
    'Built Android app features in Kotlin, with a focus on clean, modern design.',
    'Built backend services in Java and Spring Boot, with MongoDB to store data reliably.',
    'Connected the front end and back end so data flows smoothly and quickly.',
    'Improved performance by debugging, testing and refactoring code.',
  ],
  stack: ['Kotlin', 'Java', 'Spring Boot', 'MongoDB'],
};

export const toolbox = [
  {
    id: 'front', icon: 'screen', area: 'Front end', role: 'What you see and tap',
    items: [
      ['React.js', 'UI library'],
      ['Tailwind CSS', 'Utility-first CSS'],
      ['Bootstrap', 'CSS framework'],
      ['Material UI', 'React components'],
      ['Ant Design', 'React components'],
    ],
  },
  {
    id: 'back', icon: 'server', area: 'Back end', role: 'Where the work happens',
    items: [
      ['Node.js', 'JavaScript runtime'],
      ['Express.js', 'Web framework'],
      ['Spring Boot', 'Java framework'],
    ],
  },
  {
    id: 'data', icon: 'database', area: 'Databases', role: 'What gets remembered',
    items: [
      ['MongoDB', 'NoSQL database'],
      ['MySQL', 'Relational database'],
    ],
  },
  {
    id: 'langs', icon: 'code', area: 'Languages', role: 'How the instructions are written',
    items: [
      ['JavaScript', 'Web'],
      ['Java', 'Back end & Android'],
      ['Kotlin', 'Android'],
      ['Python', 'Scripting'],
    ],
  },
  {
    id: 'tools', icon: 'wrench', area: 'Developer tools', role: 'What I work with every day',
    items: [
      ['Git', 'Version control'],
      ['GitHub', 'Code hosting'],
      ['Postman', 'API testing'],
      ['VS Code', 'Editor'],
    ],
  },
];
