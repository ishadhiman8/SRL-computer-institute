export const COURSE_CATEGORIES = ['All', 'Diploma Courses', 'NIELIT Courses'];

export const COURSE_STREAM_PAGES = [
  {
    slug: 'diploma',
    path: '/courses/diploma',
    category: 'Diploma Courses',
    label: 'Diploma Courses',
    badge: 'Career Diplomas',
    title: 'Diploma Courses (ADCA & PGDCA)',
    subtitle: 'One-year ADCA and PGDCA professional diplomas with 100% practical lab training.',
    breadcrumb: 'Diploma Courses',
    highlights: [
      { label: 'Programs Offered', value: 'ADCA & PGDCA' },
      { label: 'Duration', value: '1 Year (Two Semesters)' },
      { label: 'Training Style', value: '100% Practical + Placement Support' },
    ],
    guidanceTitle: 'Complete Office, Accounting & Programming Readiness',
    guidanceText:
      'Designed for 10+2 and Graduate learners seeking comprehensive practical skills in MS Office, Tally GST, Python, Java, DBMS, and Web Development.',
    bannerImage: '/images/adca-pgdca-dca.jpg',
    bannerAlt: 'ADCA and PGDCA practical training students at SRL Computer Institute lab',
    overviewParagraphs: [
      'Our Diploma Wing delivers two flagship one-year credentials: Advance Diploma in Computer Application (ADCA) for 10+2 learners and Post Graduate Diploma in Computer Applications (PGDCA) for Graduates. Both programs follow ISO 9001:2015 quality guidelines and 100% practical lab training.',
      'Every enrolled student receives an individual 1:1 desktop workstation for MS Office, Tally Prime with GST, Graphic Design, Python & Java Programming, DBMS & SQL, and Web Development projects, supported by verified certification and placement assistance.',
    ],
    comparisonRows: [
      {
        code: 'ADCA',
        duration: '12 Months (Two Semesters)',
        eligibility: '12th / Intermediate Pass',
        focus: 'Computer Fundamentals, MS Office, Tally Prime & GST, Graphic Design, Web & Programming Basics',
        path: '/courses/diploma#adca',
      },
      {
        code: 'PGDCA',
        duration: '12 Months (Two Semesters)',
        eligibility: 'Graduation (Any Stream)',
        focus: 'Python & Java Programming, DBMS & SQL, Web Development, Software Engineering & IT Tools',
        path: '/courses/diploma#pgdca',
      },
    ],
    methodologyPoints: [
      {
        title: '100% Practical Lab Training',
        detail:
          'Dedicated 1:1 workstation access during daily sessions for hands-on office, Tally, and coding practice.',
      },
      {
        title: 'Certified Course Standards',
        detail:
          'Structured semester theory exams, practical lab evaluations, and project viva under ISO quality standards.',
      },
      {
        title: 'Placement Assistance',
        detail:
          'Resume preparation, typing benchmarks, and technical mock interviews supporting job placement.',
      },
      {
        title: '24x7 Online Verification',
        detail:
          'Graduates receive official SRL diplomas and marksheets verifiable online anytime via Student Zone.',
      },
    ],
  },
  {
    slug: 'nielit',
    path: '/courses/nielit',
    category: 'NIELIT Courses',
    label: 'NIELIT Courses',
    badge: 'MeitY Govt. Certification',
    title: 'NIELIT CCC Course',
    subtitle: '80-hour digital literacy course with Online (Quarterly) exam prep & free mock tests.',
    breadcrumb: 'NIELIT CCC',
    highlights: [
      { label: 'Program Offered', value: 'NIELIT CCC' },
      { label: 'Duration & Mode', value: '3 Months / 80 Hours (Online Quarterly)' },
      { label: 'Exam Support', value: 'Free CBT Mock Tests & Bilingual Notes' },
    ],
    guidanceTitle: 'Government-Recognized Digital Literacy Credential',
    guidanceText:
      'Essential NIELIT CCC certification for UPSSSC, RO/ARO, SSC, Railways, Bank, and Police roles with 100% practical LibreOffice and MS Office training.',
    bannerImage: '/images/ccc-course.jpg',
    bannerAlt: 'NIELIT CCC Course on Computer Concepts Banner at SRL Computer Institute',
  },
];

export const COURSES = [
  {
    id: 'adca',
    code: 'ADCA-12M',
    detailPath: '/courses/diploma#adca',
    title: 'Advance Diploma in Computer Application (ADCA)',
    category: 'Diploma Courses',
    duration: '12 Months',
    eligibility: '12th / Intermediate',
    level: '1-Year Certified Diploma',
    mode: '100% Practical Training',
    featured: true,
    image: '/images/adca-course.jpg',
    summary:
      '1-Year diploma covering Computer Fundamentals, MS Office, Tally Prime GST, Graphic Design, Web & Programming Basics.',
    syllabus: [
      'Module 1: Computer Fundamentals, Windows OS, Internet & Full MS Office Suite',
      'Module 2: Tally Prime with GST Accounting, Payroll, Inventory & E-Way Bill',
      'Module 3: Graphic Design & DTP in Adobe Photoshop and CorelDRAW',
      'Module 4: Web Development (HTML5, CSS3) & Programming Basics + Placement Prep',
    ],
    outcomes: ['Computer Operator', 'Office Executive', 'Accounts Assistant', 'Graphic & Web Trainee'],
  },
  {
    id: 'pgdca',
    code: 'PGDCA-12M',
    detailPath: '/courses/diploma#pgdca',
    title: 'Post Graduate Diploma in Computer Applications (PGDCA)',
    category: 'Diploma Courses',
    duration: '12 Months',
    eligibility: 'Graduation (Any Stream)',
    level: '1-Year Certified PG Diploma',
    mode: '100% Practical Training',
    featured: true,
    image: '/images/pgdca-course.jpg',
    summary:
      '1-Year PG diploma covering Python & Java Programming, DBMS & SQL, Web Development, Software Engineering & IT Tools.',
    syllabus: [
      'Module 1: IT Tools, Operating Systems & Enterprise Documentation',
      'Module 2: Python & Java Programming (OOP, Structures & Practical Coding)',
      'Module 3: Relational Database Management Systems (DBMS & SQL Queries)',
      'Module 4: Web Development, Software Engineering & Placement Capstone Project',
    ],
    outcomes: ['Junior Software Developer', 'Java / Python Programmer', 'Database Coordinator', 'IT Officer'],
  },
  {
    id: 'ccc',
    code: 'NIELIT-CCC',
    detailPath: '/courses/nielit#ccc',
    title: 'Course on Computer Concepts (CCC)',
    category: 'NIELIT Courses',
    duration: '80 Hours (3 Months)',
    eligibility: '10th / 12th / Job Seekers',
    level: 'Govt. Recognized IT Literacy',
    mode: 'Hands-on Practical + Mock Exams',
    featured: true,
    image: '/images/ccc-course.jpg',
    summary:
      'NIELIT syllabus IT literacy program covering OS, LibreOffice/MS Office, Internet, E-Governance, Cyber Security & AI Overview.',
    syllabus: [
      'Computer Fundamentals & OS (Windows / Linux) + Word Processing (LibreOffice / MS Word)',
      'Spreadsheets & Presentations (Calc, Excel, Impress)',
      'Internet, Web Browsing, E-mail & E-Governance Digital Financial Tools',
      'Cyber Security & Future Skills (AI Overview) + Mock Exam Practice',
    ],
    outcomes: ['UPSSSC & SSC', 'State Govt. Exams', 'Private Office Jobs'],
  },
];
