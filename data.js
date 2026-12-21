/* =====================================================================
   SITE CONTENT — edit this file to update the portfolio.
   No build step: save and refresh the page.
   ===================================================================== */

const SITE = {
  email: 'shanthangoud1103@gmail.com',
  phone: '+91-6302461809',
  linkedin: 'https://www.linkedin.com/in/shanthan-goud-gaddamidi-31a379321/',
  github: 'https://github.com/shanthan-goud',
  resume: 'assets/resume/Shanthan_Goud_Gaddamidi_Resume.pdf',

  // Contact form: leave empty to open the visitor's email app (mailto).
  // To receive messages without that step, create a form at a service such
  // as Formspree or Getform and paste its endpoint URL here.
  formEndpoint: '',

  // Extra social profiles, e.g. { label: 'LeetCode', url: 'https://…' }
  socials: [],

  roles: ['Software Developer', 'Java Developer', 'Problem Solver', 'Technology Enthusiast', 'Computer Science Graduate'],
  softSkills: ['Problem Solving', 'Teamwork', 'Communication', 'Adaptability', 'Logical Thinking'],
};

const SKILLS = [
  { title: 'Programming Languages', icon: 'code', items: ['Java', 'C++'] },
  { title: 'Web Development', icon: 'globe', items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'] },
  { title: 'Databases', icon: 'database', items: ['MySQL', 'SQL'] },
  { title: 'Android Development', icon: 'phone', items: ['AOSP', 'Android Framework', 'Activity', 'MediaCodec'] },
  { title: 'Code Analysis and Testing', icon: 'search', items: ['Codebase Analysis', 'Code Coverage', 'Code Metrics', 'SciTools Understand'] },
  { title: 'Development Tools', icon: 'terminal', items: ['Visual Studio Code', 'Git', 'GitHub'] },
  { title: 'Computer Science Fundamentals', icon: 'layers', wide: true, items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems', 'Software Engineering'] },
];

// repo / demo: paste a URL when available. Empty = shown as "coming soon".
const PROJECTS = [
  {
    id: 'text-review',
    title: 'Text Review and Insights',
    year: '2025',
    visual: 'nlp',
    tags: ['NLP', 'Web'],
    summary: 'An NLP-based platform for analyzing and understanding textual content.',
    problem: 'Reading through large amounts of text to judge its tone, sort it into categories and pull out the main points takes time when done by hand.',
    solution: 'A platform that uses BERT models for sentiment analysis, text classification and text summarization, with data preprocessing and API-based communication between its components.',
    features: ['Sentiment analysis', 'Text classification', 'Text summarization', 'BERT-based language processing', 'Data preprocessing', 'API-based communication between components'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'BERT', 'MySQL'],
    repo: '',
    demo: '',
  },
  {
    id: 'gan-enhance',
    title: 'Image Enhancement and Reconstruction using GANs',
    year: '2024',
    visual: 'gan',
    tags: ['Computer Vision', 'Python'],
    summary: 'A GAN-based image enhancement system using SRGAN to improve low-resolution and blurred images.',
    problem: 'Low-resolution and blurred images lose detail that simple upscaling cannot bring back.',
    solution: 'A GAN-based system built on SRGAN that enhances low-quality images, using a two-stage pipeline for image restoration and generation of contextually similar images.',
    features: ['Image enhancement', 'Image restoration', 'Low-resolution image processing', 'Two-stage restoration and generation pipeline', 'Contextually similar image generation'],
    stack: ['Python', 'PyTorch', 'CNN', 'GAN'],
    repo: '',
    demo: '',
  },
];

const EDUCATION = [
  { degree: 'Bachelor of Technology', field: 'Computer Science and Engineering', school: 'Vardhaman College of Engineering, Shamshabad', years: '2022 – 2026', score: '76.8%' },
  { degree: 'Intermediate (MPC)', field: 'Telangana State Board of Intermediate Education', school: 'Narayana Junior College, Hyderabad', years: '2020 – 2022', score: '87.5%' },
  { degree: 'Secondary School Certificate', field: 'Telangana Board of Secondary Education', school: 'Sri Gurudatta High School, Hyderabad', years: '2020', score: '93.1%' },
];

// url: link to the certificate (taken from the resume). image: optional picture path.
const CERTS = [
  { title: 'NIELIT Cyber Security Certification', issuer: 'NIELIT', text: 'Foundational knowledge of security auditing, access controls and security best practices.', url: 'https://drive.google.com/file/d/1509Lf_qw5XOc8n-PymhoKYfGulC8h0aR/view?usp=sharing', image: '' },
  { title: 'Internshala Web Development Certification', issuer: 'Internshala', text: 'Successfully completed Web Development training.', url: 'https://drive.google.com/file/d/1H2cCHuJWCT4h-r2vJDpVn0AqulI-UkCE/view?usp=sharing', image: '' },
];
