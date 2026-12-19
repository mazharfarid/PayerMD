export interface NavItem {
  title: string;
  href: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface MegaMenuGroup {
  label: string;
  items: NavItem[];
}

export const SOLUTIONS_MENU: MegaMenuGroup[] = [
  {
    label: "Front-End & Access",
    items: [
      {
        title: "Appointment Scheduling & Benefits Verification",
        href: "/patient-benefits-eligibility",
        description: "Verify coverage, copays, and active benefits before every visit.",
        icon: "ShieldCheck",
      },
      {
        title: "Prior Authorizations & Referrals",
        href: "/prior-authorizations-referrals",
        description: "Track payer approvals and eliminate authorization-related delays.",
        icon: "FileCheck2",
      },
      {
        title: "Credentialing & Payer Enrollment",
        href: "/credentialing",
        description: "Provider enrollment, CAQH, recredentialing, and payer maintenance.",
        icon: "BadgeCheck",
      },
    ],
  },
  {
    label: "Core Billing & Recovery",
    items: [
      {
        title: "Revenue Cycle Management",
        href: "/revenue-cycle-management",
        description: "End-to-end AI-assisted RCM from charge capture to payment posting.",
        icon: "Layers",
        badge: "Core",
      },
      {
        title: "Claims Coding & Submission",
        href: "/claims-coding-submission",
        description: "Certified CPT®, ICD-10-CM, and HCPCS coding for clean first-pass claims.",
        icon: "FileSpreadsheet",
      },
      {
        title: "Denial Management & AR Recovery",
        href: "/denial-ar-recovery",
        description: "Root-cause denial resolution, payer appeals, and aging A/R recovery.",
        icon: "TrendingUp",
      },
    ],
  },
  {
    label: "Patient & Intelligence",
    items: [
      {
        title: "Patient Billing & Statements",
        href: "/patient-billing-statements",
        description: "Clear statements, balance support, and frictionless patient collections.",
        icon: "Receipt",
      },
      {
        title: "Reporting & Analytics",
        href: "/reporting-and-analytics",
        description: "Real-time KPI dashboards, payer mix trends, and reimbursement visibility.",
        icon: "BarChart3",
      },
      {
        title: "Specialty Billing Services",
        href: "/specialty-billing-programs",
        description: "Dedicated coding and payer-policy teams built for complex specialties.",
        icon: "Stethoscope",
      },
    ],
  },
];

export const SPECIALTIES_MENU: NavItem[] = [
  { title: "Behavioral Health", href: "/behavioral-health", description: "Therapy, IOP/PHP & payer auth workflows", icon: "Brain" },
  { title: "Cardiology", href: "/cardiology", description: "Diagnostic, interventional & modifier accuracy", icon: "HeartPulse" },
  { title: "Internal Medicine", href: "/internal-medicine", description: "E/M coding, CCM & preventive care billing", icon: "Activity" },
  { title: "Primary Care", href: "/primary-care", description: "High-volume clean claim workflows", icon: "Stethoscope" },
  { title: "Psychiatry", href: "/psychiatry", description: "Telehealth, medication management & parity", icon: "Sparkles" },
  { title: "Physical Therapy", href: "/physical-therapy", description: "Timed CPT units, KX modifiers & 8-minute rule", icon: "Dumbbell" },
  { title: "Urgent Care", href: "/urgent-care", description: "Fast turnaround multi-payer urgent billing", icon: "Zap" },
  { title: "Oncology", href: "/oncology", description: "Infusion, J-codes & complex payer policies", icon: "Microscope" },
  { title: "Gastroenterology", href: "/gastroenterology", description: "Endoscopy, ASC & pathology billing", icon: "ClipboardList" },
  { title: "Neurology", href: "/neurology", description: "EEG/EMG diagnostics & specialty coding", icon: "Cpu" },
  { title: "Pain Management", href: "/pain-management", description: "Interventional procedures & prior auths", icon: "ShieldAlert" },
  { title: "Pediatrics", href: "/pediatrics", description: "Immunizations, well-child & Medicaid billing", icon: "Baby" },
  { title: "Pulmonology", href: "/pulmonology", description: "Sleep studies, PFTs & critical care coding", icon: "Wind" },
  { title: "Speech Therapy", href: "/speech-therapy", description: "Speech-language pathology & payer limits", icon: "MessageSquare" },
];

export const RESOURCES_MENU: NavItem[] = [
  {
    title: "Blog",
    href: "/blog",
    description: "Actionable articles on AI billing, coding compliance, and revenue integrity.",
    icon: "BookOpen",
  },
  {
    title: "Whitepapers",
    href: "/whitepapers",
    description: "Deep-dive executive research on CMS rules and preventing revenue leakage.",
    icon: "FileText",
  },
  {
    title: "AI in Medical Billing",
    href: "/ai-in-medical-billing-how-intelligent-automation-is-reshaping-revenue-for-physician-practices",
    description: "How intelligent automation is reshaping revenue for physician practices.",
    icon: "Sparkles",
  },
  {
    title: "Revenue Leakage Guide",
    href: "/revenue-leakage-in-physician-practices",
    description: "How hidden billing gaps quietly erode collections and how to close them.",
    icon: "TrendingUp",
  },
];

export const COMPANY_MENU: NavItem[] = [
  {
    title: "About Us",
    href: "/about",
    description: "Two decades of precision in medical billing excellence across all 50 states.",
    icon: "Building",
  },
  {
    title: "Contact Us",
    href: "/contact",
    description: "Speak with a billing manager or reach our Sheridan, WY headquarters.",
    icon: "PhoneCall",
  },
  {
    title: "Schedule a Demo",
    href: "/schedule-a-demo",
    description: "Book a tailored revenue cycle walkthrough and complimentary billing audit.",
    icon: "CalendarCheck",
  },
];

export const EHR_INTEGRATIONS = [
  "Athenahealth",
  "eClinicalWorks",
  "AdvancedMD",
  "DrChrono",
  "NextGen",
  "Kareo / Tebra",
  "Epic",
  "SimplePractice",
  "ModMed",
  "Practice Fusion",
];

