import careerDashboardImg from '../assets/projects/career-navigator/dashboard.png';
import careerResumeAnalyzerImg from '../assets/projects/career-navigator/resume-analyzer.jpg';
import careerJobMatchingImg from '../assets/projects/career-navigator/job-matching.jpg';
import careerLearningRoadmapImg from '../assets/projects/career-navigator/learning-roadmap.png';
import careerAppTrackerImg from '../assets/projects/career-navigator/app-tracker.png';

import recipeExploreImg from '../assets/projects/recipe-book/explore-recipes.png';
import recipePopularCategoriesImg from '../assets/projects/recipe-book/popular-categories.png';
import recipeFavoritesImg from '../assets/projects/recipe-book/favorites.png';
import recipeCreateImg from '../assets/projects/recipe-book/create-recipe.png';
import recipeChefProfileImg from '../assets/projects/recipe-book/chef-profile.jpg';

import eventFeaturedPackagesImg from '../assets/projects/event-management/featured-packages.png';
import eventAdminDashboardImg from '../assets/projects/event-management/admin-dashboard.jpg';
import eventAdminLoginImg from '../assets/projects/event-management/admin-login.png';

import foodHomepageImg from '../assets/projects/food-ordering/homepage.png';
import foodMenuBrowsingImg from '../assets/projects/food-ordering/menu-browsing.jpg';

export const PERSONAL_INFO = {
  name: 'S. Sanjay',
  shortName: 'S.Sanjay',
  role: 'Aspiring Software Developer | Full Stack Developer',
  location: 'Tenkasi, Tamil Nadu, India',
  email: 'sanjayadithanarclg@gmail.com',
  phoneDisplay: '+91 7845961561',
  phoneHref: 'tel:+917845961561',
  whatsappHref: 'https://wa.me/917845961561',
  githubUrl: 'https://github.com/Sanjay-9384',
  linkedinUrl: 'https://linkedin.com/in/sanjay-s-it9384',
  resumePath: '/resume/S_Sanjay_Resume.pdf',
  resumeFilename: 'S_Sanjay_Resume.pdf',
  introduction:
    "I'm an Information Technology student passionate about software development and building responsive web applications. I enjoy learning new technologies and developing practical solutions to real-world problems.",
  typingRoles: [
    'Full Stack Developer',
    'React.js Developer',
    'MERN Stack Enthusiast',
    'Software Developer',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_DATA = {
  degree: 'B.Tech in Information Technology',
  college: 'Dr. Sivanthi Aditanar College of Engineering, Tiruchendur',
  period: '2023 – 2027',
  paragraphs: [
    "I'm pursuing my B.Tech in Information Technology at Dr. Sivanthi Aditanar College of Engineering, Tiruchendur (2023–2027). My academic journey and hands-on projects have built a strong foundation in both frontend and backend software development.",
    'I have practical experience building responsive React-based web applications alongside RESTful APIs and database integrations using Node.js, Express.js, MongoDB, MySQL, and Firebase. I enjoy learning modern technologies and turning practical ideas into clean, maintainable software.',
  ],
  highlights: [
    {
      title: 'Frontend Engineering',
      description: 'Crafting responsive, accessible React interfaces with clean component architecture.',
    },
    {
      title: 'Backend & APIs',
      description: 'Designing structured Node.js & Express.js REST services with authentication and CRUD workflows.',
    },
    {
      title: 'Continuous Learning',
      description: 'Exploring modern full-stack patterns and solving real-world engineering problems.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'career-navigator',
    number: '01',
    title: 'Career Navigator',
    badge: 'Team Project',
    previewBg: '#0B0E1D',
    screenshots: [
      {
        src: careerDashboardImg,
        label: 'Dashboard',
        alt: 'Career Navigator dashboard displaying resume ATS score, target role match, and active job applications',
      },
      {
        src: careerResumeAnalyzerImg,
        label: 'Resume Analyzer',
        alt: 'Career Navigator Resume Analyzer showing PDF upload and technical skills breakdown',
      },
      {
        src: careerJobMatchingImg,
        label: 'Job Matching',
        alt: 'Career Navigator Job Skill Matching Engine comparing skills against target job roles',
      },
      {
        src: careerLearningRoadmapImg,
        label: 'Learning Roadmap',
        alt: 'Career Navigator Personalized Learning Roadmap tracking weekly curriculum modules',
      },
      {
        src: careerAppTrackerImg,
        label: 'App Tracker',
        alt: 'Career Navigator Application Tracker showing pipeline status across companies',
      },
    ],
    description:
      'A web-based career guidance platform designed to help students explore career opportunities, analyze resumes, check ATS compatibility, and access programming resources.',
    contribution:
      'Collaborated in a team environment, contributing to responsive React UI development and building interactive career guidance features.',
    technologies: [
      'React.js',
      'JavaScript',
      'Firebase Authentication',
      'Firestore',
      'HTML',
      'CSS',
    ],
    features: [
      'Resume Analysis & ATS Score Checker',
      'Job Role Skill Matching',
      'Programming Resources & Learning Roadmap',
      'Firebase Authentication & Application Tracking',
    ],
    githubUrl: 'https://github.com/Sanjay-9384/Career-Navigator',
    liveUrl: null,
  },
  {
    id: 'recipe-book',
    number: '02',
    title: 'Recipe Book Management System',
    badge: 'Full Stack MERN',
    previewBg: '#FAF7F2',
    screenshots: [
      {
        src: recipeExploreImg,
        label: 'Recipe Browsing',
        alt: 'Recipe Book Management System Explore Recipes page displaying recipe cards and categories',
      },
      {
        src: recipePopularCategoriesImg,
        label: 'Popular Categories',
        alt: 'Recipe Book homepage showing Popular Categories and Featured Highlights',
      },
      {
        src: recipeFavoritesImg,
        label: 'Favorites',
        alt: 'Recipe Book My Favorite Recipes view displaying saved dishes',
      },
      {
        src: recipeCreateImg,
        label: 'Create Recipe',
        alt: 'Recipe Book Create a New Recipe form with recipe details and timings',
      },
      {
        src: recipeChefProfileImg,
        label: 'Chef Profile',
        alt: 'Recipe Book Chef Profile page displaying authored recipes and saved favorites',
      },
    ],
    description:
      'A full-stack recipe management application that allows users to discover, create, organize, and manage recipes.',
    technologies: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcryptjs',
      'Axios',
    ],
    features: [
      'User Authentication with JWT & bcryptjs',
      'Browse Recipes, Categories & Search Filtering',
      'Add, Edit & Delete Personal Recipes',
      'Favorite Recipes & Chef Profile Management',
    ],
    githubUrl: 'https://github.com/Sanjay-9384/Recipe-Book-Management-System',
    liveUrl: null,
  },
  {
    id: 'celebration-craft',
    number: '03',
    title: 'CelebrationCraft – Event Management System',
    badge: 'Full Stack (JSON Storage)',
    previewBg: '#F8FAFC',
    screenshots: [
      {
        src: eventFeaturedPackagesImg,
        label: 'Featured Packages',
        alt: 'CelebrationCraft Featured Event Packages page showcasing wedding and birthday packages',
      },
      {
        src: eventAdminDashboardImg,
        label: 'Admin Dashboard',
        alt: 'CelebrationCraft Admin Dashboard for managing event packages and customer enquiries',
      },
      {
        src: eventAdminLoginImg,
        label: 'Admin Login',
        alt: 'CelebrationCraft Admin Portal sign-in screen',
      },
    ],
    description:
      'A full-stack event management application that allows visitors to explore event packages and submit booking enquiries while administrators manage events and enquiries.',
    architectureNote: 'Uses JSON-based local data storage managed through the Express.js backend.',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'CSS'],
    features: [
      'Browse, Search & Filter Event Packages',
      'View Event Details & Submit Booking Enquiries',
      'Admin Login Authentication',
      'Add, Edit, Delete Events & Review Enquiries',
    ],
    githubUrl: 'https://github.com/Sanjay-9384/Event-Management',
    liveUrl: null,
  },
  {
    id: 'food-ordering',
    number: '04',
    title: 'Food Ordering Web Application',
    badge: 'Frontend Web App',
    previewBg: '#F7F5EF',
    screenshots: [
      {
        src: foodHomepageImg,
        label: 'Homepage',
        alt: 'Food Ordering Web Application homepage featuring hero banner and interactive order cart drawer',
      },
      {
        src: foodMenuBrowsingImg,
        label: 'Menu Browsing',
        alt: 'Food Ordering Web Application menu view with category-based filtering and dish cards',
      },
    ],
    description:
      'A responsive food ordering website designed to provide an interactive food browsing experience.',
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6', 'LocalStorage'],
    features: [
      'Interactive Food Browsing & Order Drawer',
      'Category-Based Menu Filtering',
      'Responsive Multi-Device Layout',
      'Smooth Navigation & LocalStorage Persistence',
    ],
    githubUrl: 'https://github.com/Sanjay-9384/Food-Ordering-Web-Application',
    liveUrl: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    iconName: 'Code2',
    skills: ['C', 'C++'],
  },
  {
    category: 'Frontend Development',
    iconName: 'Layout',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    category: 'Backend Development',
    iconName: 'Server',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Database',
    iconName: 'Database',
    skills: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Tools',
    iconName: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const EXPERIENCES = [
  {
    id: 'livewire-mern',
    role: 'MERN Stack Intern',
    company: 'LIVEWIRE, Palayamkottai, Tirunelveli',
    duration: 'June 2026 – July 2026',
    points: [
      'Worked with MongoDB, Express.js, React.js, and Node.js.',
      'Developed and integrated REST API endpoints.',
      'Worked on frontend state management and asynchronous API operations.',
      'Improved understanding of full-stack application development.',
    ],
  },
  {
    id: 'wiztech-java',
    role: 'Java Full Stack Intern',
    company: 'Wiztech Automation Solutions, Chennai',
    duration: 'July 2025',
    points: [
      'Worked on Java backend services.',
      'Developed frontend interfaces using HTML, CSS, and JavaScript.',
      'Worked with relational database schemas and MySQL CRUD operations.',
      'Practiced debugging, testing, and browser compatibility.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'NPTEL Programming in Python',
    issuer: 'NPTEL',
  },
  {
    title: 'NPTEL Introduction to Internet of Things',
    issuer: 'NPTEL',
  },
  {
    title: 'IBM Front-End Technologies Certification – Naan Mudhalvan',
    issuer: 'IBM & Naan Mudhalvan',
  },
  {
    title: 'Full Stack Development Certification – LIVEWIRE',
    issuer: 'LIVEWIRE',
  },
];
