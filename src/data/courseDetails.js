// Rich educational curriculum and overview content for separated course stream pages and individual course pages.

export const STREAM_RICH_CONTENT = {
  all: {
    overviewTitle: 'Three Career-Focused Computer Programs',
    overviewSubtitle: 'Every course pairs smart classroom theory with 100% practical 1:1 lab training.',
    overviewParagraphs: [
      'SRL Computer Institute focuses cleanly on three career-proven credentials tailored for school learners, competitive exam aspirants, and graduates: Advance Diploma in Computer Application (ADCA), Post Graduate Diploma in Computer Applications (PGDCA), and NIELIT Course on Computer Concepts (CCC).',
      'Delivered under ISO 9001:2015 academic standards at Karamaha-Dhani, Maharajaganj, every batch provides individual 1:1 computer workstations, bilingual Hindi-English study support, weekly mock tests, placement guidance, and online verifiable certification.',
    ],
    comparisonTitle: 'Compare ADCA, PGDCA & NIELIT CCC',
    comparisonSubtitle: 'Review duration, qualification requirements, and core topics across our three courses.',
    comparisonCards: [
      {
        code: 'ADCA',
        duration: '12 Months (1 Year)',
        eligibility: '12th / Intermediate',
        focus: 'Computer Fundamentals, MS Office, Tally Prime & GST, Graphic Design, Web & Programming Basics.',
        path: '/courses/diploma#adca',
      },
      {
        code: 'PGDCA',
        duration: '12 Months (1 Year)',
        eligibility: 'Graduation (Any Stream)',
        focus: 'Python & Java Programming, DBMS & SQL, Web Development, Software Engineering & IT Tools.',
        path: '/courses/diploma#pgdca',
      },
      {
        code: 'NIELIT CCC',
        duration: '3 Months / 80 Hours',
        eligibility: '10th / 10+2 / Open to All',
        focus: 'Computer Basics, MS Office / LibreOffice (Writer, Calc, Impress), Internet, Digital Finance & CBT Mocks.',
        path: '/courses/nielit#ccc',
      },
    ],
    admissionPolicy:
      'Admissions for ADCA, PGDCA, and CCC remain open across morning, forenoon, and afternoon shifts at Karamaha-Dhani, Maharajaganj. Submit academic marksheet copies, Aadhaar ID, and two passport photographs to verify registration online and earn verifiable certification upon completion.',
  },
};

export const COURSE_DETAIL_PAGES = {
  adca: {
    badge: 'Flagship Career Diploma',
    headerTitle: 'ADCA — Advance Diploma Program',
    headerSubtitle: 'Two-semester career diploma covering MS Office, Tally GST, DTP, and web skills.',
    breadcrumb: 'ADCA',
    overviewHeading: 'Why Choose ADCA at SRL Computer Institute?',
    overviewParagraphs: [
      'The Advance Diploma in Computer Application (ADCA) is a comprehensive twelve-month career program crafted for intermediate students, office job seekers, and aspiring entrepreneurs. Designed under ISO 9001:2015 academic standards at our Karamaha-Dhani campus, ADCA combines office automation, computerized GST accounting, creative desktop publishing, and modern web fundamentals inside one unified diploma.',
      'Across two structured semesters, learners move seamlessly from basic computer operations and bilingual typing to preparing professional spreadsheets, managing Tally Prime business ledgers, designing commercial graphics, and publishing responsive web pages. Daily supervised lab periods ensure every concept taught in theory is executed directly on a 1:1 personal computer workstation.',
    ],
    curriculumTitle: 'ADCA Complete Semester Curriculum',
    curriculumSubtitle: 'Four practical modules spanning office productivity, GST accounting, DTP, and web design.',
    modules: [
      {
        tag: 'Semester 1 • Module 1',
        focus: 'Office Productivity',
        name: 'Computer Fundamentals, OS & MS Office Suite',
        description:
          'Build complete confidence with Windows file systems, professional document formatting, formula-driven Excel analysis, and impactful business presentations.',
        topics: [
          'Computer architecture, peripheral setup, Windows 11 navigation, and file organization',
          'MS Word mail merge, resume formatting, official letters, tables, and page layout control',
          'MS Excel formulas, VLOOKUP, IF logic, Pivot Tables, charts, and MIS reporting sheets',
          'MS PowerPoint slide masters, animations, visual storytelling, and bilingual typing drills',
        ],
      },
      {
        tag: 'Semester 1 • Module 2',
        focus: 'Accounts & Tally',
        name: 'Tally Prime with GST, Payroll & Accounting',
        description:
          'Acquire job-ready accounting proficiency covering double-entry bookkeeping, voucher workflows, stock management, and statutory GST compliance.',
        topics: [
          'Double-entry ledger classification, daybooks, and trial balance verification in Tally Prime',
          'Purchase, sales, receipt, payment, debit note, credit note, and journal voucher entry',
          'Inventory godowns, batch tracking, unit conversions, reorder levels, and billing invoices',
          'CGST, SGST, IGST configuration, E-Way Bill concepts, TDS basics, and bank reconciliation',
        ],
      },
      {
        tag: 'Semester 2 • Module 3',
        focus: 'Graphic Design',
        name: 'Graphic Design & Visual Branding (DTP Lab)',
        description:
          'Create commercial posters, social media creatives, logos, and print layouts using Adobe Photoshop and CorelDRAW.',
        topics: [
          'Adobe Photoshop photo retouching, background masking, posters, and social media banners',
          'CorelDRAW vector logos, brochures, invitation cards, flex layouts, and print alignment',
          'Color calibration (CMYK/RGB), typography hierarchy, and press-ready PDF export workflows',
          'Design portfolio project covering brand identity kits and business marketing assets',
        ],
      },
      {
        tag: 'Semester 2 • Module 4',
        focus: 'Web & Coding',
        name: 'Web Development & Programming Basics',
        description:
          'Build clean responsive web pages alongside foundational programming logic, flowcharts, and placement readiness skills.',
        topics: [
          'HTML5 semantic structure, forms, tables, and CSS3 responsive layout fundamentals',
          'Programming basics: flowcharts, algorithms, variables, loops, and C/Python logic drills',
          'Git basics, static web portfolio publishing, and real office workflow automation',
          'Certified capstone evaluation plus placement assistance, resume workshops, and mock interviews',
        ],
      },
    ],
    labSummary:
      'ADCA delivers 100% practical hands-on training where students practice daily on individual lab terminals covering Computer Fundamentals, MS Office, Tally Prime Accounting, Graphic Design, Web Development, and Programming Basics, followed by verified certification and placement assistance.',
    highlights: [
      {
        title: '1:1 Individual PC Access',
        detail: 'Dedicated desktop computer during all practical lab sessions without sharing terminals.',
      },
      {
        title: 'Bilingual Notes & Support',
        detail: 'Clear classroom explanation and study materials tailored for both Hindi and English learners.',
      },
      {
        title: 'Weekly CBT Practice',
        detail: 'Objective mock exams improve speed and accuracy for administrative and clerical tests.',
      },
      {
        title: 'QR Diploma Verification',
        detail: 'Issued certificates and marksheets remain permanently verifiable on our Student Portal.',
      },
    ],
    careerText:
      'ADCA graduates qualify for multi-skill office, billing, design, and administrative positions across private firms, retail agencies, schools, hospitals, cyber centers, and government contract offices.',
  },
  pgdca: {
    badge: 'Postgraduate Career Track',
    headerTitle: 'PGDCA — Post Graduate Diploma',
    headerSubtitle: '1-Year PG diploma in Python, Java, DBMS & SQL, Web Development & Software Engineering.',
    breadcrumb: 'PGDCA',
    overviewHeading: '100% Hands-On Postgraduate Computing for Graduates',
    overviewParagraphs: [
      'The Post Graduate Diploma in Computer Applications (PGDCA) is a specialized one-year postgraduate program crafted for graduates from any stream seeking software engineering, database, and enterprise computing careers. Delivered under ISO 9001:2015 standards at SRL Computer Institute, PGDCA features 100% hands-on practical lab training with dedicated placement assistance.',
      'Learners gain deep programming capability across Python and Java object-oriented development alongside relational DBMS and SQL architecture, modern Web Development, Software Engineering methodologies, and core IT Tools and Operating Systems—graduating with a verified capstone project portfolio.',
    ],
    curriculumTitle: 'PGDCA Complete Technical Curriculum',
    curriculumSubtitle: 'Four rigorous modules covering Python & Java, DBMS & SQL, Web Tech, and Software Engineering.',
    modules: [
      {
        tag: 'Semester 1 • Module 1',
        focus: 'IT Tools & OS',
        name: 'IT Tools, Operating Systems & System Architecture',
        description:
          'Understand computer architecture, memory hierarchy, Linux and Windows OS utilities, shell commands, and office productivity tools.',
        topics: [
          'CPU organization, number systems, Boolean logic, Windows/Linux OS, and shell utilities',
          'Technical documentation, spreadsheet data analysis, Pivot Tables, and executive reporting',
          'File permissions, system performance diagnostics, and local network configuration basics',
          'Command-line productivity workflows and collaborative cloud office administration',
        ],
      },
      {
        tag: 'Semester 1 • Module 2',
        focus: 'Python & Java',
        name: 'Python & Java Programming (Core & OOP)',
        description:
          'Develop rock-solid programming logic through hands-on coding exercises covering Python scripting and Java object-oriented design.',
        topics: [
          'Algorithms, flowcharts, control loops, functions, strings, and built-in data structures in Python',
          'Core Java syntax, classes, objects, constructors, inheritance, polymorphism, and interfaces',
          'Exception handling, file input/output operations, collections, and clean modular packages',
          'Debugging techniques, coding challenges, and console application lab assignments',
        ],
      },
      {
        tag: 'Semester 2 • Module 3',
        focus: 'DBMS & SQL',
        name: 'Relational DBMS, SQL Queries & Data Modeling',
        description:
          'Learn how organizations model, normalize, query, and secure enterprise records using structured relational databases.',
        topics: [
          'Database architecture, ER diagrams, primary/foreign keys, and normalization up to 3NF',
          'Writing SQL DDL and DML statements: CREATE, ALTER, INSERT, UPDATE, and DELETE',
          'Complex SELECT queries, WHERE filters, GROUP BY aggregations, subqueries, and table JOINs',
          'Connecting Java and Python applications securely to relational databases in lab projects',
        ],
      },
      {
        tag: 'Semester 2 • Module 4',
        focus: 'Web & SE',
        name: 'Web Development, Software Engineering & Placement Lab',
        description:
          'Apply Software Development Life Cycle principles to build responsive web applications and complete a placement-ready capstone project.',
        topics: [
          'Software Engineering: SDLC models, SRS documentation, DFD/UML diagrams, and software testing',
          'HTML5 page semantics, CSS3 Grid/Flexbox responsive layouts, and JavaScript DOM interactivity',
          'REST API basics, Git version control, form validation, and responsive multi-page deployment',
          'Capstone project documentation, live viva evaluation, and technical placement interview prep',
        ],
      },
    ],
    labSummary:
      'PGDCA provides 100% hands-on practical training where graduates write Python, Java, SQL, and Web code on individual 1:1 lab workstations, backed by verified certification and placement assistance.',
    highlights: [
      {
        title: 'Python & Java Coding Labs',
        detail: 'Hands-on IDE practice in both Python and Java OOP alongside modern web development.',
      },
      {
        title: 'DBMS & SQL Case Exercises',
        detail: 'Design normalized relational schemas and execute complex multi-table SQL queries.',
      },
      {
        title: 'Placement Assistance & Viva',
        detail: 'Resume prep, SDLC capstone project mentoring, and technical interview practice.',
      },
      {
        title: 'Globally Certified & Verifiable',
        detail: 'Official ISO-aligned PGDCA marksheet and certificate verifiable online anytime.',
      },
    ],
    careerText:
      'PGDCA holders step confidently into roles such as Junior Software Developer, Java/Python Programmer, Database Coordinator, Web Developer, IT Officer, and Software Support Executive.',
  },
  ccc: {
    badge: 'MeitY Govt. Certification',
    headerTitle: 'CCC — Course on Computer Concepts',
    headerSubtitle: '80-hour digital literacy course with Online (Quarterly) exam prep & free mock tests.',
    breadcrumb: 'CCC',
    overviewHeading: 'Government Digital Literacy for Central & State Jobs',
    overviewParagraphs: [
      'Conducted under NIELIT (National Institute of Electronics & Information Technology, an Autonomous Scientific Society of MeitY, Govt. of India), the Course on Computer Concepts (CCC) spans 3 Months (80 Hours) for 10th, 10+2, and open candidates preparing for UPSSSC, RO/ARO, SSC, Railways, Bank, and Police examinations.',
      'With Online (Quarterly) exam cycles via student.nielit.gov.in, SRL Computer Institute pairs 100% practical lab training with free CBT mock tests and bilingual study material across LibreOffice, MS Office, online portals, and digital finance.',
    ],
    curriculumTitle: 'CCC Complete Examination Syllabus',
    curriculumSubtitle: 'Four official units pairing Computer Basics, MS Office / LibreOffice, Internet & Digital Finance.',
    modules: [
      {
        tag: 'Unit 1 • Fundamentals',
        focus: 'OS & Basics',
        name: 'Computer Basics & Operating Systems',
        description:
          'Understand hardware components, input/output devices, Windows and Linux desktop navigation, and everyday file utility settings.',
        topics: [
          'Computer architecture, CPU, memory, printers, scanners, and OS file management',
          'Desktop customization, system shortcuts, control utilities, and software essentials',
        ],
      },
      {
        tag: 'Unit 2 • Office Tools',
        focus: 'MS Office / LibreOffice',
        name: 'MS Office & LibreOffice (Writer, Calc, Impress)',
        description:
          'Practice formatting official documents, building spreadsheet formulas, and creating slide decks in LibreOffice and MS Office.',
        topics: [
          'LibreOffice Writer & MS Word mail merge, Calc/Excel formulas, charts & Impress slides',
          'Essential keyboard shortcuts frequently evaluated inside online quarterly CBT tests',
        ],
      },
      {
        tag: 'Unit 3 • Online Skills',
        focus: 'Internet & Email',
        name: 'Internet, Email & Social Media',
        description:
          'Master browsing workflows, formal email communication, social media etiquette, and citizen e-Governance services.',
        topics: [
          'Browsers, email attachments, CC/BCC etiquette, UMANG, DigiLocker & govt portals',
          'Safe collaborative web browsing and verified digital identity practices',
        ],
      },
      {
        tag: 'Unit 4 • Finance & Security',
        focus: 'UPI & CBT Mocks',
        name: 'Digital Financial Services & Cyber Security',
        description:
          'Learn UPI, AEPS, NEFT/RTGS banking safety, cyber hygiene, and weekly 100-question simulated online CBT mock exams.',
        topics: [
          'Digital financial services, UPI/OTP security, password hygiene, and scam awareness',
          'Free timed weekly CBT mock examinations with bilingual question banks',
        ],
      },
    ],
    labSummary:
      'Every CCC batch combines 100% practical lab training, free bilingual mock tests, and guidance for official NIELIT student.nielit.gov.in quarterly exam applications.',
    highlights: [
      {
        title: '3 Months / 80 Hours',
        detail: 'Focused quarterly schedule aligned with Online (Quarterly) NIELIT exam cycles.',
      },
      {
        title: 'MS Office & LibreOffice',
        detail: 'Hands-on Writer, Calc, and Impress practice covering national CBT shortcut keys.',
      },
      {
        title: 'Free Mock Tests & Notes',
        detail: 'Complimentary Hindi/English study material and 100-question online practice sets.',
      },
      {
        title: 'Govt. Job Acceptance',
        detail: 'Accepted for UPSSSC, RO/ARO, SSC, Railways, Bank, Police, and clerical posts.',
      },
    ],
    careerText:
      'CCC certification satisfies computer eligibility requirements for UPSSSC, RO/ARO, SSC, Railways, Banking, Police, and state administrative assistant recruitments.',
  },
};
