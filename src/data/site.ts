// All portfolio text lives in this folder. Edit here; the components only handle layout.
export const media = (path: string) => `${import.meta.env.BASE_URL}media/${path}`;

export const profile = {
  name: 'Kintoh Allen Nfor',
  role: 'Creative technologist and AI engineer',
  intro:
    'I research explainable AI for food and nutrition, and build the mobile apps that put it to use.',
  email: 'nforallen94@yahoo.com',
  phone: '+82 10 2141 9930',
  phoneHref: 'tel:+821021419930',
  location: 'Gimhae, South Korea',
  cv: 'https://drive.google.com/file/d/17i_BmBR0_M7kWWKZE8eF_xP3AOc7VQ1_/view?usp=sharing',
};

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kintoh-allen-nfor-453400125/' },
  { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Kintoh-Allen-Nfor' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-9186-8369' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/scholar?q=%22Kintoh+Allen+Nfor%22' },
];

export const facts = [
  { value: '4.30 / 4.5', label: "Master's GPA, Computer Engineering (AI), Inje University" },
  { value: 'First class', label: 'Bachelor of Technology and best-student award, University of Bamenda' },
  { value: '8+ years', label: 'across IT infrastructure, teaching and AI research' },
  { value: '300+', label: 'students taught and mentored in IT and mathematics' },
];

export const specializations = [
  {
    title: 'AI and machine learning research',
    text: 'Food recognition, transformer models and federated learning, with a focus on nutrition and smart agriculture.',
    tools: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'BERT', 'ViT'],
  },
  {
    title: 'Computer vision and NLP',
    text: 'Image recognition, object detection and multilingual text processing, applied to nutrition and agriculture.',
    tools: ['OpenCV', 'NER', 'Transformers', 'BiLSTM', 'XAI'],
  },
  {
    title: 'IT infrastructure and networking',
    text: 'Hardware and software maintenance, network administration and servers, with long experience deploying technology in schools.',
    tools: ['Windows Server', 'Microsoft 365', 'VoIP', 'LAN/WAN', 'Cloud systems'],
  },
  {
    title: 'Education and tech leadership',
    text: 'Curriculum design, tech boot camps and mentoring that bring young people into technology.',
    tools: ['Curriculum design', 'Boot camps', 'ICT integration', 'Student mentoring', 'Community tech'],
  },
];

export const paper = {
  title: 'An Explainable CNN and Vision Transformer-Based Approach for Real-Time Food Recognition',
  venue: 'Nutrients, 2025, 17(2), 362. First author.',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11768650/',
  // Top-1 accuracy (%) from the paper's results table. `row` is the matching row of dish photos.
  results: [
    { dataset: 'Food101', row: 0, hybrid: 91.3, vit: 86.6 },
    { dataset: 'Food2k', row: 1, hybrid: 84.1, vit: 77.2 },
    { dataset: 'CNFOOD-241', row: 2, hybrid: 83.4, vit: 75.2 },
    { dataset: 'UECFOOD256', row: 3, hybrid: 85.0, vit: 77.1 },
    { dataset: 'VireoFood172', row: 4, hybrid: 92.3, vit: 90.0 },
  ],
};

export const researchAreas = [
  {
    title: 'AI-powered food recognition',
    status: 'Active',
    text: 'Transformer-based architectures that identify food in photos and estimate its nutrition.',
    methods: 'Computer vision, deep learning, transformer models, image classification',
  },
  {
    title: 'NLP-driven dietary assessment',
    status: 'Active',
    text: 'Language systems for automated dietary assessment, nutritional counseling and personal meal recommendations.',
    methods: 'Named entity recognition, sentiment analysis, text mining',
  },
  {
    title: 'Federated learning and privacy',
    status: 'Active',
    text: 'Training models across distributed data while keeping that data private and performance intact.',
    methods: 'Federated learning, privacy preservation, distributed systems, secure AI',
  },
  {
    title: 'Quantum AI and nutrition',
    status: 'Exploratory',
    text: 'Where quantum computing could strengthen computational models for nutrition and smart agriculture.',
    methods: 'Quantum machine learning, computational modeling, smart agriculture',
  },
];

export type Entry = {
  id: string;
  title: string;
  place: string;
  location: string;
  period: string;
  kind: string;
  start: number; // for the timeline, in years; end is exclusive
  end: number;
  note?: string;
  points: string[];
  tags: string[];
};

export const experience: Entry[] = [
  {
    id: 'citec',
    title: 'IT Technician and Lecturer',
    place: 'CITEC Higher Institute of Technology and Management',
    location: 'Yaoundé, Cameroon',
    period: '2017 – 2022',
    kind: 'Full-time',
    start: 2017,
    end: 2023,
    points: [
      'Led the deployment of digital learning platforms, bringing technology into everyday teaching',
      'Developed and delivered comprehensive IT training programs',
      'Resolved user issues promptly, with a customer-focused approach',
      'Managed complex technical challenges independently and in teams',
      'Explained technical solutions clearly to diverse audiences',
    ],
    tags: ['Digital learning platforms', 'IT training', 'Technical support', 'Customer service'],
  },
  {
    id: 'jimit',
    title: 'Web Development and IT Lecturer',
    place: 'JIMIT Institute',
    location: 'Yaoundé, Cameroon',
    period: '2019 – 2020',
    kind: 'Part-time',
    start: 2019,
    end: 2021,
    points: [
      'Taught computer architecture, database systems and web programming',
      'Taught network administration and Unix/Linux operating systems',
      'Ran hands-on workshops in vector and raster imaging, switching and routing',
      'Introduced AI and data-driven concepts into the curriculum',
      'Led workshops on electronic circuits and their practical use',
    ],
    tags: ['Computer architecture', 'DBMS', 'Web programming', 'Network administration', 'Unix/Linux'],
  },
  {
    id: 'gbhs',
    title: 'Computer Science and Mathematics Tutor',
    place: 'Government Bilingual High School',
    location: 'Etoug-Egbe, Yaoundé, Cameroon',
    period: 'Nov 2017 – Dec 2018',
    kind: 'Full-time',
    start: 2017.83,
    end: 2019,
    points: [
      'Tutored more than 300 students in IT and mathematics',
      'Managed computer lab operations and infrastructure',
      'Organized a workshop on integrating ICT into classrooms',
      'Mentored teachers in using modern educational technology',
      'Developed a curriculum for practical computer science',
    ],
    tags: ['Computer lab management', 'Mathematics', 'ICT integration', 'Curriculum development'],
  },
  {
    id: 'teen-ict',
    title: 'Founder, Teenage ICT Initiative',
    place: 'Independent community project',
    location: 'Cameroon',
    period: '2016 – 2019',
    kind: 'Founder',
    start: 2016,
    end: 2020,
    points: [
      'Created an initiative mentoring high school students in ICT and innovation',
      'Ran boot camps introducing coding, web development and AI basics',
      'Encouraged tech entrepreneurship among young learners',
      'Built a community of young enthusiasts and future developers',
      'Developed an age-appropriate technology curriculum for teenagers',
    ],
    tags: ['Tech entrepreneurship', 'Coding boot camps', 'AI education', 'Community building'],
  },
];

export const education: Entry[] = [
  {
    id: 'masters',
    title: "Master's in Computer Engineering (Artificial Intelligence)",
    place: 'Inje University',
    location: 'South Korea',
    period: '2023 – 2025',
    kind: 'Graduate',
    start: 2023,
    end: 2026,
    note: 'GPA 4.30 / 4.5',
    points: [
      'Researched AI-powered food recognition and NLP-driven dietary assessment',
      'Developed transformer-based architectures for food images and nutrition analysis',
      'Explored how quantum AI could enhance computational models for nutrition',
      'Specialized in federated learning and privacy-preserving training',
      'Advanced coursework in neural networks, deep learning and intelligent systems',
    ],
    tags: ['Machine learning', 'Computer vision', 'NLP', 'Federated learning', 'Quantum AI'],
  },
  {
    id: 'korean',
    title: 'Korean Language Program',
    place: 'Sunmoon University',
    location: 'South Korea',
    period: '2022 – 2023',
    kind: 'Language',
    start: 2022,
    end: 2024,
    note: 'TOPIK Level 3',
    points: [
      'Completed intensive training under the Global Korea Scholarship (GKS)',
      'Prepared for academic research and professional communication in Korean',
      'Built cross-cultural understanding for graduate study in South Korea',
    ],
    tags: ['Korean', 'Cross-cultural communication', 'Academic Korean'],
  },
  {
    id: 'bachelor',
    title: 'Bachelor of Technology, Computer Networks and System Maintenance',
    place: 'University of Bamenda',
    location: 'Cameroon',
    period: '2017 – 2018',
    kind: 'Undergraduate',
    start: 2017,
    end: 2019,
    note: 'First-class honors, GPA 3.63 / 4',
    points: [
      'Excellence Award as best student at the University of Bamenda',
      'Specialized in computer networks, system administration and maintenance',
      'Advanced coursework in network design, security and infrastructure management',
      'Thesis on network optimization and performance analysis',
    ],
    tags: ['Network administration', 'System maintenance', 'Network security'],
  },
  {
    id: 'hnd',
    title: 'Higher National Diploma, Maintenance and Networking',
    place: 'CITEC Higher Institute of Technology and Management',
    location: 'Yaoundé, Cameroon',
    period: '2015 – 2017',
    kind: 'Diploma',
    start: 2015,
    end: 2018,
    note: '3rd in class, 12.36 / 20',
    points: [
      'Comprehensive training in hardware and software maintenance',
      'Hands-on work with networking technologies and protocols',
      'Practical workshops in system troubleshooting and repair',
    ],
    tags: ['Hardware maintenance', 'Software troubleshooting', 'Network protocols'],
  },
  {
    id: 'gce',
    title: 'GCE Advanced Level Certificate',
    place: 'Government Bilingual High School',
    location: 'Ndu, Cameroon',
    period: '2013 – 2015',
    kind: 'Secondary',
    start: 2013,
    end: 2016,
    points: [
      'Advanced secondary education in a bilingual environment',
      'Strong foundation in mathematics, sciences and technology',
      'Communication skills in both English and French',
    ],
    tags: ['Mathematics', 'Sciences', 'English and French'],
  },
];
