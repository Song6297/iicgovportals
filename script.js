console.log('🎯 script.js is loading...');

// Government Examination Portals Data
const examPortals = [
    // NATIONAL LEVEL EXAMS
    {
        name: "UPSC - Union Public Service Commission",
        description: "Civil Services Examination (IAS, IPS, IFS), Engineering Services, and other central government recruitment exams.",
        url: "https://upsconline.gov.in",
        category: "national",
        type: "civil-services",
        badge: "MOST POPULAR",
        exams: ["Civil Services", "Engineering Services", "CDS", "NDA"],
        features: ["Online application", "Admit card download", "Result checking"]
    },
    {
        name: "UPSC Main Portal",
        description: "Official UPSC website with links to all public service commissions and comprehensive exam information.",
        url: "https://upsc.gov.in",
        category: "national",
        type: "information",
        exams: ["All UPSC Exams", "State PSC Links"],
        features: ["Exam calendar", "Syllabus", "Previous papers"]
    },
    {
        name: "NTA - National Testing Agency",
        description: "Conducts national entrance tests including JEE Main, NEET-UG, CUET, UGC-NET, and other major examinations.",
        url: "https://nta.ac.in",
        category: "national",
        type: "entrance",
        badge: "TRENDING",
        exams: ["JEE Main", "NEET-UG", "CUET", "UGC-NET"],
        features: ["Online registration", "Mock tests", "Result portal"]
    },
    {
        name: "National Career Service (NCS)",
        description: "Central government recruitment portal aggregating job vacancies and exam links from various ministries and departments.",
        url: "https://www.ncs.gov.in/pages/govt-job-vacancies.aspx",
        category: "national",
        type: "recruitment",
        exams: ["Central Govt Jobs", "PSU Recruitment"],
        features: ["Job search", "Career counseling", "Skill development"]
    },
    {
        name: "National Government Services Portal",
        description: "Comprehensive portal for government services including job listings and recruitment information.",
        url: "https://services.india.gov.in/service/listing?cat_id=2",
        category: "national",
        type: "services",
        exams: ["All Govt Services", "Recruitment Links"],
        features: ["Service directory", "Application tracking", "Information hub"]
    },
    {
        name: "SSC - Staff Selection Commission",
        description: "Conducts exams for recruitment to various posts in ministries and departments of Government of India.",
        url: "https://ssc.nic.in",
        category: "national",
        type: "recruitment",
        badge: "POPULAR",
        exams: ["CGL", "CHSL", "MTS", "JE", "CPO"],
        features: ["Online application", "Admit card", "Results"]
    },
    {
        name: "IBPS - Banking Exams",
        description: "Institute of Banking Personnel Selection conducts exams for recruitment in public sector banks.",
        url: "https://www.ibps.in",
        category: "national",
        type: "banking",
        exams: ["PO", "Clerk", "SO", "RRB"],
        features: ["Online registration", "Mock tests", "Score card"]
    },
    {
        name: "Railway Recruitment Board (RRB)",
        description: "Conducts exams for recruitment in Indian Railways including NTPC, Group D, and other posts.",
        url: "https://www.rrbcdg.gov.in",
        category: "national",
        type: "railways",
        exams: ["NTPC", "Group D", "ALP", "RPF"],
        features: ["Online application", "Exam schedule", "Results"]
    },
    
    // STATE PSC PORTALS
    {
        name: "Karnataka Public Service Commission",
        description: "State PSC conducting exams for KAS, FDA, SDA, and other state government posts in Karnataka.",
        url: "https://kpsc.kar.nic.in",
        category: "state",
        state: "Karnataka",
        type: "psc",
        badge: "STATE",
        exams: ["KAS", "FDA", "SDA", "Group C"],
        features: ["Online application", "Hall ticket", "Results"]
    },
    {
        name: "Karnataka SSC",
        description: "Karnataka Staff Selection Commission for recruitment to various Group C and D posts.",
        url: "https://www.ssckkr.kar.nic.in",
        category: "state",
        state: "Karnataka",
        type: "ssc",
        exams: ["Group C", "Group D", "Various Posts"],
        features: ["Application portal", "Admit card", "Result checking"]
    },
    {
        name: "West Bengal PSC",
        description: "West Bengal Public Service Commission for state government recruitment exams.",
        url: "https://psc.wb.gov.in",
        category: "state",
        state: "West Bengal",
        type: "psc",
        exams: ["WBCS", "Miscellaneous Services"],
        features: ["Online services", "Exam notifications", "Results"]
    },
    {
        name: "Maharashtra PSC",
        description: "Maharashtra Public Service Commission conducting state civil services and other exams.",
        url: "https://mpsc.gov.in",
        category: "state",
        state: "Maharashtra",
        type: "psc",
        exams: ["MPSC", "State Services"],
        features: ["Application portal", "Exam calendar", "Results"]
    },
    {
        name: "Tamil Nadu PSC",
        description: "Tamil Nadu Public Service Commission for state government recruitment.",
        url: "https://tnpsc.gov.in",
        category: "state",
        state: "Tamil Nadu",
        type: "psc",
        exams: ["TNPSC Group I, II, IV"],
        features: ["Online application", "Hall ticket", "Results"]
    },
    {
        name: "Uttar Pradesh PSC",
        description: "Uttar Pradesh Public Service Commission conducting state civil services exams.",
        url: "https://uppsc.up.nic.in",
        category: "state",
        state: "Uttar Pradesh",
        type: "psc",
        exams: ["UPPCS", "Various Services"],
        features: ["Online portal", "Exam schedule", "Results"]
    },
    {
        name: "All State PSCs Directory",
        description: "UPSC maintained directory with links to all State Public Service Commission websites across India.",
        url: "https://upsc.gov.in/external-links/state-public-service-commissions",
        category: "state",
        type: "directory",
        badge: "COMPREHENSIVE",
        exams: ["All State PSCs"],
        features: ["Complete state list", "Official links", "Contact info"]
    },
    
    // EDUCATION & LEARNING
    {
        name: "SWAYAM - Online Learning",
        description: "Government of India's platform for online courses and MOOCs for students and professionals.",
        url: "https://swayam.gov.in",
        category: "education",
        type: "learning",
        exams: ["Online Courses", "Certifications"],
        features: ["Free courses", "Credit transfer", "Certificates"]
    },
    
    // EXAM PREPARATION & RESOURCES
    {
        name: "Testbook - Exam Preparation",
        description: "Comprehensive platform for government exam preparation with mock tests and study materials.",
        url: "https://testbook.com/exams",
        category: "preparation",
        type: "resource",
        exams: ["All Competitive Exams"],
        features: ["Mock tests", "Study material", "Current affairs"]
    },
    {
        name: "Sarkari Pariksha",
        description: "Portal providing information about all government exams, notifications, and preparation resources.",
        url: "https://sarkaripariksha.com",
        category: "preparation",
        type: "resource",
        exams: ["Exam Updates", "Notifications"],
        features: ["Exam calendar", "Syllabus", "Preparation tips"]
    },
    {
        name: "Linking Sky - Exam Portal",
        description: "Information hub for government exams with detailed exam guides and resources.",
        url: "https://linkingsky.com",
        category: "preparation",
        type: "resource",
        exams: ["Various Govt Exams"],
        features: ["Exam info", "Study guides", "Updates"]
    },
    {
        name: "Conduct Exam - Online Exams List",
        description: "Comprehensive list of government exams conducted online in India.",
        url: "https://www.conductexam.com/blog/list-of-government-exams-that-are-taken-online-in-india",
        category: "preparation",
        type: "resource",
        exams: ["Online Exam Directory"],
        features: ["Exam list", "Information", "Guidelines"]
    },
    {
        name: "Exampur - All India Exams",
        description: "Portal covering all India government exams with preparation resources.",
        url: "https://exampur.com/all-india-government-exams/",
        category: "preparation",
        type: "resource",
        exams: ["All India Exams"],
        features: ["Exam coverage", "Preparation", "Updates"]
    },
    {
        name: "My Sarkari Naukri",
        description: "Government job and exam portal with latest notifications and updates.",
        url: "https://www.mysarkarinaukri.com",
        category: "preparation",
        type: "resource",
        exams: ["Govt Jobs & Exams"],
        features: ["Job alerts", "Exam notifications", "Results"]
    },
    {
        name: "Free Job Alert - Karnataka",
        description: "Karnataka specific government job and exam notifications portal.",
        url: "https://www.freejobalert.com/karnataka-government-jobs/",
        category: "preparation",
        type: "resource",
        state: "Karnataka",
        exams: ["Karnataka Govt Jobs"],
        features: ["Job alerts", "Exam updates", "Notifications"]
    },
    {
        name: "Vikaspedia - PSC Exams List",
        description: "Government portal listing all public service commission examinations in India.",
        url: "https://education.vikaspedia.in/viewcontent/education/career-guidance/entrance-examinations/list-public-service-commission-examinations",
        category: "preparation",
        type: "resource",
        exams: ["PSC Directory"],
        features: ["Complete list", "Exam details", "Official info"]
    },
    {
        name: "ACSCE - Competitive Exams List",
        description: "Comprehensive list of competitive exams in India after graduation.",
        url: "https://www.acsce.edu.in/list-of-competitive-exams-in-india-after-graduation/",
        category: "preparation",
        type: "resource",
        exams: ["Post-Graduation Exams"],
        features: ["Exam list", "Eligibility", "Information"]
    },
    {
        name: "Career Counselling - Govt Job Sites",
        description: "Top websites for government job information and exam preparation.",
        url: "https://www.careercounsellingiicc.com/blog-details/top-5-best-websites-for-government-jobs",
        category: "preparation",
        type: "resource",
        exams: ["Job Portal Directory"],
        features: ["Website list", "Resources", "Guidance"]
    },
    {
        name: "Karnataka Seva Sindhu",
        description: "Karnataka's single-window portal for government services including recruitment and exam information.",
        url: "https://sevasindhu.karnataka.gov.in/Sevasindhu/English",
        category: "state",
        state: "Karnataka",
        type: "services",
        exams: ["State Services", "Recruitment"],
        features: ["Service portal", "Applications", "Tracking"]
    }
];

// Startup Schemes Data - Indian & Global
const startupSchemes = [
    // 🇮🇳 INDIAN SCHEMES
    {
        name: "Pradhan Mantri Mudra Yojana (PMMY)",
        description: "Collateral-free loans for micro and small enterprises under three categories: Shishu (up to ₹50,000), Kishore (₹50,000-₹5 lakhs), and Tarun (₹5-10 lakhs).",
        url: "https://www.mudra.org.in/",
        category: "indian",
        type: "loan",
        badge: "MOST POPULAR",
        loanAmount: "₹50,000 - ₹10,00,000",
        eligibility: "All entrepreneurs",
        features: ["Collateral-free", "Low interest rates", "Easy processing"]
    },
    {
        name: "Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)",
        description: "Provides guarantee cover so small businesses can get loans without collateral from banks.",
        url: "https://www.cgtmse.in/",
        category: "indian",
        type: "guarantee",
        badge: "TRENDING",
        loanAmount: "Up to ₹2 Crore",
        eligibility: "MSMEs",
        features: ["No collateral required", "Credit guarantee", "Bank loan support"]
    },
    {
        name: "Startup India Seed Fund Scheme (SISFS)",
        description: "Supports early-stage startups with proof of concept, prototype development, product trials, market entry, and commercialization.",
        url: "https://www.startupindia.gov.in/content/sih/en/startup-scheme/seed-fund-scheme.html",
        category: "indian",
        type: "grant",
        badge: "NEW",
        loanAmount: "Up to ₹20 Lakhs",
        eligibility: "DPIIT recognized startups",
        features: ["Seed funding", "Prototype support", "Market validation"]
    },
    {
        name: "Atal Innovation Mission (AIM)",
        description: "Run by NITI Aayog; supports incubation centers, deep-tech innovation, tinkering labs, and innovation ecosystem.",
        url: "https://aim.gov.in/",
        category: "indian",
        type: "innovation",
        badge: "TRENDING",
        loanAmount: "Varies by program",
        eligibility: "Innovators, Students, Startups",
        features: ["Incubation support", "Tinkering labs", "Mentorship"]
    },
    {
        name: "Prime Minister's Employment Generation Programme (PMEGP)",
        description: "Credit-linked subsidy scheme for setting up micro-enterprises in manufacturing or service sector.",
        url: "https://www.kviconline.gov.in/pmegpeportal/",
        category: "indian",
        type: "subsidy",
        badge: "POPULAR",
        loanAmount: "₹10 Lakhs - ₹25 Lakhs",
        eligibility: "18+ years, 8th pass",
        features: ["15-35% subsidy", "Manufacturing & Services", "Easy loan"]
    },
    {
        name: "Credit Guarantee Scheme for Startups (CGSS)",
        description: "Guarantees loans for DPIIT-recognized startups to reduce lending risk for banks and financial institutions.",
        url: "https://www.startupindia.gov.in/",
        category: "indian",
        type: "guarantee",
        loanAmount: "Up to ₹10 Crore",
        eligibility: "DPIIT recognized startups",
        features: ["Credit guarantee", "Reduced collateral", "Bank support"]
    },
    {
        name: "Multiplier Grants Scheme (MGS)",
        description: "For joint R&D projects between industry and academia to support innovation and research.",
        url: "https://www.niirnashik.gov.in/",
        category: "indian",
        type: "grant",
        loanAmount: "Up to ₹50 Lakhs",
        eligibility: "Industry-Academia partnerships",
        features: ["R&D support", "Innovation grants", "Collaboration"]
    },
    {
        name: "SAMRIDH Accelerator Support Scheme",
        description: "For early-growth, deep-tech and digital startups; provides funding and mentorship support.",
        url: "https://www.meity.gov.in/",
        category: "indian",
        type: "accelerator",
        badge: "NEW",
        loanAmount: "Up to ₹40 Lakhs",
        eligibility: "Deep-tech startups",
        features: ["Acceleration support", "Mentorship", "Funding"]
    },
    {
        name: "Emerging Entrepreneur Assistance Scheme",
        description: "Part of MSME expansion; provides grant assistance to first-time entrepreneurs.",
        url: "https://msme.gov.in/",
        category: "indian",
        type: "grant",
        loanAmount: "Up to ₹15 Lakhs",
        eligibility: "First-time entrepreneurs",
        features: ["Grant assistance", "Training", "Mentorship"]
    },
    {
        name: "₹10,000 Crore Startup Expansion Fund",
        description: "Large fund to back scalable startups via SIDBI and Alternative Investment Funds (AIFs).",
        url: "https://www.sidbi.in/",
        category: "indian",
        type: "fund",
        badge: "TRENDING",
        loanAmount: "Varies",
        eligibility: "Scalable startups",
        features: ["Large funding", "SIDBI backed", "AIF support"]
    },
    {
        name: "PM Vishwakarma Yojana",
        description: "For artisans and traditional craftsmen; provides toolkit, training, and low-cost credit support.",
        url: "https://pmvishwakarma.gov.in/",
        category: "indian",
        type: "artisan",
        badge: "NEW",
        loanAmount: "₹1-3 Lakhs",
        eligibility: "Artisans & Craftsmen",
        features: ["Toolkit support", "Training", "Low-cost credit"]
    },
    {
        name: "ZED Certification Scheme",
        description: "Helps manufacturing startups adopt 'Zero Defect, Zero Effect' quality standards.",
        url: "https://zed.msme.gov.in/",
        category: "indian",
        type: "certification",
        loanAmount: "Certification support",
        eligibility: "Manufacturing MSMEs",
        features: ["Quality certification", "Zero defect", "Subsidy on certification"]
    },
    {
        name: "Udyogini Scheme",
        description: "Special scheme for women entrepreneurs to start small-scale industries with financial assistance and training.",
        url: "https://msme.gov.in/",
        category: "indian",
        type: "women",
        badge: "WOMEN ONLY",
        loanAmount: "Up to ₹3,00,000",
        eligibility: "Women entrepreneurs",
        features: ["30% subsidy", "Training support", "Women empowerment"]
    },
    {
        name: "Startup India",
        description: "Government initiative for startup recognition, tax benefits, IPR support, and access to funding.",
        url: "https://www.startupindia.gov.in/",
        category: "indian",
        type: "recognition",
        badge: "MOST POPULAR",
        loanAmount: "Various benefits",
        eligibility: "Innovative startups",
        features: ["Tax exemption", "IPR support", "Funding access", "Easy compliance"]
    },
    
    // 🌐 GLOBAL SCHEMES
    {
        name: "GIST (Global Innovation through Science and Technology)",
        description: "U.S. government initiative supporting entrepreneurs in 135+ emerging economies via training, mentorship, and pitch competitions.",
        url: "https://www.gistnetwork.org/",
        category: "global",
        type: "training",
        badge: "GLOBAL",
        loanAmount: "Training & Grants",
        eligibility: "Entrepreneurs in emerging economies",
        features: ["Global network", "Mentorship", "Pitch competitions"]
    },
    {
        name: "Intel Ignite",
        description: "Global corporate accelerator by Intel for early-stage deep-tech startups.",
        url: "https://www.intel.com/content/www/us/en/corporate/artificial-intelligence/ignite.html",
        category: "global",
        type: "accelerator",
        badge: "GLOBAL",
        loanAmount: "Equity investment",
        eligibility: "Deep-tech startups",
        features: ["Intel backing", "Deep-tech focus", "Global reach"]
    },
    {
        name: "The Founder Institute",
        description: "Global incubator/accelerator with chapters in 100+ countries supporting early-stage founder teams.",
        url: "https://fi.co/",
        category: "global",
        type: "incubator",
        badge: "GLOBAL",
        loanAmount: "Equity-based",
        eligibility: "Early-stage founders",
        features: ["100+ countries", "Founder training", "Global network"]
    },
    {
        name: "EIC Accelerator (European Innovation Council)",
        description: "Provides grants and equity investments for technology-driven SMEs in Europe.",
        url: "https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en",
        category: "global",
        type: "grant",
        badge: "EUROPE",
        loanAmount: "€500K - €15M",
        eligibility: "European tech SMEs",
        features: ["Grant + Equity", "Tech focus", "EU support"]
    },
    {
        name: "EIC Pathfinder",
        description: "Funding for breakthrough, multi-disciplinary research projects in the European Union.",
        url: "https://eic.ec.europa.eu/eic-funding-opportunities/eic-pathfinder_en",
        category: "global",
        type: "research",
        badge: "EUROPE",
        loanAmount: "Up to €4M",
        eligibility: "Research consortiums",
        features: ["Breakthrough research", "Multi-disciplinary", "EU funded"]
    },
    {
        name: "EIC Transition",
        description: "Helps turn research-stage ideas into more mature, market-ready innovations in Europe.",
        url: "https://eic.ec.europa.eu/eic-funding-opportunities/eic-transition_en",
        category: "global",
        type: "transition",
        badge: "EUROPE",
        loanAmount: "Up to €2.5M",
        eligibility: "Research to market",
        features: ["Market readiness", "Innovation support", "EU backed"]
    },
    {
        name: "EIT Urban Mobility Financial Support",
        description: "EU grant for startups working on mobility, smart cities, and sustainable transport solutions.",
        url: "https://www.eiturbanmobility.eu/",
        category: "global",
        type: "grant",
        badge: "EUROPE",
        loanAmount: "Varies",
        eligibility: "Mobility startups",
        features: ["Smart cities", "Sustainable transport", "EU support"]
    },
    {
        name: "Start-Up Chile",
        description: "Chilean government accelerator providing equity-free funding and visa to global entrepreneurs.",
        url: "https://www.startupchile.org/",
        category: "global",
        type: "accelerator",
        badge: "LATIN AMERICA",
        loanAmount: "$15K - $90K",
        eligibility: "Global entrepreneurs",
        features: ["Equity-free", "Visa support", "Latin America access"]
    },
    {
        name: "Bill & Melinda Gates Foundation Grand Challenges",
        description: "Provides grants for startups working on global development issues like health, agriculture, and climate.",
        url: "https://gcgh.grandchallenges.org/",
        category: "global",
        type: "grant",
        badge: "GLOBAL",
        loanAmount: "$100K - $1M",
        eligibility: "Social impact startups",
        features: ["Global development", "Health & Agriculture", "Climate focus"]
    },
    {
        name: "MassChallenge",
        description: "Nonprofit accelerator offering equity-free grants to startups globally across multiple industries.",
        url: "https://masschallenge.org/",
        category: "global",
        type: "accelerator",
        badge: "GLOBAL",
        loanAmount: "Up to $1M",
        eligibility: "All startups",
        features: ["Equity-free", "Global presence", "Multi-industry"]
    },
    {
        name: "SEED Program (Brazil - Minas Gerais)",
        description: "Equity-free grant program by the Minas Gerais state government in Brazil for early-stage startups.",
        url: "https://www.seed.mg.gov.br/",
        category: "global",
        type: "grant",
        badge: "LATIN AMERICA",
        loanAmount: "R$100K",
        eligibility: "Brazilian startups",
        features: ["Equity-free", "State backed", "Early-stage focus"]
    },
    {
        name: "Merck Accelerator",
        description: "In Kenya and Germany; supports healthcare and biotech startups with funding and resources.",
        url: "https://www.merckgroup.com/en/research/innovation-center.html",
        category: "global",
        type: "accelerator",
        badge: "AFRICA/EUROPE",
        loanAmount: "Varies",
        eligibility: "Healthcare & Biotech",
        features: ["Healthcare focus", "Merck backing", "Global reach"]
    },
    {
        name: "EU Innovation Accelerator (Green AI / Energy)",
        description: "EU-funded support for AI-driven energy-efficiency and green tech SMEs.",
        url: "https://eufundingportal.eu/",
        category: "global",
        type: "accelerator",
        badge: "EUROPE",
        loanAmount: "Varies",
        eligibility: "Green tech & AI startups",
        features: ["Green technology", "AI focus", "Energy efficiency"]
    }
];

// Government portals data with comprehensive list of schemes and laws
const portals = [
    // ⭐ PRIORITY PORTALS - MOST USED & ESSENTIAL
    {
        name: "DigiLocker",
        url: "https://www.digilocker.gov.in",
        description: "Cloud-based digital locker to securely store and access important documents like Aadhaar, PAN, Driving License, RC, educational certificates, and more. Paperless document storage with government verification.",
        category: "digital-digilocker",
        badge: "MOST USED",
        priority: 1,
        steps: ["Visit DigiLocker website", "Sign up using Aadhaar or mobile", "Upload or link documents", "Access anytime, anywhere"]
    },
    {
        name: "UMANG - Unified Mobile App",
        url: "https://web.umang.gov.in",
        description: "Central government app providing access to 1200+ services including EPFO, Aadhaar, DigiLocker, Gas booking, Health services, Transport, and more. One-stop solution for all government services.",
        category: "digital-umang",
        badge: "MOST USED",
        priority: 2,
        steps: ["Download UMANG app or visit website", "Register with mobile number", "Browse 100+ services", "Access PF, Gas, Health, Transport services"]
    },
    {
        name: "Aadhaar - UIDAI",
        url: "https://uidai.gov.in",
        description: "Official portal for Aadhaar services: update address/mobile, download e-Aadhaar, order PVC card, check enrollment status, lock/unlock biometrics, and verify Aadhaar authenticity.",
        category: "id-aadhaar",
        badge: "MOST USED",
        priority: 3,
        steps: ["Visit UIDAI website", "Enter Aadhaar number", "Verify with OTP", "Update details or download card"]
    },
    {
        name: "Income Tax e-Filing Portal",
        url: "https://eportal.incometax.gov.in",
        description: "File Income Tax Returns (ITR), check refund status, download Form 16, manage PAN services, e-verify returns, view tax credit, and access all income tax related services online.",
        category: "id-pan",
        badge: "MOST USED",
        priority: 4,
        steps: ["Login with PAN", "Select ITR form", "Fill income details", "Verify and submit", "E-verify return"]
    },
    {
        name: "GST Portal",
        url: "https://www.gst.gov.in",
        description: "GST registration, file returns (GSTR-1, GSTR-3B), make tax payments, track refunds, view notices, manage invoices, and access all Goods & Services Tax related services.",
        category: "business-msme",
        badge: "TRENDING",
        priority: 5,
        steps: ["Register for GSTIN", "Login to portal", "File monthly/quarterly returns", "Make tax payments", "Download certificates"]
    },
    {
        name: "Passport Seva",
        url: "https://www.passportindia.gov.in",
        description: "Apply for new passport, renew existing passport, track application status, schedule appointments at PSK/POPSK, pay fees online, and manage all passport-related services.",
        category: "id-passport",
        badge: "MOST USED",
        priority: 6,
        steps: ["Register on portal", "Fill application form", "Pay fees online", "Book appointment", "Visit PSK with documents", "Track status"]
    },
    {
        name: "EPFO - Employees Provident Fund",
        url: "https://www.epfindia.gov.in",
        description: "Check PF balance, withdraw PF online, transfer PF between employers, update KYC, link UAN with Aadhaar, download passbook, and manage retirement savings.",
        category: "employment-epfo",
        badge: "MOST USED",
        priority: 7,
        steps: ["Login with UAN", "Check PF balance", "Update KYC if needed", "Submit withdrawal claim", "Track claim status"]
    },
    {
        name: "ESIC - Employee State Insurance",
        url: "https://www.esic.gov.in",
        description: "Employee health insurance services, generate e-Pehchan cards, check medical benefits, hospital empanelment, employer registration, and contribution payment services.",
        category: "employment-epfo",
        badge: "NEW",
        priority: 8,
        steps: ["Register as employee/employer", "Generate e-Pehchan card", "Find empaneled hospitals", "Claim medical benefits"]
    },
    {
        name: "IRCTC - Indian Railway",
        url: "https://www.irctc.co.in",
        description: "Book train tickets online, check PNR status, train schedules, seat availability, cancel tickets, book Tatkal tickets, railway tourism packages, and catering services.",
        category: "karnataka-transport",
        badge: "MOST USED",
        priority: 9,
        steps: ["Create IRCTC account", "Search trains", "Select class and seats", "Make payment", "Download e-ticket"]
    },
    {
        name: "CoWIN - Vaccination Portal",
        url: "https://www.cowin.gov.in",
        description: "Download COVID-19 vaccination certificates, check vaccination history, find vaccination centers, book vaccine slots, and access immunization records.",
        category: "welfare-health",
        badge: "TRENDING",
        priority: 10,
        steps: ["Register with mobile number", "Enter beneficiary details", "Download vaccination certificate", "Check dose history"]
    },
    {
        name: "Parivahan Sewa - Transport Services",
        url: "https://parivahan.gov.in",
        description: "Apply for Driving License, Vehicle Registration Certificate, check traffic challans, transfer vehicle ownership, book DL/RC appointments, and access all transport-related services.",
        category: "id-driving",
        badge: "MOST USED",
        priority: 11,
        steps: ["Select service (DL/RC)", "Fill application online", "Upload documents", "Pay fees", "Book slot at RTO", "Visit RTO"]
    },
    {
        name: "MCA - Ministry of Corporate Affairs",
        url: "https://www.mca.gov.in",
        description: "Company registration, LLP incorporation, DIN services, annual filings, director KYC, company search, view company documents, and all corporate compliance services.",
        category: "business-startup",
        badge: "TRENDING",
        priority: 12,
        steps: ["Register on MCA portal", "Apply for DIN/DSC", "File incorporation forms", "Submit documents", "Get CIN"]
    },
    {
        name: "Bharat BillPay (BBPS)",
        url: "https://www.bharatbillpay.com",
        description: "Pay electricity, water, gas, DTH, broadband, mobile, FASTag, insurance, and other utility bills through a single government-backed platform with instant confirmation.",
        category: "digital-umang",
        badge: "NEW",
        priority: 13,
        steps: ["Select biller category", "Enter consumer number", "View bill amount", "Make payment", "Get instant receipt"]
    },
    {
        name: "NPCI - UPI, FASTag, RuPay",
        url: "https://www.npci.org.in",
        description: "Official source for UPI guidelines, participating banks list, RuPay card information, FASTag rules, BHIM app details, and digital payment infrastructure information.",
        category: "digital-umang",
        badge: "NEW",
        priority: 14,
        steps: ["Visit NPCI website", "Check UPI/RuPay guidelines", "Find participating banks", "Download BHIM app", "Link bank account"]
    },
    {
        name: "MyGov - Citizen Engagement",
        url: "https://www.mygov.in",
        description: "Official citizen engagement platform for government surveys, policy discussions, contests, volunteer opportunities, government announcements, and direct interaction with ministries.",
        category: "governance-grievance",
        badge: "TRENDING",
        priority: 15,
        steps: ["Register on MyGov", "Participate in surveys", "Share ideas", "Join discussions", "Get updates"]
    },
    {
        name: "CSC - Common Service Centres",
        url: "https://www.csc.gov.in",
        description: "Digital service centers offering Aadhaar enrollment, banking, insurance, bill payments, government certificates, PAN services, and 300+ services at your doorstep.",
        category: "digital-edistrict",
        badge: "NEW",
        priority: 16,
        steps: ["Find nearest CSC", "Visit with required documents", "Avail services", "Pay nominal fees", "Get instant service"]
    },
    {
        name: "Ayushman Bharat (PM-JAY)",
        url: "https://pmjay.gov.in",
        description: "World's largest health insurance scheme providing ₹5 lakh coverage. Generate health card, check eligibility, find empaneled hospitals, and access cashless treatment.",
        category: "welfare-health",
        badge: "MOST USED",
        priority: 17,
        steps: ["Check eligibility online", "Visit nearest center", "Submit documents", "Get Ayushman card", "Avail cashless treatment"]
    },
    {
        name: "PM-KISAN - Farmer Support",
        url: "https://www.pmkisan.gov.in",
        description: "₹6,000 yearly financial support for farmers in 3 installments. Check beneficiary status, installment history, update bank details, and register for the scheme.",
        category: "farmer-income",
        badge: "TRENDING",
        priority: 18,
        steps: ["Register with Aadhaar", "Link bank account", "Verify land records", "Check installment status", "Receive ₹2000 every 4 months"]
    },
    {
        name: "eCourt Services",
        url: "https://ecourts.gov.in",
        description: "Check case status, view court orders, access cause lists, find courtroom information, download judgments, and track legal proceedings across all Indian courts.",
        category: "governance-legal",
        badge: "TRENDING",
        priority: 19,
        steps: ["Visit eCourts portal", "Enter case number or party name", "Select court/state", "View case status", "Download orders"]
    },
    {
        name: "National Scholarship Portal (NSP)",
        url: "https://scholarships.gov.in",
        description: "Apply for 50+ central and state scholarships for students. Pre-matric, post-matric, merit-based, and minority scholarships. Track application status and receive funds directly.",
        category: "education-scholarships",
        badge: "TRENDING",
        priority: 20,
        steps: ["Register on NSP", "Fill application", "Upload documents", "Submit to institute", "Track status", "Receive scholarship"]
    },
    // BONUS ESSENTIAL PORTALS
    {
        name: "SWAYAM - Online Learning",
        url: "https://swayam.gov.in",
        description: "Free online courses from Class 9 to post-graduation. NPTEL, IIT, IGNOU courses with certificates. Learn from India's best teachers and institutions.",
        category: "education-online",
        badge: "NEW",
        priority: 21,
        steps: ["Register on SWAYAM", "Browse courses", "Enroll for free", "Complete assignments", "Get certificate"]
    },
    {
        name: "eSewa - State Services",
        url: "https://esewa.gov.in",
        description: "State government services portal for certificates (birth, death, caste), ration card, property tax, water bills, and local government services.",
        category: "digital-edistrict",
        badge: "NEW",
        priority: 22,
        steps: ["Select your state", "Choose service", "Fill application", "Upload documents", "Track status"]
    },
    {
        name: "BHIM - UPI Payments",
        url: "https://www.bhimupi.org.in",
        description: "Official government UPI app for instant money transfers, bill payments, QR code scanning, and digital transactions. Simple, secure, and fast payments.",
        category: "digital-umang",
        badge: "MOST USED",
        priority: 23,
        steps: ["Download BHIM app", "Link bank account", "Set UPI PIN", "Send/receive money", "Pay bills"]
    },
    {
        name: "eHospital / NDHM",
        url: "https://ndhm.gov.in",
        description: "National Digital Health Mission for health ID creation, hospital appointments, medical records, prescriptions, and unified health interface across India.",
        category: "welfare-health",
        badge: "NEW",
        priority: 24,
        steps: ["Create health ID", "Link with Aadhaar", "Store medical records", "Book appointments", "Access prescriptions"]
    },
    {
        name: "GeM - Government e-Marketplace",
        url: "https://gem.gov.in",
        description: "Online marketplace for government procurement. Sellers can register to sell products/services to government departments. Transparent and efficient procurement system.",
        category: "business-msme",
        badge: "TRENDING",
        priority: 25,
        steps: ["Register as seller/buyer", "List products", "Participate in bids", "Get orders", "Deliver and get paid"]
    },
    {
        name: "PMUY - Ujjwala Yojana",
        url: "https://www.pmuy.gov.in",
        description: "Free LPG connections to women from BPL families. Check eligibility, apply online, track application, and get subsidized gas cylinders.",
        category: "welfare-women",
        badge: "NEW",
        priority: 26,
        steps: ["Check eligibility", "Apply through gas agency", "Submit documents", "Get free connection", "Avail subsidies"]
    },
    {
        name: "PMJDY - Jan Dhan Yojana",
        url: "https://www.pmjdy.gov.in",
        description: "Financial inclusion scheme for zero-balance bank accounts, RuPay debit card, insurance cover, and overdraft facility. Open account at any bank.",
        category: "welfare-pension",
        badge: "TRENDING",
        priority: 27,
        steps: ["Visit nearest bank", "Fill PMJDY form", "Submit Aadhaar", "Get zero-balance account", "Receive RuPay card"]
    },
    
    // Governance & Law
    {
        name: "Fundamental Rights (Articles 12-35)",
        url: "https://www.india.gov.in/my-government/indian-constitution/constitution-india/fundamental-rights",
        description: "Fundamental rights guaranteed by the Constitution of India including Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural and Educational Rights, and Right to Constitutional Remedies.",
        category: "governance"
    },
    {
        name: "15 Important Articles of the Constitution",
        url: "https://www.indiatoday.in/education-today/gk-current-affairs/story/15-important-articles-of-the-constitution-every-indian-should-know-2711860-2025-04-20",
        description: "India Today explainer covering fifteen must-know constitutional articles with plain-language summaries and significance.",
        category: "governance"
    },
    {
        name: "Fundamental Rights: Citizens vs. Non-Citizens",
        url: "https://www.drishtijudiciary.com/to-the-point/ttp-constitution-of-india/fundamental-rights-available-to-citizens-and-non-citizens",
        description: "Drishti Judiciary quick notes detailing which fundamental rights apply to citizens, non-citizens, or both.",
        category: "governance"
    },
    {
        name: "Fundamental Rights – BYJU'S",
        url: "https://byjus.com/free-ias-prep/fundamental-rights/",
        description: "Concise IAS prep notes on the scope, features, and landmark cases related to fundamental rights.",
        category: "governance"
    },
    {
        name: "Fundamental Rights of Indian Citizens",
        url: "https://www.indiafilings.com/learn/fundamental-rights-of-indian-citizen/",
        description: "IndiaFilings guide summarizing each fundamental right, related articles, and protections offered.",
        category: "governance"
    },
    {
        name: "Fundamental Rights – Vajiram & Ravi",
        url: "https://vajiramandravi.com/upsc-exam/fundamental-rights/",
        description: "UPSC-focused overview with constitutional provisions, exceptions, and exam pointers.",
        category: "governance"
    },
    {
        name: "Fundamental Rights in India (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Fundamental_rights_in_India",
        description: "Comprehensive Wikipedia article covering history, classification, and amendments of fundamental rights.",
        category: "governance"
    },
    {
        name: "Fundamental Duties – StudyIQ",
        url: "https://www.studyiq.com/articles/fundamental-duties/",
        description: "StudyIQ breakdown of Article 51A duties, background of the 42nd Amendment, and key FAQs.",
        category: "governance"
    },
    {
        name: "Fundamental Duties of an Indian Citizen",
        url: "https://vajiramandravi.com/current-affairs/fundamental-duties-of-an-indian-citizen/",
        description: "Editorial-style note linking fundamental duties with recent current affairs and exam-ready pointers.",
        category: "governance"
    },
    {
        name: "11 Fundamental Duties – Next IAS",
        url: "https://www.nextias.com/blog/fundamental-duties/",
        description: "Next IAS article listing all 11 fundamental duties with memory aids and constitutional references.",
        category: "governance"
    },
    {
        name: "Fundamental Duties – Drishti Judiciary",
        url: "https://www.drishtijudiciary.com/to-the-point/ttp-constitution-of-india/fundamental-duties",
        description: "Point-wise coverage of Article 51A duties, their importance, and Supreme Court observations.",
        category: "governance"
    },
    {
        name: "Fundamental Duties Handbook (PDF)",
        url: "https://judiciary.karnataka.gov.in/kjablr/assets/articles/FundamentalDuties.pdf",
        description: "Karnataka Judiciary booklet detailing each fundamental duty with constitutional references.",
        category: "governance"
    },
    {
        name: "Right to Information Act, 2005",
        url: "https://rti.gov.in/",
        description: "Empowers citizens to request information from public authorities, promoting transparency and accountability in government functioning.",
        category: "governance"
    },
    {
        name: "RTI Act 2005 (Official PDF)",
        url: "https://rti.gov.in/RTI%20Act,%202005%20(Amended)-English%20Version.pdf",
        description: "Authoritative text of the amended RTI Act for reference and citation.",
        category: "governance"
    },
    {
        name: "Impact of RTI on Transparency",
        url: "http://psychologyandeducation.net/pae/index.php/pae/article/download/7787/6175",
        description: "Empirical study evaluating RTI's effect on transparency and accountability in governance.",
        category: "governance"
    },
    {
        name: "RTI & Ancient Indian Culture",
        url: "http://juniperpublishers.com/asm/pdf/ASM.MS.ID.555593.pdf",
        description: "Paper linking RTI principles with ancient Indian traditions of information sharing.",
        category: "governance"
    },
    {
        name: "RTI Dispute Resolution Mechanisms",
        url: "https://www.substantivejustice.id/index.php/sucila/article/download/122/55",
        description: "Comparative study on improving dispute resolution for public information requests.",
        category: "governance"
    },
    {
        name: "RTI Act, 2005 – SEBI",
        url: "https://www.sebi.gov.in/rti-act-2005.html",
        description: "SEBI information corner explaining RTI provisions, contact points, and disclosure obligations for market regulators.",
        category: "governance"
    },
    {
        name: "10 Laws Every Indian Should Know",
        url: "https://narendrasinghsolanki.com/2024/08/22/10-laws-every-indian-should-be-aware-of/",
        description: "Blog rundown of ten essential Indian laws, their scope, and why awareness matters for citizens.",
        category: "governance"
    },
    {
        name: "Important Rights & Laws – FreeLaw",
        url: "https://www.freelaw.in/legalarticles/Important-Rights-and-Laws-Every-Indian-should-know",
        description: "FreeLaw article highlighting key constitutional rights and everyday legal safeguards for Indians.",
        category: "governance"
    },
    {
        name: "Important Rights & Laws – Lloyd Law College",
        url: "https://www.lloydlawcollege.edu.in/blog/important-rights-and-laws-every-indian-should-know.html",
        description: "Lloyd Law College blog summarizing essential rights and protections every citizen should be aware of.",
        category: "governance"
    },
    {
        name: "19 Laws & Rights Every Indian Must Know",
        url: "https://www.vedantu.com/general-knowledge/19-laws-and-rights-must-be-known-to-every-indian",
        description: "Vedantu explainer covering nineteen crucial laws with real-life applicability.",
        category: "governance"
    },
    {
        name: "Top 10 Important Laws – Toprankers",
        url: "https://www.toprankers.com/important-laws-that-every-one-should-know",
        description: "Toprankers list highlighting ten fundamental Indian laws with exam-friendly notes.",
        category: "governance"
    },
    {
        name: "Important Rights & Laws – LinkedIn Insight",
        url: "https://www.linkedin.com/pulse/important-rights-laws-every-indian-should-know-sharma-phd-dhc-itwxc",
        description: "LinkedIn article distilling key rights and how citizens can invoke them in daily life.",
        category: "governance"
    },
    {
        name: "Know India – Fundamental Rights",
        url: "https://knowindia.india.gov.in/profile/fundamental-rights.php",
        description: "Official Know India profile describing each fundamental right with historical context.",
        category: "governance"
    },
    {
        name: "World Report 2025: India",
        url: "https://www.hrw.org/world-report/2025/country-chapters/india",
        description: "Human Rights Watch assessment covering civil liberties, minority rights, and governance trends in 2025.",
        category: "governance"
    },
    {
        name: "7 Priorities for India's Government in 2025",
        url: "https://www.youtube.com/watch?v=cIGL52QomiM",
        description: "Video explainer outlining key governance and policy priorities for the year 2025.",
        category: "governance"
    },
    {
        name: "Protection of Women from Domestic Violence Act, 2005",
        url: "https://wcd.nic.in/acts/protection-women-domestic-violence-act-2005",
        description: "Provides protection to women from domestic violence including physical, emotional, verbal, sexual, and economic abuse.",
        category: "governance"
    },
    {
        name: "Domestic Violence Act – Tamil Nadu Social Welfare",
        url: "https://www.tnsocialwelfare.tn.gov.in/en/social-legislations/protection-of-womens-from-domestic-violence-act",
        description: "State social welfare portal offering helplines, protection officer contacts, and application steps.",
        category: "governance"
    },
    {
        name: "Domestic Violence – International Perspectives",
        url: "https://research-information.bris.ac.uk/ws/files/84185199/Solanki_Gangoli_Defining_Domestic_Violence_and_Women_s_Autonomy_in_Law.pdf",
        description: "Comparative legal study on defining domestic violence and women's autonomy.",
        category: "governance"
    },
    {
        name: "Domestic Violence Act – IndiaCode Portal",
        url: "https://www.indiacode.nic.in/handle/123456789/2021",
        description: "India Code portal page with amendments, notifications, and downloads for the Act.",
        category: "governance"
    },
    {
        name: "Domestic Violence Act – Odisha Portal",
        url: "https://cdnbbsr.s3waas.gov.in/s3ec03333cb763facc6ce398ff83845f22/uploads/2024/09/2024091127.pdf",
        description: "Regional resource summarizing provisions and local support structures under the Act.",
        category: "governance"
    },
    {
        name: "Domestic Violence Act – State & NGO Partnerships",
        url: "http://ojs.pnb.ac.id/index.php/SOSHUM/article/download/1429/1095",
        description: "Research on collaborative intervention models involving state agencies and NGOs.",
        category: "governance"
    },
    {
        name: "Legal Awareness to Combat Violence",
        url: "http://www.scirp.org/journal/PaperDownload.aspx?paperID=59686",
        description: "Article emphasizing legal literacy as a tool for women facing violence.",
        category: "governance"
    },
    {
        name: "Defining Domestic Violence & Autonomy",
        url: "https://research-information.bris.ac.uk/ws/files/84185199/Solanki_Gangoli_Defining_Domestic_Violence_and_Women_s_Autonomy_in_Law.pdf",
        description: "Scholarly examination of how law conceptualizes domestic violence and women's autonomy.",
        category: "governance"
    },
    {
        name: "Domestic Violence in India – IJFMR",
        url: "https://www.ijfmr.com/papers/2024/5/29156.pdf",
        description: "Recent IJFMR paper detailing key challenges in combating domestic violence.",
        category: "governance"
    },
    {
        name: "IPV During COVID-19",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7365082/",
        description: "Medical review of intimate partner violence trends during the pandemic.",
        category: "governance"
    },
    {
        name: "Violence Against Women & Early Marriage",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8608238/",
        description: "Gynecologists’ survey on violence and early marriage in India.",
        category: "governance"
    },
    {
        name: "IPV in India – Patterns & Causes",
        url: "https://ijsra.net/sites/default/files/IJSRA-2024-0930.pdf",
        description: "Study identifying causes and prevention strategies for intimate partner violence.",
        category: "governance"
    },
    {
        name: "Help-seeking for IPV – NFHS Data",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9764516/",
        description: "Analysis of formal help-seeking patterns using NFHS-3 and NFHS-4 data.",
        category: "governance"
    },
    {
        name: "Domestic Violence Act – UN Women Database",
        url: "https://data.unwomen.org/global-database-on-violence-against-women/country-profile/India/measures/Protection%20of%20Women%20from%20Domestic%20Violence%20Act",
        description: "UN Women profile summarizing India's domestic violence legislation and enforcement status.",
        category: "governance"
    },
    {
        name: "Scheduled Caste and Scheduled Tribe (Prevention of Atrocities) Act, 1989",
        url: "https://socialjustice.gov.in/SCST/acts",
        description: "Prevents atrocities against members of Scheduled Castes and Scheduled Tribes and provides for special courts for the trial of such offenses.",
        category: "governance"
    },
    {
        name: "SC/ST (Prevention of Atrocities) Act (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Scheduled_Caste_and_Scheduled_Tribe_(Prevention_of_Atrocities)_Act,_1989",
        description: "Wikipedia coverage of objectives, offenses, and amendments to the SC/ST (PoA) Act.",
        category: "governance"
    },
    {
        name: "SC/ST (PoA) Act – India Code PDF",
        url: "http://tribal.nic.in/actRules/SCSTpoaact1989.pdf",
        description: "Full India Code PDF of the SC/ST (PoA) Act with amendments.",
        category: "governance"
    },
    {
        name: "SC/ST Act – Govt. Compendium",
        url: "https://www.indiacode.nic.in/bitstream/123456789/15338/1/scheduled_castes_and_the_scheduled_tribes.pdf",
        description: "Comprehensive compendium on SC/ST protections and provisions.",
        category: "governance"
    },
    {
        name: "PoA Act Quick Reference",
        url: "https://anagrasarkalyan.gov.in/documnts/07-07-2017-09-57-52.pdf",
        description: "Highlights key sections and procedures under the Prevention of Atrocities Act.",
        category: "governance"
    },
    {
        name: "SC/ST (PoA) Act – CVMC",
        url: "https://www.cvmc.in/about/",
        description: "Community Vigilance Monitoring Committee page outlining awareness initiatives and grievance support under the Act.",
        category: "governance"
    },
    {
        name: "SC/ST (PoA) Act – Vajiram & Ravi",
        url: "https://vajiramandravi.com/current-affairs/scheduled-caste-and-scheduled-tribe-prevention-of-atrocities-act-1989/",
        description: "Current affairs summary highlighting recent amendments, statistics, and exam angles.",
        category: "governance"
    },
    {
        name: "Diversity & Inclusion for Innovation-led Growth",
        url: "https://www.qeios.com/read/XZUPSA/pdf",
        description: "Research paper discussing inclusive policies that spur innovation in Indian organizations.",
        category: "governance"
    },
    {
        name: "National Public Health Act – Need for Legislation",
        url: "https://www.ijfmr.com/papers/2023/3/4029.pdf",
        description: "Policy paper arguing for a comprehensive national public health law in India.",
        category: "governance"
    },
    {
        name: "SDG-5: Gender Equality Progress & Hurdles",
        url: "https://www.ijfmr.com/papers/2024/2/16046.pdf",
        description: "IJFMR analysis of India's progress and challenges toward Sustainable Development Goal 5.",
        category: "governance"
    },
    {
        name: "Impact of RTI on Transparency",
        url: "http://psychologyandeducation.net/pae/index.php/pae/article/download/7787/6175",
        description: "Empirical study evaluating RTI's effect on transparency and accountability in governance.",
        category: "governance"
    },
    {
        name: "Climate Change Policy – G20 Presidency",
        url: "https://www.ijfmr.com/papers/2023/3/3695.pdf",
        description: "Paper examining India's climate commitments and opportunities during its G20 presidency.",
        category: "governance"
    },
    {
        name: "India's COVID-19 Resurgence – Urgent Actions",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8148651/",
        description: "Medical commentary recommending governance and health-system measures during the 2021 wave.",
        category: "governance"
    },
    {
        name: "Consumer Protection Act, 2019",
        url: "https://consumeraffairs.gov.in/act-and-rules/consumer-protection-act",
        description: "Protects consumers from unfair trade practices and establishes consumer dispute redressal commissions at district, state, and national levels.",
        category: "governance"
    },
    {
        name: "Consumer Protection Act – 2025 Amendments",
        url: "https://sklegalconsultancy.in/consumer-protection-act-2025/",
        description: "SK Legal explainer on the latest consumer protection amendments, new penalties, and e-commerce obligations.",
        category: "governance"
    },
    {
        name: "Consumer Protection Act in India – STA Law",
        url: "https://www.stalawfirm.com/en/blogs/view/consumer-protection-act-in-india.html",
        description: "Law firm blog covering consumer dispute forums, filing process, and recent case studies.",
        category: "governance"
    },
    {
        name: "Consumer Protection Law in Digital Age",
        url: "https://acr-journal.com/article/consumer-protection-law-in-india-challenges-and-prospects-in-the-digital-age-1544/",
        description: "Academic review discussing consumer protection enforcement amid rapid digitization.",
        category: "governance"
    },
    {
        name: "Consumer Protection Acts Portal",
        url: "https://consumeraffairs.gov.in/pages/consumer-protection-acts",
        description: "Official list of all consumer protection laws, rules, and notifications.",
        category: "governance"
    },
    {
        name: "World Consumer Rights Day 2025",
        url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025314520301.pdf",
        description: "PIB note on the 2025 theme and initiatives for consumer rights.",
        category: "governance"
    },
    {
        name: "E-Commerce Laws in India (2025 Guide)",
        url: "https://www.lloydlawcollege.edu.in/blog/ecommerce-laws-india-2025-consumer-guide.html",
        description: "Lloyd Law College guide detailing 2025 consumer protections for online marketplaces and digital sellers.",
        category: "governance"
    },
    {
        name: "Prevention of Corruption Act, 1988",
        url: "https://www.indiacode.nic.in/bitstream/123456789/15302/1/pc_act,_1988.pdf",
        description: "An Act to consolidate and amend the law relating to the prevention of corruption and for matters connected therewith.",
        category: "governance"
    },
    {
        name: "Anti-Corruption Laws Compendium",
        url: "https://www.mcrhrdi.gov.in/Group12012/Anti-Corruption%20Laws%20in%20India.pdf",
        description: "Training compendium summarizing India's anti-corruption statutes and procedures.",
        category: "governance"
    },
    {
        name: "Prevention of Corruption Act (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Prevention_of_Corruption_Act,_1988",
        description: "Wikipedia summary covering the statute's evolution, key amendments, and enforcement agencies.",
        category: "governance"
    },
    {
        name: "Corruption Laws in India – PRS",
        url: "https://prsindia.org/files/parliament/discussion_papers/1302844978_PRS%20Note%20on%20corruption%20laws.pdf",
        description: "PRS legislative brief comparing PCA with allied anti-corruption laws and proposed reforms.",
        category: "governance"
    },
    {
        name: "Environment Protection Act, 1986",
        url: "https://www.indiacode.nic.in/bitstream/123456789/4316/1/ep_act_1986.pdf",
        description: "An Act to provide for the protection and improvement of environment and for matters connected therewith.",
        category: "governance"
    },
    {
        name: "Environment (Protection) Act PDF",
        url: "https://www.indiacode.nic.in/bitstream/123456789/6196/1/the_environment_protection_act,1986.pdf",
        description: "Alternate India Code PDF for quick reference to EPA provisions.",
        category: "governance"
    },
    {
        name: "Environment Protection Act (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Environment_Protection_Act,_1986",
        description: "Wikipedia entry outlining the Act's background, powers, and implementation timeline.",
        category: "governance"
    },
    {
        name: "Environment Act – Greenleaf Envirotech",
        url: "https://greenleafenvirotech.in/the-umbrella-act-environment-protection-act-1986/",
        description: "Article explaining why the EPA is called the umbrella legislation and how industries must comply.",
        category: "governance"
    },
    {
        name: "Environment Act – iPleaders",
        url: "https://blog.ipleaders.in/environment-protection-act-1986-2/",
        description: "Detailed legal analysis of EPA provisions, penalties, and landmark judgments.",
        category: "governance"
    },
    {
        name: "Environment Act – Drishti IAS",
        url: "https://www.drishtiias.com/paper3/environment-protection-act-1986",
        description: "UPSC-oriented note summarizing salient features, amendments, and exam pointers.",
        category: "governance"
    },
    // Employment
    {
        name: "Mahatma Gandhi NREGA (MGNREGA)",
        url: "https://nrega.nic.in/",
        description: "Guarantees 100 days of wage employment in a financial year to rural households whose adult members volunteer to do unskilled manual work.",
        category: "employers"
    },
    {
        name: "MGNREGA – Wikipedia",
        url: "https://en.wikipedia.org/wiki/Mahatma_Gandhi_National_Rural_Employment_Guarantee_Act,_2005",
        description: "Wikipedia entry covering the origins, funding, and impact assessments of the MGNREGA programme.",
        category: "employment"
    },
    {
        name: "MGNREGA – Jamshedpur District",
        url: "https://jamshedpur.nic.in/scheme/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega/",
        description: "District portal detailing eligibility, works undertaken, and contact info for MGNREGA implementation in Jamshedpur.",
        category: "employment"
    },
    {
        name: "MGNREGA – Uttarakhand",
        url: "https://ukrd.uk.gov.in/scheme/mahatma-gandhi-national-rural-employment-guarantee-act/",
        description: "Uttarakhand Rural Development portal describing scheme benefits, process, and status tracking.",
        category: "employment"
    },
    {
        name: "MGNREGS – Haryana",
        url: "https://haryanarural.gov.in/mahatma-gandhi-national-rural-employment-guarantee-scheme-mgnregs/",
        description: "Haryana rural portal summarizing guidelines, circulars, and progress dashboards for the scheme.",
        category: "employment"
    },
    {
        name: "MGNREGA – Tamil Nadu Rural Development",
        url: "https://www.tnrd.tn.gov.in/schemes/cen_nrega_13.html",
        description: "Tamil Nadu Rural Development page with scheme overview, job card info, and district-level assets.",
        category: "employment"
    },
    {
        name: "Minimum Wages Act, 1948",
        url: "https://labour.gov.in/wage-policy",
        description: "Fixes minimum rates of wages in certain employments to prevent exploitation of workers and ensure a minimum standard of living.",
        category: "employment"
    },
    {
        name: "Rights under Minimum Wages Act (PDF)",
        url: "https://cnlu.ac.in/wp-content/uploads/2025/04/Rights-Of-Employees-Employer-In-Reference-With-Minimum-Wages-Act-1948-by-Kalp-Aggarwal.pdf",
        description: "CNLU research paper detailing rights and obligations of employees and employers under the Act.",
        category: "employment"
    },
    {
        name: "Minimum Wages & Salary Structures – India Guide",
        url: "https://www.india-briefing.com/doing-business-guide/india/human-resources-and-payroll/minimum-wage",
        description: "India Briefing guide explaining minimum wage bands, compliance steps, and payroll structuring.",
        category: "employment"
    },
    {
        name: "Minimum Wages in India – iPleaders",
        url: "https://blog.ipleaders.in/minimum-salary-in-india-as-per-labour-law/",
        description: "Article summarizing minimum wage applicability across sectors and states with legal references.",
        category: "employment"
    },
    {
        name: "Minimum Wages Act 1948 – ClearTax",
        url: "https://cleartax.in/s/minimum-wages-act",
        description: "ClearTax explainer covering rules, applicability, and penalties for non-compliance.",
        category: "employment"
    },
    {
        name: "Employees' Provident Fund (EPF)",
        url: "https://www.epfindia.gov.in/",
        description: "Retirement benefits scheme for employees in the organized sector providing financial security during retirement.",
        category: "employment"
    },
    {
        name: "Employees' State Insurance (ESI)",
        url: "https://www.esic.nic.in/",
        description: "Self-financing social security and health insurance scheme for Indian workers providing medical and cash benefits.",
        category: "employment"
    },
    {
        name: "Payment of Gratuity Act, 1972",
        url: "https://labour.gov.in/payment-gratuity-act-1972-0",
        description: "Provides for payment of gratuity to employees after they complete five years of continuous service in an establishment.",
        category: "employment"
    },
    // Technology & Education
    {
        name: "Digital India",
        url: "https://digitalindia.gov.in/",
        description: "A flagship program to transform India into a digitally empowered society and knowledge economy.",
        category: "technology"
    },
    {
        name: "SWAYAM (Study Webs of Active Learning)",
        url: "https://swayam.gov.in/",
        description: "Offers online courses from school to post-graduation level for students, teachers, and lifelong learners.",
        category: "students"
    },
    {
        name: "Aadhaar",
        url: "https://uidai.gov.in/",
        description: "A 12-digit unique identity number issued to Indian residents based on their biometric and demographic data.",
        category: "technology"
    },
    {
        name: "Aadhaar Biometric Authentication – Protean",
        url: "https://www.proteantech.in/articles/aadhaar-biometric-authentication-02-06-2025/",
        description: "Article describing how Aadhaar-based biometric authentication is modernizing service delivery.",
        category: "technology"
    },
    {
        name: "Aadhaar Risks – PMC Article",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5741784/",
        description: "Scholarly critique discussing privacy and exclusion concerns in Aadhaar implementation.",
        category: "technology"
    },
    {
        name: "Aadhaar Act 2016 (PDF)",
        url: "https://uidai.gov.in/images/Aadhaar_Act_2016_as_amended.pdf",
        description: "Official PDF of the Aadhaar Act as amended, including authentication and data protection clauses.",
        category: "technology"
    },
    {
        name: "UIDAI Biometric Devices",
        url: "https://uidai.gov.in/en/ecosystem/authentication-devices-documents/biometric-devices.html",
        description: "UIDAI page listing certified biometric devices and specifications for authentication ecosystem partners.",
        category: "technology"
    },
    {
        name: "Aadhaar Press Release – PIB",
        url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2067940",
        description: "PIB note highlighting Aadhaar's scale, innovations, and social impact metrics.",
        category: "technology"
    },
    {
        name: "Make in India – Overview PDF",
        url: "https://mea.gov.in/Images/attach/Make_in_India_Initiative.pdf",
        description: "MEA brochure detailing objectives, focus sectors, and investment facilitation under Make in India.",
        category: "technology"
    },
    {
        name: "Make in India – PIB Press Note",
        url: "https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=153203&ModuleId=3",
        description: "PIB note on reforms accelerating India's manufacturing competitiveness.",
        category: "technology"
    },
    {
        name: "Make in India – PM India Portal",
        url: "https://www.pmindia.gov.in/en/major_initiatives/make-in-india/",
        description: "Prime Minister's website summarizing achievements, policy pillars, and investor resources.",
        category: "technology"
    },
    {
        name: "Make in India (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Make_in_India",
        description: "Wikipedia article covering program history, milestones, and critiques.",
        category: "technology"
    },
    {
        name: "Make in India – IBEF",
        url: "https://www.ibef.org/economy/make-in-india",
        description: "IBEF insight on sector-wise opportunities, FDI flows, and state initiatives under Make in India.",
        category: "technology"
    },
    {
        name: "Make in India – BYJU'S",
        url: "https://byjus.com/free-ias-prep/make-in-india/",
        description: "BYJU'S UPSC prep note detailing objectives, advantages, and challenges of the Make in India mission.",
        category: "technology"
    },
    {
        name: "National Education Policy 2020 – Opportunities",
        url: "https://www.ijfmr.com/papers/2023/3/4133.pdf",
        description: "Paper analyzing opportunities and challenges in rolling out NEP 2020 reforms.",
        category: "technology"
    },
    {
        name: "National Digital Health Mission (NDHM)",
        url: "https://ndhm.gov.in/",
        description: "Aims to create a national digital health ecosystem that supports universal health coverage in an efficient, accessible, and affordable manner.",
        category: "technology"
    },
    // Citizen Services
    {
        name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
        url: "https://pmjdy.gov.in/",
        description: "National Mission for Financial Inclusion to ensure access to financial services like banking, insurance, and pension.",
        category: "welfare"
    },
    {
        name: "PMJDY (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Pradhan_Mantri_Jan_Dhan_Yojana",
        description: "Wikipedia summary covering scheme launch, coverage stats, and milestones.",
        category: "citizen"
    },
    {
        name: "11 Years of PMJDY – PIB",
        url: "https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=155102&ModuleId=3",
        description: "PIB note highlighting financial inclusion gains and new features after 11 years of PMJDY.",
        category: "citizen"
    },
    {
        name: "PMJDY – PM India Portal",
        url: "https://www.pmindia.gov.in/en/major_initiatives/pradhan-mantri-jan-dhan-yojana/",
        description: "Prime Minister's site detailing mission pillars, achievements, and citizen benefits.",
        category: "citizen"
    },
    {
        name: "PMJDY Scheme Details",
        url: "https://www.pmjdy.gov.in/scheme",
        description: "Official scheme page covering eligibility, account features, and insurance covers.",
        category: "citizen"
    },
    {
        name: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)",
        url: "https://pmjay.gov.in/",
        description: "World's largest health insurance scheme providing health coverage of ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
        category: "welfare"
    },
    {
        name: "Goods and Services Tax (GST)",
        url: "https://www.gst.gov.in/",
        description: "A comprehensive indirect tax on the supply of goods and services throughout India, replacing multiple cascading taxes.",
        category: "citizen"
    },
    {
        name: "GST Collection Analysis FY 2022-23",
        url: "https://www.ijfmr.com/papers/2023/5/7198.pdf",
        description: "Research paper analyzing GST collections, sectoral contributions, and compliance trends.",
        category: "citizen"
    },
    {
        name: "One Nation One Tax – GST Impact",
        url: "https://www.journals.resaim.com/ijresm/article/download/391/364",
        description: "Academic article reviewing GST's macroeconomic impact and implementation challenges.",
        category: "citizen"
    },
    {
        name: "India Goods and Services Tax – Guide",
        url: "https://www.india-briefing.com/doing-business-guide/india/taxation-and-accounting/country-wise-tax-structure/goods-and-services-tax-gst",
        description: "India Briefing guide on GST registration, filing timelines, and compliance essentials for businesses.",
        category: "citizen"
    },
    {
        name: "GST Law Explained – ClearTax",
        url: "https://cleartax.in/s/gst-law-goods-and-services-tax",
        description: "ClearTax explainer covering GST rates, returns, e-invoicing, and penalties.",
        category: "citizen"
    },
    {
        name: "Pradhan Mantri Awas Yojana (PMAY)",
        url: "https://pmaymis.gov.in/",
        description: "Housing for All by 2022 mission providing affordable housing to the urban and rural poor.",
        category: "citizen"
    },
    {
        name: "Sukanya Samriddhi Yojana (SSY)",
        url: "https://www.india.gov.in/spotlight/sukanya-samriddhi-account",
        description: "Small savings scheme for the girl child that encourages parents to build a fund for the future education and marriage expenses.",
        category: "citizen"
    },
    {
        name: "Pradhan Mantri Mudra Yojana (PMMY)",
        url: "https://www.mudra.org.in/",
        description: "Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income-generating activities.",
        category: "entrepreneurs"
    },
    {
        name: "Atal Pension Yojana (APY)",
        url: "https://www.jansamarth.in/at/apy",
        description: "Pension scheme focused on the unorganized sector workers to provide them with a fixed pension after 60 years of age.",
        category: "citizen"
    },
    {
        name: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
        url: "https://www.jansuraksha.gov.in/",
        description: "Life insurance cover of ₹2 lakhs in case of death due to any reason for just ₹436 per year premium.",
        category: "citizen"
    },
    {
        name: "Stand Up India Scheme",
        url: "https://www.standupmitra.in/",
        description: "Facilitates bank loans between ₹10 lakh and ₹1 crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise.",
        category: "entrepreneurs"
    },
    {
        name: "myScheme Portal",
        url: "https://www.myscheme.gov.in",
        description: "Government meta-portal that personalizes and surfaces eligible central and state schemes for citizens.",
        category: "citizen"
    },
    {
        name: "Income Tax Compliance Requirements",
        url: "https://www.kanakkupillai.com/learn/major-compliance-requirements-under-income-tax-india/",
        description: "Guide outlining key income-tax filings, due dates, and documentation for individuals and SMEs.",
        category: "citizen"
    },
    {
        name: "Indian Tax Law Penalties Overview",
        url: "https://www.ricago.com/blog/indian-tax-law-penalties-an-evaluation-of-compliance-risk",
        description: "Article summarizing major penalty provisions under the Income Tax Act and how to mitigate compliance risk.",
        category: "citizen"
    },
    {
        name: "Non-Resident Individual Guide (AY 2025-26)",
        url: "http://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0",
        description: "Income Tax portal help page clarifying filing categories and forms for NRIs for AY 2025-26.",
        category: "citizen"
    },
    {
        name: "Motor Vehicles Act, 1988 – Complete Guide",
        url: "https://www.royalsundaram.in/motor-101/rto/indian-motor-vehicles-act",
        description: "Royal Sundaram explainer covering licensing rules, traffic offenses, and insurance requirements under the MV Act.",
        category: "citizen"
    },
    {
        name: "Motor Vehicles Act (Wikipedia)",
        url: "https://en.wikipedia.org/wiki/Motor_Vehicles_Act",
        description: "Wikipedia entry outlining the Motor Vehicles Act evolution and major amendments including 2019 update.",
        category: "citizen"
    },
    {
        name: "Motor Vehicles Act 2019 – Reliance General",
        url: "https://www.reliancegeneral.co.in/insurance/knowledge-center/blogs/motor-vehicle-act-2019-traffic-violation-rules-and-fines.aspx",
        description: "Reliance General blog summarizing updated penalties and traffic violation rules post-2019 amendment.",
        category: "citizen"
    },
    {
        name: "Motor Vehicles Act – iPleaders",
        url: "https://blog.ipleaders.in/motor-vehicle-act-1988/",
        description: "Comprehensive breakdown of MV Act provisions, authorities, and case law.",
        category: "citizen"
    },
    {
        name: "Motor Vehicles Act – Paytm Guide",
        url: "https://paytm.com/blog/driving-licence/motor-vehicles-act-1988/",
        description: "Paytm guide listing common traffic offenses, fines, and compliance tips for drivers.",
        category: "citizen"
    },
    {
        name: "Pradhan Mantri Kisan Maan Dhan Yojana (PM-KMY)",
        url: "https://pmkmy.gov.in/",
        description: "Pension scheme for all landholding Small and Marginal Farmers (SMFs) in the country to provide them with a minimum pension of ₹3,000 per month.",
        category: "citizen"
    },
    {
        name: "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",
        url: "https://maandhan.in/shramyogi",
        description: "Pension scheme for unorganized sector workers providing them with an assured monthly pension of ₹3,000 from the age of 60 years.",
        category: "welfare"
    },
    
    // Karnataka State Portals
    {
        name: "BESCOM - Bangalore Electricity Supply Company",
        url: "https://www.bescom.co.in/",
        description: "Online electricity bill payment, new connection, complaint registration, and power outage reporting for Bangalore.",
        category: "karnataka-electricity"
    },
    {
        name: "BESCOM Complaint Portal",
        url: "https://www.bescom.co.in/en/complaint-registration",
        description: "Register complaints for power outages, billing issues, meter problems, and track complaint status online.",
        category: "karnataka-electricity"
    },
    {
        name: "BMTC - Bangalore Metropolitan Transport Corporation",
        url: "https://www.mybmtc.com/",
        description: "Bus pass services, route information, timings, and online ticket booking for Bangalore city buses.",
        category: "karnataka-transport"
    },
    {
        name: "KSRTC - Karnataka State Road Transport Corporation",
        url: "https://www.ksrtc.in/",
        description: "Online bus ticket booking, route information, and schedules for Karnataka state transport buses.",
        category: "karnataka-transport"
    },
    {
        name: "Karnataka One - Citizen Services Portal",
        url: "https://www.karnataka.gov.in/",
        description: "Unified portal for all Karnataka government services including certificates, licenses, and welfare schemes.",
        category: "karnataka-services"
    },
    {
        name: "Sakala Services Karnataka",
        url: "https://sakala.karnataka.gov.in/",
        description: "Time-bound delivery of government services including certificates, licenses, and various applications.",
        category: "karnataka-services"
    },
    {
        name: "Bhoomi - Karnataka Land Records",
        url: "https://landrecords.karnataka.gov.in/",
        description: "View and download land records, RTC (Record of Rights), mutation status, and property documents.",
        category: "karnataka-land"
    },
    {
        name: "Karnataka Transport Department",
        url: "https://transport.karnataka.gov.in/",
        description: "Driving license, vehicle registration, road tax payment, and transport-related services.",
        category: "karnataka-services"
    },
    
    // Defense Services
    {
        name: "Indian Army Recruitment",
        url: "https://joinindianarmy.nic.in/",
        description: "Join Indian Army - recruitment notifications, online applications, admit cards, and results for various posts.",
        category: "defense-army"
    },
    {
        name: "Indian Navy Recruitment",
        url: "https://www.joinindiannavy.gov.in/",
        description: "Indian Navy recruitment portal for officers and sailors, including application process and eligibility criteria.",
        category: "defense-navy"
    },
    {
        name: "Indian Air Force Recruitment",
        url: "https://indianairforce.nic.in/",
        description: "Join Indian Air Force - career opportunities, recruitment notifications, and online application portal.",
        category: "defense-airforce"
    },
    {
        name: "Ex-Servicemen Contributory Health Scheme (ECHS)",
        url: "https://echs.gov.in/",
        description: "Healthcare scheme for ex-servicemen and their dependents providing comprehensive medical facilities.",
        category: "defense-welfare"
    },
    
    // Educational Schemes
    {
        name: "National Scholarship Portal",
        url: "https://scholarships.gov.in/",
        description: "One-stop solution for various scholarships provided by Central and State Governments for students.",
        category: "students"
    },
    {
        name: "PM Scholarship Scheme",
        url: "https://www.ksb.gov.in/",
        description: "Scholarships for wards of ex-servicemen, ex-coast guard personnel, and police personnel killed in action.",
        category: "students"
    },
    {
        name: "Post Matric Scholarship for SC Students",
        url: "https://scholarships.gov.in/",
        description: "Financial assistance to SC students studying in post-matriculation or post-secondary stages.",
        category: "students"
    },
    {
        name: "Pre-Matric Scholarship for Minorities",
        url: "https://scholarships.gov.in/",
        description: "Scholarship scheme for students belonging to minority communities studying in classes I to X.",
        category: "students"
    },
    {
        name: "Merit-cum-Means Scholarship",
        url: "https://scholarships.gov.in/",
        description: "Scholarship for economically weaker sections of minority communities pursuing professional and technical courses.",
        category: "students"
    },
    {
        name: "AICTE Pragati Scholarship for Girls",
        url: "https://www.aicte-india.org/",
        description: "Scholarship for girl students pursuing technical education in AICTE approved institutions.",
        category: "students"
    },
    {
        name: "UGC NET - National Eligibility Test",
        url: "https://ugcnet.nta.nic.in/",
        description: "National level examination for determining eligibility for Assistant Professor and JRF in Indian universities.",
        category: "students"
    },
    {
        name: "NEET - National Eligibility cum Entrance Test",
        url: "https://neet.nta.nic.in/",
        description: "All India entrance examination for admission to undergraduate medical courses in India.",
        category: "students"
    },
    {
        name: "JEE Main - Joint Entrance Examination",
        url: "https://jeemain.nta.nic.in/",
        description: "National level engineering entrance exam for admission to NITs, IIITs, and other technical institutions.",
        category: "students"
    },
    
    // Farmer Schemes
    {
        name: "PM-KISAN - Pradhan Mantri Kisan Samman Nidhi",
        url: "https://pmkisan.gov.in/",
        description: "Income support scheme providing ₹6,000 per year to all farmer families in three equal installments.",
        category: "welfare"
    },
    {
        name: "Kisan Credit Card (KCC)",
        url: "https://www.india.gov.in/spotlight/kisan-credit-card-kcc",
        description: "Credit facility for farmers to meet short-term credit requirements for cultivation and other needs.",
        category: "entrepreneurs"
    },
    {
        name: "PM Fasal Bima Yojana",
        url: "https://pmfby.gov.in/",
        description: "Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.",
        category: "welfare"
    },
    {
        name: "Soil Health Card Scheme",
        url: "https://soilhealth.dac.gov.in/",
        description: "Provides soil health cards to farmers with information on nutrient status and recommendations.",
        category: "entrepreneurs"
    },
    {
        name: "e-NAM - National Agriculture Market",
        url: "https://www.enam.gov.in/",
        description: "Online trading platform for agricultural commodities connecting farmers with buyers across India.",
        category: "entrepreneurs"
    },
    {
        name: "Kisan Call Centre",
        url: "https://mkisan.gov.in/",
        description: "Toll-free helpline (1800-180-1551) providing agricultural advice and information to farmers.",
        category: "entrepreneurs"
    },
    
    // Backward Classes & Social Welfare
    {
        name: "National Commission for Backward Classes",
        url: "https://ncbc.nic.in/",
        description: "Constitutional body for safeguarding rights and interests of socially and educationally backward classes.",
        category: "governance"
    },
    {
        name: "Post Matric Scholarship for OBC Students",
        url: "https://scholarships.gov.in/",
        description: "Financial assistance to OBC students for pursuing post-matriculation studies.",
        category: "students"
    },
    {
        name: "Dr. Ambedkar Central Sector Scheme",
        url: "https://www.socialjustice.gov.in/",
        description: "Interest subsidy on educational loans for OBC students pursuing higher education.",
        category: "students"
    },
    {
        name: "National Overseas Scholarship for SC Students",
        url: "https://www.socialjustice.gov.in/",
        description: "Financial assistance for SC students to pursue higher education abroad.",
        category: "students"
    },
    {
        name: "Pre-Matric Scholarship for SC Students",
        url: "https://scholarships.gov.in/",
        description: "Scholarship for SC students studying in classes IX and X to reduce dropout rates.",
        category: "students"
    },
    
    // Identity Documents & Services
    {
        name: "Aadhaar - UIDAI Portal",
        url: "https://uidai.gov.in/",
        description: "Apply for new Aadhaar, update details, download e-Aadhaar, and check enrollment status.",
        category: "id-aadhaar"
    },
    {
        name: "Aadhaar Update Online",
        url: "https://myaadhaar.uidai.gov.in/",
        description: "Update Aadhaar details online including address, mobile number, email, and biometric information.",
        category: "id-aadhaar"
    },
    {
        name: "PAN Card - NSDL Portal",
        url: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html",
        description: "Apply for new PAN card, make corrections, and track application status online.",
        category: "id-pan"
    },
    {
        name: "PAN Card - UTI Portal",
        url: "https://www.utiitsl.com/UTIITSL_SITE/",
        description: "Alternative portal for PAN card application, reprint, and correction services.",
        category: "id-pan"
    },
    {
        name: "Voter ID - National Voters Service Portal",
        url: "https://www.nvsp.in/",
        description: "Apply for new voter ID, make corrections, track application, and search your name in electoral roll.",
        category: "id-voter"
    },
    {
        name: "Passport Seva - Passport Application",
        url: "https://www.passportindia.gov.in/",
        description: "Apply for new passport, renewal, and track application status through Passport Seva Kendra.",
        category: "id-passport"
    },
    {
        name: "Driving License Online Application",
        url: "https://parivahan.gov.in/parivahan/",
        description: "Apply for learning license, permanent driving license, and renewal services online.",
        category: "id-driving"
    },
    {
        name: "Vehicle Registration - Parivahan",
        url: "https://vahan.parivahan.gov.in/",
        description: "Vehicle registration, RC transfer, duplicate RC, and vehicle information services.",
        category: "id-driving"
    },
    
    // Additional Important Portals
    {
        name: "DigiLocker - Digital Document Storage",
        url: "https://www.digilocker.gov.in/",
        description: "Store and access important documents like Aadhaar, PAN, driving license digitally.",
        category: "digital-digilocker"
    },
    {
        name: "UMANG - Unified Mobile App",
        url: "https://web.umang.gov.in/",
        description: "Single platform to access over 1,200 central and state government services.",
        category: "digital-umang"
    },
    {
        name: "e-District Services",
        url: "https://edistrict.gov.in/",
        description: "Online application for various certificates like birth, death, income, caste, and domicile.",
        category: "digital-edistrict"
    },
    {
        name: "Income Tax e-Filing Portal",
        url: "https://www.incometax.gov.in/",
        description: "File income tax returns, view tax credit, download Form 16, and track refund status.",
        category: "digital-edistrict"
    },
    {
        name: "EPFO - Employee Provident Fund",
        url: "https://www.epfindia.gov.in/",
        description: "Check PF balance, withdraw PF online, transfer PF, and update KYC details.",
        category: "employment-epfo"
    },
    {
        name: "ESIC - Employee State Insurance",
        url: "https://www.esic.nic.in/",
        description: "Medical and cash benefits for employees, online registration, and claim services.",
        category: "employment-epfo"
    },
    {
        name: "Startup India",
        url: "https://www.startupindia.gov.in/",
        description: "Register your startup, access funding, mentorship, and various benefits for entrepreneurs.",
        category: "business-startup"
    },
    {
        name: "MSME Registration - Udyam",
        url: "https://udyamregistration.gov.in/",
        description: "Online registration for Micro, Small and Medium Enterprises with various benefits.",
        category: "business-msme"
    },
    {
        name: "GeM - Government e-Marketplace",
        url: "https://gem.gov.in/",
        description: "Online marketplace for government procurement of goods and services.",
        category: "business-msme"
    },
    {
        name: "National Career Service Portal",
        url: "https://www.ncs.gov.in/",
        description: "Job search, career counseling, vocational guidance, and skill development information.",
        category: "employment-jobs"
    },
    {
        name: "Skill India - NSDC",
        url: "https://www.skillindia.gov.in/",
        description: "Skill development programs, training courses, and certification for employability.",
        category: "education-skill"
    },
    {
        name: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
        url: "https://www.pmkvyofficial.org/",
        description: "Skill training program with monetary rewards for youth to enhance employability.",
        category: "education-skill"
    },
    {
        name: "National Health Portal",
        url: "https://www.nhp.gov.in/",
        description: "Comprehensive health information, disease prevention, and wellness resources.",
        category: "welfare-health"
    },
    {
        name: "Co-WIN - COVID Vaccination",
        url: "https://www.cowin.gov.in/",
        description: "Register for COVID-19 vaccination, book slots, and download vaccination certificate.",
        category: "welfare-health"
    },
    {
        name: "Jal Jeevan Mission",
        url: "https://jaljeevanmission.gov.in/",
        description: "Providing functional household tap connection to every rural household by 2024.",
        category: "welfare"
    },
    {
        name: "Swachh Bharat Mission",
        url: "https://swachhbharatmission.gov.in/",
        description: "Clean India campaign for sanitation, waste management, and toilet construction.",
        category: "welfare"
    },
    {
        name: "Beti Bachao Beti Padhao",
        url: "https://wcd.nic.in/bbbp-schemes",
        description: "Campaign to address declining child sex ratio and promote education for girl child.",
        category: "welfare"
    },
    {
        name: "Sukanya Samriddhi Yojana",
        url: "https://www.india.gov.in/spotlight/sukanya-samriddhi-account",
        description: "Small savings scheme for girl child with attractive interest rates and tax benefits.",
        category: "welfare"
    },

    // Grievance Redressal & Citizen Services
    {
        name: "CPGRAMS - Centralized Public Grievance Redress and Monitoring System",
        url: "https://pgportal.gov.in/",
        description: "Central portal for lodging and tracking grievances against any government department. Citizens can submit complaints online and monitor their status in real-time.",
        category: "governance-grievance"
    },
    {
        name: "myScheme Portal - Scheme Eligibility Checker",
        url: "https://www.myscheme.gov.in/",
        description: "One-stop platform to discover government schemes you're eligible for. Answer simple questions about your profile and get personalized scheme recommendations across education, health, agriculture, and social welfare.",
        category: "welfare-schemes"
    },
    {
        name: "National Legal Services Authority (NALSA)",
        url: "https://nalsa.gov.in/",
        description: "Free legal aid and assistance for marginalized sections of society including women, children, SC/ST, persons with disabilities, and those below poverty line. Access to legal advice, representation, and awareness programs.",
        category: "governance-legal"
    },
    {
        name: "IndiaFilings - How-to Guides for Government Services",
        url: "https://www.indiafilings.com/learn/",
        description: "Comprehensive step-by-step guides for common government services including company registration, GST filing, trademark registration, PAN card application, and more. Practical tutorials with document checklists.",
        category: "digital-guides"
    },
    {
        name: "ClearTax - Tax Filing & Government Service Guides",
        url: "https://cleartax.in/s/",
        description: "Easy-to-follow guides for income tax filing, GST registration, PAN card services, Aadhaar updates, and other financial compliance. Includes calculators, forms, and deadline reminders.",
        category: "digital-guides"
    },
    {
        name: "State Legal Services Authorities",
        url: "https://nalsa.gov.in/state-legal-services-authority",
        description: "Directory of state-wise legal services authorities providing free legal aid, Lok Adalats (people's courts), legal awareness camps, and assistance in settling disputes.",
        category: "governance-legal"
    },
    {
        name: "Tele-Law Services",
        url: "https://doj.gov.in/tele-law/",
        description: "Free legal advice through video conferencing at Common Service Centers (CSCs). Connect with panel lawyers for consultation on civil, criminal, and revenue matters.",
        category: "governance-legal"
    },
    {
        name: "Nyaya Bandhu - Pro Bono Legal Services",
        url: "https://doj.gov.in/nyaya-bandhu/",
        description: "Mobile app connecting citizens with volunteer lawyers for free legal advice. Available in multiple languages with features for document sharing and case tracking.",
        category: "governance-legal"
    },
    {
        name: "Grievance Redressal - Ministry Wise",
        url: "https://www.india.gov.in/grievance-redressal",
        description: "Directory of grievance redressal mechanisms across all central government ministries and departments. Find the right authority to address your specific complaint.",
        category: "governance-grievance"
    },
    {
        name: "National Consumer Helpline (NCH)",
        url: "https://consumerhelpline.gov.in/",
        description: "Register consumer complaints against defective products, deficient services, unfair trade practices. Track complaint status, get telephonic assistance (1800-11-4000), and access consumer rights information.",
        category: "governance-grievance",
        badge: "TRENDING"
    },
    {
        name: "Banking Ombudsman Scheme",
        url: "https://cms.rbi.org.in/",
        description: "File complaints against banks for deficiency in banking services, ATM issues, credit card disputes, loan problems, and unauthorized transactions. Free grievance redressal mechanism by RBI.",
        category: "governance-grievance"
    },
    {
        name: "SCORES - SEBI Complaints Redress System",
        url: "https://scores.gov.in/",
        description: "Lodge complaints against stock brokers, depository participants, mutual funds, and other market intermediaries. Track complaint status and get resolution from SEBI.",
        category: "governance-grievance"
    },
    {
        name: "IGMS - Integrated Grievance Management System (Railways)",
        url: "https://railmadad.indianrailways.gov.in/",
        description: "Report railway-related complaints including train delays, cleanliness issues, catering problems, ticket booking issues, and staff behavior. Real-time complaint tracking and resolution.",
        category: "governance-grievance"
    },
    {
        name: "Telecom Consumer Complaints - DoT",
        url: "https://pgportal.gov.in/",
        description: "File complaints about mobile services, broadband issues, billing disputes, call drops, network problems, and unauthorized charges. Escalate to TRAI if unresolved.",
        category: "governance-grievance"
    },
    {
        name: "Women Helpline - 181",
        url: "https://wcd.nic.in/schemes/women-helpline-scheme",
        description: "24x7 helpline for women in distress. Report domestic violence, harassment, abuse, trafficking. Get emergency support, counseling, legal aid, and shelter assistance.",
        category: "governance-grievance",
        badge: "NEW"
    },
    {
        name: "Cyber Crime Portal",
        url: "https://cybercrime.gov.in/",
        description: "Report cyber crimes including online fraud, hacking, identity theft, social media crimes, ransomware, child pornography, and cyber bullying. Track complaint status online.",
        category: "governance-grievance",
        badge: "TRENDING"
    },
    {
        name: "National Commission for Women (NCW)",
        url: "https://ncw.nic.in/",
        description: "File complaints related to women's rights violations, workplace harassment, domestic violence, dowry harassment, and gender discrimination. Online complaint registration and tracking.",
        category: "governance-grievance"
    },
    {
        name: "National Human Rights Commission (NHRC)",
        url: "https://nhrc.nic.in/",
        description: "Report human rights violations, custodial deaths, police brutality, bonded labor, child rights violations. Submit complaints online and track investigation progress.",
        category: "governance-grievance"
    },
    {
        name: "Electricity Consumer Grievance Redressal Forum",
        url: "https://powermin.gov.in/en/content/electricity-consumer-grievance-redressal-forum",
        description: "File complaints about electricity billing errors, power cuts, meter issues, new connection delays, and service quality. State-wise consumer forums for dispute resolution.",
        category: "governance-grievance"
    },
    {
        name: "Insurance Ombudsman",
        url: "https://www.cioins.co.in/",
        description: "Lodge complaints against insurance companies for claim rejection, policy disputes, mis-selling, premium issues. Free and quick resolution mechanism for policyholders.",
        category: "governance-grievance"
    },
    {
        name: "Pension Grievance Portal - CPAO",
        url: "https://cpengrams.nic.in/",
        description: "Central pension grievance portal for central government pensioners. Report issues related to pension payments, arrears, commutation, family pension, and PPO.",
        category: "governance-grievance"
    },
    {
        name: "PM CARES Fund Grievances",
        url: "https://www.pmcares.gov.in/en/web/contribution/grievance",
        description: "Report issues related to PM CARES Fund donations, contribution receipts, tax exemption certificates, and fund utilization queries.",
        category: "governance-grievance"
    },
    {
        name: "Food Safety Complaints - FSSAI",
        url: "https://foscos.fssai.gov.in/",
        description: "Report food safety violations, adulteration, unhygienic conditions, expired products, misleading labels. Upload photos/videos as evidence and track action taken.",
        category: "governance-grievance"
    },
    {
        name: "Labour Complaint Portal - Ministry of Labour",
        url: "https://shramsuvidha.gov.in/",
        description: "File complaints about wage disputes, working conditions, PF/ESI issues, workplace safety, child labor, and labor law violations. Anonymous complaint option available.",
        category: "governance-grievance"
    },
    {
        name: "Jeevan Pramaan - Digital Life Certificate",
        url: "https://jeevanpramaan.gov.in/",
        description: "Biometric-enabled digital life certificate for pensioners. Submit life certificate from home using Aadhaar authentication, eliminating the need to visit banks or offices.",
        category: "welfare-pension"
    }
];

// DOM Elements - will be initialized after DOM loads
let cardsContainer, searchInput, categoryFilter, prevBtn;
let nextBtn, pageInfo, downloadBtn, totalPortalsElement, activeFiltersElement;
let customDropdown, dropdownToggle, dropdownList, dropdownSelected;
let dropdownOptions = [];
let isDropdownOpen = false;
let loader, ariaLive;

// internal state for dropdown keyboard navigation
let dropdownActiveIndex = 0;

// Pagination variables
let currentPage = 1;
const cardsPerPage = 10;
let filteredPortals = [...portals];

// Initialize the app
function init() {
    console.log('🚀 INIT FUNCTION CALLED');
    console.log('🚀 DOM Ready State:', document.readyState);
    
    // Get all DOM elements after DOM is loaded
    cardsContainer = document.getElementById('cardsContainer');
    searchInput = document.getElementById('searchInput');
    categoryFilter = document.getElementById('categoryFilter');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    pageInfo = document.getElementById('pageInfo');
    downloadBtn = document.getElementById('downloadBtn');
    totalPortalsElement = document.getElementById('totalPortals');
    activeFiltersElement = document.getElementById('activeFilters');
    customDropdown = document.getElementById('customCategoryDropdown');
    dropdownToggle = document.getElementById('dropdownToggle');
    dropdownList = document.getElementById('dropdownList');
    dropdownSelected = document.getElementById('dropdownSelected');
    loader = document.getElementById('loader');
    ariaLive = document.getElementById('ariaLive');
    
    console.log('📦 All elements loaded:', {
        cardsContainer: !!cardsContainer,
        searchInput: !!searchInput,
        categoryFilter: !!categoryFilter,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn
    });
    
    if (!searchInput) {
        console.error('❌ CRITICAL: searchInput element not found in DOM!');
        console.log('Available input elements:', document.querySelectorAll('input'));
    }
    
    if (!cardsContainer) {
        console.error('❌ CRITICAL: cardsContainer element not found in DOM!');
    }
    
    renderCards();
    setupEventListeners();
    initCustomDropdown();
    initMobileMenu();
    updateStats();
    
    console.log('✅ Init complete');
}

function initMobileMenu() {
    // Mobile bottom navigation - AI Assistant button
    const mobileAiBtn = document.getElementById('mobile-ai-assistant-btn');
    const desktopAiBtn = document.getElementById('ai-assistant-btn');
    
    if (mobileAiBtn && desktopAiBtn) {
        mobileAiBtn.addEventListener('click', () => {
            // Trigger the same chatbot functionality as desktop
            toggleChatbot();
        });
        
        desktopAiBtn.addEventListener('click', () => {
            toggleChatbot();
        });
    }
    
    // Mobile category dropdown functionality
    const mobileDropdown = document.getElementById('mobileCategoryDropdown');
    const mobileDropdownToggle = document.getElementById('mobileDropdownToggle');
    const mobileDropdownList = document.getElementById('mobileDropdownList');
    const mobileDropdownSelected = document.getElementById('mobileDropdownSelected');
    
    if (mobileDropdown && mobileDropdownToggle && mobileDropdownList) {
        // Copy dropdown options from desktop dropdown
        const desktopDropdownList = document.getElementById('dropdownList');
        if (desktopDropdownList) {
            mobileDropdownList.innerHTML = desktopDropdownList.innerHTML;
        }
        
        // Toggle dropdown
        mobileDropdownToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileDropdownList.style.display === 'block';
            mobileDropdownList.style.display = isOpen ? 'none' : 'block';
            mobileDropdown.setAttribute('aria-expanded', !isOpen);
        });
        
        // Handle category selection
        mobileDropdownList.addEventListener('click', (e) => {
            const option = e.target.closest('.category-option');
            if (option) {
                const category = option.dataset.cat;
                const text = option.innerHTML;
                
                // Update mobile dropdown display
                mobileDropdownSelected.innerHTML = text;
                mobileDropdownList.querySelectorAll('.category-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                option.classList.add('selected');
                
                // Update desktop dropdown to match
                const desktopDropdownSelected = document.getElementById('dropdownSelected');
                if (desktopDropdownSelected) {
                    desktopDropdownSelected.innerHTML = text;
                }
                
                // Trigger filter
                currentCategory = category;
                currentPage = 1;
                renderCards();
                
                // Close dropdown
                mobileDropdownList.style.display = 'none';
                mobileDropdown.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileDropdown.contains(e.target)) {
                mobileDropdownList.style.display = 'none';
                mobileDropdown.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

function initCustomDropdown() {
    if (!dropdownToggle || !dropdownList) {
        // Silently return if elements don't exist (not on this page)
        return;
    }
    console.log('Initializing dropdown...');
    
    // Get only category options, not headings
    dropdownOptions = dropdownList ? Array.from(dropdownList.querySelectorAll('.category-option')) : [];
    console.log('Found dropdown options:', dropdownOptions.length);
    
    if (!dropdownOptions.length) {
        console.error('No dropdown options found!');
        return;
    }

    // Ensure each option has an id and proper tabindex for roving focus
    dropdownOptions.forEach((option, i) => {
        if (!option.id) option.id = `dropdown-option-${i}`;
        option.setAttribute('role', 'option');
        option.tabIndex = i === 0 ? 0 : -1;
    });

    dropdownToggle.addEventListener('click', (event) => {
        console.log('Dropdown toggle clicked!');
        event.preventDefault();
        event.stopPropagation();
        toggleDropdown();
    });

    // Click and keyboard handlers for options
    dropdownOptions.forEach((option, i) => {
        option.addEventListener('click', () => selectCategory(option));
        option.addEventListener('keydown', (event) => {
            switch (event.key) {
                case 'Enter':
                case ' ':
                    event.preventDefault();
                    selectCategory(option);
                    break;
                case 'ArrowDown':
                    event.preventDefault();
                    moveDropdownIndex(1);
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    moveDropdownIndex(-1);
                    break;
                case 'Home':
                    event.preventDefault();
                    setDropdownIndex(0);
                    break;
                case 'End':
                    event.preventDefault();
                    setDropdownIndex(dropdownOptions.length - 1);
                    break;
                case 'Escape':
                    closeDropdown();
                    dropdownToggle.focus();
                    break;
            }
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (event) => {
        if (isDropdownOpen && customDropdown && !customDropdown.contains(event.target)) {
            closeDropdown();
        }
    });

    // Close with Escape also when focus is outside options
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isDropdownOpen) {
            closeDropdown();
            dropdownToggle.focus();
        }
    });
}

function setDropdownIndex(idx) {
    idx = Math.max(0, Math.min(idx, dropdownOptions.length - 1));
    // update tabIndex and focus
    dropdownOptions.forEach((opt, i) => {
        opt.tabIndex = i === idx ? 0 : -1;
        opt.classList.toggle('focused', i === idx);
    });
    dropdownActiveIndex = idx;
    dropdownOptions[idx].focus();
}

function moveDropdownIndex(delta) {
    const next = (dropdownActiveIndex + delta + dropdownOptions.length) % dropdownOptions.length;
    setDropdownIndex(next);
}

function toggleDropdown() {
    console.log('Toggle dropdown called, isOpen:', isDropdownOpen);
    if (isDropdownOpen) {
        closeDropdown();
    } else {
        openDropdown();
    }
}

function openDropdown() {
    console.log('Opening dropdown...');
    if (!dropdownList) {
        console.error('Dropdown list not found!');
        return;
    }
    dropdownList.style.display = 'block';
    dropdownToggle.setAttribute('aria-expanded', 'true');
    customDropdown && customDropdown.setAttribute('aria-expanded', 'true');
    isDropdownOpen = true;
    console.log('Dropdown opened, display:', dropdownList.style.display);
    // focus first selectable option
    dropdownOptions = dropdownList ? Array.from(dropdownList.querySelectorAll('.category-option')) : [];
    dropdownActiveIndex = dropdownOptions.findIndex(o => o.classList.contains('selected')) || 0;
    setTimeout(() => setDropdownIndex(dropdownActiveIndex), 0);
}

function closeDropdown() {
    console.log('Closing dropdown...');
    if (!dropdownList) return;
    dropdownList.style.display = 'none';
    dropdownToggle.setAttribute('aria-expanded', 'false');
    customDropdown && customDropdown.setAttribute('aria-expanded', 'false');
    isDropdownOpen = false;
}

function selectCategory(option) {
    if (!option) return;
    
    // Update selected state
    dropdownOptions.forEach(opt => opt.classList.toggle('selected', opt === option));
    
    // Update dropdown display text
    if (dropdownSelected) {
        dropdownSelected.innerHTML = option.innerHTML;
    }
    
    // Get category value and update filter
    const value = option.getAttribute('data-cat') || '';
    console.log('Selected category:', value); // Debug log
    
    if (categoryFilter) {
        categoryFilter.value = value;
        console.log('Category filter updated to:', categoryFilter.value); // Debug log
    }
    
    // Trigger filtering
    filterPortals();
    closeDropdown();
    
    // Announce selection for screen readers
    const categoryName = option.textContent.trim();
    if (ariaLive) ariaLive.textContent = `${categoryName} selected.`;
}

// Render cards based on current page and filters
function renderCards() {
    console.log('🎨 renderCards called');
    
    if (!cardsContainer) {
        console.error('❌ cardsContainer is null in renderCards!');
        return;
    }
    
    console.log('📊 Filtered portals:', filteredPortals.length);
    
    // Render a page of cards using a DocumentFragment for efficient updates
    const startIndex = (currentPage - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;
    const portalsToShow = filteredPortals.slice(startIndex, endIndex);
    
    console.log('📄 Showing portals:', portalsToShow.length, 'from index', startIndex, 'to', endIndex);

    // Clear existing content efficiently
    while (cardsContainer.firstChild) cardsContainer.removeChild(cardsContainer.firstChild);

    if (portalsToShow.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = `
            <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
            <h3>No matching portals found</h3>
            <p>Try adjusting your search or filter criteria</p>
        `;
        cardsContainer.appendChild(noResults);
        if (ariaLive) ariaLive.textContent = 'No matching portals found.';
        updatePagination();
        updateStats();
        return;
    }

    const frag = document.createDocumentFragment();
    portalsToShow.forEach(portal => {
        const card = createCard(portal);
        frag.appendChild(card);
    });
    cardsContainer.appendChild(frag);

    // Announce result range and counts
    if (ariaLive) ariaLive.textContent = `Showing ${filteredPortals.length} results. Page ${currentPage}.`;

    updatePagination();
    updateStats();
}

// Create a card element
function createCard(portal) {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('role', 'article');
    card.tabIndex = 0; // make card keyboard-focusable
    
    const categoryClass = `category-${portal.category}`;
    const categoryName = getCategoryName(portal.category);
    const icon = getCategoryIcon(portal.category);
    
    card.innerHTML = `
        <div class="card-header ${categoryClass}">
            <h3>${portal.name}</h3>
        </div>
        <div class="card-body">
            <span class="card-category">
                ${icon} ${categoryName}
            </span>
            <p class="card-description">${portal.description}</p>
            <div class="card-footer">
                <button class="card-link card-details-btn">
                    Learn More
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    // Add click event to open modal
    const detailsBtn = card.querySelector('.card-details-btn');
    if (detailsBtn) {
        detailsBtn.addEventListener('click', () => {
            openPortalModal(portal);
        });
    }

    // Support keyboard activation on the card itself
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            // If focus is on a control inside card, let it handle it
            const active = document.activeElement;
            if (active && card.contains(active) && active.classList && active.classList.contains('card-details-btn')) return;
            e.preventDefault();
            openPortalModal(portal);
        }
    });
    
    return card;
}

// Get category display name
function getCategoryName(category) {
    const categories = {
        // Karnataka State
        'karnataka-electricity': 'BESCOM - Electricity',
        'karnataka-transport': 'Transport Services',
        'karnataka-land': 'Land Records',
        'karnataka-services': 'Karnataka Services',
        // Defense
        'defense-army': 'Indian Army',
        'defense-navy': 'Indian Navy',
        'defense-airforce': 'Indian Air Force',
        'defense-welfare': 'Ex-Servicemen',
        // Education
        'education-scholarships': 'Scholarships',
        'education-entrance': 'Entrance Exams',
        'education-skill': 'Skill Development',
        'education-online': 'Online Learning',
        // Farmers
        'farmer-income': 'PM-KISAN',
        'farmer-credit': 'Kisan Credit',
        'farmer-insurance': 'Crop Insurance',
        'farmer-market': 'e-NAM Market',
        // Identity
        'id-aadhaar': 'Aadhaar',
        'id-pan': 'PAN Card',
        'id-voter': 'Voter ID',
        'id-passport': 'Passport',
        'id-driving': 'Driving License',
        // Employment
        'employment-jobs': 'Job Portals',
        'employment-epfo': 'EPFO & ESIC',
        'business-startup': 'Startup India',
        'business-msme': 'MSME',
        // Welfare
        'welfare-health': 'Health Schemes',
        'welfare-pension': 'Pension Schemes',
        'welfare-women': 'Women Welfare',
        'welfare-backward': 'SC/ST/OBC',
        // Digital
        'digital-digilocker': 'DigiLocker',
        'digital-umang': 'UMANG',
        'digital-edistrict': 'e-District',
        // Governance
        'governance-rights': 'Rights & Duties',
        'governance-rti': 'RTI Act',
        'governance-laws': 'Laws',
        // Legacy support
        'students': 'For Students',
        'employers': 'For Employers',
        'entrepreneurs': 'For Entrepreneurs',
        'citizens': 'For Citizens',
        'governance': 'Governance & Law',
        'welfare': 'Welfare Schemes',
        'employment': 'For Employers',
        'technology': 'For Students',
        'citizen': 'For Citizens'
    };
    return categories[category] || category;
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        'students': '🎓',
        'employers': '💼',
        'entrepreneurs': '🚀',
        'citizens': '👥',
        'governance': '🏛️',
        'welfare': '🤝',
        // Legacy support
        'employment': '💼',
        'technology': '🎓',
        'citizen': '👥'
    };
    return icons[category] || '🔗';
}

// Update pagination controls
function updatePagination() {
    const totalPages = Math.ceil(filteredPortals.length / cardsPerPage);
    
    // Update page info
    if (pageInfo) {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    }
    
    // Update button states
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Show pagination controls unless there are no results at all
    const pagination = document.querySelector('.pagination');
    if (pagination) {
        pagination.style.display = totalPages === 0 ? 'none' : 'flex';
    }

    // update aria-live with pagination info
    if (ariaLive) ariaLive.textContent = `Page ${currentPage} of ${totalPages || 1}`;
}

// Update stats in the stats bar
function updateStats() {
    if (!totalPortalsElement || !activeFiltersElement) {
        console.warn('⚠️ Stats elements not found');
        return;
    }
    
    totalPortalsElement.textContent = filteredPortals.length;
    
    // Safely check if elements exist before accessing .value
    const searchActive = searchInput && searchInput.value ? 1 : 0;
    const categoryActive = categoryFilter && categoryFilter.value ? 1 : 0;
    const activeFilters = searchActive + categoryActive;
    
    activeFiltersElement.textContent = activeFilters;
    
    // Safely update lastUpdated only if the element exists (may be removed from DOM)
    const lastUpdatedEl = document.getElementById('lastUpdated');
    if (lastUpdatedEl) {
        lastUpdatedEl.textContent = new Date().toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

// Make searchInput announce results and set ARIA attributes
if (searchInput) {
    searchInput.setAttribute('aria-controls', 'cardsContainer');
    searchInput.setAttribute('aria-describedby', 'ariaLive');
}

// Filter portals based on search and category
function filterPortals() {
    // Get elements dynamically if not already set
    if (!searchInput) {
        searchInput = document.getElementById('searchInput');
    }
    if (!categoryFilter) {
        categoryFilter = document.getElementById('categoryFilter');
    }
    
    if (!searchInput || !categoryFilter) {
        // Elements not ready yet, silently skip (this is normal during page load)
        return;
    }
    
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    
    console.log('🔍 Filtering - Search:', searchTerm, 'Category:', selectedCategory);
    
    // show loader and mark busy for screen readers
    if (loader) loader.classList.add('active');
    if (cardsContainer) cardsContainer.setAttribute('aria-busy', 'true');

    // small timeout to allow loader to be painted for slow devices
    setTimeout(() => {
        filteredPortals = portals.filter(portal => {
            const matchesSearch = searchTerm === '' || 
                                portal.name.toLowerCase().includes(searchTerm) || 
                                portal.description.toLowerCase().includes(searchTerm);

            const matchesCategory = !selectedCategory || portal.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        console.log('Filtered portals count:', filteredPortals.length); // Debug log

        // Reset to first page when filters change
        currentPage = 1;
        renderCards();
        
        // Apply spotlight effect if search is active
        applySpotlightEffect(searchTerm);

        if (loader) loader.classList.remove('active');
        if (cardsContainer) cardsContainer.setAttribute('aria-busy', 'false');

        // announce results
        if (ariaLive) {
            const count = filteredPortals.length;
            ariaLive.textContent = count === 0 ? 'No results found.' : `${count} results found.`;
        }
    }, 80);
}

// Apply spotlight effect - matching cards come forward, others blur
function applySpotlightEffect(searchTerm) {
    // Get all priority portal cards
    const priorityCards = document.querySelectorAll('.priority-portal-card');
    
    // Remove existing search results container
    const existingSearchResults = document.querySelector('.search-results-container');
    if (existingSearchResults) {
        existingSearchResults.remove();
    }
    
    if (!searchTerm || searchTerm.trim() === '') {
        // Remove spotlight effect when search is cleared
        priorityCards.forEach(card => {
            card.classList.remove('spotlight-active', 'spotlight-dimmed');
            card.style.display = '';
        });
        document.body.classList.remove('spotlight-mode');
        
        // Remove no results message if exists
        const noResultsMsg = document.querySelector('.no-results-message');
        if (noResultsMsg) {
            noResultsMsg.remove();
        }
        return;
    }
    
    // Enable spotlight mode
    document.body.classList.add('spotlight-mode');
    
    let matchCount = 0;
    const matchingCards = [];
    
    // Check priority portals
    priorityCards.forEach(card => {
        const cardTitle = card.querySelector('.portal-card-title');
        const cardDescription = card.querySelector('.portal-card-description');
        
        if (cardTitle || cardDescription) {
            const titleText = cardTitle ? cardTitle.textContent.toLowerCase() : '';
            const descText = cardDescription ? cardDescription.textContent.toLowerCase() : '';
            
            const isMatch = titleText.includes(searchTerm) || descText.includes(searchTerm);
            
            if (isMatch) {
                matchCount++;
                matchingCards.push(card.cloneNode(true));
                card.style.display = 'none'; // Hide original
            } else {
                card.style.display = 'none'; // Hide non-matching cards
            }
        }
    });
    
    // Also create cards from filteredPortals data
    if (filteredPortals.length > 0) {
        filteredPortals.forEach(portal => {
            // Create a card element for each filtered portal
            const portalCard = createPortalCardElement(portal);
            if (portalCard) {
                matchingCards.push(portalCard);
                matchCount++;
            }
        });
    }
    
    // Show search results or no results message
    if (matchCount > 0 && matchingCards.length > 0) {
        showSearchResults(matchingCards, searchTerm, matchCount);
    } else {
        showNoResultsMessage(0, searchTerm);
    }
}

// Create a portal card element from portal data
function createPortalCardElement(portal) {
    const card = document.createElement('div');
    card.className = 'priority-portal-card';
    
    const badgeHTML = portal.badge ? `<span class="portal-badge ${portal.badge.toLowerCase().replace(' ', '-')}">${portal.badge}</span>` : '';
    const rankHTML = portal.priority ? `<div class="portal-rank">${portal.priority}</div>` : '';
    
    card.innerHTML = `
        <div class="portal-card-header">
            ${rankHTML}
            ${badgeHTML}
        </div>
        <h3 class="portal-card-title">${portal.name}</h3>
        <p class="portal-card-description">${portal.description}</p>
        <div class="portal-card-actions">
            <button class="portal-quick-btn" data-url="${portal.url}">
                <i class="fas fa-external-link-alt"></i>
                <span>Visit Portal</span>
            </button>
            <button class="portal-info-btn" data-portal="${portal.name}">
                <i class="fas fa-info-circle"></i>
            </button>
        </div>
    `;
    
    // Attach event handlers
    const visitBtn = card.querySelector('.portal-quick-btn');
    const infoBtn = card.querySelector('.portal-info-btn');
    
    if (visitBtn) {
        visitBtn.onclick = () => window.open(portal.url, '_blank');
    }
    
    if (infoBtn) {
        infoBtn.onclick = () => showPortalSteps(portal.name);
    }
    
    return card;
}

// Show search results in a container at the top
function showSearchResults(matchingCards, searchTerm, totalCount) {
    // Create search results container - ONE unified card
    const searchResultsDiv = document.createElement('div');
    searchResultsDiv.className = 'search-results-container';
    
    // Build the header HTML
    let headerHTML = `
        <div class="search-results-header">
            <div class="search-results-info">
                <h3><i class="fas fa-search"></i> Search Results</h3>
                <p>Found <strong>${totalCount}</strong> ${totalCount === 1 ? 'portal' : 'portals'} matching "<strong>${searchTerm}</strong>"</p>
            </div>
            <button class="close-search-results" onclick="clearAllSearches()" title="Clear search">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Build the results content HTML
    let resultsHTML = '<div class="search-results-content">';
    
    if (matchingCards.length > 0) {
        matchingCards.forEach((card, index) => {
            // Get card HTML and add animation delay
            const cardHTML = card.outerHTML;
            resultsHTML += `<div class="search-result-wrapper" style="animation-delay: ${index * 0.1}s">${cardHTML}</div>`;
        });
    }
    
    resultsHTML += '</div>';
    
    // Combine header and results in ONE card
    searchResultsDiv.innerHTML = headerHTML + resultsHTML;
    
    // Insert at the top - right after the navbar
    const mainNavbar = document.querySelector('.main-navbar');
    if (mainNavbar) {
        mainNavbar.insertAdjacentElement('afterend', searchResultsDiv);
    }
    
    // Re-attach event handlers for all buttons
    const allCards = searchResultsDiv.querySelectorAll('.priority-portal-card');
    allCards.forEach(card => {
        const visitBtn = card.querySelector('.portal-quick-btn');
        const infoBtn = card.querySelector('.portal-info-btn');
        
        if (visitBtn) {
            const url = visitBtn.getAttribute('onclick')?.match(/window\.open\('([^']+)'/)?.[1];
            if (url) {
                visitBtn.onclick = () => window.open(url, '_blank');
            }
        }
        
        if (infoBtn) {
            const portalName = infoBtn.getAttribute('onclick')?.match(/showPortalSteps\('([^']+)'/)?.[1];
            if (portalName) {
                infoBtn.onclick = () => showPortalSteps(portalName);
            }
        }
    });
    
    // Scroll to the search results
    setTimeout(() => {
        searchResultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Show no results message
function showNoResultsMessage(matchCount, searchTerm) {
    // Remove existing message
    const existingMsg = document.querySelector('.no-results-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    if (matchCount === 0) {
        // Create no results message
        const noResultsDiv = document.createElement('div');
        noResultsDiv.className = 'no-results-message';
        noResultsDiv.innerHTML = `
            <div class="no-results-icon">
                <i class="fas fa-search"></i>
            </div>
            <h3>No Results Found</h3>
            <p>We couldn't find any portals matching "<strong>${searchTerm}</strong>"</p>
            <div class="no-results-suggestions">
                <p>Try searching for:</p>
                <div class="suggestion-chips">
                    <button class="suggestion-chip" onclick="quickSearch('aadhaar')">Aadhaar</button>
                    <button class="suggestion-chip" onclick="quickSearch('pan')">PAN Card</button>
                    <button class="suggestion-chip" onclick="quickSearch('passport')">Passport</button>
                    <button class="suggestion-chip" onclick="quickSearch('scholarship')">Scholarships</button>
                </div>
            </div>
            <button class="clear-search-action" onclick="clearAllSearches()">
                <i class="fas fa-times-circle"></i> Clear Search
            </button>
        `;
        
        // Insert at the top - right after the navbar
        const mainNavbar = document.querySelector('.main-navbar');
        if (mainNavbar) {
            mainNavbar.insertAdjacentElement('afterend', noResultsDiv);
        } else {
            // Fallback: insert at the beginning of the container
            const container = document.querySelector('.container');
            if (container) {
                container.insertBefore(noResultsDiv, container.firstChild);
            }
        }
        
        // Scroll to the no results message
        setTimeout(() => {
            noResultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Clear all searches
window.clearAllSearches = function() {
    const searchInput = document.getElementById('searchInput');
    const heroSearchInput = document.getElementById('heroSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    if (searchInput) searchInput.value = '';
    if (heroSearchInput) heroSearchInput.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
    
    filterPortals();
}

// Download current view as image
function downloadCurrentView() {
    const container = document.querySelector('.container');
    
    // Elements to hide during screenshot
    const elementsToHide = document.querySelectorAll('.pagination, .filters, .stats-bar');
    elementsToHide.forEach(el => el.style.visibility = 'hidden');
    
    // Add a title for the screenshot
    const title = document.createElement('div');
    title.className = 'screenshot-title';
    title.textContent = `Indian Government Portals - Page ${currentPage}`;
    container.prepend(title);
    
    // Add a class to style the container for the screenshot
    container.classList.add('screenshot-mode');
    
    // Use html2canvas to capture the container
    html2canvas(container, {
        scale: 2, // Higher quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false
    }).then(canvas => {
        // Restore hidden elements
        elementsToHide.forEach(el => el.style.visibility = '');
        container.classList.remove('screenshot-mode');
        title.remove();
        
        // Create download link
        const link = document.createElement('a');
        const date = new Date().toISOString().split('T')[0];
        link.download = `indian-gov-portals-${date}-page-${currentPage}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(error => {
        console.error('Error generating image:', error);
        alert('Error generating image. Please try again.');
        
        // Make sure to restore elements even if there's an error
        elementsToHide.forEach(el => el.style.visibility = '');
        container.classList.remove('screenshot-mode');
        if (title.parentNode) {
            title.remove();
        }
    });
}

// Hero Search Functionality
function initHeroSearch() {
    const heroSearchInput = document.getElementById('heroSearchInput');
    const heroAutocomplete = document.getElementById('heroAutocomplete');
    const heroSearchBtn = document.querySelector('.hero-search-btn');
    
    if (!heroSearchInput) return;
    
    // Autocomplete functionality
    heroSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        // Sync with navbar search
        if (searchInput) {
            searchInput.value = e.target.value;
        }
        
        if (query.length < 2) {
            heroAutocomplete.style.display = 'none';
            return;
        }
        
        const matches = portals.filter(portal => 
            portal.name.toLowerCase().includes(query) ||
            portal.description.toLowerCase().includes(query) ||
            portal.category.toLowerCase().includes(query)
        ).slice(0, 5);
        
        if (matches.length > 0) {
            heroAutocomplete.innerHTML = matches.map(portal => `
                <div class="autocomplete-item" onclick="selectPortal('${portal.name.replace(/'/g, "\\'")}')">
                    <i class="fas fa-external-link-alt"></i>
                    <div>
                        <strong>${portal.name}</strong>
                        <br><small>${portal.description.substring(0, 80)}...</small>
                    </div>
                </div>
            `).join('');
            heroAutocomplete.style.display = 'block';
        } else {
            heroAutocomplete.innerHTML = `
                <div class="autocomplete-item">
                    <i class="fas fa-search"></i>
                    <div>No results found for "${query}"</div>
                </div>
            `;
            heroAutocomplete.style.display = 'block';
        }
    });
    
    // Search button click
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            performHeroSearch();
        });
    }
    
    // Enter key search
    heroSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performHeroSearch();
        }
    });
    
    // Hide autocomplete when clicking outside
    document.addEventListener('click', (e) => {
        if (!heroSearchInput.contains(e.target) && !heroAutocomplete.contains(e.target)) {
            heroAutocomplete.style.display = 'none';
        }
    });
}

// Perform hero search
function performHeroSearch() {
    const heroSearchInput = document.getElementById('heroSearchInput');
    
    if (!heroSearchInput) {
        console.error('❌ heroSearchInput not found');
        return;
    }
    
    const query = heroSearchInput.value.trim();
    
    if (query) {
        // Get searchInput if not already set
        if (!searchInput) {
            searchInput = document.getElementById('searchInput');
        }
        
        // Update main search input
        if (searchInput) {
            searchInput.value = query;
        }
        
        // Trigger search with spotlight effect
        filterPortals();
        
        // Scroll to priority portals section (top of results) after a short delay
        setTimeout(() => {
            const prioritySection = document.querySelector('.priority-portals-section');
            const mainNavbar = document.querySelector('.main-navbar');
            
            if (prioritySection) {
                prioritySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (mainNavbar) {
                // If no priority section, scroll to just after navbar
                mainNavbar.scrollIntoView({ behavior: 'smooth', block: 'end' });
            }
        }, 100);
        
        // Hide autocomplete
        const heroAutocomplete = document.getElementById('heroAutocomplete');
        if (heroAutocomplete) {
            heroAutocomplete.style.display = 'none';
        }
    }
}

// Quick search from chips
window.quickSearch = function(term) {
    const heroSearchInput = document.getElementById('heroSearchInput');
    if (heroSearchInput) {
        heroSearchInput.value = term;
    }
    performHeroSearch();
}

// Select portal from autocomplete
window.selectPortal = function(portalName) {
    const portal = portals.find(p => p.name === portalName);
    if (portal) {
        window.open(portal.url, '_blank');
    }
    const heroAutocomplete = document.getElementById('heroAutocomplete');
    if (heroAutocomplete) {
        heroAutocomplete.style.display = 'none';
    }
}

// Set up event listeners
function setupEventListeners() {
    console.log('🔧 Setting up event listeners...');
    console.log('searchInput element:', searchInput);
    
    if (!searchInput) {
        console.error('❌ searchInput element not found!');
        return;
    }
    
    // Search input with debounce
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        console.log('🔍 Navbar search input changed:', searchInput.value);
        
        // Sync with hero search
        const heroSearchInput = document.getElementById('heroSearchInput');
        if (heroSearchInput) {
            heroSearchInput.value = searchInput.value;
        }
        
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(filterPortals, 300);
        
        // Show/hide clear button
        const clearBtn = document.getElementById('clearSearchBtn');
        if (clearBtn) {
            clearBtn.style.display = searchInput.value ? 'flex' : 'none';
        }
    });
    
    // Clear search button
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            console.log('🧹 Clearing search');
            searchInput.value = '';
            const heroSearchInput = document.getElementById('heroSearchInput');
            if (heroSearchInput) {
                heroSearchInput.value = '';
            }
            clearSearchBtn.style.display = 'none';
            filterPortals();
        });
    }
    
    // Category filter
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => {
            console.log('📂 Category changed:', categoryFilter.value);
            filterPortals();
        });
    }
    
    console.log('✅ Event listeners set up successfully');
    
    // Hero search functionality
    initHeroSearch();
    
    // Pagination buttons
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderCards();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredPortals.length / cardsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderCards();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Download button (removed from UI)
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadCurrentView);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
            currentPage--;
            renderCards();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'ArrowRight' && !nextBtn.disabled) {
            currentPage++;
            renderCards();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// Portal steps data - customize based on portal type
const portalSteps = {
    'students': [
        'Visit the official education portal',
        'Register with your academic credentials',
        'Browse available courses or scholarships',
        'Complete enrollment or application process',
        'Access learning materials and track progress'
    ],
    'employers': [
        'Register on the official employment portal',
        'Create your profile with required documents',
        'Search for relevant schemes or opportunities',
        'Apply for the scheme as per eligibility',
        'Track your application status online'
    ],
    'entrepreneurs': [
        'Visit the official business portal',
        'Check eligibility criteria for loans/schemes',
        'Prepare business plan and required documents',
        'Submit application through the portal',
        'Track approval status and receive funding'
    ],
    'citizens': [
        'Visit the official citizen services portal',
        'Check your eligibility for the scheme',
        'Gather required documents and information',
        'Submit your application online',
        'Monitor your application and receive benefits'
    ],
    'governance': [
        'Visit the official government portal',
        'Navigate to the relevant section or act',
        'Read the detailed information and guidelines',
        'Download necessary documents if required',
        'Contact the relevant department for clarification'
    ],
    'welfare': [
        'Visit the official welfare scheme portal',
        'Verify your eligibility criteria',
        'Register with Aadhaar and required documents',
        'Complete the application form online',
        'Receive benefits directly in your bank account'
    ],
    // Legacy support
    'employment': [
        'Register on the official employment portal',
        'Create your profile with required documents',
        'Search for relevant schemes or opportunities',
        'Apply for the scheme as per eligibility',
        'Track your application status online'
    ],
    'technology': [
        'Visit the official education portal',
        'Register with your academic credentials',
        'Browse available courses or scholarships',
        'Complete enrollment or application process',
        'Access learning materials and track progress'
    ],
    'citizen': [
        'Visit the official citizen services portal',
        'Check your eligibility for the scheme',
        'Gather required documents and information',
        'Submit your application online',
        'Monitor your application and receive benefits'
    ]
};

// Open portal modal with details
function openPortalModal(portal) {
    const modal = document.getElementById('portalModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');
    const modalSteps = document.getElementById('modalSteps');
    const modalLink = document.getElementById('modalLink');

    // Set content
    modalTitle.textContent = portal.name;
    modalCategory.textContent = getCategoryName(portal.category);
    modalCategory.className = `modal-category category-${portal.category}`;
    modalDescription.textContent = portal.description;
    modalLink.href = portal.url;

    // Get steps based on category
    const steps = portalSteps[portal.category] || portalSteps['citizen'];

    // Clear and populate steps list
    modalSteps.innerHTML = '';
    steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        modalSteps.appendChild(li);
    });

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closePortalModal() {
    const modal = document.getElementById('portalModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Setup modal event listeners
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('portalModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    // Close button
    if (modalClose) {
        modalClose.addEventListener('click', closePortalModal);
    }

    // Overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closePortalModal);
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closePortalModal();
        }
    });
});

// Initialize the application when the DOM is fully loaded
console.log('🎬 Script loaded, waiting for DOMContentLoaded...');
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎬 DOMContentLoaded event fired!');
    init();
});

/* Back-to-top button behavior */
(function(){
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const showOffset = 300; // px scrolled before showing button
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onScroll() {
        if (window.scrollY > showOffset) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    }

    // Initial state
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', function(e){
        e.preventDefault();
        if (reduceMotion) {
            window.scrollTo(0,0);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        btn.blur();
    });

    // Support keyboard activation (Enter/Space)
    btn.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
        }
    });
})();

// Portal Type Categorization and Tab System
let currentPortalType = 'all';

// Categorize portals by type based on keywords
function categorizePortal(portal) {
    const name = portal.name.toLowerCase();
    const desc = portal.description.toLowerCase();
    const category = portal.category.toLowerCase();
    
    // Acts & Laws
    if (name.includes('act') || name.includes('law') || name.includes('rights') || 
        name.includes('constitution') || name.includes('article') || 
        category.includes('governance') || name.includes('rti')) {
        return 'acts';
    }
    
    // Schemes
    if (name.includes('scheme') || name.includes('yojana') || name.includes('welfare') ||
        name.includes('pension') || name.includes('subsidy') || name.includes('kisan') ||
        name.includes('pm-') || name.includes('ayushman') || category.includes('welfare') ||
        category.includes('farmer')) {
        return 'schemes';
    }
    
    // Applications
    if (name.includes('aadhaar') || name.includes('pan') || name.includes('passport') ||
        name.includes('voter') || name.includes('driving') || name.includes('license') ||
        name.includes('apply') || name.includes('registration') || 
        category.includes('id-') || name.includes('digilocker')) {
        return 'applications';
    }
    
    // Complaints
    if (name.includes('grievance') || name.includes('complaint') || name.includes('cpgrams') ||
        name.includes('redressal') || desc.includes('complaint') || desc.includes('grievance')) {
        return 'complaints';
    }
    
    return 'other';
}

// Render portals by type
function renderPortalsByType(type) {
    // Use the global filteredPortals variable
    console.log('📊 Rendering portals by type:', type);
    console.log('📊 Total filtered portals:', filteredPortals.length);
    
    // Clear all containers
    document.getElementById('actsContainer').innerHTML = '';
    document.getElementById('schemesContainer').innerHTML = '';
    document.getElementById('applicationsContainer').innerHTML = '';
    document.getElementById('complaintsContainer').innerHTML = '';
    document.getElementById('cardsContainer').innerHTML = '';
    
    // Hide all sections
    document.querySelectorAll('.portal-section').forEach(section => {
        section.classList.remove('active');
    });
    
    if (type === 'all') {
        // Show all sections with their respective portals
        const categorized = {
            acts: [],
            schemes: [],
            applications: [],
            complaints: [],
            other: []
        };
        
        filteredPortals.forEach(portal => {
            const portalType = categorizePortal(portal);
            categorized[portalType].push(portal);
        });
        
        console.log('📂 Categorized portals:', {
            acts: categorized.acts.length,
            schemes: categorized.schemes.length,
            applications: categorized.applications.length,
            complaints: categorized.complaints.length,
            other: categorized.other.length
        });
        
        // Check if there are any results at all
        const totalResults = Object.values(categorized).reduce((sum, arr) => sum + arr.length, 0);
        
        if (totalResults === 0) {
            // Show no results message in the other section
            const otherSection = document.getElementById('other-section');
            const cardsContainer = document.getElementById('cardsContainer');
            
            if (otherSection && cardsContainer) {
                otherSection.classList.add('active');
                const noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.innerHTML = `
                    <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                    <h3>No matching portals found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                `;
                cardsContainer.appendChild(noResults);
            }
            return;
        }
        
        // Render each category
        if (categorized.acts.length > 0) {
            document.getElementById('acts-section').classList.add('active');
            categorized.acts.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById('actsContainer').appendChild(card);
            });
        }
        
        if (categorized.schemes.length > 0) {
            document.getElementById('schemes-section').classList.add('active');
            categorized.schemes.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById('schemesContainer').appendChild(card);
            });
        }
        
        if (categorized.applications.length > 0) {
            document.getElementById('applications-section').classList.add('active');
            categorized.applications.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById('applicationsContainer').appendChild(card);
            });
        }
        
        if (categorized.complaints.length > 0) {
            document.getElementById('complaints-section').classList.add('active');
            categorized.complaints.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById('complaintsContainer').appendChild(card);
            });
        }
        
        if (categorized.other.length > 0) {
            document.getElementById('other-section').classList.add('active');
            categorized.other.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById('cardsContainer').appendChild(card);
            });
        }
    } else {
        // Show only selected type
        const typePortals = filteredPortals.filter(portal => categorizePortal(portal) === type);
        
        let containerId, sectionId;
        switch(type) {
            case 'acts':
                containerId = 'actsContainer';
                sectionId = 'acts-section';
                break;
            case 'schemes':
                containerId = 'schemesContainer';
                sectionId = 'schemes-section';
                break;
            case 'applications':
                containerId = 'applicationsContainer';
                sectionId = 'applications-section';
                break;
            case 'complaints':
                containerId = 'complaintsContainer';
                sectionId = 'complaints-section';
                break;
        }
        
        if (containerId) {
            document.getElementById(sectionId).classList.add('active');
            typePortals.forEach((portal, index) => {
                const card = createCard(portal);
                card.style.setProperty('--card-index', index);
                document.getElementById(containerId).appendChild(card);
            });
        }
    }
    
    updateStats();
}

// Toggle section accordion
function toggleSection(sectionId) {
    console.log('🎯 toggleSection called with:', sectionId);
    const section = document.getElementById(sectionId);
    
    if (!section) {
        console.error('❌ Section not found:', sectionId);
        return;
    }
    
    const wasActive = section.classList.contains('active');
    section.classList.toggle('active');
    const isActive = section.classList.contains('active');
    
    console.log(`📂 ${sectionId}: ${wasActive ? 'was' : 'was not'} active → now ${isActive ? 'active' : 'inactive'}`);
    console.log(`📂 Section classes:`, section.className);
}

// Initialize portal accordion sections
function initPortalAccordions() {
    console.log('🔧 initPortalAccordions called');
    
    const headers = document.querySelectorAll('.section-header');
    console.log('🔧 Found headers:', headers.length);
    
    if (headers.length === 0) {
        console.error('❌ No section headers found!');
        return;
    }
    
    headers.forEach((header, index) => {
        // Get the section ID from data attribute or parent
        const section = header.closest('.portal-section');
        const sectionId = section ? section.id : null;
        
        if (!sectionId) {
            console.warn('⚠️ No section ID found for header', header);
            return;
        }
        
        // Add onclick attribute as backup
        header.setAttribute('onclick', `toggleSection('${sectionId}')`);
        
        // Also add event listener
        header.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleSection(sectionId);
        });
        
        console.log(`✅ Initialized accordion for ${sectionId}`);
    });
    
    console.log('✅ Accordion initialized with', headers.length, 'sections');
}

// Make toggleSection globally available
window.toggleSection = toggleSection;

// Keep original renderCards for search functionality
// When filtering/searching, we'll use renderPortalsByType
const originalRenderCards = renderCards;

// Override renderCards to use the new categorized system
renderCards = function() {
    console.log('🎨 renderCards override called');
    // Always render by type 'all' to show categorized sections
    renderPortalsByType('all');
};

// Render Priority Portals
function renderPriorityPortals() {
    const priorityContainer = document.getElementById('priorityPortalsGrid');
    if (!priorityContainer) return;
    
    // Get portals with priority field
    const priorityPortals = portals
        .filter(p => p.priority)
        .sort((a, b) => a.priority - b.priority);
    
    priorityPortals.forEach((portal, index) => {
        const card = document.createElement('div');
        card.className = 'priority-portal-card';
        card.style.animationDelay = `${index * 0.05}s`;
        
        const badgeClass = portal.badge ? portal.badge.toLowerCase().replace(' ', '-') : '';
        const badgeHTML = portal.badge ? `<span class="portal-badge ${badgeClass}">${portal.badge}</span>` : '';
        
        card.innerHTML = `
            <div class="portal-card-header">
                <div class="portal-rank">${portal.priority}</div>
                ${badgeHTML}
            </div>
            <h3 class="portal-card-title">${portal.name}</h3>
            <p class="portal-card-description">${portal.description}</p>
            <div class="portal-card-actions">
                <button class="portal-quick-btn" onclick="window.open('${portal.url}', '_blank')">
                    <i class="fas fa-external-link-alt"></i>
                    <span>Visit Portal</span>
                </button>
                <button class="portal-info-btn" onclick="showPortalSteps('${portal.name}')">
                    <i class="fas fa-info-circle"></i>
                </button>
            </div>
        `;
        
        priorityContainer.appendChild(card);
    });
}

// Show portal steps in modal
function showPortalSteps(portalName) {
    const portal = portals.find(p => p.name === portalName);
    if (!portal || !portal.steps) return;
    
    const modal = document.getElementById('portalModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalSteps = document.getElementById('modalSteps');
    const modalLink = document.getElementById('modalLink');
    
    modalTitle.textContent = portal.name;
    modalDescription.textContent = portal.description;
    modalLink.href = portal.url;
    
    modalSteps.innerHTML = '';
    portal.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        modalSteps.appendChild(li);
    });
    
    modal.classList.add('active');
}

// Initialize on load - AFTER everything else
window.addEventListener('load', () => {
    console.log('🚀 Page fully loaded, initializing additional features...');
    
    // Render priority portals first
    renderPriorityPortals();
    
    // Then initialize accordions after a short delay to ensure DOM is ready
    setTimeout(() => {
        initPortalAccordions();
        console.log('✅ Accordion system initialized');
    }, 100);
});


// ========================================
// FOOTER ENHANCEMENTS & UTILITY FUNCTIONS
// ========================================

// Download Portal List Function
window.downloadPortalList = function() {
    // Create a simple text file with portal list
    let content = "BEYOND GUIDANCE - GOVERNMENT PORTALS LIST\n";
    content += "=".repeat(60) + "\n\n";
    content += `Total Portals: ${portals.length}\n`;
    content += `Generated: ${new Date().toLocaleDateString()}\n\n`;
    
    portals.forEach((portal, index) => {
        content += `${index + 1}. ${portal.name}\n`;
        content += `   URL: ${portal.url}\n`;
        content += `   Description: ${portal.description}\n`;
        content += `   Category: ${portal.category}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'government-portals-list.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Show success message
    showNotification('Portal list downloaded successfully!', 'success');
}

// Share Website Function
window.shareWebsite = function() {
    if (navigator.share) {
        navigator.share({
            title: 'Beyond Guidance - Government Portals',
            text: 'Check out this comprehensive collection of government portals and services!',
            url: window.location.href
        }).then(() => {
            showNotification('Thanks for sharing!', 'success');
        }).catch((error) => {
            console.log('Error sharing:', error);
            fallbackShare();
        });
    } else {
        fallbackShare();
    }
}

// Fallback share function
function fallbackShare() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showNotification('Link copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Unable to share. Please copy the URL manually.', 'error');
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Scroll Progress Indicator
function createScrollProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scrollProgress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #00A88E, #FFD700);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ============================================
// DUAL ACCORDION PANEL FUNCTIONS
// ============================================

// Toggle Startup Panel (slides from LEFT)
function toggleStartupPanel() {
    const startupPanel = document.getElementById('startupPanel');
    const portalsPanel = document.getElementById('portalsPanel');
    const overlay = document.getElementById('panelOverlay');
    
    // Close portals panel if open
    if (portalsPanel.classList.contains('active')) {
        portalsPanel.classList.remove('active');
    }
    
    // Toggle startup panel
    startupPanel.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Load content if opening
    if (startupPanel.classList.contains('active')) {
        loadStartupSchemes();
    }
}

// Toggle Portals Panel (slides from RIGHT)
function togglePortalsPanel() {
    const startupPanel = document.getElementById('startupPanel');
    const portalsPanel = document.getElementById('portalsPanel');
    const overlay = document.getElementById('panelOverlay');
    
    // Close startup panel if open
    if (startupPanel.classList.contains('active')) {
        startupPanel.classList.remove('active');
    }
    
    // Toggle portals panel
    portalsPanel.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Load content if opening
    if (portalsPanel.classList.contains('active')) {
        loadMostUsedPortals();
    }
}

// Toggle Exams Panel (slides from BOTTOM)
function toggleExamsPanel() {
    const startupPanel = document.getElementById('startupPanel');
    const portalsPanel = document.getElementById('portalsPanel');
    const examsPanel = document.getElementById('examsPanel');
    const overlay = document.getElementById('panelOverlay');
    
    // Close other panels if open
    if (startupPanel.classList.contains('active')) {
        startupPanel.classList.remove('active');
    }
    if (portalsPanel.classList.contains('active')) {
        portalsPanel.classList.remove('active');
    }
    
    // Toggle exams panel
    examsPanel.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Load content if opening
    if (examsPanel.classList.contains('active')) {
        loadExamPortals();
    }
}

// Close all panels
function closeAllPanels() {
    const startupPanel = document.getElementById('startupPanel');
    const portalsPanel = document.getElementById('portalsPanel');
    const examsPanel = document.getElementById('examsPanel');
    const overlay = document.getElementById('panelOverlay');
    
    startupPanel.classList.remove('active');
    portalsPanel.classList.remove('active');
    examsPanel.classList.remove('active');
    overlay.classList.remove('active');
}

// Load Startup Schemes into panel
function loadStartupSchemes() {
    const content = document.getElementById('startupPanelContent');
    
    // Group schemes by category
    const indianSchemes = startupSchemes.filter(s => s.category === 'indian');
    const globalSchemes = startupSchemes.filter(s => s.category === 'global');
    
    let html = '';
    
    // Indian Schemes Section
    html += `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-flag"></i>
                🇮🇳 Indian Startup Schemes
            </h3>
            ${indianSchemes.map(scheme => createSchemeCard(scheme)).join('')}
        </div>
    `;
    
    // Global Schemes Section
    html += `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-globe"></i>
                🌐 Global Startup Programs
            </h3>
            ${globalSchemes.map(scheme => createSchemeCard(scheme)).join('')}
        </div>
    `;
    
    content.innerHTML = html;
}

// Create Scheme Card HTML
function createSchemeCard(scheme) {
    const badgeClass = scheme.badge === 'WOMEN ONLY' ? 'women' : 
                       scheme.badge === 'GLOBAL' ? 'global' : '';
    
    return `
        <div class="panel-scheme-card">
            <div class="scheme-card-header">
                <div class="scheme-card-icon">
                    <i class="fas ${getSchemeIcon(scheme.type)}"></i>
                </div>
                <div class="scheme-card-title">
                    <h4>${scheme.name}</h4>
                    ${scheme.badge ? `<span class="scheme-badge-panel ${badgeClass}">${scheme.badge}</span>` : ''}
                </div>
            </div>
            <p class="scheme-card-description">${scheme.description}</p>
            <div class="scheme-card-details">
                <div class="scheme-detail-item">
                    <i class="fas fa-rupee-sign"></i>
                    <span>${scheme.loanAmount}</span>
                </div>
                <div class="scheme-detail-item">
                    <i class="fas fa-users"></i>
                    <span>${scheme.eligibility}</span>
                </div>
            </div>
            <div class="scheme-card-actions">
                <a href="${scheme.url}" target="_blank" class="scheme-btn scheme-btn-primary">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
                <button class="scheme-btn scheme-btn-secondary" onclick="showSchemeDetails('${scheme.name}')">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
    `;
}

// Get icon for scheme type
function getSchemeIcon(type) {
    const icons = {
        'loan': 'fa-hand-holding-usd',
        'grant': 'fa-gift',
        'guarantee': 'fa-shield-alt',
        'innovation': 'fa-lightbulb',
        'subsidy': 'fa-percentage',
        'accelerator': 'fa-rocket',
        'fund': 'fa-coins',
        'artisan': 'fa-hammer',
        'certification': 'fa-certificate',
        'women': 'fa-female',
        'recognition': 'fa-award',
        'training': 'fa-graduation-cap',
        'incubator': 'fa-seedling',
        'research': 'fa-flask',
        'transition': 'fa-exchange-alt'
    };
    return icons[type] || 'fa-briefcase';
}

// Load Most Used Portals into panel
function loadMostUsedPortals() {
    const content = document.getElementById('portalsPanelContent');
    
    // Get priority portals (most used)
    const priorityPortals = portals.filter(p => p.priority && p.priority <= 10).sort((a, b) => a.priority - b.priority);
    
    let html = `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-star"></i>
                Top 10 Most Used Portals
            </h3>
    `;
    
    priorityPortals.forEach(portal => {
        html += `
            <div class="panel-portal-card">
                <div class="scheme-card-header">
                    <div class="scheme-card-icon">
                        <i class="fas fa-landmark"></i>
                    </div>
                    <div class="scheme-card-title">
                        <h4>${portal.name}</h4>
                        ${portal.badge ? `<span class="scheme-badge-panel">${portal.badge}</span>` : ''}
                    </div>
                </div>
                <p class="scheme-card-description">${portal.description}</p>
                <div class="scheme-card-actions">
                    <a href="${portal.url}" target="_blank" class="scheme-btn scheme-btn-primary">
                        <i class="fas fa-external-link-alt"></i> Visit Portal
                    </a>
                    <button class="scheme-btn scheme-btn-secondary" onclick="showPortalInfo('${portal.name}')">
                        <i class="fas fa-info-circle"></i> Info
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `</div>`;
    content.innerHTML = html;
}

// Load Exam Portals into panel
function loadExamPortals() {
    const content = document.getElementById('examsPanelContent');
    
    // Group exams by category
    const nationalExams = examPortals.filter(e => e.category === 'national');
    const stateExams = examPortals.filter(e => e.category === 'state');
    const educationPortals = examPortals.filter(e => e.category === 'education');
    const preparationResources = examPortals.filter(e => e.category === 'preparation');
    
    let html = '';
    
    // National Level Exams Section
    html += `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-flag-india"></i>
                🇮🇳 National Level Examinations
            </h3>
            <p class="panel-section-desc">Central government recruitment and entrance exams</p>
            ${nationalExams.map(exam => createExamCard(exam)).join('')}
        </div>
    `;
    
    // State PSC Portals Section
    html += `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-map-marked-alt"></i>
                State Public Service Commissions
            </h3>
            <p class="panel-section-desc">State government recruitment exams and services</p>
            ${stateExams.map(exam => createExamCard(exam)).join('')}
        </div>
    `;
    
    // Education & Learning Section
    if (educationPortals.length > 0) {
        html += `
            <div class="panel-section">
                <h3 class="panel-section-title">
                    <i class="fas fa-graduation-cap"></i>
                    Education & Online Learning
                </h3>
                <p class="panel-section-desc">Government learning platforms and courses</p>
                ${educationPortals.map(exam => createExamCard(exam)).join('')}
            </div>
        `;
    }
    
    // Preparation Resources Section
    html += `
        <div class="panel-section">
            <h3 class="panel-section-title">
                <i class="fas fa-book-reader"></i>
                Exam Preparation Resources
            </h3>
            <p class="panel-section-desc">Study materials, mock tests, and exam information portals</p>
            ${preparationResources.map(exam => createExamCard(exam)).join('')}
        </div>
    `;
    
    content.innerHTML = html;
}

// Create Exam Card HTML
function createExamCard(exam) {
    const stateTag = exam.state ? `<span class="exam-state-tag"><i class="fas fa-map-marker-alt"></i> ${exam.state}</span>` : '';
    const badgeHTML = exam.badge ? `<span class="scheme-badge-panel ${exam.badge.toLowerCase().replace(' ', '-')}">${exam.badge}</span>` : '';
    
    return `
        <div class="panel-portal-card exam-card">
            <div class="scheme-card-header">
                <div class="scheme-card-icon exam-icon">
                    <i class="fas ${getExamIcon(exam.type)}"></i>
                </div>
                <div class="scheme-card-title">
                    <h4>${exam.name}</h4>
                    <div class="exam-tags">
                        ${badgeHTML}
                        ${stateTag}
                    </div>
                </div>
            </div>
            <p class="scheme-card-description">${exam.description}</p>
            ${exam.exams ? `
                <div class="exam-types">
                    <strong><i class="fas fa-clipboard-list"></i> Exams:</strong>
                    <div class="exam-chips">
                        ${exam.exams.slice(0, 4).map(e => `<span class="exam-chip">${e}</span>`).join('')}
                        ${exam.exams.length > 4 ? `<span class="exam-chip more">+${exam.exams.length - 4} more</span>` : ''}
                    </div>
                </div>
            ` : ''}
            ${exam.features ? `
                <div class="exam-features">
                    ${exam.features.slice(0, 3).map(f => `<span class="feature-tag"><i class="fas fa-check-circle"></i> ${f}</span>`).join('')}
                </div>
            ` : ''}
            <div class="scheme-card-actions">
                <a href="${exam.url}" target="_blank" class="scheme-btn scheme-btn-primary">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
                <button class="scheme-btn scheme-btn-secondary" onclick="showExamDetails('${exam.name.replace(/'/g, "\\'")}')">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
    `;
}

// Get icon for exam type
function getExamIcon(type) {
    const icons = {
        'civil-services': 'fa-user-tie',
        'information': 'fa-info-circle',
        'entrance': 'fa-door-open',
        'recruitment': 'fa-users',
        'services': 'fa-concierge-bell',
        'banking': 'fa-university',
        'railways': 'fa-train',
        'psc': 'fa-landmark',
        'ssc': 'fa-file-alt',
        'directory': 'fa-list',
        'learning': 'fa-laptop',
        'resource': 'fa-book'
    };
    return icons[type] || 'fa-graduation-cap';
}

// Show exam details
function showExamDetails(examName) {
    const exam = examPortals.find(e => e.name === examName);
    
    if (!exam) {
        console.error('Exam portal not found:', examName);
        return;
    }
    
    // Close the panel first
    closeAllPanels();
    
    // Create modal HTML
    const modalHTML = `
        <div class="scheme-modal" id="examModal">
            <div class="modal-overlay" onclick="closeExamModal()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="closeExamModal()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="modal-header">
                    <div class="scheme-modal-icon">
                        <i class="fas ${getExamIcon(exam.type)}"></i>
                    </div>
                    <div>
                        <h2>${exam.name}</h2>
                        ${exam.badge ? `<span class="modal-badge">${exam.badge}</span>` : ''}
                        ${exam.state ? `<span class="modal-badge state">${exam.state}</span>` : ''}
                    </div>
                </div>
                
                <div class="modal-body">
                    <div class="modal-section">
                        <h3><i class="fas fa-info-circle"></i> About This Portal</h3>
                        <p>${exam.description}</p>
                    </div>
                    
                    ${exam.exams ? `
                        <div class="modal-section">
                            <h3><i class="fas fa-clipboard-list"></i> Examinations Conducted</h3>
                            <div class="exam-list">
                                ${exam.exams.map(e => `<span class="exam-chip-large"><i class="fas fa-check"></i> ${e}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${exam.features ? `
                        <div class="modal-section">
                            <h3><i class="fas fa-star"></i> Key Features</h3>
                            <ul class="features-list">
                                ${exam.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    
                    <div class="modal-section">
                        <h3><i class="fas fa-link"></i> Access Portal</h3>
                        <a href="${exam.url}" target="_blank" class="modal-button-large">
                            <i class="fas fa-external-link-alt"></i> Visit ${exam.name}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal with animation
    setTimeout(() => {
        document.getElementById('examModal').classList.add('active');
    }, 10);
}

// Close exam modal
function closeExamModal() {
    const modal = document.getElementById('examModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Comparison Feature - Separate for Startups and Exams
let selectedStartups = [];
let selectedExams = [];

// Open Startup Comparison
function openStartupComparison() {
    const modal = document.getElementById('startupComparisonModal');
    modal.classList.add('active');
    loadStartupComparisonItems();
}

// Close Startup Comparison
function closeStartupComparison() {
    const modal = document.getElementById('startupComparisonModal');
    modal.classList.remove('active');
}

// Open Exam Comparison
function openExamComparison() {
    const modal = document.getElementById('examComparisonModal');
    modal.classList.add('active');
    loadExamComparisonItems();
}

// Close Exam Comparison
function closeExamComparison() {
    const modal = document.getElementById('examComparisonModal');
    modal.classList.remove('active');
}

// Load items into comparison modal
function loadComparisonItems() {
    const items = comparisonType === 'startup' ? startupSchemes : examPortals;
    
    // Load left side
    const leftList = document.getElementById('leftComparisonList');
    let leftHTML = '';
    
    items.forEach((item, index) => {
        const isSelected = leftSelection && leftSelection.name === item.name;
        leftHTML += createComparisonItemHTML(item, index, 'left', isSelected);
    });
    leftList.innerHTML = leftHTML;
    
    // Load right side
    const rightList = document.getElementById('rightComparisonList');
    let rightHTML = '';
    
    items.forEach((item, index) => {
        const isSelected = rightSelection && rightSelection.name === item.name;
        rightHTML += createComparisonItemHTML(item, index, 'right', isSelected);
    });
    rightList.innerHTML = rightHTML;
    
    updateSelectionCounts();
}

// Create comparison item HTML
function createComparisonItemHTML(item, index, side, isSelected) {
    if (comparisonType === 'startup') {
        return `
            <div class="comparison-item ${isSelected ? 'selected' : ''}" onclick="selectItem('${side}', ${index})">
                <div class="comparison-item-content">
                    <div class="comparison-item-header">
                        <h4>${item.name}</h4>
                        ${item.badge ? `<span class="item-badge">${item.badge}</span>` : ''}
                    </div>
                    <p class="comparison-item-desc">${item.description.substring(0, 100)}...</p>
                    <div class="comparison-item-meta">
                        ${item.loanAmount ? `<span><i class="fas fa-rupee-sign"></i> ${item.loanAmount}</span>` : ''}
                        <span><i class="fas fa-tag"></i> ${item.type}</span>
                    </div>
                </div>
                ${isSelected ? '<div class="selected-indicator"><i class="fas fa-check-circle"></i></div>' : ''}
            </div>
        `;
    } else {
        return `
            <div class="comparison-item ${isSelected ? 'selected' : ''}" onclick="selectItem('${side}', ${index})">
                <div class="comparison-item-content">
                    <div class="comparison-item-header">
                        <h4>${item.name}</h4>
                        ${item.badge ? `<span class="item-badge">${item.badge}</span>` : ''}
                    </div>
                    <p class="comparison-item-desc">${item.description.substring(0, 100)}...</p>
                    <div class="comparison-item-meta">
                        ${item.state ? `<span><i class="fas fa-map-marker-alt"></i> ${item.state}</span>` : ''}
                        <span><i class="fas fa-tag"></i> ${item.category}</span>
                    </div>
                </div>
                ${isSelected ? '<div class="selected-indicator"><i class="fas fa-check-circle"></i></div>' : ''}
            </div>
        `;
    }
}

// Select item for comparison
function selectItem(side, index) {
    const items = comparisonType === 'startup' ? startupSchemes : examPortals;
    const item = items[index];
    
    if (side === 'left') {
        leftSelection = item;
    } else {
        rightSelection = item;
    }
    
    loadComparisonItems();
}

// Update selection counts
function updateSelectionCounts() {
    document.getElementById('leftCount').textContent = leftSelection ? 'Selected' : 'Not selected';
    document.getElementById('rightCount').textContent = rightSelection ? 'Selected' : 'Not selected';
    
    // Update count colors
    const leftCountEl = document.getElementById('leftCount');
    const rightCountEl = document.getElementById('rightCount');
    
    if (leftSelection) {
        leftCountEl.style.background = comparisonType === 'startup' ? 'var(--primary)' : '#f59e0b';
        leftCountEl.style.color = 'white';
    } else {
        leftCountEl.style.background = 'white';
        leftCountEl.style.color = '#64748b';
    }
    
    if (rightSelection) {
        rightCountEl.style.background = comparisonType === 'startup' ? 'var(--primary)' : '#f59e0b';
        rightCountEl.style.color = 'white';
    } else {
        rightCountEl.style.background = 'white';
        rightCountEl.style.color = '#64748b';
    }
}

// Filter comparison items
function filterComparisonItems(side) {
    const searchInput = document.getElementById(`${side}SearchInput`);
    
    if (!searchInput) {
        console.warn(`⚠️ Search input for ${side} not found`);
        return;
    }
    
    const searchTerm = searchInput.value.toLowerCase();
    const items = document.querySelectorAll(`#${side}ComparisonList .comparison-item`);
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Clear comparison
function clearComparison() {
    leftSelection = null;
    rightSelection = null;
    loadComparisonItems();
}

// Show comparison results
function showComparisonResults() {
    if (!leftSelection || !rightSelection) {
        alert('Please select items from both sides to compare.');
        return;
    }
    
    const resultsBody = document.getElementById('comparisonResultsBody');
    const resultsHeader = document.querySelector('.results-header');
    
    // Update header based on type
    if (comparisonType === 'startup') {
        resultsHeader.style.background = 'linear-gradient(135deg, var(--primary) 0%, #008770 100%)';
        resultsHeader.querySelector('h2').innerHTML = '<i class="fas fa-rocket"></i> Startup Schemes Comparison';
    } else {
        resultsHeader.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
        resultsHeader.querySelector('h2').innerHTML = '<i class="fas fa-graduation-cap"></i> Exam Portals Comparison';
    }
    
    let html = `
        <div class="results-grid">
            <div class="results-column left-column">
                <div class="results-column-header ${comparisonType}-header">
                    <i class="fas fa-${comparisonType === 'startup' ? 'rocket' : 'graduation-cap'}"></i>
                    <h3>${leftSelection.name}</h3>
                </div>
                <div class="results-items">
                    ${createResultCard(leftSelection, comparisonType)}
                </div>
            </div>
            
            <div class="results-column right-column">
                <div class="results-column-header ${comparisonType}-header">
                    <i class="fas fa-${comparisonType === 'startup' ? 'rocket' : 'graduation-cap'}"></i>
                    <h3>${rightSelection.name}</h3>
                </div>
                <div class="results-items">
                    ${createResultCard(rightSelection, comparisonType)}
                </div>
            </div>
        </div>
        
        <div class="comparison-summary">
            <h3><i class="fas fa-chart-bar"></i> Quick Comparison</h3>
            ${createComparisonTable(leftSelection, rightSelection, comparisonType)}
        </div>
    `;
    
    resultsBody.innerHTML = html;
    
    // Show results modal
    document.getElementById('comparisonResultsModal').classList.add('active');
}

// Create result card
function createResultCard(item, type) {
    if (type === 'startup') {
        return `
            <div class="result-card startup-card">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="result-details">
                    ${item.loanAmount ? `<div class="detail-item"><strong>Loan Amount:</strong> ${item.loanAmount}</div>` : ''}
                    ${item.eligibility ? `<div class="detail-item"><strong>Eligibility:</strong> ${item.eligibility}</div>` : ''}
                    ${item.type ? `<div class="detail-item"><strong>Type:</strong> ${item.type}</div>` : ''}
                    ${item.category ? `<div class="detail-item"><strong>Category:</strong> ${item.category}</div>` : ''}
                    ${item.features ? `<div class="detail-item"><strong>Features:</strong><ul>${item.features.map(f => `<li>${f}</li>`).join('')}</ul></div>` : ''}
                </div>
                <a href="${item.url}" target="_blank" class="result-link">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
            </div>
        `;
    } else {
        return `
            <div class="result-card exam-card">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="result-details">
                    ${item.exams ? `<div class="detail-item"><strong>Exams Conducted:</strong><ul>${item.exams.map(e => `<li>${e}</li>`).join('')}</ul></div>` : ''}
                    ${item.category ? `<div class="detail-item"><strong>Category:</strong> ${item.category}</div>` : ''}
                    ${item.type ? `<div class="detail-item"><strong>Type:</strong> ${item.type}</div>` : ''}
                    ${item.state ? `<div class="detail-item"><strong>State:</strong> ${item.state}</div>` : ''}
                    ${item.features ? `<div class="detail-item"><strong>Features:</strong><ul>${item.features.map(f => `<li>${f}</li>`).join('')}</ul></div>` : ''}
                </div>
                <a href="${item.url}" target="_blank" class="result-link">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
            </div>
        `;
    }
}

// Create comparison table
function createComparisonTable(left, right, type) {
    if (type === 'startup') {
        return `
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Feature</th>
                        <th>${left.name}</th>
                        <th>${right.name}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Loan Amount</strong></td>
                        <td>${left.loanAmount || 'N/A'}</td>
                        <td>${right.loanAmount || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Eligibility</strong></td>
                        <td>${left.eligibility || 'N/A'}</td>
                        <td>${right.eligibility || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Type</strong></td>
                        <td>${left.type || 'N/A'}</td>
                        <td>${right.type || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Category</strong></td>
                        <td>${left.category || 'N/A'}</td>
                        <td>${right.category || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Badge</strong></td>
                        <td>${left.badge || 'None'}</td>
                        <td>${right.badge || 'None'}</td>
                    </tr>
                </tbody>
            </table>
        `;
    } else {
        return `
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Feature</th>
                        <th>${left.name}</th>
                        <th>${right.name}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Category</strong></td>
                        <td>${left.category || 'N/A'}</td>
                        <td>${right.category || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Type</strong></td>
                        <td>${left.type || 'N/A'}</td>
                        <td>${right.type || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>State</strong></td>
                        <td>${left.state || 'National'}</td>
                        <td>${right.state || 'National'}</td>
                    </tr>
                    <tr>
                        <td><strong>Exams Count</strong></td>
                        <td>${left.exams ? left.exams.length : 0} exams</td>
                        <td>${right.exams ? right.exams.length : 0} exams</td>
                    </tr>
                    <tr>
                        <td><strong>Badge</strong></td>
                        <td>${left.badge || 'None'}</td>
                        <td>${right.badge || 'None'}</td>
                    </tr>
                </tbody>
            </table>
        `;
    }
}

// Close comparison results
function closeComparisonResults() {
    document.getElementById('comparisonResultsModal').classList.remove('active');
}

// Load Startup Comparison Items
function loadStartupComparisonItems() {
    const grid = document.getElementById('startupComparisonGrid');
    let html = '';
    
    startupSchemes.forEach((scheme, index) => {
        const isSelected = selectedStartups.some(s => s.name === scheme.name);
        html += `
            <div class="comparison-card ${isSelected ? 'selected' : ''}" onclick="toggleStartupSelection(${index})">
                <div class="comparison-card-header">
                    <div class="comparison-checkbox">
                        <i class="fas ${isSelected ? 'fa-check-circle' : 'fa-circle'}"></i>
                    </div>
                    <h4>${scheme.name}</h4>
                </div>
                <p class="comparison-card-desc">${scheme.description.substring(0, 120)}...</p>
                <div class="comparison-card-meta">
                    ${scheme.loanAmount ? `<span><i class="fas fa-rupee-sign"></i> ${scheme.loanAmount}</span>` : ''}
                    ${scheme.eligibility ? `<span><i class="fas fa-user-check"></i> ${scheme.eligibility}</span>` : ''}
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
    updateStartupCount();
}

// Load Exam Comparison Items
function loadExamComparisonItems() {
    const grid = document.getElementById('examComparisonGrid');
    let html = '';
    
    examPortals.forEach((exam, index) => {
        const isSelected = selectedExams.some(e => e.name === exam.name);
        html += `
            <div class="comparison-card ${isSelected ? 'selected' : ''}" onclick="toggleExamSelection(${index})">
                <div class="comparison-card-header">
                    <div class="comparison-checkbox">
                        <i class="fas ${isSelected ? 'fa-check-circle' : 'fa-circle'}"></i>
                    </div>
                    <h4>${exam.name}</h4>
                </div>
                <p class="comparison-card-desc">${exam.description.substring(0, 120)}...</p>
                <div class="comparison-card-meta">
                    ${exam.category ? `<span><i class="fas fa-tag"></i> ${exam.category}</span>` : ''}
                    ${exam.state ? `<span><i class="fas fa-map-marker-alt"></i> ${exam.state}</span>` : ''}
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
    updateExamCount();
}

// Toggle Startup Selection
function toggleStartupSelection(index) {
    const scheme = startupSchemes[index];
    const existingIndex = selectedStartups.findIndex(s => s.name === scheme.name);
    
    if (existingIndex > -1) {
        selectedStartups.splice(existingIndex, 1);
    } else {
        selectedStartups.push(scheme);
    }
    
    loadStartupComparisonItems();
}

// Toggle Exam Selection
function toggleExamSelection(index) {
    const exam = examPortals[index];
    const existingIndex = selectedExams.findIndex(e => e.name === exam.name);
    
    if (existingIndex > -1) {
        selectedExams.splice(existingIndex, 1);
    } else {
        selectedExams.push(exam);
    }
    
    loadExamComparisonItems();
}

// Update Counts
function updateStartupCount() {
    document.getElementById('startupSelectionCount').textContent = `${selectedStartups.length} schemes selected`;
}

function updateExamCount() {
    document.getElementById('examSelectionCount').textContent = `${selectedExams.length} exams selected`;
}

// Clear Selections
function clearStartupSelection() {
    selectedStartups = [];
    loadStartupComparisonItems();
}

function clearExamSelection() {
    selectedExams = [];
    loadExamComparisonItems();
}

// Show Startup Comparison
function showStartupComparison() {
    if (selectedStartups.length < 2) {
        alert('Please select at least 2 startup schemes to compare.');
        return;
    }
    
    const resultsBody = document.getElementById('startupResultsBody');
    let html = '<div class="comparison-results-grid">';
    
    selectedStartups.forEach(scheme => {
        html += `
            <div class="comparison-result-card">
                <h3>${scheme.name}</h3>
                <p>${scheme.description}</p>
                <div class="result-details">
                    ${scheme.loanAmount ? `<div class="detail-row"><strong>Loan Amount:</strong> ${scheme.loanAmount}</div>` : ''}
                    ${scheme.eligibility ? `<div class="detail-row"><strong>Eligibility:</strong> ${scheme.eligibility}</div>` : ''}
                    ${scheme.type ? `<div class="detail-row"><strong>Type:</strong> ${scheme.type}</div>` : ''}
                    ${scheme.features ? `<div class="detail-row"><strong>Features:</strong> ${scheme.features.join(', ')}</div>` : ''}
                </div>
                <a href="${scheme.url}" target="_blank" class="result-link">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
            </div>
        `;
    });
    
    html += '</div>';
    resultsBody.innerHTML = html;
    
    document.getElementById('startupResultsModal').classList.add('active');
}

// Show Exam Comparison
function showExamComparison() {
    if (selectedExams.length < 2) {
        alert('Please select at least 2 exam portals to compare.');
        return;
    }
    
    const resultsBody = document.getElementById('examResultsBody');
    let html = '<div class="comparison-results-grid">';
    
    selectedExams.forEach(exam => {
        html += `
            <div class="comparison-result-card">
                <h3>${exam.name}</h3>
                <p>${exam.description}</p>
                <div class="result-details">
                    ${exam.exams ? `<div class="detail-row"><strong>Exams:</strong> ${exam.exams.join(', ')}</div>` : ''}
                    ${exam.category ? `<div class="detail-row"><strong>Category:</strong> ${exam.category}</div>` : ''}
                    ${exam.state ? `<div class="detail-row"><strong>State:</strong> ${exam.state}</div>` : ''}
                    ${exam.features ? `<div class="detail-row"><strong>Features:</strong> ${exam.features.join(', ')}</div>` : ''}
                </div>
                <a href="${exam.url}" target="_blank" class="result-link">
                    <i class="fas fa-external-link-alt"></i> Visit Portal
                </a>
            </div>
        `;
    });
    
    html += '</div>';
    resultsBody.innerHTML = html;
    
    document.getElementById('examResultsModal').classList.add('active');
}

// Close Results
function closeStartupResults() {
    document.getElementById('startupResultsModal').classList.remove('active');
}

function closeExamResults() {
    document.getElementById('examResultsModal').classList.remove('active');
}

// Download Functions
function downloadStartupComparison() {
    let content = 'STARTUP SCHEMES COMPARISON REPORT\n';
    content += '='.repeat(60) + '\n\n';
    
    selectedStartups.forEach((scheme, i) => {
        content += `${i + 1}. ${scheme.name}\n`;
        content += `   Description: ${scheme.description}\n`;
        if (scheme.loanAmount) content += `   Amount: ${scheme.loanAmount}\n`;
        if (scheme.eligibility) content += `   Eligibility: ${scheme.eligibility}\n`;
        content += `   URL: ${scheme.url}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'startup-comparison.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function downloadExamComparison() {
    let content = 'EXAM PORTALS COMPARISON REPORT\n';
    content += '='.repeat(60) + '\n\n';
    
    selectedExams.forEach((exam, i) => {
        content += `${i + 1}. ${exam.name}\n`;
        content += `   Description: ${exam.description}\n`;
        if (exam.exams) content += `   Exams: ${exam.exams.join(', ')}\n`;
        if (exam.state) content += `   State: ${exam.state}\n`;
        content += `   URL: ${exam.url}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exam-comparison.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Show scheme details in modal
function showSchemeDetails(schemeName) {
    // Find the scheme by name
    const scheme = startupSchemes.find(s => s.name === schemeName);
    
    if (!scheme) {
        console.error('Scheme not found:', schemeName);
        return;
    }
    
    // Close the panel first
    closeAllPanels();
    
    // Create modal HTML
    const modalHTML = `
        <div class="scheme-modal" id="schemeModal">
            <div class="modal-overlay" onclick="closeSchemeModal()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="closeSchemeModal()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="modal-header">
                    <div class="scheme-modal-icon">
                        <i class="fas ${getSchemeIcon(scheme.type)}"></i>
                    </div>
                    <div>
                        <h2>${scheme.name}</h2>
                        ${scheme.badge ? `<span class="modal-badge ${scheme.badge === 'WOMEN ONLY' ? 'women' : scheme.badge === 'GLOBAL' ? 'global' : ''}">${scheme.badge}</span>` : ''}
                    </div>
                </div>
                
                <div class="modal-body">
                    <div class="modal-section">
                        <h3><i class="fas fa-info-circle"></i> About This Scheme</h3>
                        <p>${scheme.description}</p>
                    </div>
                    
                    <div class="modal-section">
                        <h3><i class="fas fa-list-check"></i> Key Details</h3>
                        <div class="scheme-details-grid">
                            <div class="detail-box">
                                <div class="detail-icon">
                                    <i class="fas fa-rupee-sign"></i>
                                </div>
                                <div class="detail-info">
                                    <span class="detail-label">Funding Amount</span>
                                    <span class="detail-value">${scheme.loanAmount}</span>
                                </div>
                            </div>
                            
                            <div class="detail-box">
                                <div class="detail-icon">
                                    <i class="fas fa-users"></i>
                                </div>
                                <div class="detail-info">
                                    <span class="detail-label">Eligibility</span>
                                    <span class="detail-value">${scheme.eligibility}</span>
                                </div>
                            </div>
                            
                            <div class="detail-box">
                                <div class="detail-icon">
                                    <i class="fas fa-tag"></i>
                                </div>
                                <div class="detail-info">
                                    <span class="detail-label">Type</span>
                                    <span class="detail-value">${scheme.type.charAt(0).toUpperCase() + scheme.type.slice(1)}</span>
                                </div>
                            </div>
                            
                            <div class="detail-box">
                                <div class="detail-icon">
                                    <i class="fas fa-globe"></i>
                                </div>
                                <div class="detail-info">
                                    <span class="detail-label">Category</span>
                                    <span class="detail-value">${scheme.category === 'indian' ? '🇮🇳 Indian' : '🌐 Global'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    ${scheme.features && scheme.features.length > 0 ? `
                    <div class="modal-section">
                        <h3><i class="fas fa-star"></i> Key Features</h3>
                        <ul class="features-list">
                            ${scheme.features.map(feature => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                    
                    <div class="modal-section">
                        <h3><i class="fas fa-rocket"></i> How to Apply</h3>
                        <ol class="steps-list">
                            <li>Visit the official portal using the link below</li>
                            <li>Check eligibility criteria carefully</li>
                            <li>Prepare required documents</li>
                            <li>Fill out the application form</li>
                            <li>Submit and track your application</li>
                        </ol>
                    </div>
                    
                    <div class="modal-actions">
                        <a href="${scheme.url}" target="_blank" class="modal-button primary">
                            <i class="fas fa-external-link-alt"></i>
                            Visit Official Portal
                        </a>
                        <button class="modal-button secondary" onclick="closeSchemeModal()">
                            <i class="fas fa-times"></i>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing scheme modal if any
    const existingModal = document.getElementById('schemeModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal with animation
    setTimeout(() => {
        const modal = document.getElementById('schemeModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }, 100);
}

// Close scheme modal
function closeSchemeModal() {
    const modal = document.getElementById('schemeModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Show portal info - opens the portal modal
function showPortalInfo(portalName) {
    // Find the portal by name
    const portal = portals.find(p => p.name === portalName);
    
    if (portal) {
        // Close the panel first
        closeAllPanels();
        
        // Small delay to let panel close animation finish
        setTimeout(() => {
            openPortalModal(portal);
        }, 300);
    } else {
        console.error('Portal not found:', portalName);
    }
}

// Initialize scroll progress on DOM load
document.addEventListener('DOMContentLoaded', () => {
    createScrollProgressIndicator();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});


// ========================================
// AI CHATBOT FUNCTIONALITY
// ========================================

// Toggle chatbot modal
function toggleChatbot() {
    const chatbotModal = document.getElementById('chatbot-modal');
    if (chatbotModal) {
        chatbotModal.classList.toggle('active');
        
        // Focus input when opening
        if (chatbotModal.classList.contains('active')) {
            setTimeout(() => {
                const input = document.getElementById('chatbot-input');
                if (input) input.focus();
            }, 300);
        }
    }
}

// Close chatbot
function closeChatbot() {
    const chatbotModal = document.getElementById('chatbot-modal');
    if (chatbotModal) {
        chatbotModal.classList.remove('active');
    }
}

// Initialize chatbot close button
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('chatbot-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeChatbot);
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeChatbot();
        }
    });
});

// Make functions globally available
window.toggleChatbot = toggleChatbot;
window.closeChatbot = closeChatbot;
