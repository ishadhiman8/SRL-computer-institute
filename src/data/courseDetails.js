// Rich educational curriculum and overview content for separated course stream pages and ~700-word individual course detail pages.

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
        path: '/courses/adca',
      },
      {
        code: 'PGDCA',
        duration: '12 Months (1 Year)',
        eligibility: 'Graduation (Any Stream)',
        focus: 'Python & Java Programming, DBMS & SQL, Web Development, Software Engineering & IT Tools.',
        path: '/courses/pgdca',
      },
      {
        code: 'NIELIT CCC',
        duration: '3 Months / 80 Hours',
        eligibility: '10th / 10+2 / Open to All',
        focus: 'Computer Basics, MS Office / LibreOffice (Writer, Calc, Impress), Internet, Digital Finance & CBT Mocks.',
        path: '/courses/ccc',
      },
    ],
    admissionPolicy:
      'Admissions for ADCA, PGDCA, and CCC remain open across morning, forenoon, and afternoon shifts at Karamaha-Dhani, Maharajaganj. Submit academic marksheet copies, Aadhaar ID, and two passport photographs to verify registration online and earn verifiable certification upon completion.',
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
};
