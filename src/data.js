const base = import.meta.env.BASE_URL

export const RESUME_URL = `${base}Sharmila_Resume_2026.pdf`
export const PHOTO_URL = `${base}profile-ghibli.png`
export const GITHUB_PROFILE_URL = 'https://github.com/sharmi-python-fullstack'

export const profile = {
  name: 'Sharmila Banu J.H.',
  email: 'sharminelofar786@gmail.com',
  roles: ['AI Python Full-Stack Developer', 'Online Educator', 'Python Mentor', 'MySQL Instructor', 'CBSE Computer Science Teacher', 'Aspiring ML & Data Science Professional'],
  summary:
    "Dedicated, results-driven educator with 14+ years of experience teaching Python, MySQL and Computer Science to CBSE Class 11 & 12 students. Founder of Sha Curriculum Spot, an online tuition centre with consistent 98%+ pass rates. I pair a B.E. in Computer Science (Anna University) with a knack for simplifying complex ideas. I'm actively upskilling in Machine Learning & Data Science and seeking work-from-home opportunities in Python and AI product development.",
  workFromHomeRoles: [
    'Python Full-Stack Developer',
    'Prompt Engineer',
    'AI Full-Stack Engineer / Developer',
    'Applied AI Engineer (Product)',
    'Python Backend Developer',
    'Software Development Engineer (SDE - Python)',
  ],
}

export const stats = [
  { value: 14, suffix: '+', label: 'Years Teaching' },
  { value: 98, suffix: '%+', label: 'Student Pass Rate' },
  { value: 46, suffix: '', label: 'Public Repositories' },
  { value: 84, suffix: '%', label: 'B.E. CSE Score' },
]

export const skills = [
  { group: 'Programming & Databases', items: [['Python', 95], ['MySQL / SQL', 92], ['C / C++', 80], ['VB.NET', 75]] },
  {
    group: 'AI Python Full-Stack Development',
    course: true,
    items: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'React.js', 'JavaScript', 'Python', 'MySQL', 'Django', 'Git', 'GitHub', 'Vercel', 'Render', 'PostgreSQL', 'SQLite'],
    description: 'Upskilled through an AI Python Full-Stack Development course, building and deploying web applications end to end.',
  },
  { group: 'Teaching & Pedagogy', items: [['CBSE Curriculum (CS)', 97], ['Online & Offline Tutoring', 96], ['Curriculum Design', 90], ['Study Material Creation', 92]] },
  { group: 'Tools & Platforms', items: [['MS Office Suite', 90], ['Google Workspace', 88], ['YouTube Content Creation', 85], ['Windows OS (XP–10)', 90]] },
]

export const experience = {
  role: 'Founder & Lead Educator',
  org: 'Sha Curriculum Spot',
  period: '2012 – Present',
  type: 'Online Private Tuition Centre · Remote',
  points: [
    'Founded and run an online tuition centre teaching Python, MySQL and CBSE Computer Science to Class 11 & 12 students across India.',
    'Consistently achieved 98%+ pass rates year after year across all enrolled students.',
    'Designed e-study materials, lecture notes and practicals tailored to the CBSE syllabus, making concepts exam-ready.',
    'Launched TechBox 247, a free YouTube channel for beginner Python learners and CBSE students.',
    'Delivered personalised one-on-one and group sessions on Python, MySQL and Python–MySQL interfacing.',
    'Provided homework support, test-preparation strategies and mock assessments to build student confidence.',
    'Kept strong student and parent communication to ensure steady academic progress.',
  ],
}

export const trainingExperience = {
  role: 'Integrated Full-Stack Python Intern',
  org: 'AI Python Full-Stack Development Training',
  period: '5 Months',
  type: 'Industry Project-Based Internship',
  points: [
    'Completed a five-month integrated internship alongside AI Python Full-Stack Development training.',
    'Worked on multiple industry-oriented projects to develop full-stack Python applications.',
    'Built responsive landing pages and e-commerce websites as part of project-based training.',
    'Learned to translate built-in business requirements into practical web application features and user flows.',
  ],
}

export const projects = [
  {
    title: 'Wedding Card',
    tag: 'Invitation Website',
    desc: 'An elegant digital wedding invitation website, shareable with guests as a single link.',
    url: 'https://weddingcard-lyart.vercel.app/',
    gradient: 'from-rose-500/80 via-pink-500/70 to-fuchsia-600/80',
    icon: 'heart',
  },
  {
    title: 'Vetri E-Commerce',
    tag: 'E-Commerce Website',
    desc: 'An online store front-end with product browsing and a clean shopping experience.',
    url: 'https://vetri-website-azure.vercel.app/',
    gradient: 'from-amber-500/80 via-orange-500/70 to-red-500/80',
    icon: 'cart',
  },
  {
    title: 'Construction Website',
    tag: 'Python Full-Stack',
    desc: 'A business website for a construction company, built as a Python full-stack project.',
    url: 'https://sharmi-python-fullstack-constructio.vercel.app/',
    gradient: 'from-emerald-600/80 via-green-600/70 to-teal-700/80',
    icon: 'building',
  },
  {
    title: 'Food Blog',
    tag: 'Blog Website',
    desc: 'A food blog website with a clean layout for recipes and food stories.',
    url: 'https://foodblog-dusky.vercel.app/',
    gradient: 'from-red-800/80 via-rose-800/70 to-red-900/80',
    icon: 'utensils',
  },
  {
    title: 'Portfolio Generator',
    tag: 'Vercel Deployment',
    desc: 'A live portfolio-generator application, deployed on Vercel.',
    url: 'https://day75-portfoliogenerator.vercel.app/',
    gradient: 'from-violet-600/80 via-purple-600/70 to-indigo-700/80',
    icon: 'file',
  },
]

export const renderProjects = [
  { title: 'Resume Builder', tag: 'Live on Render', url: 'https://day-73-resume-builder.onrender.com/' },
  { title: 'Construction Project', tag: 'Live on Render', url: 'https://construction-project-day63-64-65.onrender.com/' },
  { title: 'E-Commerce Store', tag: 'Live on Render', url: 'https://day69-70-71-ecommerce.onrender.com/#shop' },
  { title: 'Shoe E-Commerce', tag: 'Live on Render', url: 'https://shoe-ecommerce-djangoproject.onrender.com/' },
  { title: 'Shaaz Ethnicwear', tag: 'Live on Render', url: 'https://shaaz-ethnicwear.onrender.com/' },
  { title: 'Hane Pharmacy', tag: 'Live on Render', url: 'https://hane-pharmacy-1.onrender.com/' },
  { title: 'Luma Gatherings', tag: 'Live on Render', url: 'https://luma-gatherings-web.onrender.com/' },
  { title: 'Chat Support System', tag: 'Live on Render', url: 'https://chat-support-system-it5g.onrender.com' },
  { title: 'EduTrack SMS', tag: 'Live on Render', url: 'https://day-83-84-85-edutrack-sms.onrender.com' },
  { title: 'CourseCraft', tag: 'Live on Render', url: 'https://day88-89-90-coursecraft.onrender.com' },
  { title: 'FinTrack Accounting', tag: 'Live on Render', url: 'https://fintrack-accounting-day-80-81-82.onrender.com' },
  { title: 'SkillBoost LMS', tag: 'Live on Render', url: 'https://day76-79skillboost-lms.onrender.com/' },
]

// Public repositories from github.com/sharmi-python-fullstack, checked on 5 December 2026.
// Keep this list in sync when a new project is pushed to GitHub.
export const githubRepositories = [
  { name: 'day8tasksbootstrap', language: 'HTML' },
  { name: 'day11tailwind', language: 'HTML' },
  { name: 'day12tailwindbreakpoints', language: 'HTML' },
  { name: 'tailwind-config-task1', language: 'HTML' },
  { name: 'tailwind-config-task2', language: 'HTML' },
  { name: 'tailwind-config-task3', language: 'HTML' },
  { name: 'day10tasksbootstrap', language: 'HTML' },
  { name: 'sharmi_personnal_portfolio', language: 'HTML' },
  { name: 'react-to-do-app', language: 'CSS', demo: 'https://react-to-do-app-2kmx.vercel.app' },
  { name: 'form-input-react', language: 'CSS', demo: 'https://form-input-react.vercel.app' },
  { name: 'Conditional_Rendering-if-else-', language: 'CSS', demo: 'https://myreact-wine.vercel.app' },
  { name: 'List_Rendering-map-key-', language: 'CSS', demo: 'https://listrender-kappa.vercel.app' },
  { name: 'Conditional_Rendering-List', language: 'CSS', demo: 'https://ternary-chi.vercel.app' },
  { name: 'foodblog', language: 'TypeScript', demo: 'https://foodblog-dusky.vercel.app' },
  { name: 'controlled_components', language: 'CSS', demo: 'https://controlledcomponents.vercel.app' },
  { name: 'uncontrolled_components', language: 'CSS' },
  { name: 'validatedforms', language: 'JavaScript', demo: 'https://validatedforms.vercel.app' },
  { name: 'reactrouter1', language: 'CSS', demo: 'https://reactapp-ten-ashy.vercel.app' },
  { name: 'reactrouter2', language: 'CSS', demo: 'https://reactrouter2-six.vercel.app' },
  { name: 'reactrouter3', language: 'CSS', demo: 'https://reactrouter-ashy.vercel.app' },
  { name: 'UserAuthentication', language: 'CSS', demo: 'https://userauthentication-ten.vercel.app' },
  { name: 'React-Review-Project', language: 'CSS', demo: 'https://react-reviewproject.vercel.app' },
  { name: 'construction_project', language: 'CSS', demo: 'https://constructionproject-olive.vercel.app' },
  { name: 'vetri-website', language: 'CSS', demo: 'https://vetri-website-azure.vercel.app' },
  { name: 'weddingcard', language: 'JavaScript', demo: 'https://weddingcard-lyart.vercel.app' },
  { name: 'Personnal_Portfolio', language: 'JavaScript', demo: 'https://personnal-portfolio-xjxp.vercel.app' },
  { name: 'Ecommerce_Django-', language: 'Python' },
  { name: 'shoe_ecommerce_djangoproject', language: 'Python', demo: 'https://shoe-ecommerce-djangoproject.onrender.com/' },
  { name: 'react-django', language: 'Python' },
  { name: 'jobportal_django-backend', language: 'Python' },
  { name: 'jobportal_frontend-react', language: 'JavaScript' },
  { name: 'construction_project-day63-64-65', language: 'CSS', demo: 'https://construction-project-day63-64-65.onrender.com/' },
  { name: 'Online-Invoice-Day66-67-68', language: 'JavaScript' },
  { name: 'day69-70-71-Ecommerce', language: 'JavaScript', demo: 'https://day69-70-71-ecommerce.onrender.com/#shop' },
  { name: 'day-72_IT_Company_Website', language: 'JavaScript', demo: 'https://day72itcompanywebsite.vercel.app' },
  { name: 'day-73-Resume_builder', language: 'JavaScript', demo: 'https://day-73-resume-builder.onrender.com/' },
  { name: 'Day75-PortfolioGenerator', language: 'CSS', demo: 'https://day75-portfoliogenerator.vercel.app/' },
  { name: 'Day76-79SkillBoost-LMS', language: 'Python', demo: 'https://day76-79skillboost-lms.onrender.com/' },
  { name: 'FinTrack-Accounting-Day-80-81-82', language: 'Python', demo: 'https://fintrack-accounting-day-80-81-82.onrender.com' },
  { name: 'day88-89-90-CourseCraft', language: 'Python', demo: 'https://day88-89-90-coursecraft.onrender.com' },
  { name: 'Day-83-84-85-Edutrack-SMS', language: 'Python', demo: 'https://day-83-84-85-edutrack-sms.onrender.com' },
  { name: 'day86-87-Chat-Support-System', language: 'Python', demo: 'https://chat-support-system-it5g.onrender.com' },
  { name: 'Ethnic_Bridal_Store', language: 'Python', demo: 'https://shaaz-ethnicwear.onrender.com/' },
  { name: 'Tkinter_Contact_Form', language: 'Python' },
  { name: 'Hane_Pharmacy', language: 'Python', demo: 'https://hane-pharmacy-1.onrender.com/' },
  { name: 'finalproject_2', language: 'Python', demo: 'https://luma-gatherings-web.onrender.com/' },
].map((repository) => ({
  ...repository,
  url: `${GITHUB_PROFILE_URL}/${repository.name}`,
}))

export const education = [
  { title: 'B.E. in Computer Science & Engineering', place: 'Anna University · First Class', year: '2011', score: '84%' },
  { title: 'Higher Secondary (Class 12)', place: 'Matriculation', year: '2007', score: '71%' },
]

export const certifications = [
  { name: 'AI Python Full-Stack Development', status: 'Certified' },
  { name: 'Machine Learning & Data Science — Certificate Course', status: 'In Progress' },
  { name: 'Cloud Computing Workshop', status: 'Seminar' },
  { name: 'Artificial Intelligence', status: 'Seminar' },
  { name: 'Logistics & Supply Chain Management', status: 'Seminar' },
  { name: 'Computer Networking', status: 'Seminar' },
]

export const papers = [
  'Project paper at the National Conference on Emerging Computing & Communication Technologies (NECCT), Kongu Engineering College, Erode',
  'Software Engineering — SDLC Models · Angel College of Engineering and Technology',
  'Computer Networks and its Layers · Angel College of Engineering and Technology',
  'Mobile Computing — GSM Technology (paper & project) · Angel College of Engineering and Technology',
]

export const academicProjects = [
  ['Mobile Computing System', 'GSM-based network solution using Visual Basic and C++.'],
  ['Hotel Management System', 'Full-stack application built with VB.NET and C++.'],
  ['Library Management System', 'Database-driven application using SQL.'],
]

export const highlights = [
  'Selected for a Technical Support Engineer role at CSS Corp (now Movate) through on-campus placement in 2011.',
  'Self-taught Python and MySQL out of passion, then turned that skill into a 14-year teaching career.',
  'TechBox 247 on YouTube offers free Python tutorials to CBSE students and beginners.',
  'Completed AI Python Full-Stack Development training, gaining practical front-end, back-end, database and deployment skills.',
  'Completed a five-month integrated internship, contributing to industry-oriented full-stack Python applications.',
  'Built responsive landing pages and e-commerce applications, from requirements through deployment on Vercel and Render.',
]
