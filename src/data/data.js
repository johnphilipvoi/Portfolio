import { FaHtml5, FaCss3Alt, FaReact, FaPhp, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiJavascript, SiMysql, SiNodedotjs, SiTailwindcss } from 'react-icons/si';
import { MdBuild, MdDesktopWindows, MdRouter, MdPrint, MdSecurity, MdManageAccounts, MdScreenShare, MdSupportAgent, MdWidgets, MdStorage } from 'react-icons/md';

// Personal details.
export const personal = {
  name: 'John Philip Voi G. Dalangin',
  heroNameLines: ['John Philip', 'Voi G. Dalangin'],
  roles: ['Frontend Developer', 'IT Support'],
  intro: 'I build responsive, user-friendly web interfaces and help people solve everyday technology problems. My focus is simple: thoughtful design, practical solutions, and experiences that are easy to use.',
  email: 'johnphilipvoi@gmail.com',
  phone: '0993 319 4079',
  phoneHref: '+639933194079',
  location: 'Bauan, Batangas',
  availability: 'Available for new opportunities',
  portrait: '/images/profile.jpg',
  portraitAlt: 'John Philip Voi G. Dalangin wearing a black suit',
  logo: '/images/profile.jpg',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'John-Philip-Voi-G-Dalangin-Resume.pdf',
};

export const navigation = [
  { id: 'home', label: 'Home' }, { id: 'skills', label: 'Skills' },
  { id: 'support', label: 'Support' }, { id: 'projects', label: 'Projects' }, { id: 'contact', label: 'Contact' },
];

// Replace each href with your own profile URL.
export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
];

export const languages = [
  { name: 'HTML', icon: FaHtml5, kind: 'Frontend', detail: 'Semantic & accessible', color: '#E34F26' },
  { name: 'CSS', icon: FaCss3Alt, kind: 'Frontend', detail: 'Responsive by design', color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, kind: 'Frontend', detail: 'Making things interactive', color: '#F7DF1E' },
  { name: 'React', icon: FaReact, kind: 'Frontend', detail: 'Component-driven UI', color: '#61DAFB' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, kind: 'Frontend', detail: 'Utility-first styling', color: '#06B6D4' },
  { name: 'Node.js', icon: SiNodedotjs, kind: 'Backend', detail: 'Runtime & tooling', color: '#339933' },
  { name: 'PHP', icon: FaPhp, kind: 'Backend', detail: 'Server-side foundations', color: '#777BB4' },
  { name: 'MySQL', icon: SiMysql, kind: 'Backend', detail: 'Structured, reliable data', color: '#4479A1' },
];

export const developmentGroups = [
  {
    title: 'Frontend', icon: MdWidgets,
    description: 'The interface side of my projects — markup, styling, and the React components I build.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend', icon: MdStorage,
    description: 'The server side I have worked with — runtime, server logic, and the database.',
    skills: ['Node.js', 'PHP', 'MySQL'],
  },
];

export const projectFilters = [
  { id: 'all', label: 'All projects' },
  { id: 'web', label: 'Web development' },
];

export const supportSkills = [
  { name: 'Troubleshooting', description: 'Hardware & software diagnostics', icon: MdBuild },
  { name: 'OS installation', description: 'Windows setup & configuration', icon: MdDesktopWindows },
  { name: 'Networking basics', description: 'LAN, WiFi & TCP/IP', icon: MdRouter },
  { name: 'Printers & peripherals', description: 'Device setup & connectivity', icon: MdPrint },
  { name: 'Security essentials', description: 'Virus & malware removal', icon: MdSecurity },
  { name: 'Account support', description: 'User access & password recovery', icon: MdManageAccounts },
  { name: 'Remote support', description: 'Remote desktop assistance', icon: MdScreenShare },
  { name: 'Customer service', description: 'Ticketing & clear communication', icon: MdSupportAgent },
];

export const projects = [
  {
    id: 'vitalis', cable: '', group: 'web', number: '01', category: 'Full-stack capstone', title: 'Vitalis',
    summary: 'Your health, our app. Training, nutrition, and activity in one clear place.',
    description: 'Vitalis is our capstone project: a full-stack fitness web application that brings workouts, meals, and daily activity together in one dashboard. It is deployed live and built with a React and Tailwind CSS front end, backed by Node.js and MySQL.',
    image: '/images/vitalis.jpg', technologies: ['React', 'Tailwind CSS', 'Node.js', 'MySQL'],
    features: ['Workout, nutrition, and activity tracking', 'Dashboard with progress trends', 'Responsive, mobile-first interface', 'Full-stack app deployed on Vercel'],
    demo: 'https://vitalisapp-fitness.vercel.app/', github: '',
    badge: 'Live capstone project', type: 'Full-stack capstone', environment: 'Live on Vercel', demoLabel: 'View live app',
    note: 'Capstone project. The deployed application is publicly available.',
    resumeTitle: 'VITALIS: AI-Powered Fitness Optimization System',
    resumeLabel: 'Frontend Developer | Live Web App', resumeDates: '2026 – 2027',
  },
  {
    id: 'fishly', cable: '9 7', group: 'web', number: '02', category: 'Point of sale system', title: 'Fishly Poppers POS',
    summary: 'A school-business POS that keeps orders, payments, and sales in one place.',
    description: 'A web-based point-of-sale system built for Fishly Poppers, a school food business. Cashiers take orders and record payments at the register, while store management keeps the menu, stock, and daily sales reporting organized behind a staff login.',
    image: '/images/fishly-pos.jpg', technologies: ['React', 'JavaScript', 'Vite'],
    features: ['Cashier register for orders and payments', 'Store management and menu tools', 'Sales review and daily reports', 'Staff access with username and PIN'],
    demo: 'https://fishly-pos.vercel.app/login', github: '',
    badge: 'Live POS system', type: 'Point of sale web app', environment: 'Live on Vercel', demoLabel: 'View live app',
    note: 'Live application. Sign-in details are managed by the store administrator.',
    resumeLabel: 'Point of sale web app',
  },
  {
    id: 'smartsched', cable: '0.1 6', group: 'web', number: '03', category: 'Student scheduling app', title: 'SmartSched',
    summary: 'An offline class scheduler that turns your timetable into a calmer week.',
    description: 'A student workspace that keeps classes, the weekly timetable, and free time in one clear view. Timetables can be imported from a photo, PDF, or spreadsheet and reviewed before saving, and the schedule stays on the device so it keeps working offline. Installable as an app.',
    image: '/images/smartsched.jpg', technologies: ['React', 'JavaScript', 'PWA'],
    features: ['Weekly timetable and class management', 'Schedule import from photo, PDF, or spreadsheet', 'Free-time finder for study breaks', 'Offline, device-local storage and installable app'],
    demo: 'https://smartsched-app.vercel.app/', github: '',
    badge: 'Live student workspace', type: 'Scheduling web app', environment: 'Live on Vercel', demoLabel: 'View live app',
    note: 'Live application. Your schedule is saved locally on your own device.',
    resumeLabel: 'Scheduling web app',
  },
];

// Sample projects use reference repositories, not claims of authorship.
export const repositoryLabel = 'GitHub reference';

// Only add true qualifications. Empty sections are omitted from the résumé.
// Regenerate public/resume.pdf after editing: npm run resume
export const resume = {
  headline: 'OJT Applicant – IT Support',
  summary: '4th-year BS Information Technology student with a practical background in computer hardware and software troubleshooting, Windows OS installation, and system diagnostics. Experienced in resolving technical errors, configuring basic connectivity, and supporting end-user workflows through academic web and database projects. Seeking an IT Support position to apply and build my technical support skills.',
  skillGroups: [
    { title: 'Hardware & Troubleshooting', skills: ['PC Assembly & Disassembly', 'Hardware/Software Troubleshooting', 'System Diagnostics', 'Preventive Maintenance'] },
    { title: 'Operating Systems & Connectivity', skills: ['Windows OS Installation & Configuration', 'BIOS/UEFI Setup', 'Basic Wi-Fi & LAN Connectivity'] },
    { title: 'Software & Database', skills: ['MySQL Database Setup', 'Web Application Testing & Debugging', 'HTML', 'CSS', 'JavaScript'] },
    { title: 'Productivity & Documentation', skills: ['Digital Record Encoding', 'System Testing Documentation', 'Microsoft Office', 'Google Workspace'] },
  ],
  // Example shape: { title: 'IT Support Technician', organization: 'Company',
  //   location: 'City', dates: 'Jan 2025 – Present', bullets: ['Describe a real responsibility or achievement.'] }
  experience: [],
  // Example shape: { qualification: 'Degree or certification', institution: 'Institution', dates: '2025' }
  education: [
    {
      qualification: 'Bachelor of Science in Information Technology',
      institution: 'Sta. Teresa College',
      address: 'Kap. Ponso St., Pob. 2, Bauan, Batangas',
      dates: '2023 – 2027',
    },
  ],
  projectIds: ['vitalis'],
  projectBullets: {
    vitalis: [
      'Cross-platform testing and troubleshooting: tested responsive UI compatibility and debugged browser layout and display issues across Windows laptops, Android, and iOS devices (Chrome, Safari, Brave, and Edge).',
      'End-user usability and interface support: built user-friendly onboarding screens, navigation flows, and clear on-screen error messages to help non-technical users navigate the system.',
      'Frontend deployment and integration: managed frontend deployment on Vercel and coordinated with backend developers to test and verify live system features.',
    ],

  },
};
