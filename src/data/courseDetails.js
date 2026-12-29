// Rich educational curriculum and overview content for separated course stream pages and ~700-word individual course detail pages.

export const STREAM_RICH_CONTENT = {
  all: {
    overviewTitle: 'Career-Focused Diploma, NIELIT & Certificate Programs',
    overviewSubtitle: 'Every course pairs smart classroom theory with 100% practical 1:1 lab training.',
    overviewParagraphs: [
      'SRL Computer Institute delivers 11 specialized computer education programs across three structured tracks: Career Diplomas (ADCA, PGDCA, Diploma in Hardware Maintenance, and Diploma in Office – MS IT), Government Digital Literacy (NIELIT CCC), and Skill Certificates (Hindi & English Typing, Computer Basics, Office Automation, Certificate in Tally, CET English Typing, and CHT Hindi Typing).',
      'Conducted under ISO 9001:2015 academic standards at Karamaha-Dhani, Maharajaganj, every batch provides individual 1:1 computer workstations, bilingual Hindi-English mentoring, practical mock assessments, placement support, and online verifiable certification.',
    ],
    comparisonTitle: 'Compare Core Programs at SRL Computer Institute',
    comparisonSubtitle: 'Review duration, qualification requirements, and practical focus across our key career tracks.',
    comparisonCards: [
      {
        code: 'ADCA',
        duration: '12 Months',
        eligibility: '12th / Intermediate',
        focus: 'Computer Fundamentals, MS Office, Tally Prime & GST, Graphic Design, Web & Programming Basics.',
        path: '/courses/adca',
      },
      {
        code: 'PGDCA',
        duration: '12 Months',
        eligibility: 'Graduation (Any Stream)',
        focus: 'Python & Java Programming, DBMS & SQL, Web Development, Software Engineering & IT Tools.',
        path: '/courses/pgdca',
      },
      {
        code: 'NIELIT CCC',
        duration: '80 Hours (3 Months)',
        eligibility: '10th / 10+2 / Open to All',
        focus: 'Computer Basics, MS Office / LibreOffice (Writer, Calc, Impress), Internet, Digital Finance & CBT Mocks.',
        path: '/courses/ccc',
      },
      {
        code: 'Certificate in Tally',
        duration: '3 Months',
        eligibility: '12th / Commerce / Graduates',
        focus: 'TallyPrime Company Setup, Double-Entry Vouchers, Inventory Stock, GST Tax Billing & Financial Reports.',
        path: '/courses/tally',
      },
      {
        code: 'DHM (Hardware)',
        duration: '6 Months',
        eligibility: '10th / 12th Pass',
        focus: 'PC Assembling, Motherboard Diagnostics, BIOS Setup, OS Installation, Printers & LAN Networking.',
        path: '/courses/dhm',
      },
      {
        code: 'COA & Bilingual Typing',
        duration: '2 – 3 Months',
        eligibility: '10th / 12th / Exam Seekers',
        focus: 'MS Office Suite, Google Workspace, Cloud Tools, plus Hindi (Kruti Dev/Mangal) & English Speed Typing.',
        path: '/courses/typing',
      },
    ],
    admissionPolicy:
      'Admissions across Diploma, NIELIT CCC, Tally, Hardware, Office Automation, and Typing tracks remain open in morning, forenoon, and afternoon shifts at Karamaha-Dhani, Maharajaganj. Submit academic marksheet copies, Aadhaar ID, and two passport photographs to activate online verification.',
  },
};

export const COURSE_DETAIL_PAGES = {
  adca: {
    badge: 'Flagship Career Diploma',
    headerTitle: 'ADCA — Advance Diploma in Computer Application',
    headerSubtitle: 'Two-semester career diploma covering MS Office, Tally GST, DTP design, and web basics.',
    breadcrumb: 'ADCA',
    overviewHeading: 'Why Choose ADCA at SRL Computer Institute?',
    overviewParagraphs: [
      'The Advance Diploma in Computer Application (ADCA) is a comprehensive twelve-month career program crafted for intermediate students, office job seekers, and aspiring entrepreneurs. Designed under ISO 9001:2015 academic standards at our Karamaha-Dhani campus, ADCA brings together office automation, computerized GST accounting, creative desktop publishing, and modern web fundamentals inside one structured diploma.',
      'Across two progressive semesters, learners advance from foundational computer operations and bilingual typing to building dynamic spreadsheets, managing business ledgers in Tally Prime, designing commercial brand graphics, and coding responsive web pages. Supervised daily lab hours ensure every topic discussed in classroom lectures is practiced directly on an individual desktop workstation.',
    ],
    curriculumTitle: 'ADCA Complete Semester Curriculum',
    curriculumSubtitle: 'Four hands-on modules spanning office productivity, GST accounting, DTP, and web development.',
    modules: [
      {
        tag: 'Semester 1 • Module 1',
        focus: 'Office Productivity',
        name: 'Computer Fundamentals, Windows OS & MS Office',
        description:
          'Build complete fluency across Windows navigation, structured document formatting, formula-driven spreadsheet modeling, and persuasive business slide design.',
        topics: [
          'Hardware components, peripheral configuration, Windows 11 desktop management, and folder organization',
          'MS Word professional letters, resumes, mail merge workflows, structured tables, and print formatting',
          'MS Excel essential formulas, VLOOKUP, IF conditions, Pivot Tables, charts, and business MIS sheets',
          'MS PowerPoint slide layouts, visual themes, custom animations, and Hindi/English typing drills',
        ],
      },
      {
        tag: 'Semester 1 • Module 2',
        focus: 'Accounts & Tally',
        name: 'Tally Prime with GST, Payroll & Inventory',
        description:
          'Gain practical commercial accounting competence covering double-entry bookkeeping, voucher workflows, stock management, and statutory GST billing compliance.',
        topics: [
          'Double-entry ledger creation, accounting groups, daybooks, cash flow, and trial balance checks',
          'Purchase, sales, receipt, payment, contra, debit note, credit note, and journal voucher entry',
          'Inventory godowns, stock categories, batch tracking, unit conversions, and GST tax invoicing',
          'CGST, SGST, IGST setup, E-Way Bill concepts, basic TDS entries, and monthly bank reconciliation',
        ],
      },
      {
        tag: 'Semester 2 • Module 3',
        focus: 'Graphic Design',
        name: 'Graphic Design & Desktop Publishing (DTP Lab)',
        description:
          'Design professional posters, product brochures, identity kits, social creatives, and print-ready layouts using Adobe Photoshop and CorelDRAW.',
        topics: [
          'Adobe Photoshop image retouching, layer masking, background removal, and social media posters',
          'CorelDRAW vector illustrations, logos, flex banners, visiting cards, and multi-page pamphlets',
          'CMYK vs RGB color calibration, typography spacing, bleed margins, and print-ready PDF exporting',
          'Practical creative studio assignment covering custom brand identity kits and commercial leaflets',
        ],
      },
      {
        tag: 'Semester 2 • Module 4',
        focus: 'Web & Coding',
        name: 'Web Development, Programming Basics & Career Lab',
        description:
          'Construct responsive multi-section web pages alongside foundational programming logic, structured flowcharts, and workplace interview readiness.',
        topics: [
          'HTML5 page structure, navigation links, forms, tables, and CSS3 responsive flexbox styling',
          'Programming foundations: problem solving, flowcharts, variables, conditionals, and loops',
          'Browser hosting workflows, cloud storage organization, email etiquette, and cyber safety basics',
          'Final practical capstone project, semester viva preparation, resume clinic, and placement mock tests',
        ],
      },
    ],
    labSummary:
      'ADCA provides 100% practical lab training where learners practice daily on individual 1:1 desktop workstations across Office Automation, Tally Prime GST, Graphic Design, and Web Basics before sitting for verified diploma evaluation.',
    highlights: [
      {
        title: '1:1 Individual PC Access',
        detail: 'Dedicated desktop system allotted to every student during daily practical sessions.',
      },
      {
        title: 'Bilingual Study Support',
        detail: 'Clear classroom instruction paired with Hindi and English printed revision notes.',
      },
      {
        title: 'Weekly CBT Mock Exams',
        detail: 'Regular objective and practical tests strengthen speed and accuracy for office exams.',
      },
      {
        title: 'Verified Diploma & Portal',
        detail: 'Issued certificates and marksheets stay verifiable online 24x7 in our Student Zone.',
      },
    ],
    admissionRequirements: [
      'Minimum qualification: 10+2 (Intermediate) pass from a recognized board; college learners welcome.',
      'Required documents: Copies of marksheet, Aadhaar ID, and two recent passport photographs.',
      'Flexible daily morning, forenoon, and afternoon shifts available at Karamaha-Dhani campus.',
      'Active Registration ID issued upon admission for instant verification in Student Zone.',
    ],
    examPattern: [
      'Two-semester evaluation combining online CBT objective questions and live practical lab tasks.',
      'Continuous internal grading across MS Office worksheets, Tally GST vouchers, and DTP designs.',
      'Mandatory capstone portfolio submission and oral viva evaluated by senior academic faculty.',
      'Official verified ADCA diploma and marksheet issued with online serial lookup support.',
    ],
    careerText:
      'ADCA graduates qualify confidently for multi-skill administrative, accounting, desktop publishing, and computer operator positions across private offices, retail firms, schools, hospitals, digital centers, and public sector contract departments.',
  },
  pgdca: {
    badge: 'Postgraduate Career Track',
    headerTitle: 'PGDCA — Post Graduate Diploma in Computer Applications',
    headerSubtitle: '1-Year PG diploma covering Python, Java, DBMS & SQL, Web Development & Software Engineering.',
    breadcrumb: 'PGDCA',
    overviewHeading: 'Hands-On Postgraduate Computing for Graduates',
    overviewParagraphs: [
      'The Post Graduate Diploma in Computer Applications (PGDCA) is a specialized twelve-month postgraduate qualification tailored for graduates from arts, commerce, science, or technical streams aiming for software development, database administration, and enterprise IT roles. Delivered under ISO 9001:2015 standards at SRL Computer Institute, PGDCA emphasizes practical implementation over rote memorization.',
      'Across two intensive semesters, students write modular Python and Java code, design normalized relational databases with SQL, architect responsive web applications, apply Software Engineering lifecycle models, and master operating system administration. Every participant completes an industry-oriented capstone software project guided closely by campus mentors.',
    ],
    curriculumTitle: 'PGDCA Complete Technical Curriculum',
    curriculumSubtitle: 'Four rigorous modules covering IT Systems, Python & Java, DBMS & SQL, and Web Engineering.',
    modules: [
      {
        tag: 'Semester 1 • Module 1',
        focus: 'IT Tools & OS',
        name: 'IT Tools, Operating Systems & System Architecture',
        description:
          'Understand processor architecture, memory management, Linux and Windows OS utilities, networking fundamentals, and enterprise documentation tools.',
        topics: [
          'CPU architecture, number systems, binary arithmetic, logic gates, and memory organization',
          'Windows and Linux desktop workflows, command-line utilities, permissions, and shell scripts',
          'Advanced spreadsheet modeling, Pivot analysis, technical documentation, and presentation decks',
          'Local area networking, IP addressing concepts, cyber hygiene, and system troubleshooting basics',
        ],
      },
      {
        tag: 'Semester 1 • Module 2',
        focus: 'Python & Java',
        name: 'Python Scripting & Core Java Programming (OOP)',
        description:
          'Build strong algorithmic thinking through supervised coding sessions covering both Python automation scripting and Java object-oriented software design.',
        topics: [
          'Algorithms, flowcharts, control structures, modular functions, lists, tuples, and dictionaries',
          'Object-oriented concepts in Java: classes, objects, constructors, inheritance, and polymorphism',
          'Interfaces, exception handling, file I/O streams, collection frameworks, and reusable modules',
          'Hands-on debugging workflows, structured lab problem sets, and console application development',
        ],
      },
      {
        tag: 'Semester 2 • Module 3',
        focus: 'DBMS & SQL',
        name: 'Relational DBMS, SQL Queries & Data Modeling',
        description:
          'Learn how organizations structure, normalize, query, and safeguard mission-critical business records using relational database systems.',
        topics: [
          'Database architecture, Entity-Relationship (ER) modeling, keys, and normalization up to 3NF',
          'SQL DDL and DML commands: CREATE, ALTER, DROP, INSERT, UPDATE, and DELETE operations',
          'Analytical SELECT queries, WHERE filtering, GROUP BY aggregation, subqueries, and table JOINs',
          'Connecting Python and Java modules securely with relational databases inside live lab exercises',
        ],
      },
      {
        tag: 'Semester 2 • Module 4',
        focus: 'Web & SE',
        name: 'Web Development, Software Engineering & Capstone Lab',
        description:
          'Apply Software Development Life Cycle methodologies to design, code, test, and deploy responsive web software alongside technical interview prep.',
        topics: [
          'Software Engineering: SDLC phases, SRS writing, DFD/UML modeling, and quality testing',
          'HTML5 semantics, CSS3 Grid/Flexbox layouts, responsive breakpoints, and JavaScript DOM logic',
          'Form validation, client-server concepts, Git repository workflow, and static deployment basics',
          'End-to-end capstone project documentation, live faculty viva, and technical interview clinics',
        ],
      },
    ],
    labSummary:
      'PGDCA delivers 100% hands-on programming and database practice where graduates build Python, Java, SQL, and Web applications on dedicated 1:1 lab computers under faculty supervision.',
    highlights: [
      {
        title: 'Python & Java Coding Labs',
        detail: 'Practical IDE sessions building real console, file, and modular OOP programs daily.',
      },
      {
        title: 'DBMS & SQL Case Practice',
        detail: 'Design normalized schemas and execute multi-table SQL queries on sample enterprise data.',
      },
      {
        title: 'SDLC Capstone & Viva',
        detail: 'Complete technical documentation and live project demonstration guided by senior mentors.',
      },
      {
        title: 'Verified PG Certification',
        detail: 'Official ISO-aligned PGDCA marksheet and certificate verifiable anytime via Student Zone.',
      },
    ],
    admissionRequirements: [
      'Minimum qualification: Graduation degree in any stream (BA, BSc, BCom, BBA, or equivalent).',
      'Required documents: Graduation marksheet copy, Aadhaar ID, and two passport photographs.',
      'No prior coding degree required; programming modules begin cleanly from core logic basics.',
      'Instant Registration ID activation for attendance tracking, admit cards, and exam enrollment.',
    ],
    examPattern: [
      'Semester-based assessment splitting objective CBT theory papers with practical coding exams.',
      'Practical evaluation covering Python/Java source debugging, SQL query output, and web layouts.',
      'Final Semester Software Engineering project report review and viva-voce examination.',
      'Placement cell guidance with technical resume reviews and regional employer referrals.',
    ],
    careerText:
      'PGDCA holders step confidently into careers as Junior Software Developers, Python/Java Programmers, Database Coordinators, Web Designers, IT Support Officers, MIS Analysts, and Computer Faculty.',
  },
  ccc: {
    badge: 'MeitY Govt. Certification',
    headerTitle: 'CCC — Course on Computer Concepts (NIELIT)',
    headerSubtitle: '80-hour digital literacy course with Online (Quarterly) exam prep and free CBT mock tests.',
    breadcrumb: 'CCC',
    overviewHeading: 'Government-Accepted Digital Literacy for Competitive Exams',
    overviewParagraphs: [
      'Aligned with NIELIT (National Institute of Electronics & Information Technology under MeitY, Government of India), the Course on Computer Concepts (CCC) spans 3 Months (80 Hours) for students, 10th/12th pass learners, and competitive exam aspirants targeting UPSSSC, RO/ARO, SSC, Railways, Banking, and Police vacancies.',
      'At SRL Computer Institute, learners do not rely solely on guidebooks. Every topic in the official CCC syllabus—across Windows, Linux Ubuntu, LibreOffice Writer, Calc, Impress, MS Office equivalents, internet utilities, e-Governance portals, UPI digital finance, and cyber safety—is demonstrated in classroom lectures and practiced daily on 1:1 lab computers with timed mock CBT exams.',
    ],
    curriculumTitle: 'NIELIT CCC Complete 80-Hour Syllabus',
    curriculumSubtitle: 'Four structured units covering OS Basics, LibreOffice & MS Office, Internet, and Digital Finance.',
    modules: [
      {
        tag: 'Unit 1 • Fundamentals',
        focus: 'OS & Basics',
        name: 'Introduction to Computer & Operating Systems',
        description:
          'Master computer hardware concepts, input/output devices, file storage, Windows navigation, and Linux Ubuntu desktop essentials.',
        topics: [
          'Computer architecture, CPU, RAM/ROM storage, printers, scanners, and IT gadget essentials',
          'Windows 11 and Linux Ubuntu interface, taskbar utilities, file extensions, and system settings',
          'Control panel customization, regional fonts, shortcut keys, and troubleshooting basics',
          'Understanding open-source vs proprietary software frequently asked in NIELIT CBT exams',
        ],
      },
      {
        tag: 'Unit 2 • Office Tools',
        focus: 'LibreOffice & MS Office',
        name: 'Word Processing, Spreadsheets & Presentations',
        description:
          'Develop practical proficiency in LibreOffice Writer, Calc, Impress alongside Microsoft Word, Excel, and PowerPoint workflows.',
        topics: [
          'LibreOffice Writer & MS Word formatting, header/footer, mail merge, tables, and shortcut keys',
          'LibreOffice Calc & MS Excel formulas, SUM, AVERAGE, COUNT, IF logic, and chart creation',
          'LibreOffice Impress & PowerPoint slide masters, transitions, multimedia insertion, and PDF export',
          'Maximum row/column limits, menu paths, and formula questions tested in CCC exams',
        ],
      },
      {
        tag: 'Unit 3 • Online Skills',
        focus: 'Internet & e-Governance',
        name: 'Internet, Web Browsing, Email & Citizen Portals',
        description:
          'Navigate web browsers confidently, write formal emails, use cloud utilities, and operate official government digital services.',
        topics: [
          'LAN/WAN networks, IP addresses, HTTP/HTTPS protocols, web browsers, and search operators',
          'Email composition, CC/BCC etiquette, attachments, digital signatures, and netiquette rules',
          'Using UMANG, DigiLocker, e-Hospital, passport/rail ticketing, and citizen service portals',
          'Social media communication ethics, e-Learning tools, and online collaboration workflows',
        ],
      },
      {
        tag: 'Unit 4 • Finance & Security',
        focus: 'UPI & CBT Mocks',
        name: 'Digital Financial Tools, Cyber Security & AI Overview',
        description:
          'Practice safe UPI, AEPS, banking transfers, cyber hygiene protocols, and full 100-question simulated CBT practice tests.',
        topics: [
          'UPI, QR codes, AEPS, NEFT, RTGS, IMPS, RuPay cards, and PoS digital payment basics',
          'Cyber security threats: phishing, OTP safety, malware protection, and two-factor authentication',
          'Overview of FutureSkills: Artificial Intelligence, Cloud Computing, IoT, and Big Data basics',
          'Timed 90-minute 100-question bilingual CBT mock exams modeled on student.nielit.gov.in',
        ],
      },
    ],
    labSummary:
      'Every CCC batch at SRL Computer Institute pairs daily 1:1 lab sessions in LibreOffice and MS Office with free bilingual study notes and simulated CBT mock tests aligned with NIELIT online exam cycles.',
    highlights: [
      {
        title: '3 Months / 80 Hours',
        detail: 'Focused syllabus schedule synchronized with Online Quarterly NIELIT exam windows.',
      },
      {
        title: 'LibreOffice & MS Office',
        detail: 'Complete practice on Writer, Calc, and Impress shortcut keys needed to score top grades.',
      },
      {
        title: 'Free CBT Mock Series',
        detail: 'Weekly 100-question Hindi/English mock exams eliminate online test anxiety.',
      },
      {
        title: 'Exam Form Support',
        detail: 'Step-by-step campus guidance for student.nielit.gov.in form submission and admit cards.',
      },
    ],
    admissionRequirements: [
      'Open eligibility: Anyone (10th pass, 12th pass, college students, or competitive exam seekers).',
      'Required documents: Aadhaar Card copy, latest educational qualification proof, and photo.',
      'Multiple morning and afternoon practical lab slots tailored around school and college hours.',
      'Dedicated registration assistance on official portal alongside SRL lab attendance tracking.',
    ],
    examPattern: [
      'Official 90-minute Computer Based Test (CBT) containing 100 objective and True/False questions.',
      'Zero negative marking pattern; requires minimum 50% score to earn NIELIT CCC pass grades.',
      'Grades awarded from S (85%+) and A (75%–84%) down to B, C, and D based on exam score.',
      'Weekly campus mock practice tests in our CBT wing prepare learners to target S or A grades.',
    ],
    careerText:
      'NIELIT CCC certification fulfills mandatory computer eligibility criteria for UPSSSC Lekhpal, VDO, RO/ARO, SSC, Railways, State Police, Banking clerical roles, and private office administration posts.',
  },
  typing: {
    badge: 'Bilingual Speed Track',
    headerTitle: 'Hindi & English Typing Course (Bilingual)',
    headerSubtitle: 'Three-month structured bilingual typing & transcription training for govt exams and offices.',
    breadcrumb: 'Typing',
    overviewHeading: 'Build High-Accuracy Hindi & English Typing Fluency',
    overviewParagraphs: [
      'The Hindi & English Typing Course at SRL Computer Institute is a focused three-month skill program built for competitive exam aspirants, data entry operators, office clerks, and stenographers who must clear strict bilingual typing skill tests. Located at Karamaha-Dhani, Maharajaganj, our dedicated keyboard lab ensures every student practices on comfortable tactile desktop keyboards without sharing systems.',
      'Rather than memorizing key locations haphazardly, learners develop proper muscle memory, rhythmic touch-typing posture, error-free backspace discipline, and dual-language proficiency across both English QWERTY and Hindi Kruti Dev 010 / Mangal Inscript layouts—supported by daily timed mock test evaluations.',
    ],
    curriculumTitle: 'Bilingual Typing Complete Syllabus',
    curriculumSubtitle: 'Four structured modules covering touch-typing foundations, Hindi/English layouts, transcription, and mock tests.',
    modules: [
      {
        tag: 'Module 1 • Posture & Basics',
        focus: 'English Touch Typing',
        name: 'Home Row Mastery & Finger Discipline',
        description:
          'Establish proper ergonomic hand posture, sight-free key mapping, and clean rhythm across English alphabet, shift, and symbol rows.',
        topics: [
          'Sitting ergonomics, wrist alignment, and home-row ASDF–JKL; anchor techniques',
          'Top row, bottom row, capitalization shifts, and smooth common-word muscle memory drills',
          'Dedicated numeric keypad speed building for billing, invoices, and tabulated records',
          'Eliminating look-down habits to build consistent accuracy from day one',
        ],
      },
      {
        tag: 'Module 2 • Devanagari Layouts',
        focus: 'Hindi Typing',
        name: 'Hindi Keyboard Layouts (Kruti Dev & Mangal)',
        description:
          'Master Hindi Devanagari typing on both traditional Kruti Dev 010 and official Unicode Mangal Inscript / Remington Gail exam standards.',
        topics: [
          'Complete mapping of Hindi consonants, vowels, matras, and half-character conjuncts',
          'Practice on both Kruti Dev 010 and UPSSSC/SSC Mangal Inscript & Remington layouts',
          'Frequently tested Alt-code special Hindi characters, punctuation, and official terminology',
          'Side-by-side bilingual switching drills between Hindi and English passages',
        ],
      },
      {
        tag: 'Module 3 • Transcription',
        focus: 'Formatting & Dictation',
        name: 'Transcription & Official Document Formatting',
        description:
          'Convert printed passages, official letters, and audio dictation into cleanly formatted bilingual digital documents.',
        topics: [
          'Hard-copy legal, administrative, and newspaper passage transcription exercises',
          'Maintaining paragraph indentation, numeric alignment, and zero skipped-line errors',
          'Live dictation typing speed drills for office correspondence and court clerks',
          'Timed error analysis sheets highlighting weak key pairs for targeted correction',
        ],
      },
      {
        tag: 'Module 4 • Exam Simulation',
        focus: 'Speed Benchmarks',
        name: 'Competitive Exam Speed & Accuracy Testing',
        description:
          'Simulate real government skill test interfaces with strict timers, net-WPM calculations, and gross accuracy scoring.',
        topics: [
          'Daily 10-minute and 15-minute onscreen split-screen exam typing simulations',
          'Achieving 35–50+ WPM in English and 25–40+ WPM in Hindi with 95%+ net accuracy',
          'Skill test preparation tailored for SSC CGL/CHSL, UPSSSC Junior Assistant, and CPCT',
          'Final practical speed evaluation and online verifiable SRL Typing Certificate',
        ],
      },
    ],
    labSummary:
      'Every learner practices daily on individual desktop workstations with structured typing software tracking live WPM speed, keystroke accuracy, and backspace metrics.',
    highlights: [
      {
        title: 'Dual-Language Lab',
        detail: 'Train simultaneously in English QWERTY plus Hindi Kruti Dev & Mangal Inscript.',
      },
      {
        title: 'Govt Exam Focus',
        detail: 'Timed screen-to-screen passages built for UPSSSC, SSC, Court, and Clerk skill tests.',
      },
      {
        title: 'Daily Error Reports',
        detail: 'Track net WPM, accuracy percentage, and keystroke accuracy every session.',
      },
      {
        title: 'Verifiable Certificate',
        detail: 'Earn an official SRL bilingual typing certificate verifiable online anytime.',
      },
    ],
    admissionRequirements: [
      'Open to 10th pass learners, college students, and competitive exam applicants.',
      'Documents required: Aadhaar Card copy, educational proof, and two photographs.',
      'Morning and afternoon keyboard lab shifts available without interrupting college hours.',
      'Instant Registration ID activation for attendance and online certificate lookup.',
    ],
    examPattern: [
      'Continuous weekly WPM speed progression evaluations recorded by lab mentors.',
      'Final Bilingual Typing Test measuring net English and Hindi words per minute.',
      'Accuracy-weighted grading emphasizing clean keystrokes without excessive backspacing.',
      'Official SRL certificate and typing speed sheet verifiable via Student Zone.',
    ],
    careerText:
      'Bilingual Typing graduates qualify confidently for SSC, UPSSSC Junior Assistant, High Court Clerk, Panchayat/Block Computer Operator, Data Entry Operator, and back-office administration roles.',
  },
  'computer-basics': {
    badge: 'Foundation Course',
    headerTitle: 'Computer Basics Course',
    headerSubtitle: 'Practical beginner course covering Windows OS, MS Word, Excel, PowerPoint, Internet & Cyber Safety.',
    breadcrumb: 'Computer Basics',
    overviewHeading: 'Start Your Digital Journey With Complete Hands-On Clarity',
    overviewParagraphs: [
      'The Computer Basics Course at SRL Computer Institute is thoughtfully designed for school students, homemakers, first-time computer users, and job beginners who want a clear, welcoming start with everyday digital tools. Taught in easy-to-follow Hindi and English at our Karamaha-Dhani campus, this two-month foundation program turns hesitation into everyday confidence.',
      'Rather than rushing through technical jargon, instructors guide every student step by step on individual 1:1 lab workstations—covering desktop navigation, document creation, spreadsheet calculations, presentation slides, safe web browsing, email communication, and fundamental typing fluency.',
    ],
    curriculumTitle: 'Computer Basics Complete Syllabus',
    curriculumSubtitle: 'Four beginner-friendly practical modules covering OS, MS Office apps, internet, and cyber hygiene.',
    modules: [
      {
        tag: 'Module 1 • Desktop Basics',
        focus: 'Windows OS',
        name: 'Computer Hardware, Windows & File Management',
        description:
          'Understand core computer components, keyboard/mouse control, desktop customization, and organized file and folder workflows.',
        topics: [
          'Understanding CPU, monitor, keyboard, mouse, printers, USB drives, and storage sizes',
          'Navigating Windows desktop, Start menu, taskbar, Notepad, Paint, and system settings',
          'Creating, renaming, copying, moving, and restoring files and folders cleanly',
          'Essential keyboard shortcuts that save time in everyday computer tasks',
        ],
      },
      {
        tag: 'Module 2 • Documents',
        focus: 'MS Word',
        name: 'Microsoft Word Documentation & Printing',
        description:
          'Draft neat applications, school assignments, biodata resumes, and formatted office letters ready for clean printing.',
        topics: [
          'Typing and editing text, font styles, paragraph alignment, line spacing, and bullets',
          'Inserting tables, page borders, headers, footers, page numbers, and images',
          'Formatting formal applications, biodata, invoices, and notices cleanly',
          'Page setup, margins, print preview, and exporting documents as PDF files',
        ],
      },
      {
        tag: 'Module 3 • Numbers & Slides',
        focus: 'Excel & PowerPoint',
        name: 'Essential MS Excel & PowerPoint Presentations',
        description:
          'Create tidy expense sheets, automatic totals in Excel, and clean visual slides in PowerPoint for school or office use.',
        topics: [
          'Entering rows, columns, number formatting, borders, and auto-fit cell widths in Excel',
          'Using essential Excel formulas: SUM, AVERAGE, COUNT, MIN, MAX, and percentages',
          'Creating PowerPoint slides with layouts, images, smart lists, and slide transitions',
          'Presenting slides cleanly on classroom projectors and saving reusable templates',
        ],
      },
      {
        tag: 'Module 4 • Connected World',
        focus: 'Internet & Safety',
        name: 'Internet, Email, Online Forms & Cyber Safety',
        description:
          'Browse websites safely, send formal emails with attachments, fill online applications, and guard against common cyber scams.',
        topics: [
          'Using Chrome/Edge browsers, safe Google searching, bookmarks, and PDF downloads',
          'Creating an email ID, writing formal messages, attaching resumes, and CC/BCC usage',
          'Practicing basic English/Hindi typing drills to improve everyday keyboard comfort',
          'Digital safety: strong passwords, OTP privacy, avoiding phishing links, and safe UPI use',
        ],
      },
    ],
    labSummary:
      'Every Computer Basics student gets a dedicated 1:1 desktop PC during daily lab hours with friendly step-by-step faculty guidance and printed beginner worksheets.',
    highlights: [
      {
        title: 'Beginner Friendly',
        detail: 'Zero prior computer knowledge needed; starts cleanly from turning on a PC.',
      },
      {
        title: 'Bilingual Guidance',
        detail: 'Clear Hindi and English classroom demos paired with patient lab support.',
      },
      {
        title: 'Practical Assignments',
        detail: 'Build real resumes, Excel sheets, emails, and school/office slides in class.',
      },
      {
        title: 'Verified Certificate',
        detail: 'Receive an official SRL Computer Basics Certificate verifiable online.',
      },
    ],
    admissionRequirements: [
      'Open to school learners, beginners, homemakers, and anyone starting digital education.',
      'Documents required: Aadhaar Card copy and two passport photographs.',
      'Flexible morning and afternoon batches arranged around school and family routines.',
      'Seamless upgrade path into COA, Typing, NIELIT CCC, or ADCA after completion.',
    ],
    examPattern: [
      'Practical lab assignments testing Word document creation, Excel totals, and slide layout.',
      'Short beginner objective test covering Windows shortcuts, hardware basics, and cyber safety.',
      'Practical file organization and email attachment sending check.',
      'Online verifiable SRL Computer Basics certificate issued upon passing assessment.',
    ],
    careerText:
      'Computer Basics prepares learners effortlessly for school projects, digital banking, online form workflows, entry-level office assistant tasks, and advanced courses like CCC, Tally, or ADCA.',
  },
  coa: {
    badge: 'Office Productivity',
    headerTitle: 'COA — Certificate in Office Automation',
    headerSubtitle: 'Comprehensive office software mastery across MS Office, Access, Cloud Workspace, Typing & Collaboration.',
    breadcrumb: 'COA',
    overviewHeading: 'Complete Workplace Readiness in Modern Office Suites',
    overviewParagraphs: [
      'The Certificate in Office Automation (COA) at SRL Computer Institute is a focused three-month professional program crafted for learners who want complete mastery over daily corporate and administrative software tools. Whether targeting back-office coordination, school administration, MIS executive desks, or retail operations, COA builds practical workflow speed across every essential office application.',
      'Inside our Karamaha-Dhani computer labs, students work daily on individual desktop computers mastering MS Word, advanced MS Excel analytics, MS PowerPoint, MS Outlook, MS Access databases, Google Workspace cloud collaboration, office printing etiquette, and workplace cyber hygiene.',
    ],
    curriculumTitle: 'COA Complete Office Automation Syllabus',
    curriculumSubtitle: 'Four job-ready modules covering full MS Office Suite, Access/Outlook, Google Workspace, and collaboration.',
    modules: [
      {
        tag: 'Module 1 • Word & Mail',
        focus: 'Word & Outlook',
        name: 'MS Word Executive Docs & MS Outlook Communication',
        description:
          'Author multi-page reports, automated mail-merge letters, and manage professional email calendars in MS Outlook.',
        topics: [
          'Professional business letterheads, multi-column reports, section breaks, and table styles',
          'Mail Merge automation for bulk admission letters, certificates, and mailing labels',
          'MS Outlook email configuration, folders, signature templates, calendar invites, and tasks',
          'Review tools: Track Changes, comments, document protection, and PDF archival formatting',
        ],
      },
      {
        tag: 'Module 2 • Data & Databases',
        focus: 'Excel & Access',
        name: 'MS Excel Analytics & MS Access Database Basics',
        description:
          'Turn raw organizational figures into clean dashboards, automated lookup formulas, and structured Access record tables.',
        topics: [
          'Essential and logical Excel formulas: SUMIF, COUNTIF, IF, AND/OR, VLOOKUP, and XLOOKUP concepts',
          'Sorting, multi-level filtering, conditional formatting, Pivot Tables, and business charts',
          'MS Access database tables, primary keys, data entry forms, queries, and printable reports',
          'Data validation rules to prevent duplicate or mistaken entries in daily office sheets',
        ],
      },
      {
        tag: 'Module 3 • Visuals & Teams',
        focus: 'PowerPoint & Teams',
        name: 'MS PowerPoint Decks, Printing & Team Collaboration',
        description:
          'Present company metrics clearly, manage scanner/printer workflows, and collaborate using MS Teams meetings and file sharing.',
        topics: [
          'Master slides, clean infographics, charts imported from Excel, and slide transition timing',
          'Microsoft Teams chat etiquette, screen sharing, meeting scheduling, and shared folders',
          'Practical printing & scanning workflows: duplex printing, multi-page scaling, and PDF merging',
          'Practical typing & formatting speed exercises for everyday workplace reports',
        ],
      },
      {
        tag: 'Module 4 • Cloud & Safety',
        focus: 'Google Workspace',
        name: 'Cloud Storage, Google Workspace & Cyber Hygiene',
        description:
          'Work seamlessly across Google Docs, Sheets, Forms, Drive permissions, and secure office internet workflows.',
        topics: [
          'Google Drive cloud folder structure, link sharing permissions, and live co-editing',
          'Google Docs, Sheets, and Google Forms creation for student or customer surveys',
          'Internet productivity tools, online portal submissions, and secure file transfers',
          'Office cyber safety: phishing recognition, backup routines, and two-step verification',
        ],
      },
    ],
    labSummary:
      'Every COA learner practices hands-on office assignments on dedicated 1:1 desktop workstations—from bulk Mail Merge and Excel Pivot dashboards to live Google Forms and printer handling.',
    highlights: [
      {
        title: 'Full MS Office + Access',
        detail: 'Covers Word, Excel, PowerPoint, Outlook, Access, and Teams in practical detail.',
      },
      {
        title: 'Cloud & Google Tools',
        detail: 'Hands-on training with Google Drive, Docs, Sheets, and online survey Forms.',
      },
      {
        title: 'Printing & Office Lab',
        detail: 'Real experience scanning, PDF formatting, and producing clean office printouts.',
      },
      {
        title: 'Verified Certificate',
        detail: 'Graduates receive an official COA credential verifiable online via Student Zone.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 10th / 12th pass students, graduates, or working office personnel.',
      'Documents required: Marksheet copy, Aadhaar Card ID, and two passport photographs.',
      'Multiple batch timings available across morning and afternoon sessions.',
      'Direct Registration verification and digital admit card support in Student Zone.',
    ],
    examPattern: [
      'Practical test evaluating Excel formula dashboards, Mail Merge docs, and slide decks.',
      'Theory objective test covering MS Office shortcuts, Outlook tools, and cyber safety.',
      'Live Google Form & cloud sharing workflow evaluation inside lab hours.',
      'Official COA Certificate and Marksheet verifiable online 24x7.',
    ],
    careerText:
      'COA graduates excel as Office Executives, MIS & Excel Operators, School/College Admin Assistants, Reception Coordinators, Data Management Staff, and Cloud Office Support Associates.',
  },
  'cet-english-typing': {
    badge: 'English Speed Certification',
    headerTitle: 'CET — Certificate in English Typing',
    headerSubtitle: 'Focused 2-month English touch-typing program targeting 35–50+ WPM speed and high accuracy.',
    breadcrumb: 'CET English Typing',
    overviewHeading: 'Achieve Fast, Accurate Backspace-Free English Typing',
    overviewParagraphs: [
      'The Certificate in English Typing (CET) at SRL Computer Institute is a specialized two-month speed-building program tailored for students preparing for SSC, Railways, Defence, High Court, and private corporate data-entry skill tests. Strong English typing accuracy is often the deciding factor between clearing a written exam and earning final selection.',
      'In our Karamaha-Dhani typing wing, instructors guide students from proper 10-finger home-row placement to consistent 35 to 50+ Words Per Minute (WPM) touch typing—building endurance across full 15-minute onscreen passages with minimal error penalties.',
    ],
    curriculumTitle: 'CET English Typing Curriculum',
    curriculumSubtitle: 'Four progressive speed modules designed around competitive exam evaluation benchmarks.',
    modules: [
      {
        tag: 'Module 1 • Keyboard Foundations',
        focus: '10-Finger Mapping',
        name: 'Touch Typing Posture & Alphabet Rows',
        description:
          'Master blind touch-typing finger assignments across the home row, top row, bottom row, and uppercase Shift keys.',
        topics: [
          'Correct finger-to-key zones without looking down at the physical keyboard',
          'Balanced left/right hand Shift-key coordination for capitals and symbols',
          'Rhythmic keystroke pacing drills eliminating uneven speed spikes',
          'Building foundational 15–20 WPM accuracy before pushing raw speed',
        ],
      },
      {
        tag: 'Module 2 • Numbers & Symbols',
        focus: 'Tabulated Data',
        name: 'Numeric Row, Keypad & Punctuation Fluency',
        description:
          'Type invoices, dates, codes, decimals, and complex punctuation marks fluidly across top number rows and numeric keypads.',
        topics: [
          'Top numeric row and right-hand 10-key Numpad touch drills',
          'Accurate punctuation: commas, colons, hyphens, brackets, and currency symbols',
          'High-frequency English vocabulary and official correspondence paragraph sprints',
          'Reducing finger travel errors during long alphanumeric serial entry',
        ],
      },
      {
        tag: 'Module 3 • Accuracy Control',
        focus: 'Zero-Penalty Drills',
        name: 'Backspace Discipline & Error Elimination',
        description:
          'Train consistent visual tracking from source passages to screen while eliminating double-keying and word-skipping mistakes.',
        topics: [
          'Full-word reading-ahead eye focus techniques to avoid line skips',
          'Timed no-backspace practice drills modeling strict court/SSC exam modes',
          'Personalized mistake diagnostics identifying problem finger combinations',
          'Stepping smoothly from 25 WPM into crisp 35–40+ WPM speed bands',
        ],
      },
      {
        tag: 'Module 4 • Skill Test Mocks',
        focus: '40–50+ WPM Target',
        name: 'SSC, Court & Corporate Timed Test Series',
        description:
          'Complete realistic onscreen exam skill tests matching SSC CHSL, CGL DEST, Railway, and office hiring software.',
        topics: [
          'Daily 10-minute and 15-minute split-screen exam typing sessions',
          'Calculating Gross WPM, Net WPM, key-depressions, and error percentages',
          'Hard-copy-to-screen transcription tests alongside on-screen passage copying',
          'Final practical certification test awarding CET WPM speed verification',
        ],
      },
    ],
    labSummary:
      'Every CET candidate gets dedicated desktop keyboard practice daily with real-time WPM telemetry, net accuracy charts, and exam-style test simulations.',
    highlights: [
      {
        title: '10-Finger Precision',
        detail: 'Structured finger-zone lessons eliminate slow two-finger hunt-and-peck habits.',
      },
      {
        title: '35–50+ WPM Goal',
        detail: 'Progressive daily milestones exceed common 35 WPM government test benchmarks.',
      },
      {
        title: 'Exam Software Mode',
        detail: 'Timed split-screen & restricted-backspace practice simulates live SSC/Court tests.',
      },
      {
        title: 'Verified CET Certificate',
        detail: 'Issued with online verification lookup through SRL Student Zone.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 10th pass students, college learners, or competitive exam job seekers.',
      'Documents required: Aadhaar Card copy and two passport photographs.',
      'Flexible 1-hour lab slots available morning through evening.',
      'Ideal companion module alongside NIELIT CCC, COA, or ADCA courses.',
    ],
    examPattern: [
      '15-minute live onscreen English passage typing skill examination.',
      'Evaluation based on Net WPM speed and minimum 95% keystroke accuracy.',
      'Supplementary numeric data-entry accuracy check.',
      'Official CET Certificate recording achieved typing speed, verifiable online.',
    ],
    careerText:
      'CET graduates qualify strongly for SSC CGL/CHSL Data Entry skill tests, High Court Junior Assistant roles, Railway Ministerial posts, Medical Transcription, and Corporate Back-Office roles.',
  },
  tally: {
    badge: 'GST Accounting Track',
    headerTitle: 'Certificate in Tally (TallyPrime & GST)',
    headerSubtitle: 'Practical 3-month GST accounting, inventory, voucher, and financial reporting mastery.',
    breadcrumb: 'Certificate in Tally',
    overviewHeading: 'Job-Ready Computerized Accounting with TallyPrime & GST',
    overviewParagraphs: [
      'The Certificate in Tally at SRL Computer Institute is a focused three-month accounting program built for commerce students, graduates, small business owners, and aspiring accounts executives who want hands-on command over TallyPrime and statutory GST compliance. Taught at our Karamaha-Dhani campus, the course blends fundamental bookkeeping clarity with real industry billing scenarios.',
      'Every student works on a dedicated 1:1 desktop system running TallyPrime—creating companies from scratch, recording multi-gst tax invoices, tracking batch-wise inventory stock across godowns, reconciling bank passbooks, and generating audit-ready Balance Sheets and Profit & Loss statements.',
    ],
    curriculumTitle: 'TallyPrime & GST Complete Curriculum',
    curriculumSubtitle: 'Four practical accounting modules spanning ledgers, inventory, GST billing, and statutory reports.',
    modules: [
      {
        tag: 'Module 1 • Bookkeeping',
        focus: 'Accounting Core',
        name: 'Accounting Principles, Company Setup & Vouchers',
        description:
          'Understand debit/credit rules, company features, ledger groups, and accurate daily accounting voucher recording.',
        topics: [
          'Double-entry accounting rules, Golden Rules, capital, assets, liabilities, and expenses',
          'Company creation, alteration, security control, financial year setup, and backups',
          'Creating primary & secondary accounting groups, ledgers, and opening balances',
          'Practical vouchers: Receipt, Payment, Contra, Journal, Sales, and Purchase',
        ],
      },
      {
        tag: 'Module 2 • Stock Control',
        focus: 'Inventory & Orders',
        name: 'Inventory Management, Batches & Purchase Cycles',
        description:
          'Track physical stock quantities, units, warehouses, price lists, and order-to-invoice supply workflows cleanly.',
        topics: [
          'Stock groups, categories, simple/compound units of measure, and multiple godowns',
          'Tracking batch numbers, manufacturing/expiry dates, and reorder stock levels',
          'Purchase orders, receipt notes, rejections, sales orders, and delivery challans',
          'Printing customized sales invoices, stock summaries, and item-wise profit statements',
        ],
      },
      {
        tag: 'Module 3 • Tax Billing',
        focus: 'GST Compliance',
        name: 'GST Billing, E-Way Bill & Return Reconciliation',
        description:
          'Configure intra-state and inter-state GST tax structures accurately, handle credit/debit notes, and review GST summary reports.',
        topics: [
          'Enabling GST in TallyPrime, HSN/SAC codes, CGST, SGST, and IGST ledger setup',
          'Tax invoices for regular dealers, composite billing, zero-rated & exempt supplies',
          'Handling GST returns via Debit/Credit Notes and checking GSTR-1 / GSTR-3B summaries',
          'Generating E-Way Bill details cleanly directly from verified voucher screens',
        ],
      },
      {
        tag: 'Module 4 • Final Accounts',
        focus: 'MIS & Payroll',
        name: 'Financial Reports, TDS Basics & Bank Reconciliation',
        description:
          'Audit Trial Balances, reconcile company cash/bank books, process basic payroll deductions, and manage cost centers.',
        topics: [
          'Automated Bank Reconciliation Statement (BRS) matching statements cleanly',
          'Day Book, Cash/Bank Book, Trial Balance, Trading, Profit & Loss, and Balance Sheet',
          'Receivables/Payables ageing analysis, credit limits, and bill-by-bill tracking',
          'Introductory TDS entries, basic employee payroll attendance, and cheque printing',
        ],
      },
    ],
    labSummary:
      'Tally students practice real commercial case studies on individual 1:1 lab computers—entering full monthly company transactions from opening balance to GST return verification.',
    highlights: [
      {
        title: '100% TallyPrime Lab',
        detail: 'Daily hands-on voucher, stock, and GST tax billing drills on real business datasets.',
      },
      {
        title: 'GST & E-Way Practical',
        detail: 'Master CGST/SGST/IGST setup, HSN mapping, and GSTR summary matching.',
      },
      {
        title: 'Commerce & Non-Commerce',
        detail: 'Clear bilingual accounting fundamentals make Tally easy even for non-BCom learners.',
      },
      {
        title: 'Verified Tally Credential',
        detail: 'Receive an official SRL Tally Certificate verifiable online via Student Zone.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 12th pass learners, BCom/BA/BSc graduates, and business proprietors.',
      'Documents required: Last marksheet copy, Aadhaar Card ID, and two photographs.',
      'Zero prior accounting software background needed; starts cleanly with debit/credit basics.',
      'Flexible batch options for college students and working store/office personnel.',
    ],
    examPattern: [
      'Practical TallyPrime case-study examination covering company setup to GST invoicing.',
      'Inventory and bank reconciliation accuracy test evaluated by accounting faculty.',
      'Objective theory paper on GST slabs, voucher shortcut keys, and accounting principles.',
      'Online verifiable SRL Tally Certificate issued upon passing.',
    ],
    careerText:
      'Tally Certificate holders work across wholesale firms, CA offices, medical/retail stores, and corporate finance teams as Accounts Assistants, Tally GST Operators, Billing Executives, and Inventory Supervisors.',
  },
  dhm: {
    badge: 'Hardware & Networking Diploma',
    headerTitle: 'DHM — Diploma in Hardware Maintenance',
    headerSubtitle: 'Six-month practical diploma in PC assembling, chip-level troubleshooting, OS installation & LAN networking.',
    breadcrumb: 'DHM',
    overviewHeading: 'Hands-On Computer Repair, Assembling & Network Administration',
    overviewParagraphs: [
      'The Diploma in Hardware Maintenance (DHM) at SRL Computer Institute is a comprehensive six-month technical diploma engineered for learners who love working directly inside computer systems, diagnosing faults, assembling workstations, and managing office networks. Delivered in our dedicated hardware workbench lab at Karamaha-Dhani, Maharajaganj, training centers on real physical hardware—never just slides.',
      'Students learn to identify every motherboard component, build desktop PCs from individual parts, configure BIOS/UEFI firmware, partition and install Windows/Linux operating systems, repair printer/scanner issues, crimp RJ-45 Ethernet cables, and troubleshoot live lab systems confidently.',
    ],
    curriculumTitle: 'DHM Hardware & Networking Curriculum',
    curriculumSubtitle: 'Four hands-on workshop modules spanning internal components, PC assembly, OS recovery, and LAN setup.',
    modules: [
      {
        tag: 'Module 1 • Internal Systems',
        focus: 'PC Architecture',
        name: 'Computer Architecture, Motherboards & Power Systems',
        description:
          'Explore processors, RAM generations, SMPS power supplies, SSD/HDD storage, and safe ESD workbench handling.',
        topics: [
          'Identifying motherboard chipsets, CPU sockets, RAM slots, PCIe buses, and CMOS batteries',
          'Testing ATX SMPS power supply rails using a digital multimeter safely',
          'Understanding SATA SSD, NVMe M.2 drives, optical bays, and cooling airflow design',
          'Interpreting POST beep error codes, thermal paste maintenance, and ESD protection',
        ],
      },
      {
        tag: 'Module 2 • Assembly Lab',
        focus: 'PC Building',
        name: 'Complete PC Assembling & BIOS / UEFI Configuration',
        description:
          'Disassemble and build working desktop computers end to end, wire front-panel headers, and configure firmware boot settings.',
        topics: [
          'Step-by-step CPU mounting, RAM seating, cooler installation, and cabinet cabling',
          'Navigating BIOS and UEFI firmware menus, boot order, virtualization, and fan curves',
          'Diagnosing no-display, random restart, overheating, and loose-contact failures',
          'Upgrading legacy office desktops with SSD storage and expanded memory kits',
        ],
      },
      {
        tag: 'Module 3 • OS & Recovery',
        focus: 'Software Maintenance',
        name: 'OS Deployment, Drivers & System Troubleshooting',
        description:
          'Create bootable USB installers, manage GPT/MBR disk partitions, install drivers, and recover corrupted operating systems.',
        topics: [
          'Creating clean Windows 10/11 and Ubuntu Linux bootable USB media',
          'Understanding MBR vs GPT partition tables, clean formatting, and dual-boot setup',
          'Installing chipset/display/audio drivers, antivirus tools, and essential system utilities',
          'BSOD error analysis, safe-mode repair, system restore points, and data backup recovery',
        ],
      },
      {
        tag: 'Module 4 • Peripherals & LAN',
        focus: 'Networking & Printers',
        name: 'Printer Servicing, LAN Cabling & Router Configuration',
        description:
          'Install and maintain laser/inkjet printers, build straight/crossover Ethernet cables, and set up multi-PC LAN sharing.',
        topics: [
          'Installing inkjet/laser printers, cartridge maintenance, and paper-jam diagnostics',
          'RJ-45 CAT6 color coding (T568B), cable crimping, and LAN continuity testing',
          'Configuring Wi-Fi routers, static IP addresses, workgroups, and shared folder permissions',
          'Preventive campus/office computer lab maintenance checklists and client service etiquette',
        ],
      },
    ],
    labSummary:
      'Every DHM trainee works directly on live PC cabinets, motherboards, multimeters, crimping tools, and bootable recovery drives inside our hardware workshop wing.',
    highlights: [
      {
        title: 'Live Workbench Tools',
        detail: 'Practice directly with multimeters, screwdrivers, RJ-45 crimpers, and test PCs.',
      },
      {
        title: 'OS & Data Recovery',
        detail: 'Master clean Windows/Linux formatting, driver setup, and crash troubleshooting.',
      },
      {
        title: 'LAN & Printer Setup',
        detail: 'Build real Ethernet cables, share office printers, and configure Wi-Fi routers.',
      },
      {
        title: 'Verified Diploma',
        detail: 'Receive an official DHM certificate and marksheet verifiable online anytime.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 10th or 12th pass students interested in IT hardware, repair, and networking.',
      'Documents required: Academic marksheet copy, Aadhaar ID, and two passport photos.',
      'Zero prior engineering background needed; all tools and test components provided in lab.',
      'Pairs excellently with ADCA or PGDCA for complete hardware + software proficiency.',
    ],
    examPattern: [
      'Hands-on practical exam assembling a PC cleanly up to successful POST & BIOS screen.',
      'OS installation, partition setup, and fault-finding test on pre-faulted lab systems.',
      'LAN cable crimping test alongside objective theory questions on hardware architecture.',
      'Official DHM Diploma and Marksheet verifiable via Student Zone.',
    ],
    careerText:
      'DHM diploma holders work as Desktop Support Technicians, Computer Hardware Engineers, IT Lab Administrators, Printer/Network Field Technicians, or start independent computer sales and service centers.',
  },
  'cht-hindi-typing': {
    badge: 'Hindi Typing Specialization',
    headerTitle: 'CHT — Certificate in Hindi Typing',
    headerSubtitle: 'Focused 2-month Hindi typing certification covering Kruti Dev 010 & Mangal Inscript / Remington.',
    breadcrumb: 'CHT Hindi Typing',
    overviewHeading: 'Master Fast, Error-Free Hindi Typing for State Govt. Exams',
    overviewParagraphs: [
      'The Certificate in Hindi Typing (CHT) at SRL Computer Institute is a specialized two-month speed certification engineered for aspirants targeting Uttar Pradesh state examinations, collectorate/tehsil offices, court clerical jobs, and Hindi DTP work. Hindi typing tests often require strict 25 to 30+ WPM net speed with accurate matras and half-characters—skills best built through structured daily drills.',
      'At our Karamaha-Dhani keyboard wing, instructors train learners cleanly on both traditional Kruti Dev 010 and Unicode Mangal (Inscript & Remington Gail) layouts—eliminating slow visual guessing and ensuring smooth fluency across Alt-code conjuncts and official Hindi passages.',
    ],
    curriculumTitle: 'CHT Hindi Typing Curriculum',
    curriculumSubtitle: 'Four structured modules covering Devanagari layout mapping, Kruti Dev/Mangal practice, and govt skill tests.',
    modules: [
      {
        tag: 'Module 1 • Character Map',
        focus: 'Devanagari Basics',
        name: 'Hindi Vowel, Consonant & Matra Finger Placement',
        description:
          'Learn the home row, upper row, and Shift-key Devanagari character map cleanly without relying on on-screen keyboard charts.',
        topics: [
          'Systematic finger assignments for Devanagari swar, vyanjan, and matra strokes',
          'Building accuracy with halant half-letters (आधे अक्षर) and ra-kar / reph forms',
          'Speed building with common Hindi administrative words and sentence connectors',
          'Practicing rhythmic error-free finger return to the home row anchor keys',
        ],
      },
      {
        tag: 'Module 2 • Dual Layouts',
        focus: 'Kruti Dev & Mangal',
        name: 'Kruti Dev 010 & Mangal Inscript / Remington',
        description:
          'Train on the exact layout required by your target department, covering both Kruti Dev legacy fonts and Unicode Mangal.',
        topics: [
          'Complete Kruti Dev 010 character & Alt-key combinations used in UP court/clerk tests',
          'Unicode Mangal Inscript and Remington Gail layout navigation for UPSSSC/SSC portals',
          'Mastering tricky Alt-codes (Alt+0170, 0188, 0216, etc.) for clean Hindi conjuncts',
          'Practicing seamless formatting in Word/Writer using official Hindi government fonts',
        ],
      },
      {
        tag: 'Module 3 • Precision Drills',
        focus: 'Matra Accuracy',
        name: 'Official Hindi Passage & Dictation Practice',
        description:
          'Improve eye-hand coordination by typing realistic government circulars, court notices, and editorial Hindi paragraphs cleanly.',
        topics: [
          'Hard-copy-to-screen Hindi administrative letter and circular typing drills',
          'Eliminating common matra swaps, spacebar errors, and skipped punctuation marks',
          'Mixed Hindi passage with numbers and English acronyms frequently set in exams',
          'Weekly error-diagnosis sheets pinpointing high-mistake Hindi conjunct sequences',
        ],
      },
      {
        tag: 'Module 4 • Govt Exam Mocks',
        focus: '25–40+ WPM Target',
        name: 'Timed State Govt. Skill Test Simulations',
        description:
          'Pass timed 10-minute and 15-minute onscreen Hindi skill exams exceeding UPSSSC, High Court, and Clerk speed thresholds.',
        topics: [
          'Daily 10-minute and 15-minute onscreen timer-based Hindi passage assessments',
          'Consistent achievement of 25–35+ Net WPM on Kruti Dev and Mangal engines',
          'Practicing without auto-highlight or backspace dependencies for strict test conditions',
          'Final certification examination recording official Hindi WPM speed',
        ],
      },
    ],
    labSummary:
      'Every CHT trainee practices daily on dedicated lab computers using genuine Kruti Dev 010 and Mangal Unicode test engines aligned with Uttar Pradesh government skill tests.',
    highlights: [
      {
        title: 'Kruti Dev & Mangal',
        detail: 'Complete guided practice for both traditional Kruti Dev 010 and Unicode Mangal.',
      },
      {
        title: 'Alt-Code Fluency',
        detail: 'Daily drills turn tricky Hindi conjuncts and Alt-codes into effortless reflex.',
      },
      {
        title: 'UP Govt Exam Focus',
        detail: 'Tailored passages modeled on UPSSSC Junior Assistant, Tehsil, and Court tests.',
      },
      {
        title: 'Verified Certificate',
        detail: 'Receive an official SRL CHT certificate verifiable online via Student Zone.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 10th / 12th pass students and competitive exam aspirants across UP.',
      'Documents required: Aadhaar Card copy and two passport-size photographs.',
      'Basic Hindi reading literacy required; prior computer typing experience is not needed.',
      'Convenient 1-hour daily typing shifts across morning and afternoon batches.',
    ],
    examPattern: [
      'Timed 10-minute live Hindi typing skill test in Kruti Dev or Mangal layout.',
      'Strict net speed scoring after deducting matra, half-character, and space errors.',
      'Separate Alt-code and special character fluency verification check.',
      'Online verifiable SRL CHT Certificate documenting achieved Hindi typing speed.',
    ],
    careerText:
      'CHT certified typists fulfill essential skill test standards for UPSSSC Junior Assistant, Lekhpal/Tehsil Clerk, High Court Hindi Typist, Panchayat Computer Operator, and Hindi DTP Publishing desks.',
  },
  'office-ms-it': {
    badge: 'Office IT Diploma',
    headerTitle: 'Office – MS IT (Diploma in Office – MS IT)',
    headerSubtitle: 'Six-month diploma focused on Microsoft Word, Excel analytics, PowerPoint, Outlook & workplace IT tools.',
    breadcrumb: 'Office – MS IT',
    overviewHeading: 'Complete Microsoft Office & IT Productivity Mastery',
    overviewParagraphs: [
      'The Diploma in Office – MS IT at SRL Computer Institute is a practical six-month career diploma engineered for learners who want deep workplace command over Microsoft Office tools, business documentation, Excel MIS reporting, visual slide storytelling, and corporate email management. Taught on 1:1 desktop workstations at Karamaha-Dhani, Maharajaganj, every topic translates directly into daily office efficiency.',
      'Unlike brief introductory classes, Office – MS IT goes thoroughly into automated MS Word formatting and Mail Merge, lookup-driven Excel spreadsheets with Pivot Tables and conditional rules, executive PowerPoint decks, Microsoft Outlook calendar coordination, cloud file workflows, and everyday IT troubleshooting essentials.',
    ],
    curriculumTitle: 'Office – MS IT Complete Syllabus',
    curriculumSubtitle: 'Four structured modules covering Windows IT utilities, MS Word, advanced MS Excel, PowerPoint, and Outlook.',
    modules: [
      {
        tag: 'Module 1 • IT Essentials',
        focus: 'Windows & Cloud',
        name: 'Computer Fundamentals, Windows OS & Cloud Utilities',
        description:
          'Build confident control over desktop operating systems, printer/scanner workflows, PDF handling, and secure cloud collaboration.',
        topics: [
          'Windows 11 file systems, shortcuts, software settings, and system utility checks',
          'Managing OneDrive/Google Drive shared folders, permissions, and cloud document sync',
          'PDF merging, compressing, digital printing layouts, and office scanner workflows',
          'Office cyber hygiene: strong passwords, safe attachments, and daily data backups',
        ],
      },
      {
        tag: 'Module 2 • Word & Mail',
        focus: 'MS Word & Outlook',
        name: 'Executive MS Word & Microsoft Outlook Management',
        description:
          'Draft multi-page institutional documents, automated Mail Merge packets, and organize corporate inboxes cleanly.',
        topics: [
          'Document templates, Styles, Table of Contents, page breaks, headers, and footers',
          'Mail Merge automation linking Excel contact lists to personalized letters and IDs',
          'MS Outlook inbox rules, professional email signatures, meeting invites, and tasks',
          'Document proofreading with Track Changes, comments, and password protection',
        ],
      },
      {
        tag: 'Module 3 • Data Analytics',
        focus: 'Advanced MS Excel',
        name: 'MS Excel Formulas, Pivot Tables & MIS Reporting',
        description:
          'Analyze attendance logs, inventory registers, and sales sheets rapidly using dynamic formulas, charts, and Pivot dashboards.',
        topics: [
          'Core & logical functions: SUMIF, COUNTIF, IF, IFS, VLOOKUP, and INDEX/MATCH basics',
          'Data sorting, custom AutoFilter, conditional formatting alerts, and data validation',
          'Building interactive Pivot Tables, Slicers, and summary graphs for management reports',
          'Worksheet protection, clean print scaling, and duplicate data cleanup workflows',
        ],
      },
      {
        tag: 'Module 4 • Presentations',
        focus: 'MS PowerPoint & IT Lab',
        name: 'MS PowerPoint Visual Decks & Workplace Capstone',
        description:
          'Design crisp presentations embedded with live charts and complete an integrated office IT project evaluation.',
        topics: [
          'Master Slide branding, SmartArt diagrams, embedded Excel tables, and clean transitions',
          'Audio/video integration, presenter notes, and PDF/slide-show export workflows',
          'Basic English/Hindi office typing fluency and rapid formatting exercises',
          'End-of-diploma integrated office project combining Word, Excel, and PowerPoint files',
        ],
      },
    ],
    labSummary:
      'Office – MS IT students spend daily scheduled lab hours building real office documents, interactive MIS Excel dashboards, Outlook workflows, and presentation decks on 1:1 workstations.',
    highlights: [
      {
        title: '6 Months Practical Track',
        detail: 'Focused curriculum pairing daily theory demos with supervised 1:1 MS Office labs.',
      },
      {
        title: 'Advanced Excel MIS',
        detail: 'Hands-on mastery over lookup formulas, Pivot Tables, charts, and data validation.',
      },
      {
        title: 'Word, PPT & Outlook',
        detail: 'Real Mail Merge automation, corporate presentations, and email calendar skills.',
      },
      {
        title: 'Verified Diploma',
        detail: 'Official Office – MS IT Diploma and Marksheet verifiable online via Student Zone.',
      },
    ],
    admissionRequirements: [
      'Eligibility: 10th or 12th pass students, college learners, and aspiring office staff.',
      'Documents required: Academic marksheet copy, Aadhaar Card ID, and two passport photos.',
      'Morning and afternoon batches scheduled flexibly around college or work routines.',
      'Full online Registration & Certificate verification support inside SRL Student Zone.',
    ],
    examPattern: [
      'Practical office suite examination testing Word Mail Merge, Excel MIS formulas, and PPT.',
      'Objective CBT theory test covering MS Office shortcuts, IT utilities, and Outlook workflows.',
      'Final workplace office portfolio evaluation and practical viva check.',
      'Official SRL Diploma in Office – MS IT issued with 24x7 online verification.',
    ],
    careerText:
      'Office – MS IT diploma holders work across schools, corporate firms, hospitals, and commercial offices as MIS Executives, Office Coordinators, Back-Office Operators, Reception Administrators, and Data Entry Specialists.',
  },
};
