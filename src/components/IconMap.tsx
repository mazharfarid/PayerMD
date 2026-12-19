import {
  Activity,
  Baby,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Brain,
  Building,
  Building2,
  CalendarCheck,
  ClipboardList,
  Cpu,
  Dumbbell,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  HeartPulse,
  Layers,
  LayoutGrid,
  MessageSquare,
  Microscope,
  PhoneCall,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Activity,
  Baby,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Brain,
  Building,
  Building2,
  CalendarCheck,
  ClipboardList,
  Cpu,
  Dumbbell,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  HeartPulse,
  Layers,
  LayoutGrid,
  MessageSquare,
  Microscope,
  PhoneCall,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Wind,
  Zap,
};

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}

