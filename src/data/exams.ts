import { EntranceExam } from '../types';

export const DEFAULT_EXAMS: EntranceExam[] = [
  {
    id: 'kcet',
    name: 'Karnataka Common Entrance Test (KCET / UGCET)',
    shortName: 'KCET',
    conductingBody: 'Karnataka Examinations Authority (KEA)',
    targetAudience: 'Karnataka domicile / KEA clause-eligible Class 12 / 2nd PUC students seeking Government & Government-quota seats in Karnataka.',
    overview:
      'KCET (UGCET) is the state-level entrance examination conducted by the Karnataka Examinations Authority (KEA) for admission to Government quota seats in Engineering (B.E./B.Tech), B.Pharm, Pharm-D, Agriculture, Veterinary, and B.Sc. Nursing courses across Karnataka.',
    keyDistinction:
      'KCET is strictly for KEA-regulated seats (primarily Karnataka domicile candidates satisfying KEA Eligibility Clauses A–Y). It is completely separate from COMEDK UGET, which covers private unaided college management/COMEDK quota seats on an All-India basis.',
    eligibilitySummary: [
      'Must be an Indian citizen and satisfy one of KEA’s Eligibility Clauses (commonly Clause A: studied 7 years in Karnataka including Class 10 or 12).',
      'Must have passed 2nd PUC / Class 12 or equivalent examination with English as one of the languages.',
      'For Engineering/B.Tech: Physics and Mathematics as compulsory subjects along with Chemistry / Biotechnology / Biology / Electronics / Computer Science.',
      'Minimum aggregate of 45% marks in qualifying optional subjects for General Merit (40% for Karnataka SC, ST, Category-1, 2A, 2B, 3A, and 3B candidates).',
    ],
    applicationSteps: [
      'Register online on the official KEA portal (cetonline.karnataka.gov.in/kea/) using a valid email ID and mobile number.',
      'Fill in personal, Karnataka study clause, reservation/category, and academic qualification details.',
      'Upload scanned photograph, signature, left thumb impression, and parent signature as per KEA specifications.',
      'Pay the prescribed KEA application fee online and download the final submitted application printout.',
      'Download the KCET Admission Ticket when released by KEA.',
    ],
    examMode: 'Offline (Pen-and-Paper OMR sheet based); Medium: English & Kannada.',
    markingScheme: '+1 mark per correct answer. No negative marking.',
    examPattern: [
      { subject: 'Physics', questions: '60 MCQs', marks: '60', duration: '80 minutes' },
      { subject: 'Chemistry', questions: '60 MCQs', marks: '60', duration: '80 minutes' },
      { subject: 'Mathematics', questions: '60 MCQs', marks: '60', duration: '80 minutes' },
      { subject: 'Biology (for Agri/Bio courses)', questions: '60 MCQs', marks: '60', duration: '80 minutes' },
      { subject: 'Kannada Language Test (Horanadu/Gadinadu)', questions: '50', marks: '50', duration: '60 minutes' },
    ],
    importantDatesNote:
      'Current-year registration, exam, and counselling schedule: Needs Official Verification on KEA portal (historically, KEA opens UGCET applications around January–February and conducts the exam around April, followed by summer counselling).',
    datesVerificationStatus: 'needs_verification',
    counsellingSteps: [
      'Document Verification: Physical or online verification of original documents (KEA Verification Slip & Secret Key issued).',
      'Option Entry: Log in with Secret Key and rank preferences of colleges and courses.',
      'Mock Allotment: KEA publishes mock results allowing students to reorder or modify options.',
      'Real Seat Allotment: Conducted in Round 1, Round 2, and Extended Round.',
      'Choice Exercise & Reporting: Confirm allotted seat (Choice 1/2/3/4), pay KEA fee, download Admission Order, and report to college.',
    ],
    documentsRequired: [
      'KEA KCET Application Printout & Original Admission Ticket',
      'SSLC / 10th Marks Card & 2nd PUC / 12th Marks Card',
      '7-Year Karnataka Study Certificate (countersigned by BEO/DDPI where applicable)',
      'Valid Caste & Income Certificate with RD Number (if claiming reservation or SNQ)',
      'Aadhaar Card / Valid Govt Photo ID & Recent Passport Photographs',
      'Rural / Kannada Medium / HKR (Article 371J) / Special Category certificates (if applicable)',
    ],
    seatAllotmentProcess: [
      'Merit list is prepared by KEA using KCET marks (and 2nd PUC PCM marks weightage as per current KEA rules — verify exact weightage in latest KEA brochure).',
      'Seats are allotted strictly by merit rank, reservation category, KEA clause, and the candidate’s locked option priority.',
      'Note: Medical (MBBS/BDS) admissions in Karnataka also use KEA counselling, but require NEET-UG rank rather than KCET marks.',
    ],
    officialUrl: 'https://cetonline.karnataka.gov.in/kea/',
    verificationStatus: 'verified_reference',
    historicalReferenceNote:
      'Exam structure (60 MCQs per subject, no negative marking) reflects standard KEA UGCET guidelines. Exact current-year dates, fees, and weightage policies must always be confirmed from the latest KEA Information Bulletin.',
  },
  {
    id: 'comedk',
    name: 'COMEDK Undergraduate Entrance Test (COMEDK UGET)',
    shortName: 'COMEDK UGET',
    conductingBody: 'Consortium of Medical, Engineering and Dental Colleges of Karnataka (COMEDK)',
    targetAudience: 'Students across India (no Karnataka domicile required) seeking B.E./B.Tech seats in participating private unaided engineering colleges in Karnataka.',
    overview:
      'COMEDK UGET is a national-level computer-based entrance examination conducted by COMEDK for admission to B.E./B.Tech programmes across member private unaided engineering institutions in Karnataka.',
    keyDistinction:
      'Unlike KCET (which is managed by KEA for Karnataka domicile government-quota seats), COMEDK UGET is open to students from all Indian states with no domicile restriction for general merit seats, and covers private unaided consortium seats.',
    eligibilitySummary: [
      'Open to candidates from all over India; no Karnataka domicile requirement for general seats.',
      'Must have passed 2nd PUC / Class 12 / equivalent examination recognized by State/Central Government with English as a compulsory language.',
      'Physics and Mathematics as compulsory subjects along with Chemistry / Biotechnology / Biology / Computer Science / Electronics.',
      'Minimum 45% aggregate marks in Physics, Chemistry, and Mathematics combined (40% for SC, ST, and OBC candidates belonging to Karnataka State only) and pass in each subject individually.',
    ],
    applicationSteps: [
      'Register online at the official COMEDK website (www.comedk.org) during the application window.',
      'Fill in personal, academic, and exam city preference details accurately.',
      'Upload scanned photograph, signature, parent signature, and unique ID proof.',
      'Pay the non-refundable COMEDK UGET application fee online.',
      'Download the Test Admission Ticket (TAT) prior to the computer-based test.',
    ],
    examMode: 'Online Computer-Based Test (CBT); Medium: English only.',
    markingScheme: '+1 mark per correct answer. No negative marking.',
    examPattern: [
      { subject: 'Physics', questions: '60 MCQs', marks: '60', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'Chemistry', questions: '60 MCQs', marks: '60', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'Mathematics', questions: '60 MCQs', marks: '60', duration: 'Combined 180 minutes (3 hours)' },
    ],
    importantDatesNote:
      'Current-year registration, exam, and counselling schedule: Needs Official Verification on comedk.org (historically conducted around May each year).',
    datesVerificationStatus: 'needs_verification',
    counsellingSteps: [
      'Online Counselling Registration on comedk.org with valid COMEDK UGET Rank Card and counselling fee payment.',
      'Online Document Upload & Verification by COMEDK verification team.',
      'Choice Filling & Locking of participating colleges and engineering branches.',
      'Mock & Real Seat Allotment Rounds (Round 1, Round 2, Round 3 as notified).',
      'Decision Making (Accept & Freeze / Accept & Upgrade / Reject & Upgrade), tuition fee payment, and reporting to allotted college.',
    ],
    documentsRequired: [
      'COMEDK UGET Test Admission Ticket (TAT) with invigilator signature & COMEDK Rank Card',
      'Original Government ID Proof declared in application (Aadhaar / PAN / Passport / Voter ID)',
      'SSLC / Class 10 Marks Card (Date of Birth proof)',
      '2nd PUC / Class 12 Marks Card',
      'Kalyana Karnataka Region (KKR) / Karnataka SC-ST-OBC Certificate (only if claiming Karnataka-specific relaxation/HKR)',
      'Transfer Certificate, Study Certificate & Passport-size photographs',
    ],
    seatAllotmentProcess: [
      'Prepared strictly based on COMEDK UGET CBT score (180 marks total).',
      'Seats are allotted online by COMEDK rank and verified eligibility across participating private unaided colleges.',
      'Note: Candidates cannot claim KCET government-fee quota seats through COMEDK UGET.',
    ],
    officialUrl: 'https://www.comedk.org/',
    verificationStatus: 'verified_reference',
    historicalReferenceNote:
      'CBT pattern (180 MCQs in 3 hours, English medium, no negative marking) reflects official COMEDK UGET structure. Always verify exact current-year dates, counselling fees, and tuition deposit rules at comedk.org.',
  },
  {
    id: 'dcet',
    name: 'Karnataka Diploma Common Entrance Test (DCET)',
    shortName: 'DCET',
    conductingBody: 'Karnataka Examinations Authority (KEA)',
    targetAudience: '3-year Polytechnic Diploma holders seeking lateral entry directly into the 2nd year (3rd semester) of B.E./B.Tech in Karnataka.',
    overview:
      'DCET is conducted by KEA for Diploma holders (and eligible B.Sc. graduates as per KEA rules) seeking lateral entry admission into 2nd year / 3rd semester undergraduate Engineering courses across Karnataka.',
    keyDistinction:
      'KCET is for 1st-year B.E./B.Tech entry after Class 12/PUC, whereas DCET is exclusively for lateral entry into 2nd-year B.E./B.Tech after completing a 3-year Diploma.',
    eligibilitySummary: [
      'Must have passed a 3-year Diploma examination from a recognized Board/Institution in Karnataka (or satisfy KEA eligibility clauses).',
      'Minimum 45% aggregate marks in the final two semesters (5th & 6th semesters) combined for General Merit (40% for Karnataka SC, ST, and Category-1 candidates).',
      'Karnataka domicile / KEA study clause compliance is required for government-quota lateral entry seats.',
    ],
    applicationSteps: [
      'Register on cetonline.karnataka.gov.in/kea/ under the DCET notification link.',
      'Enter Diploma branch, registration number, final-year marks, and KEA clause details.',
      'Upload required images and pay the KEA DCET application fee.',
      'Download Hall Ticket and appear for the offline OMR test.',
    ],
    examMode: 'Offline (Pen-and-Paper OMR test).',
    markingScheme: '+1 mark per correct MCQ. No negative marking.',
    examPattern: [
      { subject: 'Engineering Mathematics', questions: '20 MCQs', marks: '20', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'Statistics & Analytics', questions: '20 MCQs', marks: '20', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'IT Skills', questions: '20 MCQs', marks: '20', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'Fundamentals of Electrical & Electronics Engineering', questions: '20 MCQs', marks: '20', duration: 'Combined 180 minutes (3 hours)' },
      { subject: 'Project Management Skills', questions: '20 MCQs', marks: '20', duration: 'Combined 180 minutes (3 hours)' },
    ],
    importantDatesNote:
      'Current-year DCET application, exam, and lateral-entry counselling dates: Needs Official Verification on KEA portal.',
    datesVerificationStatus: 'needs_verification',
    counsellingSteps: [
      'Document verification of Diploma semester marks cards, study certificate, and category/income certificates.',
      'KEA Option Entry for 2nd-year lateral entry seats across engineering branches.',
      'Seat allotment rounds and college reporting.',
    ],
    documentsRequired: [
      'KEA DCET Application Form & Hall Ticket',
      'SSLC / 10th Marks Card',
      'All Diploma Semester Marks Cards (1st to 6th Sem) & Provisional/Diploma Certificate',
      'Karnataka Study Certificate & Domicile/Clause proof',
      'Caste & Income Certificate with RD Number (if applicable)',
    ],
    seatAllotmentProcess: [
      'Rank is calculated based on DCET marks and qualifying Diploma marks as specified in the latest KEA DCET bulletin.',
      'Allotted through centralized KEA lateral-entry counselling.',
    ],
    officialUrl: 'https://cetonline.karnataka.gov.in/kea/',
    verificationStatus: 'verified_reference',
    historicalReferenceNote:
      '100-MCQ standardized 5-section DCET syllabus pattern reflects KEA’s revised DCET framework. Verify exact current-year bulletin at cetonline.karnataka.gov.in/kea/.',
  },
  {
    id: 'pgcet',
    name: 'Karnataka Post Graduate Common Entrance Test (PGCET)',
    shortName: 'PGCET',
    conductingBody: 'Karnataka Examinations Authority (KEA)',
    targetAudience: 'Graduates seeking Government-quota admission into M.E./M.Tech, M.Arch, MBA, and MCA programmes in Karnataka.',
    overview:
      'Karnataka PGCET is conducted by KEA for admission into postgraduate professional courses — M.Tech, M.E., M.Arch, MBA, and MCA — in Government, Aided, University, and Private colleges across Karnataka.',
    keyDistinction:
      'Unlike KCET (for UG after 12th) and DCET (for Diploma lateral entry), PGCET is strictly for Postgraduate admissions after an undergraduate degree. Valid GATE candidates also participate in KEA M.Tech counselling under separate provisions.',
    eligibilitySummary: [
      'MBA: Recognized 3-year Bachelor’s degree with minimum 50% aggregate (45% for Karnataka SC/ST/Category-1).',
      'MCA: Recognized Bachelor’s degree with minimum 50% aggregate (45% for Karnataka reserved categories) and Mathematics/Statistics/CS/Business Math at 10+2 or graduation level.',
      'M.E./M.Tech: Qualifying B.E./B.Tech or equivalent degree with minimum 50% aggregate (45% for Karnataka reserved categories); GATE-qualified candidates may be exempted from the written test as per KEA norms.',
    ],
    applicationSteps: [
      'Apply online on the KEA PGCET portal at cetonline.karnataka.gov.in/kea/.',
      'Select target PG programme(s): M.Tech, MBA, or MCA (and enter GATE details if applicable).',
      'Pay application fee and download PGCET Admit Card.',
    ],
    examMode: 'Offline OMR / CBT as notified in the current KEA PGCET bulletin.',
    markingScheme: 'Typically 1 mark per question with no negative marking (verify course-specific marking in current KEA brochure).',
    examPattern: [
      { subject: 'MBA Paper (English, GK, Reasoning, Quantitative)', questions: '100 MCQs (reference)', marks: '100', duration: '120 minutes' },
      { subject: 'MCA Paper (Math, Computer Awareness, Analytical/Logic)', questions: '80–100 MCQs (verify)', marks: '100', duration: '120 minutes' },
      { subject: 'M.Tech Discipline Paper', questions: 'Subject-specific (verify)', marks: '100', duration: '120 minutes' },
    ],
    importantDatesNote:
      'Current-year PGCET notification, exam dates, and counselling schedule: Needs Official Verification on KEA portal.',
    datesVerificationStatus: 'needs_verification',
    counsellingSteps: [
      'KEA Document Verification (including degree marks cards & GATE scorecard if applicable).',
      'Online Option Entry for Karnataka PG institutions.',
      'Round-wise Seat Allotment and College Reporting.',
    ],
    documentsRequired: [
      'PGCET Application Printout & Admit Card (or GATE Score Card)',
      'SSLC, 2nd PUC, and All Semester Degree Marks Cards / Provisional Degree Certificate',
      'Karnataka Study / Domicile Proof & Category/Income Certificates (if applicable)',
    ],
    seatAllotmentProcess: [
      'First preference in M.Tech government quota is generally given to valid GATE-qualified candidates, followed by PGCET rank holders as per KEA regulations.',
      'MBA and MCA seats are allotted based on PGCET merit rank and reservation rules.',
    ],
    officialUrl: 'https://cetonline.karnataka.gov.in/kea/',
    verificationStatus: 'needs_verification',
    historicalReferenceNote:
      'Section breakdown and exam mode can vary slightly by course and year; verify exact paper pattern in the current KEA PGCET Information Bulletin.',
  },
];
