// Rich educational curriculum and overview content for separated course stream pages and ~700-word individual course detail pages.

export const STREAM_RICH_CONTENT = {
  all: {
    overviewTitle: 'Career-Focused Diploma, NIELIT, Certificate & Coaching Programs',
    overviewSubtitle: 'Every course pairs smart classroom theory with 100% practical 1:1 lab training.',
    overviewParagraphs: [
      'SRL Computer Institute delivers 31 specialized learning programs across four structured wings: Career Diplomas (ADCA, PGDCA, DCA, DIT, DFA, DDP, DWT, DECA, DITA, MDCA, ADIT, ADHN, DAM, DHM, ADDP, ADOM, DOAM, Office – MS IT, and MCA Trainer), Government Digital Literacy (NIELIT CCC), Skill Certificates (Typing, Computer Basics, COA, TallyPrime GST, CET English Typing, CHT Hindi Typing, and Beginners Computer Application), and Academic Coaching (English Speaking plus Class 9–12 Physics, Chemistry, and Maths).',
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

function createCourseDetail({
  badge,
  headerTitle,
  headerSubtitle,
  breadcrumb,
  overviewHeading,
  overviewParagraphs,
  curriculumTitle,
  curriculumSubtitle,
  modules,
  labSummary,
  highlights,
  admissionRequirements,
  examPattern,
  careerText,
}) {
  return {
    badge,
    headerTitle,
    headerSubtitle,
    breadcrumb,
    overviewHeading,
    overviewParagraphs,
    curriculumTitle,
    curriculumSubtitle,
    modules,
    labSummary,
    highlights,
    admissionRequirements,
    examPattern,
    careerText,
  };
}

const EXTENDED_DETAILS_CONFIG = {
  dca: {
    badge: 'Foundation Diploma',
    headerTitle: 'DCA — Diploma in Computer Applications',
    headerSubtitle: 'Six-month practical foundation covering Windows OS, MS Word, Excel, PowerPoint & Internet.',
    breadcrumb: 'DCA',
    overviewHeading: 'Essential Computer & Office Mastery in Six Months',
    p1: 'The Diploma in Computer Applications (DCA) at SRL Computer Institute is a widely respected six-month foundational diploma built for 10th/12th pass students, job beginners, and office staff seeking clear operational command over personal computers and Microsoft Office applications. At our Karamaha-Dhani campus, learners gain daily 1:1 workstation exposure instead of passive slide lectures.',
    p2: 'Students progress smoothly from Windows operating system navigation and file organization to professional document formatting in MS Word, spreadsheet formula calculations in MS Excel, visual decks in MS PowerPoint, and confident internet and email communication.',
    modules: [
      ['Module 1 • Basics', 'OS & Hardware', 'Computer Fundamentals & Windows OS', 'Understand computer hardware, peripherals, Windows desktop tools, and clean file management.', ['CPU, memory, storage drives, printers, and scanner basics', 'Windows desktop navigation, folder management, and Control Panel settings', 'Essential keyboard shortcuts, Paint, Notepad, and PDF export tools', 'Digital typing warmups and system safety guidelines']],
      ['Module 2 • Word', 'Documentation', 'Microsoft Word Office Documents', 'Create clean applications, resumes, Mail Merge letters, and structured office tables.', ['Text formatting, styles, margins, headers, footers, and page numbering', 'Creating formatted multi-column notices, resumes, and biodata', 'Automated Mail Merge for letters, certificates, and mailing labels', 'Page setup, print preview, and export to printable PDF format']],
      ['Module 3 • Excel', 'Spreadsheets', 'Microsoft Excel Formulas & Charts', 'Manage attendance sheets, marks tables, and business registers using accurate Excel formulas.', ['Rows, columns, number formatting, borders, and conditional styling', 'Core formulas: SUM, AVERAGE, COUNT, MIN, MAX, IF, and percentages', 'Sorting, data filtering, lookup tables, and graphical bar/pie charts', 'Printing multi-page ledger spreadsheets cleanly']],
      ['Module 4 • Web & Slides', 'PPT & Internet', 'MS PowerPoint, Internet & Email Tools', 'Design clean slide presentations and use browsers, email, and government portals safely.', ['Slide layouts, themes, transitions, SmartArt, and animations', 'Web search techniques, online form filling, and PDF downloads', 'Email etiquette, CC/BCC, file attachments, and cloud storage basics', 'Cyber safety: strong passwords, OTP privacy, and safe UPI use']],
    ],
    highlights: [
      ['6 Months Structured Track', 'Ideal foundation diploma for students, beginners, and job seekers.'],
      ['1:1 Desktop Lab', 'Every student works on an individual computer workstation daily.'],
      ['Bilingual Notes', 'Printed notes and practical demos in clear Hindi and English.'],
      ['Verified DCA Diploma', 'Includes 24x7 online verification via SRL Student Zone.'],
    ],
    req1: 'Minimum qualification: 10th or 12th pass students and beginners.',
    careerText: 'DCA diploma holders qualify confidently for Computer Operator, Data Entry Operator, School/Office Assistant, Back-Office Coordinator, and Reception Administration roles.',
  },
  bca: {
    badge: 'Beginner Certificate',
    headerTitle: 'Beginners Computer Application',
    headerSubtitle: 'First-step computer literacy course covering Windows, MS Office, Internet & Cyber Safety.',
    breadcrumb: 'Beginners Computer App',
    overviewHeading: 'Start Computing From Scratch With Guided Lab Practice',
    p1: 'Beginners Computer Application at SRL Computer Institute welcomes school learners, first-time computer users, and beginners who want patient, step-by-step hands-on guidance at Karamaha-Dhani, Maharajaganj. Every concept starts cleanly from desktop basics with zero prerequisite knowledge required.',
    p2: 'Across structured three-month sessions on 1:1 lab workstations, learners master everyday Windows navigation, typed letters in MS Word, basic billing tables in MS Excel, clean PowerPoint slides, and safe web browsing and email habits.',
    modules: [
      ['Module 1 • Desktop', 'Windows Basics', 'Hardware Identification & Desktop Use', 'Operate desktop PCs, keyboards, mice, and organized folders comfortably.', ['Starting/shutting down PCs safely and mouse-keyboard control', 'Windows Start menu, desktop personalization, and file recycling', 'Creating folders, copying USB files, and managing storage space', 'Keyboard typing home-row basics and everyday shortcuts']],
      ['Module 2 • Word', 'Letters & Forms', 'MS Word Everyday Documentation', 'Type neat letters, school assignments, and formatted documents ready for print.', ['Font styling, paragraph alignment, line spacing, and bulleted lists', 'Inserting tables, page borders, shapes, and photos', 'Drafting school essays, leave applications, and simple resumes', 'Clean page margins and printing workflows']],
      ['Module 3 • Numbers', 'Excel & Slides', 'MS Excel Basics & PowerPoint Slides', 'Build neat household/office expense sheets and classroom slide decks.', ['Cell formatting, auto-fill series, and border styling in Excel', 'Using SUM, AVERAGE, COUNT, and simple percentage totals', 'Adding PowerPoint slides, titles, images, and slide transitions', 'Presenting school/office slides clearly']],
      ['Module 4 • Online', 'Internet & Safety', 'Internet Browsing, Email & Cyber Hygiene', 'Send formal emails, fill online forms accurately, and protect digital privacy.', ['Using Chrome safely, bookmarks, and downloading verified PDFs', 'Creating an email account, sending resumes, and managing inbox', 'Operating citizen portals and downloading online admit cards', 'Avoiding spam links, phishing scams, and OTP sharing']],
    ],
    highlights: [
      ['Friendly Start', 'Designed completely for first-time computer learners.'],
      ['1:1 Lab Practice', 'Individual computer workstation assigned every lab session.'],
      ['Hindi & English Demos', 'Clear bilingual teaching ensures effortless understanding.'],
      ['Verified Certificate', 'Official SRL beginner certificate verifiable online anytime.'],
    ],
    req1: 'Open eligibility: School learners, beginners, and all aspiring students.',
    careerText: 'Completing Beginners Computer Application equips learners cleanly for school projects, office desk support, digital form operations, and advanced courses like CCC, Tally, or ADCA.',
  },
  dit: {
    badge: 'Comprehensive IT Diploma',
    headerTitle: 'DIT — Diploma in Information Technology',
    headerSubtitle: 'One-year IT diploma spanning MS Office, WordPress, C Programming, Python, Photoshop & Java.',
    breadcrumb: 'DIT',
    overviewHeading: 'Multi-Skill Information Technology Foundation & Programming',
    p1: 'The Diploma in Information Technology (DIT) at SRL Computer Institute bridges practical office productivity, web publishing, visual graphics, and multi-language programming inside a structured twelve-month track at Karamaha-Dhani, Maharajaganj.',
    p2: 'Students practice MS Office automation and WordPress site management alongside structured coding fundamentals in C, Python, and Java plus creative retouching in Adobe Photoshop—building an industry-relevant multi-disciplinary technology portfolio.',
    modules: [
      ['Module 1 • Office & Web CMS', 'Productivity', 'MS Office Suite & WordPress Website Building', 'Manage business documents, spreadsheets, and launch clean CMS websites.', ['MS Word, Excel formulas/charts, and PowerPoint decks', 'Domain, hosting concepts, WordPress themes, pages, and plugins', 'Creating responsive business blogs and portfolio pages', 'Internet utilities, cloud collaboration, and security']],
      ['Module 2 • Logic & Scripting', 'C & Python', 'C Programming & Python Fundamentals', 'Build structured coding logic from variables and loops to Python scripts.', ['C syntax, data types, operators, loops, arrays, and functions', 'Python data structures: lists, tuples, dictionaries, and file I/O', 'Writing clean problem-solving scripts and logical flowcharts', 'Lab debugging exercises and modular coding habits']],
      ['Module 3 • OOP Software', 'Core Java', 'Core Java Object-Oriented Programming', 'Master classes, objects, inheritance, and exception handling in Java.', ['Classes, objects, constructors, and encapsulation principles', 'Inheritance, polymorphism, interfaces, and packages', 'Exception handling, strings, and collection utilities', 'Building clean console projects inside Java lab sessions']],
      ['Module 4 • Creative & Capstone', 'Photoshop', 'Adobe Photoshop & Integrated IT Project', 'Edit commercial graphics and present a multi-skill capstone project.', ['Photoshop layers, masking, retouching, and web banner creation', 'Typography spacing and web-optimized graphic exporting', 'Integrating web UI, graphics, and programming case study', 'Live faculty project viva and career interview guidance']],
    ],
    highlights: [
      ['C, Python & Java', 'Strong multi-language coding foundation across 3 core languages.'],
      ['WordPress & Photoshop', 'Practical website publishing paired with graphic design skills.'],
      ['1:1 Coding Lab', 'Hands-on compiler, IDE, and creative suite practice every day.'],
      ['Verified DIT Diploma', 'Official SRL IT Diploma verifiable anytime via Student Zone.'],
    ],
    req1: 'Minimum qualification: 10th / 12th pass students with interest in IT and coding.',
    careerText: 'DIT holders qualify for Junior Software Trainee, Web & WordPress Assistant, IT Lab Coordinator, Computer Faculty Trainee, and Technical Office Support roles.',
  },
  dfa: {
    badge: 'Accounting Diploma',
    headerTitle: 'DFA — Diploma in Financial Accounting',
    headerSubtitle: 'Six-month diploma covering Bookkeeping, Taxation, Financial Statements, Auditing & TallyPrime.',
    breadcrumb: 'DFA',
    overviewHeading: 'Structured Financial Accounting & Statutory Compliance Skills',
    p1: 'The Diploma in Financial Accounting (DFA) at SRL Computer Institute trains commerce students, graduates, and business staff in systematic double-entry bookkeeping, taxation compliance, financial statement preparation, auditing concepts, and computerized accounting software.',
    p2: 'Rather than memorizing textbook definitions alone, learners at Karamaha-Dhani enter real commercial ledgers, reconcile bank books, prepare GST invoices, and analyze Profit & Loss and Balance Sheet statements on 1:1 lab workstations.',
    modules: [
      ['Module 1 • Bookkeeping', 'Accounting Core', 'Bookkeeping Principles & Ledger Systems', 'Build solid accounting foundations across journals, cash books, and ledgers.', ['Golden Rules of accounting, debit/credit logic, and vouchers', 'Posting journal entries to ledgers and verifying Trial Balances', 'Handling petty cash books, bank passbooks, and BRS checks', 'Capital vs revenue classification and depreciation basics']],
      ['Module 2 • Taxation', 'GST & Tax', 'Taxation Principles & GST Compliance', 'Configure CGST, SGST, IGST billing, HSN/SAC mapping, and TDS deductions.', ['GST tax structure, supplier/buyer registration types, and invoices', 'Recording sales/purchase returns, debit notes, and credit notes', 'Generating GSTR-1 / GSTR-3B summaries and E-Way Bill sheets', 'Basic TDS deduction entries and statutory challan concepts']],
      ['Module 3 • Statements & Audit', 'Final Accounts', 'Financial Statements & Auditing Concepts', 'Prepare accurate Trading, Profit & Loss accounts, and Balance Sheets.', ['Year-end closing adjustments: outstanding, prepaid, and stock', 'Reading financial ratios, working capital, and cash-flow reports', 'Internal audit checklists, voucher verification, and error tracing', 'Audit trail hygiene and compliance documentation']],
      ['Module 4 • Software Lab', 'Tally & Excel', 'Managerial Accounting, Excel & TallyPrime', 'Automate accounting ledgers and MIS reporting using TallyPrime and Excel.', ['Company creation, inventory godowns, and payroll in TallyPrime', 'Excel MIS financial sheets, SUMIF/VLOOKUP, and ageing analysis', 'Budget vs variance sheets for managerial decision support', 'Practical end-of-diploma company accounting assessment']],
    ],
    highlights: [
      ['Practical Accounting Focus', 'Real ledgers, vouchers, BRS, and year-end statement practice.'],
      ['GST & TallyPrime', 'Hands-on statutory GST billing and computerized inventory control.'],
      ['Commerce Ready', 'Ideal for BCom/12th commerce learners entering finance jobs.'],
      ['Verified DFA Diploma', 'Official diploma and marksheet verifiable via Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass (any stream, Commerce preferred) or Graduation.',
    careerText: 'DFA graduates work across CA offices, wholesale traders, corporate finance teams, and firms as Accounts Assistants, Tally GST Operators, Audit Support Staff, and Billing Executives.',
  },
  ddp: {
    badge: 'Creative Print Diploma',
    headerTitle: 'DDP — Diploma in Desktop Publishing',
    headerSubtitle: 'Six-month creative print diploma spanning Page Layout, Photoshop, Illustrator & Adobe InDesign.',
    breadcrumb: 'DDP',
    overviewHeading: 'Professional Print Design, Typography & Publication Layouts',
    p1: 'The Diploma in Desktop Publishing (DDP) at SRL Computer Institute trains creative learners for careers in printing presses, advertising studios, book publishing houses, and digital media desks. Every session runs hands-on in our Karamaha-Dhani studio lab.',
    p2: 'Students build portfolio-ready posters, visiting cards, flex banners, multi-page magazines, and print-ready CMYK PDFs using Adobe Photoshop, CorelDRAW, Adobe Illustrator, and Adobe InDesign.',
    modules: [
      ['Module 1 • Typography & Grid', 'Page Layout', 'Digital Typography & Layout Principles', 'Design balanced visual hierarchies, readable fonts, and print grids.', ['Font pairing, kerning, leading, and bilingual Hindi/English DTP fonts', 'CMYK vs RGB color models, DPI resolution, and print bleed setups', 'Grid margins for brochures, flyers, certificates, and letterheads', 'Layout critique and composition balance exercises']],
      ['Module 2 • Raster Studio', 'Photoshop', 'Adobe Photoshop Image Editing & Compositing', 'Perform color grading, background extraction, and commercial poster designs.', ['Layers, masks, pen tool cutouts, and non-destructive adjustments', 'Portrait retouching, banner typography, and social creatives', 'Preparing high-resolution layered artworks for print and web', 'Real commercial flyer and event banner lab assignments']],
      ['Module 3 • Vector Arts', 'Illustrator & Corel', 'Vector Graphics in Illustrator & CorelDRAW', 'Craft crisp vector logos, monograms, icons, and large-format banners.', ['Bezier curves, shapes, gradients, and custom logo construction', 'Flex hoardings, wedding cards, packaging boxes, and bill books', 'Multi-page pamphlet folding layouts and die-line markings', 'Exporting crisp vector PDFs and EPS files for press output']],
      ['Module 4 • Publishing', 'Adobe InDesign', 'Publication Design & Pre-Press Production', 'Compile multi-page books, catalogs, and newspapers ready for offset printing.', ['InDesign Master Pages, style sheets, and automatic page numbers', 'Flowing multi-column text around images cleanly', 'Pre-flight error checks, font packaging, and CMYK separation proofs', 'Portfolio showcase of printed brochure, magazine, and identity kit']],
    ],
    highlights: [
      ['4 Industry Tools', 'Covers Photoshop, CorelDRAW, Illustrator, and Adobe InDesign.'],
      ['Print & Press Ready', 'Learn real bleed margins, CMYK profiles, and pre-press checks.'],
      ['Portfolio Assignments', 'Build real posters, logos, books, and brochures inside lab hours.'],
      ['Verified DDP Diploma', 'Official SRL DTP credential verifiable online 24x7.'],
    ],
    req1: 'Eligibility: 10th or 12th pass students with creative interest in design.',
    careerText: 'DDP diploma holders thrive as DTP Operators, Graphic Designers, Print Layout Artists, Flex & Offset Press Designers, Publication Editors, and Freelance Creative Designers.',
  },
  dwt: {
    badge: 'Full Stack Web Diploma',
    headerTitle: 'DWT — Diploma in Web Technology',
    headerSubtitle: 'Twelve-month web development diploma covering HTML/CSS, JavaScript, React.js, Node.js & Databases.',
    breadcrumb: 'DWT',
    overviewHeading: 'Build Responsive Websites & Dynamic Full Stack Applications',
    p1: 'The Diploma in Web Technology (DWT) at SRL Computer Institute is a focused twelve-month software engineering track taking learners from zero coding background to deploying responsive front-ends and full-stack web applications.',
    p2: 'Every learner writes real code daily on 1:1 lab workstations—progressing cleanly across semantic HTML5, modern CSS3 Flexbox/Grid layouts, JavaScript ES6 logic, React.js components, Node.js APIs, and SQL/NoSQL databases.',
    modules: [
      ['Module 1 • UI Foundations', 'HTML5 & CSS3', 'Responsive Web Design (HTML5 & CSS3)', 'Structure accessible web pages and responsive mobile-first layouts.', ['Semantic HTML5 tags, forms, tables, and SEO-friendly structure', 'CSS3 box model, Flexbox, CSS Grid, and responsive breakpoints', 'Modern UI components: navbars, hero banners, cards, and modals', 'Git version control basics and clean folder organization']],
      ['Module 2 • Interactivity', 'JavaScript', 'JavaScript Programming & DOM Logic', 'Add dynamic validation, interactive sliders, and API fetches to web pages.', ['JS ES6 variables, functions, arrays, objects, and async logic', 'DOM element selection, event listeners, and dynamic UI states', 'Form validation, localStorage state, and JSON fetch API calls', 'Debugging client logic inside Chrome DevTools']],
      ['Module 3 • Modern Front-End', 'React.js', 'Component-Driven Apps With React.js', 'Architect reusable components, hooks, and multi-page React routes.', ['React JSX, props, state management with useState/useEffect', 'Multi-page navigation using React Router and modular styling', 'Building dynamic search filters, dashboards, and interactive forms', 'Production bundling and static asset optimization']],
      ['Module 4 • Back-End & DB', 'Node & Databases', 'Node.js APIs, SQL/NoSQL DB & Deployment', 'Build REST endpoints connected to structured databases and deploy live.', ['Node.js & Express routing, middleware, and REST JSON APIs', 'Database modeling and queries across SQL and NoSQL (MongoDB)', 'Authentication fundamentals, password hashing, and validation', 'Full-stack capstone project documentation and deployment demo']],
    ],
    highlights: [
      ['Modern Stack', 'Covers HTML5, CSS3, JavaScript, React.js, Node.js, and Databases.'],
      ['100% Coding Lab', 'Daily hands-on coding exercises on individual desktop PCs.'],
      ['Real Projects', 'Build multi-page React sites and live REST APIs before graduation.'],
      ['Verified DWT Diploma', 'Official SRL credential verifiable anytime via Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass or Graduates passionate about software and web coding.',
    careerText: 'DWT graduates qualify for Front-End Developer, Web Designer, React UI Developer, Junior Full Stack Developer, and Freelance Web Engineer roles.',
  },
  deca: {
    badge: 'Digital Commerce Diploma',
    headerTitle: 'DECA — Diploma in Application E-Commerce',
    headerSubtitle: 'Six-month diploma covering Online Store Setup, Product Listing, Payment Gateways & Digital Marketing.',
    breadcrumb: 'DECA',
    overviewHeading: 'Launch & Manage Modern Online Stores and Digital Marketplaces',
    p1: 'The Diploma in Application E-Commerce (DECA) at SRL Computer Institute prepares students, entrepreneurs, and retail executives to build, manage, and scale online storefronts and marketplace operations.',
    p2: 'Through hands-on labs at Karamaha-Dhani, learners practice setting up product catalogs, managing SKU inventory, understanding online payment gateways and GST billing, handling order fulfillment, and running digital customer outreach.',
    modules: [
      ['Module 1 • E-Commerce Core', 'Store Setup', 'Digital Commerce Models & Store Architecture', 'Understand B2C, B2B, marketplace ecosystems, and online store setup.', ['E-commerce business models, domains, and storefront navigation', 'Setting up categories, collections, and mobile-friendly layouts', 'Website product photography sizing and clean copywriting', 'Privacy, terms, and digital commerce trust compliance']],
      ['Module 2 • Catalog & Stock', 'Product Listing', 'Catalog Management, Pricing & Orders', 'Maintain clean SKU inventories, variants, discounts, and shipping rules.', ['Adding SKUs, size/color variants, HSN codes, and tax slabs', 'Bulk spreadsheet catalog imports and marketplace listing hygiene', 'Order lifecycle tracking: checkout, packing, dispatch, and returns', 'Handling customer cancellations and automated status updates']],
      ['Module 3 • Payments & GST', 'Checkout Flow', 'Payment Gateways, UPI & Tax Billing', 'Understand secure checkout workflows, UPI/cards, settlements, and GST.', ['Payment gateway flow: UPI, cards, net banking, and COD checks', 'Settlement reconciliation, refunds, and invoice generation', 'Preventing online payment fraud and securing store admin logins', 'Shipping aggregator tracking and courier label workflows']],
      ['Module 4 • Growth & CRM', 'Marketing', 'Digital Marketing & Customer Support CRM', 'Drive store traffic using search optimization, social media, and CRM tools.', ['On-page product SEO titles, keywords, and clean descriptions', 'Social media product showcase posts and promotional campaigns', 'Analytics dashboards: conversion rate, cart recovery, and traffic', 'Customer CRM messaging, review management, and support tickets']],
    ],
    highlights: [
      ['Marketplace Skills', 'Practical training in product cataloging, pricing, and order ops.'],
      ['Payment & Security', 'Clear workflows for UPI, digital checkout, and invoice compliance.'],
      ['Digital Growth', 'Hands-on SEO, product creatives, and analytics fundamentals.'],
      ['Verified DECA Diploma', 'Official SRL credential verifiable via Student Zone.'],
    ],
    req1: 'Eligibility: 10th or 12th pass students and aspiring online business owners.',
    careerText: 'DECA holders work as E-Commerce Executives, Catalog Coordinators, Marketplace Operations Associates, Digital Marketing Assistants, or run their own online stores.',
  },
  dita: {
    badge: 'Applied IT Diploma',
    headerTitle: 'DITA — Diploma in IT Applications',
    headerSubtitle: 'Six-month applied IT program covering Office Suites, Cloud Productivity, Databases & IT Security.',
    breadcrumb: 'DITA',
    overviewHeading: 'Practical Software Fluency for Modern Digital Offices',
    p1: 'The Diploma in IT Applications (DITA) at SRL Computer Institute focuses on applied, everyday workplace software competence for students and office staff seeking fast, reliable operational skills across Microsoft Office, cloud tools, databases, and cyber security.',
    p2: 'Every session combines concise demos with dedicated 1:1 desktop labs at Karamaha-Dhani, ensuring learners master real documentation, data analysis, cloud collaboration, and utility software smoothly.',
    modules: [
      ['Module 1 • Office Tools', 'Productivity', 'MS Office Suite & Professional Documentation', 'Create clean institutional letters, reports, spreadsheets, and slide decks.', ['Windows 11 workspace shortcuts and utility file management', 'MS Word formatting, styles, tables, and Mail Merge automation', 'MS PowerPoint visual layouts and slide presentation delivery', 'Bilingual typing drills and PDF conversion tools']],
      ['Module 2 • Spreadsheets', 'Data Analysis', 'MS Excel Calculations & Visual Charts', 'Organize office registers, formulas, filters, and graphical summaries.', ['Excel data validation, sorting, filtering, and conditional styling', 'Lookup and aggregation formulas: VLOOKUP, SUMIF, COUNTIF, IF', 'Building clean Pivot Tables and management graphs', 'Multi-sheet linking and accurate print scaling']],
      ['Module 3 • Cloud & Net', 'Collaboration', 'Cloud Productivity & Network Utilities', 'Work efficiently across Google Workspace, shared drives, and email clients.', ['Google Drive permissions, Docs, Sheets, and live survey Forms', 'Professional email etiquette, attachments, and calendar invites', 'Browser productivity, portal submissions, and cloud backups', 'Printer/scanner sharing over small office networks']],
      ['Module 4 • Databases & Safety', 'IT Security', 'Database Handling & Cyber Security Basics', 'Manage structured Access databases alongside essential digital safety.', ['MS Access tables, forms, simple queries, and printable reports', 'Software installation hygiene, updates, and system maintenance', 'Cyber safety: phishing awareness, strong passwords, and 2FA', 'Applied IT office portfolio evaluation']],
    ],
    highlights: [
      ['Applied Workplace Focus', 'Trains directly on software used daily in schools and offices.'],
      ['Cloud & Database Lab', 'Includes Google Workspace, MS Access, and advanced Excel.'],
      ['1:1 Workstations', 'Dedicated desktop computer allotted to every learner daily.'],
      ['Verified DITA Diploma', 'Official diploma verifiable online 24x7 via Student Zone.'],
    ],
    req1: 'Eligibility: 10th or 12th pass students seeking broad IT fluency.',
    careerText: 'DITA graduates qualify cleanly for IT Operator, Office Executive, MIS Support Staff, Computer Lab Assistant, and Back-Office Coordinator roles.',
  },
  mdca: {
    badge: 'Master Accounting Diploma',
    headerTitle: 'MDCA — Master Diploma in Computer Accounting',
    headerSubtitle: 'Twelve-month advanced accounting diploma covering TallyPrime GST Pro, TDS, Payroll, Auditing & MIS.',
    breadcrumb: 'MDCA',
    overviewHeading: 'Senior-Level Computerized Accounting, Tax & Financial MIS',
    p1: 'The Master Diploma in Computer Accounting (MDCA) at SRL Computer Institute is a comprehensive one-year specialist track engineered for commerce learners and finance aspirants aiming for senior accounts executive and tax coordinator positions.',
    p2: 'Students train daily in our Karamaha-Dhani accounting wing on TallyPrime multi-company environments, advanced GST return reconciliation, TDS deductions, employee payroll processing, inventory auditing, and dynamic Excel financial MIS dashboards.',
    modules: [
      ['Module 1 • Accounting Pro', 'Ledgers & Audit', 'Advanced Bookkeeping & Multi-Company Controls', 'Manage multi-branch ledgers, cost centers, and security controls.', ['Accounting architecture, multi-currency, and cost center allocations', 'Bill-by-bill tracking, interest calculations, and credit limits', 'Automated Bank Reconciliation Statements (BRS) and daybook audits', 'Security vaults, user roles, and Tally audit trail inspection']],
      ['Module 2 • GST & Inventory', 'Statutory GST', 'Inventory Godowns, Batches & GST Compliance', 'Handle complex multi-tax GST invoices, e-invoicing, and return summaries.', ['Godown transfers, batch/expiry tracking, and BOM manufacturing', 'Intra/inter-state GST billing, RCM entries, and debit/credit notes', 'Reconciling GSTR-1, GSTR-2B, and GSTR-3B tax summaries', 'E-Way Bill generation rules and HSN tax classifications']],
      ['Module 3 • TDS & Payroll', 'Tax & HR', 'TDS Deductions, Payroll & Statutory Registers', 'Compute employee salaries, PF/ESI deductions, and TDS challans.', ['Employee groups, attendance/overtime types, and pay heads', 'Generating payslips, salary registers, and PF/ESI summaries', 'TDS sections, party deductions, and quarterly challan reports', 'Managing vendor statutory compliance cleanly']],
      ['Module 4 • MIS & Finalization', 'Excel MIS', 'Financial Statements & Excel MIS Dashboards', 'Finalize Trading, P&L, Balance Sheets, and automate Excel MIS packs.', ['Year-end adjustments, closing stock, and Balance Sheet finalization', 'Ratio analysis, cash flow statements, and fund flow summaries', 'Advanced Excel financial dashboards using Pivot, VLOOKUP, and charts', 'Comprehensive corporate accounting project and viva']],
    ],
    highlights: [
      ['1-Year Mastery', 'Deep coverage of Accounting, GST, TDS, Payroll, and Auditing.'],
      ['Real Case Studies', 'Enter full annual business cycles inside TallyPrime and Excel.'],
      ['Senior Job Focus', 'Prepares candidates for CA firm and corporate accounts roles.'],
      ['Verified MDCA Diploma', 'Official diploma and marksheet verifiable online anytime.'],
    ],
    req1: 'Eligibility: 12th pass (Commerce preferred) or Graduates in any stream.',
    careerText: 'MDCA graduates step confidently into senior roles as Accounts Executives, GST Compliance Operators, Payroll Officers, Audit Assistants, and MIS Finance Coordinators.',
  },
  adit: {
    badge: 'Advance IT Diploma',
    headerTitle: 'ADIT — Advance Diploma in Information Technology',
    headerSubtitle: 'One-year advance IT program covering Network Administration, Cloud Security, Systems Analysis & IT PM.',
    breadcrumb: 'ADIT',
    overviewHeading: 'Advance Systems, Networking, Cloud & IT Project Readiness',
    p1: 'The Advance Diploma in Information Technology (ADIT) at SRL Computer Institute equips learners with strong mid-to-advanced IT infrastructure, cloud computing, cybersecurity, systems analysis, and technical project management capabilities over twelve months.',
    p2: 'In our Karamaha-Dhani computer and network labs, students explore enterprise operating systems, TCP/IP network configuration, cloud security models, database systems analysis, and structured IT lifecycle management.',
    modules: [
      ['Module 1 • Networks', 'Network Admin', 'Enterprise Operating Systems & Network Admin', 'Administer Windows/Linux workstations, IP addressing, and LAN sharing.', ['Windows & Linux Ubuntu administration, user permissions, and shells', 'TCP/IPv4 subnetting, DHCP/DNS concepts, and gateway configuration', 'LAN switch cabling, printer sharing, and network diagnostics', 'Remote administration tools and workstation maintenance']],
      ['Module 2 • Cloud & Security', 'Cloud Security', 'Cloud Computing & Cybersecurity Essentials', 'Understand cloud service models alongside organizational threat defense.', ['IaaS, PaaS, and SaaS cloud concepts and virtualized environments', 'Securing endpoints: firewalls, malware defense, and patch cycles', 'Data encryption basics, SSL/HTTPS trust, and secure backups', 'Incident response basics and organizational security policies']],
      ['Module 3 • Systems Design', 'Systems Analysis', 'Systems Analysis, UML & Database Architecture', 'Model organizational software requirements, ER diagrams, and SQL workflows.', ['Systems Development Life Cycle (SDLC) planning and feasibility', 'Requirement gathering, Data Flow Diagrams (DFD), and UML basics', 'Relational database normalization and multi-table SQL queries', 'Evaluating software testing scenarios and quality assurance']],
      ['Module 4 • IT Management', 'Project Mgmt', 'IT Project Management & Capstone Lab', 'Lead structured IT rollouts, documentation, and technical evaluations.', ['Project scoping, milestone timelines, and risk assessment matrices', 'IT service ticketing workflows, SLA tracking, and documentation', 'Integrating cloud, network, and systems case documentation', 'Final capstone project presentation and faculty technical viva']],
    ],
    highlights: [
      ['Cloud & Security', 'Covers modern cloud foundations and cybersecurity hygiene.'],
      ['Network Labs', 'Hands-on IP configuration, Linux tools, and systems maintenance.'],
      ['Systems & PM', 'Prepares learners for systems analysis and IT administration.'],
      ['Verified ADIT Diploma', 'Official advance diploma verifiable online via Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass or Graduates aiming for IT infrastructure and systems roles.',
    careerText: 'ADIT holders qualify for IT Systems Administrator Trainee, Network Support Executive, Cloud Support Associate, Technical Coordinator, and Junior Systems Analyst posts.',
  },
  adhn: {
    badge: 'Infrastructure Diploma',
    headerTitle: 'ADHN — Advance Diploma in Hardware Networking',
    headerSubtitle: 'Twelve-month hardware & network engineering track covering Diagnostics, Servers, Virtualization & Security.',
    breadcrumb: 'ADHN',
    overviewHeading: 'Complete Hardware Engineering, Server & Network Administration',
    p1: 'The Advance Diploma in Hardware Networking (ADHN) at SRL Computer Institute is a specialized twelve-month technical diploma covering both desktop/laptop hardware diagnostics and enterprise LAN/WAN server networking.',
    p2: 'Working hands-on inside our hardware and server workshop at Karamaha-Dhani, students assemble systems, test components with multimeters, crimp structured Ethernet cabling, configure routers/switches, set up virtual machines, and secure networks.',
    modules: [
      ['Module 1 • Hardware Pro', 'Diagnostics', 'Advanced Hardware Diagnostics & PC Architecture', 'Diagnose component-level motherboard, power, RAM, and storage faults.', ['Motherboard architecture, chipsets, VRM power, and POST diagnostics', 'Multimeter testing for SMPS rails, CMOS batteries, and laptop adapters', 'Desktop & modular laptop disassembly, thermal paste, and upgrades', 'Preventive hardware maintenance and ESD workbench safety']],
      ['Module 2 • LAN & Switching', 'Networking', 'Network Infrastructure, Routing & Cabling', 'Design structured office LANs with crimping, switches, and IP routing.', ['OSI & TCP/IP models, MAC addressing, and IPv4 subnet calculations', 'CAT6 T568A/B cable crimping, patch panels, and LAN testers', 'Configuring managed switches, VLAN concepts, and Wi-Fi routers', 'Troubleshooting packet loss, DNS errors, and shared printers']],
      ['Module 3 • Servers & VMs', 'Virtualization', 'Server Administration & OS Virtualization', 'Deploy multi-OS servers, Active Directory concepts, and virtual machines.', ['Installing Windows Server & Ubuntu Linux server roles cleanly', 'VirtualBox / Hyper-V virtual machine setup and resource allocation', 'Managing shared network storage, user quotas, and access groups', 'Automated backup scheduling and bare-metal OS recovery']],
      ['Module 4 • Network Defense', 'Security', 'Network Security, Firewalls & Lab Maintenance', 'Protect office networks using firewall rules, VPN basics, and monitoring.', ['Router firewall configuration, port security, and MAC filtering', 'Wireless security protocols (WPA2/WPA3) and guest network isolation', 'Monitoring network bandwidth, logs, and endpoint protection', 'Final live hardware assembly and network setup practical exam']],
    ],
    highlights: [
      ['Full Hardware Workbench', 'Direct hands-on practice with PCs, routers, switches, and testers.'],
      ['Virtualization & Servers', 'Build real virtual machines and configured network shares.'],
      ['Network Security', 'Learn router hardening, firewall rules, and safe LAN design.'],
      ['Verified ADHN Diploma', 'Official diploma verifiable online 24x7 via Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass students or technical learners keen on IT infrastructure.',
    careerText: 'ADHN diploma holders work as Hardware & Network Engineers, IT Infrastructure Technicians, Server Support Associates, Campus Lab Administrators, or launch IT service businesses.',
  },
  dam: {
    badge: 'Software Operations Diploma',
    headerTitle: 'DAM — Diploma in Application Management',
    headerSubtitle: 'Twelve-month technical diploma covering Application Architecture, SDLC, SQL/NoSQL, Cloud & CI/CD.',
    breadcrumb: 'DAM',
    overviewHeading: 'Manage Modern Software Lifecycles, Databases & Cloud Deployments',
    p1: 'The Diploma in Application Management (DAM) at SRL Computer Institute trains learners in how modern software applications are architected, connected to databases, tested through automated pipelines, monitored for performance, and maintained in cloud environments.',
    p2: 'Designed for graduates and tech-focused students at Karamaha-Dhani, DAM bridges coding concepts, database administration, release workflows, and access security cleanly through structured lab exercises.',
    modules: [
      ['Module 1 • Architecture', 'SDLC & Design', 'Application Architecture & Software Lifecycle', 'Understand multi-tier application structures, APIs, and SDLC releases.', ['Client-server, 3-tier, and microservice architecture foundations', 'Agile/Scrum workflows, requirement tracking, and release planning', 'REST API request-response formats and JSON payload validation', 'Software documentation standards and change control logs']],
      ['Module 2 • Databases', 'SQL & NoSQL', 'Database Management (SQL & NoSQL)', 'Administer relational tables, indexes, and document-based NoSQL stores.', ['Relational database design, keys, joins, and SQL query optimization', 'Working with NoSQL document collections for modern web apps', 'Database backup routines, imports/exports, and integrity checks', 'Handling connection strings and environment secrets safely']],
      ['Module 3 • Pipelines & APM', 'CI/CD & Testing', 'CI/CD Pipelines & Performance Monitoring', 'Explore automated build/test pipelines, Git workflows, and app logs.', ['Git branching, pull requests, and collaborative code workflows', 'Overview of CI/CD pipeline stages: build, lint, test, and deploy', 'Application Performance Monitoring (APM), uptime, and log tracing', 'Identifying runtime bottlenecks and reproducing bug reports']],
      ['Module 4 • Cloud & Security', 'Cloud Ops', 'Cloud Deployment, Access Security & Legacy Care', 'Deploy web workloads cleanly while enforcing role-based security.', ['Cloud hosting concepts, containers overview, and static deployments', 'Role-Based Access Control (RBAC), tokens, and HTTPS certificates', 'Modernizing legacy desktop workflows into browser-based tools', 'Integrated application operations capstone and viva']],
    ],
    highlights: [
      ['Modern App Ops', 'Covers SDLC, Git, CI/CD concepts, APIs, and cloud hosting.'],
      ['SQL & NoSQL', 'Hands-on database schema design, queries, and backup routines.'],
      ['Security First', 'Teaches RBAC permissions, logs, and safe release management.'],
      ['Verified DAM Diploma', 'Official diploma verifiable online via SRL Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass or Graduates with keen interest in IT and software operations.',
    careerText: 'DAM holders qualify for Application Support Analyst, Junior Release/DevOps Trainee, Database Operations Assistant, QA Software Support, and Technical Coordinator positions.',
  },
  'mca-trainer': {
    badge: 'Faculty & Trainer Diploma',
    headerTitle: 'Master Trainer Computer Application Course',
    headerSubtitle: 'Twelve-month advanced trainer diploma combining Office, Excel/SQL, Web, Hardware & Teaching Practice.',
    breadcrumb: 'MCA Trainer',
    overviewHeading: 'Become a Skilled Computer Instructor & Corporate IT Trainer',
    p1: 'The Master Trainer Computer Application (MCA Trainer) course at SRL Computer Institute is a specialized twelve-month mastery program designed for aspiring computer faculty, lab mentors, and academic coordinators who want both deep multi-domain technical command and confident classroom delivery.',
    p2: 'Trainees master advanced office productivity, SQL/Excel reporting, graphic design, HTML/CSS web creation, and hardware troubleshooting—alongside structured lesson planning, live projector demonstration skills, and supervised student lab mentoring.',
    modules: [
      ['Module 1 • Office & Analytics', 'MS Office & SQL', 'Advanced Office Mastery & Data Reporting', 'Command every complex feature across Word, Excel, PowerPoint, and SQL.', ['Advanced Word documentation, Excel Pivot/lookup dashboards, and PPT', 'Relational database design and analytical SQL reporting queries', 'Accounting basics in TallyPrime GST for commerce batch guidance', 'Creating clean printed study handouts and lab worksheets']],
      ['Module 2 • Design & Web', 'DTP & Web', 'Graphic Design, DTP & Web Technologies', 'Teach commercial desktop publishing alongside clean HTML/CSS web design.', ['Adobe Photoshop retouching and CorelDRAW print layouts', 'HTML5 structure, CSS3 styling, and responsive web demos', 'Hosting static student portfolios and guiding project coding', 'Reviewing student design portfolios with constructive feedback']],
      ['Module 3 • Hardware & Labs', 'Lab Maintenance', 'Computer Hardware & Lab Troubleshooting', 'Keep training labs running smoothly with OS setup and PC diagnostics.', ['PC assembling, BIOS settings, and OS/software deployment', 'Installing lab printers, LAN sharing, and antivirus policies', 'Troubleshooting common student workstation freezes rapidly', 'Managing CBT mock exam terminals and test schedules']],
      ['Module 4 • Pedagogy', 'Teaching Craft', 'Classroom Facilitation & Doubt Mentoring', 'Deliver clear bilingual lectures, lab demos, and fair student assessments.', ['Structuring 60-minute theory + practical computer lab lessons', 'Explaining technical logic clearly in both Hindi and English', 'Handling beginner doubts patiently and pacing multi-level batches', 'Mock teaching demonstration evaluated by senior faculty']],
    ],
    highlights: [
      ['All-Round Mastery', 'Covers Office, Excel/SQL, Design, Web, Tally, and Hardware.'],
      ['Live Teaching Practice', 'Practice conducting real supervised lab demos with mentors.'],
      ['Career as Faculty', 'Builds exact skills sought by institutes, schools, and centers.'],
      ['Verified Credential', 'Official Master Trainer diploma verifiable via Student Zone.'],
    ],
    req1: 'Eligibility: Graduates or Diploma holders aspiring to teach computer skills.',
    careerText: 'Master Trainer graduates step into rewarding careers as Computer Instructors, Senior Lab Trainers, School Computer Teachers, Academic Coordinators, and Center Heads.',
  },
  addp: {
    badge: 'Advance DTP Diploma',
    headerTitle: 'Advance Diploma in Desktop Publishing (ADDP)',
    headerSubtitle: 'Twelve-month creative design diploma covering InDesign, Photoshop, Illustrator, Print & Digital Media.',
    breadcrumb: 'ADDP',
    overviewHeading: 'Studio-Grade Print Publishing, Branding & Digital Design',
    p1: 'The Advance Diploma in Desktop Publishing (ADDP) at SRL Computer Institute is a deep twelve-month commercial design program for learners aiming to excel in professional branding studios, book publishing houses, packaging design, and social media creative production.',
    p2: 'Going far beyond basic photo edits, learners practice typographic grid systems, multi-page editorial layouts in Adobe InDesign, vector illustrations in Illustrator & CorelDRAW, advanced Photoshop compositing, and commercial digital marketing assets.',
    modules: [
      ['Module 1 • Editorial Systems', 'InDesign', 'Adobe InDesign & Editorial Page Design', 'Architect books, magazines, prospectuses, and multi-page catalogs.', ['InDesign Master spreads, paragraph/character styles, and TOC', 'Multi-column article flow, pull quotes, and balanced whitespace', 'Preparing school magazines, calendars, and product catalogs', 'Pre-flight inspection and press-ready PDF/X exporting']],
      ['Module 2 • Photo Mastery', 'Photoshop Pro', 'Advanced Adobe Photoshop Compositing', 'Produce commercial advertising posters, product mockups, and retouching.', ['Complex hair/edge masking, blend modes, and smart objects', 'Color grading, lighting adjustments, and product packaging mockups', 'Social media carousel ads, festival banners, and thumbnails', 'Print resolution upscaling and shadow/reflection realism']],
      ['Module 3 • Vector Branding', 'Illustrator & Corel', 'Brand Identity in Illustrator & CorelDRAW', 'Design scalable brand logos, stationery kits, and commercial packaging.', ['Pen tool precision, geometric logo grids, and custom badges', 'Brand guidelines: color swatches, visiting cards, and letterheads', 'Packaging dielines, sticker sheets, and flex billboard layouts', 'Preparing clean multi-format vector handoff packages']],
      ['Module 4 • Pre-Press & Digital', 'Portfolio', 'Pre-Press Production & Portfolio Showcase', 'Bridge traditional offset printing standards with digital marketing kits.', ['CMYK ink profiles, trapping, bleed, and crop marks', 'Digital marketing banner sizing across Instagram, YouTube, and Web', 'Client brief interpretation and revision workflow etiquette', 'Final printed and digital portfolio presentation']],
    ],
    highlights: [
      ['Full Creative Suite', 'Master InDesign, Photoshop, Illustrator, and CorelDRAW.'],
      ['Commercial Projects', 'Build complete brand kits, magazines, packaging, and digital ads.'],
      ['Studio Lab Practice', 'Daily hands-on design time on calibrated desktop monitors.'],
      ['Verified ADDP Diploma', 'Official advance design diploma verifiable via Student Zone.'],
    ],
    req1: 'Eligibility: 10th or 12th pass students with strong visual creativity.',
    careerText: 'ADDP diploma holders excel as Senior DTP Designers, Brand Identity Designers, Book & Magazine Layout Artists, Packaging Designers, and Digital Marketing Visual Creators.',
  },
  adom: {
    badge: 'Executive Office Diploma',
    headerTitle: 'Advance Diploma in Office Management (ADOM)',
    headerSubtitle: 'Twelve-month executive office administration diploma covering Business Ops, HR Records & MIS.',
    breadcrumb: 'ADOM',
    overviewHeading: 'Strategic Office Operations, Personnel Records & Executive Admin',
    p1: 'The Advance Diploma in Office Management (ADOM) at SRL Computer Institute is a comprehensive twelve-month administrative management program preparing graduates and 12th pass learners for high-responsibility roles in corporate offices, educational institutions, hospitals, and commercial enterprises.',
    p2: 'In our Karamaha-Dhani computer labs, trainees combine complete Microsoft Office automation and MIS Excel dashboarding with personnel file governance, meeting coordination, inventory tracking, and modern business correspondence.',
    modules: [
      ['Module 1 • Business Admin', 'Operations', 'Strategic Business & Office Operations', 'Organize office workflows, scheduling systems, and administrative protocols.', ['Modern office structure, record lifecycles, and inter-desk workflows', 'Drafting official circulars, MoUs, agendas, and meeting minutes', 'Managing vendor files, quotations, purchase records, and registers', 'Front-desk visitor etiquette and executive calendar planning']],
      ['Module 2 • Word & Mail Pro', 'Documentation', 'Executive Correspondence & Automation', 'Produce error-free institutional packets, Mail Merge letters, and Outlook flows.', ['MS Word master templates, Table of Contents, and structured forms', 'Mail Merge bulk certificates, appointment letters, and notices', 'MS Outlook inbox rules, professional emails, and reminders', 'Digital document archiving, scanning, and cloud permissions']],
      ['Module 3 • HR & Personnel', 'Personnel Ops', 'Personnel Management, Attendance & Payroll', 'Maintain clean employee onboarding registers, leave logs, and salary sheets.', ['Employee biodata registers, ID tracking, and onboarding checklists', 'Leave, shift, and monthly attendance calculation sheets in Excel', 'Basic payroll register preparation and deduction summaries', 'Confidentiality ethics for HR and institutional student records']],
      ['Module 4 • MIS Dashboards', 'Reporting', 'MIS Analytics & Presentation Reporting', 'Convert operational logs into management KPI dashboards and decks.', ['Advanced Excel formulas: VLOOKUP, SUMIFS, COUNTIFS, and IFERROR', 'Interactive Pivot Tables, Slicers, and management summary charts', 'Designing executive review slides in MS PowerPoint cleanly', 'Final office administration case study and practical evaluation']],
    ],
    highlights: [
      ['Admin + Tech Blend', 'Pairs business office administration with advanced MS Office MIS.'],
      ['HR & Records Practice', 'Hands-on training with attendance, payroll, and register automation.'],
      ['1:1 Executive Lab', 'Daily practical assignments on dedicated desktop computers.'],
      ['Verified ADOM Diploma', 'Official advance diploma verifiable online via Student Zone.'],
    ],
    req1: 'Eligibility: 12th pass or Graduates aiming for executive administrative roles.',
    careerText: 'ADOM graduates succeed as Office Managers, Executive Assistants, HR & Admin Coordinators, School/Hospital Administration Officers, and MIS Reporting Executives.',
  },
  doam: {
    badge: 'Office Admin Diploma',
    headerTitle: 'DOAM — Diploma in Office Application and Management',
    headerSubtitle: 'Six-month diploma building practical office software, email, records & front-office management skills.',
    breadcrumb: 'DOAM',
    overviewHeading: 'Practical Digital Office Skills for Modern Careers',
    p1: 'The Diploma in Office Application and Management (DOAM) at SRL Computer Institute is a focused six-month program designed for learners who want quick, practical readiness across computer applications, office documentation, spreadsheet registers, and administrative filing.',
    p2: 'Every batch at Karamaha-Dhani practices daily on 1:1 desktop workstations—mastering MS Word, MS Excel, PowerPoint, email communication, cloud drives, and structured front-office record management.',
    modules: [
      ['Module 1 • Digital Office', 'Office Suites', 'Digital Skills & Office Software Essentials', 'Operate Windows workstations, cloud folders, and core office tools cleanly.', ['Desktop file organization, backups, and cloud folder sharing', 'MS Word letters, official notices, forms, and print formatting', 'Digital PDF tools: merging, compressing, and clean scanning', 'Everyday keyboard speed and formatting shortcuts']],
      ['Module 2 • Registers', 'Excel Data', 'Spreadsheet Data Entry & Office Registers', 'Maintain student, customer, fee, and inventory logs cleanly in MS Excel.', ['Structured tables, data validation, sorting, and filtering', 'Essential formulas: SUM, AVERAGE, COUNTIF, IF, and lookups', 'Building clear visual bar and pie summary charts', 'Clean multi-page register printing setups']],
      ['Module 3 • Communication', 'Email & Decks', 'Email Communication & Slide Presentations', 'Draft polite business emails, schedule meetings, and build clear decks.', ['Composing formal client/staff emails with clean attachments', 'Using Google Workspace Docs, Sheets, and online survey Forms', 'Designing structured MS PowerPoint overview presentations', 'Front-desk phone/email coordination etiquette']],
      ['Module 4 • Record Admin', 'Filing Ops', 'Filing, Records & Information Management', 'Organize digital and physical office records cleanly for rapid retrieval.', ['Indexing student, vendor, and office correspondence records', 'Daily attendance/visitor log tracking and checklist routines', 'Office cyber safety and credential protection', 'Practical office workflow test and final evaluation']],
    ],
    highlights: [
      ['6 Months Career Track', 'Fast-track preparation for corporate, school, and office roles.'],
      ['Hands-On Software', 'Covers Word, Excel, PowerPoint, Email, and Cloud tools daily.'],
      ['Front-Office Ready', 'Teaches practical filing, forms, and communication workflows.'],
      ['Verified DOAM Diploma', 'Official diploma verifiable online 24x7 via Student Zone.'],
    ],
    req1: 'Eligibility: 10th or 12th pass students seeking office administration employment.',
    careerText: 'DOAM graduates work cleanly as Office Executives, Front-Desk Coordinators, School/Institute Clerks, Data Entry Operators, and Administrative Assistants.',
  },
  'english-speaking': {
    badge: 'Communication Skill',
    headerTitle: 'English Speaking Course',
    headerSubtitle: 'Three-month interactive spoken English course covering Pronunciation, Grammar, Conversations & Interviews.',
    breadcrumb: 'English Speaking',
    overviewHeading: 'Speak English Confidently in Classrooms, Offices & Interviews',
    p1: 'The English Speaking Course at SRL Computer Institute is a practical three-month communication track crafted specifically for Hindi-medium and regional students who understand basic English words yet hesitate when speaking aloud in classrooms, workplaces, or job interviews.',
    p2: 'In encouraging, interactive group sessions at Karamaha-Dhani, Maharajaganj, learners practice pronunciation drills, practical everyday grammar, real-life conversation roleplays, stage confidence, and interview Q&A without fear of mistakes.',
    modules: [
      ['Module 1 • Sounds & Clarity', 'Pronunciation', 'Phonetics, Pronunciation & Core Vocabulary', 'Replace common hesitation with crisp pronunciation and everyday word banks.', ['Correct vowel/consonant pronunciation and common word stress', '300+ high-frequency daily office, campus, and travel expressions', 'Reading aloud practice to build vocal rhythm and clarity', 'Overcoming stage shyness in supportive small-group circles']],
      ['Module 2 • Practical Grammar', 'Sentence Flow', 'Functional Grammar Without Complex Jargon', 'Form natural present, past, and future sentences cleanly in real speech.', ['Tenses simplified for spoken conversation and daily storytelling', 'Using prepositions, modals (can, should, would), and polite requests', 'Framing accurate questions and active answers smoothly', 'Common Indian-English grammar mistakes and quick fixes']],
      ['Module 3 • Real Conversations', 'Daily Fluency', 'Everyday Conversations & Workplace Roleplays', 'Practice real dialogues for offices, phone calls, customer desks, and friends.', ['Self-introductions, greeting visitors, and polite phone etiquette', 'Workplace dialogues: requesting leave, team updates, and meetings', 'Expressing opinions clearly during group topic discussions', 'Active listening drills to understand fast spoken English']],
      ['Module 4 • Career Readiness', 'Interviews', 'Public Speaking, GD & Job Interview Prep', 'Prepare crisp self-introductions, strengths, and confident interview answers.', ['Structuring impactful "Tell me about yourself" interview pitches', 'Group Discussion (GD) participation and body language posture', 'Answering common HR and office job interview questions naturally', 'Final spoken presentation and confidence assessment']],
    ],
    highlights: [
      ['Zero Hesitation Zone', 'Supportive bilingual mentors encourage every learner to speak daily.'],
      ['Real Roleplays', 'Practice office calls, customer support, and live interviews in class.'],
      ['Practical Grammar', 'Focuses on usable spoken sentences rather than dry rote rules.'],
      ['Verified Certificate', 'Official SRL communication certificate verifiable via Student Zone.'],
    ],
    req1: 'Eligibility: Open to school learners, college students, and all job seekers.',
    careerText: 'Completing the English Speaking Course boosts performance cleanly in job interviews, corporate front-desk roles, client support, teaching demos, and higher technical studies.',
  },
  'physics-coaching': {
    badge: 'Class 9 – 12 Coaching',
    headerTitle: 'Physics Coaching (Class 9 – 12)',
    headerSubtitle: 'Concept-driven Physics tuition covering Mechanics, Optics, Electricity, Numericals & NCERT Board Prep.',
    breadcrumb: 'Physics Coaching',
    overviewHeading: 'Build Deep Conceptual Clarity & Numerical Mastery in Physics',
    p1: 'Physics Coaching (Class 9 – 12) at SRL Computer Institute empowers high school and intermediate students across Maharajaganj to move beyond memorizing derivations and truly understand how physical laws govern motion, energy, optics, and electricity.',
    p2: 'Guided in focused classroom batches at Karamaha-Dhani, faculty break down every NCERT chapter cleanly into visual concepts, formula derivations, step-by-step numerical problem solving, and regular board-pattern tests.',
    modules: [
      ['Module 1 • Mechanics', 'Motion & Force', 'Kinematics, Laws of Motion & Gravitation', 'Master vectors, Newton laws, work-energy theorems, and rotational basics.', ['Units, dimensions, motion graphs, and projectile equations', 'Newton laws of motion, friction, and circular dynamics', 'Work, power, conservation of energy, and momentum', 'Gravitation, planetary orbits, and property numericals']],
      ['Module 2 • Heat & Waves', 'Thermodynamics', 'Thermal Physics, Oscillations & Waves', 'Understand heat transfer, gas laws, SHM, and sound wave phenomena.', ['Kinetic theory of gases and laws of thermodynamics', 'Simple Harmonic Motion (SHM) equations and pendulum concepts', 'Wave velocity, superposition, beats, and Doppler basics', 'Structured numerical problem drills from past board papers']],
      ['Module 3 • Electricity & Optics', 'Class 10 & 12 Core', 'Ray/Wave Optics, Electrostatics & Circuits', 'Solve circuit networks, mirror/lens formulas, and electromagnetic problems.', ['Coulomb law, electric fields, potential, and capacitors', 'Ohm law, Kirchhoff circuit loops, and Wheatstone bridges', 'Reflection, refraction, lens/mirror numericals, and prisms', 'Wave optics: interference, diffraction, and polarization']],
      ['Module 4 • Modern & Board Prep', 'Exam Practice', 'Magnetism, Modern Physics & Timed Board Tests', 'Master semiconductors, atoms, nuclei, and full-syllabus board mock tests.', ['Moving charges, electromagnetic induction, and AC circuits', 'Dual nature of radiation, Bohr atomic model, and semiconductors', 'Chapter-wise derivation sheets and SI unit accuracy checks', 'Weekly timed NCERT board-style tests with answer review']],
    ],
    highlights: [
      ['NCERT & UP/CBSE', 'Structured chapter coverage aligned cleanly with Class 9–12 boards.'],
      ['Numerical Focus', 'Step-by-step problem solving removes fear of Physics equations.'],
      ['Regular Tests', 'Weekly unit tests track derivation and calculation accuracy early.'],
      ['Personal Doubt Help', 'Small batch sizes allow individual attention on tough chapters.'],
    ],
    req1: 'Eligibility: Students enrolled in Class 9, 10, 11, or 12 (Science stream).',
    careerText: 'Strong Class 9–12 Physics mastery builds top board exam percentages and solid foundations for Polytechnic, BSc, Engineering, NDA, and technical entrance exams.',
  },
  'chemistry-coaching': {
    badge: 'Class 9 – 12 Coaching',
    headerTitle: 'Chemistry Coaching (Class 9 – 12)',
    headerSubtitle: 'Clear Physical, Organic & Inorganic Chemistry coaching with Equation Drills & NCERT Board Tests.',
    breadcrumb: 'Chemistry Coaching',
    overviewHeading: 'Understand Chemical Reactions, Equations & Mechanisms With Ease',
    p1: 'Chemistry Coaching (Class 9 – 12) at SRL Computer Institute helps school and intermediate students overcome confusion around balancing equations, organic mechanisms, and Physical Chemistry calculations through structured visual teaching.',
    p2: 'At our Karamaha-Dhani classrooms, instructors cover NCERT theory thoroughly alongside formula sheets, periodic trend memory charts, reaction mechanism breakdowns, and weekly board-exam practice papers.',
    modules: [
      ['Module 1 • Physical Core', 'Numericals', 'Atomic Structure, Mole Concept & Solutions', 'Master stoichiometry, molarity, electrochemistry, and rate calculations.', ['Mole concept, empirical formulas, and concentration units', 'Quantum numbers, electronic configuration, and atomic models', 'Thermodynamics, enthalpy, chemical equilibrium, and pH', 'Electrochemistry, Nernst equation, and chemical kinetics']],
      ['Module 2 • Chemical Bonding', 'Structure', 'Periodic Trends & Chemical Bonding', 'Visualize molecular shapes, hybridization, and intermolecular forces cleanly.', ['Periodic classification trends: radius, ionization, and electronegativity', 'Ionic, covalent, VSEPR geometries, and orbital hybridization', 'Hydrogen bonding and crystal solid classifications', 'Acid-base theories and redox equation balancing']],
      ['Module 3 • Inorganic', 'Elements & Blocks', 's, p, d/f-Block & Coordination Compounds', 'Learn key group properties, reactions, and IUPAC coordination naming.', ['Metallurgy fundamentals and s/p-block trend comparisons', 'Important industrial compounds and laboratory reactions', 'd & f-block transition characteristics and color/magnetic logic', 'Coordination compound nomenclature and isomerism']],
      ['Module 4 • Organic & Boards', 'Reactions', 'Organic Mechanisms, Biomolecules & Board Tests', 'Trace reaction pathways clearly instead of cramming random equations.', ['IUPAC naming, isomerism, and inductive/resonance effects', 'Haloalkanes, alcohols, aldehydes, ketones, acids, and amines', 'Key named reactions, conversions, and biomolecules', 'Timed full-syllabus NCERT & board sample paper evaluations']],
    ],
    highlights: [
      ['Reaction Clarity', 'Explains WHY reactions happen so Organic Chemistry feels logical.'],
      ['Physical Numericals', 'Guided step-by-step practice on Mole, Solution, and Kinetics sums.'],
      ['Formula Charts', 'Handy NCERT reaction and periodic summary sheets provided.'],
      ['Weekly Assessments', 'Chapter quizzes identify weak topics well before board finals.'],
    ],
    req1: 'Eligibility: Students enrolled in Class 9, 10, 11, or 12 (Science stream).',
    careerText: 'Mastery over Class 9–12 Chemistry elevates overall board exam scores and prepares learners strongly for BSc, Pharmacy, Nursing, Medical, and Engineering studies.',
  },
  'maths-coaching': {
    badge: 'Class 9 – 12 Coaching',
    headerTitle: 'Maths Coaching (Class 9 – 12)',
    headerSubtitle: 'Focused Mathematics tuition covering Algebra, Geometry, Trigonometry, Calculus & Board Practice.',
    breadcrumb: 'Maths Coaching',
    overviewHeading: 'Step-by-Step Mathematical Problem Solving & Board Precision',
    p1: 'Maths Coaching (Class 9 – 12) at SRL Computer Institute builds deep logical speed and step-marking precision for school and intermediate students across Maharajaganj. Rather than rushing through solved examples, faculty explain multiple solution paths and verify each student’s notebook drills.',
    p2: 'Every batch at Karamaha-Dhani practices NCERT core exercises alongside extra board-level questions across Algebra, Coordinate Geometry, Trigonometry, Differential & Integral Calculus, Vectors, and Probability—backed by weekly timed tests.',
    modules: [
      ['Module 1 • Algebra', 'Numbers & Matrices', 'Polynomials, Quadratics, Matrices & Sequences', 'Build rock-solid manipulation fluency across algebraic systems.', ['Number systems, polynomials, and linear equation pairs', 'Quadratic equations, AP/GP progressions, and binomial theorem', 'Permutations, combinations, relations, and functions', 'Matrices, determinants, and solving linear systems cleanly']],
      ['Module 2 • Geometry', 'Shapes & Vectors', 'Euclidean Geometry, Conics & 3D Vectors', 'Master proofs, circle theorems, coordinate lines, and vector algebra.', ['Triangle congruence, similarity proofs, and circle properties', 'Mensuration areas, volumes, and surface computations', 'Coordinate geometry: straight lines, circles, parabolas, ellipses', 'Vectors and 3D lines/planes for Class 12 board readiness']],
      ['Module 3 • Calculus & Trig', 'Core 11–12', 'Trigonometry, Differentiation & Integration', 'Master identities, limits, derivatives, and integral applications.', ['Trigonometric ratios, identities, heights/distances, and inverses', 'Limits, continuity, chain rule, and maxima/minima applications', 'Indefinite & definite integrals and area under curve problems', 'Differential equations and structured step-marking practice']],
      ['Module 4 • Stats & Tests', 'Exam Drills', 'Probability, Statistics & Timed Board Series', 'Develop calm exam speed across full-length NCERT/board papers.', ['Mean, median, mode, variance, and standard deviation', 'Conditional probability and Bayes theorem problem sets', 'Linear programming graphical optimization (Class 12)', 'Weekly 3-hour simulated board test papers with individual marking']],
    ],
    highlights: [
      ['Step-by-Step Logic', 'Teaches clean step presentation to secure full board marks.'],
      ['Extra Practice Sets', 'Supplements NCERT with high-yield board exam problem banks.'],
      ['Weekly Timed Tests', 'Builds calculation accuracy and calm time management under pressure.'],
      ['Doubt Clinics', 'Dedicated extra problem sessions before school & board finals.'],
    ],
    req1: 'Eligibility: Students studying in Class 9, 10, 11, or 12.',
    careerText: 'Strong Mathematics fluency empowers high board marks and opens doors to Engineering, BCA/MCA, Data Analytics, Banking/SSC quantitative exams, and Defense careers.',
  },
};

const GENERATED_COURSE_DETAILS = Object.fromEntries(
  Object.entries(EXTENDED_DETAILS_CONFIG).map(([id, cfg]) => [
    id,
    createCourseDetail({
      badge: cfg.badge,
      headerTitle: cfg.headerTitle,
      headerSubtitle: cfg.headerSubtitle,
      breadcrumb: cfg.breadcrumb,
      overviewHeading: cfg.overviewHeading,
      overviewParagraphs: [cfg.p1, cfg.p2],
      curriculumTitle: `${cfg.breadcrumb} Complete Syllabus`,
      curriculumSubtitle: 'Four structured practical modules balancing clear theory with daily hands-on guidance.',
      modules: cfg.modules.map(([tag, focus, name, description, topics]) => ({
        tag,
        focus,
        name,
        description,
        topics,
      })),
      labSummary: `Every ${cfg.breadcrumb} learner at SRL Computer Institute, Karamaha-Dhani receives structured study materials, guided practice sessions, and periodic assessments under ISO 9001:2015 aligned standards.`,
      highlights: cfg.highlights.map(([title, detail]) => ({ title, detail })),
      admissionRequirements: [
        cfg.req1,
        'Required documents: Copy of academic qualification proof, Aadhaar Card ID, and two passport photographs.',
        'Multiple morning, forenoon, and afternoon shifts available cleanly around school or college timings.',
        'Full registration verification and certificate lookup support inside SRL Student Zone.',
      ],
      examPattern: [
        'Regular chapter-wise assessments and supervised practical/concept evaluations.',
        'Final practical/written examination graded cleanly on accuracy and understanding.',
        'Constructive faculty feedback on project notebooks, speed, and exam presentation.',
        'Official SRL credential issued with online verification support via Student Zone.',
      ],
      careerText: cfg.careerText,
    }),
  ])
);

Object.assign(COURSE_DETAIL_PAGES, GENERATED_COURSE_DETAILS);
