import {
  Cpu,
  FileSearch,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Target,
  Trophy,
} from "lucide-react";

export const processSteps = [
  {
    number: "01",
    slug: "diagnostic-call",
    title: "Diagnostic Call",
    description: "A 15-minute discussion with the HOD, TPO, or Professor to identify placement challenges and assess current student readiness.",
    icon: Target,
  },
  {
    number: "02",
    slug: "pra",
    title: "PRA",
    subtitle: "Placement Readiness Assessment",
    description: "A structured management and student audit that measures placement preparedness through discussions and practical evaluation.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    slug: "reports",
    title: "Report",
    description: "A comprehensive readiness report highlighting strengths, gaps, priorities, and actionable recommendations.",
    icon: FileSearch,
  },
  {
    number: "04",
    slug: "prap",
    title: "PRAP",
    subtitle: "Placement Readiness Accelerator Program",
    description: "A 2-day industry-focused, hands-on learning program designed to bridge the gap between academics and real-world expectations.",
    icon: Rocket,
  },
  {
    number: "05",
    slug: "tde",
    title: "TDE",
    subtitle: "Talent Development Engine",
    description: "An AI-powered assessment platform that tracks student decisions, performance, and skill progression throughout practical activities.",
    icon: Cpu,
  },
  {
    number: "06",
    slug: "hackathon",
    title: "Hackathon",
    description: "A real-world challenge where students apply their knowledge to solve industry problems while demonstrating teamwork and critical thinking.",
    icon: Trophy,
  },
  {
    number: "07",
    slug: "a-cysec-simulation",
    title: "A-CySec Simulation",
    description: "An AI-powered cyber awareness platform that strengthens institutional cyber readiness through realistic phishing and social engineering simulations.",
    icon: ShieldAlert,
  },
];
