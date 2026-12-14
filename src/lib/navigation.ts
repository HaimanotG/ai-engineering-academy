import {
  Bookmark,
  BookOpen,
  Bot,
  ClipboardCheck,
  FileCode2,
  FlaskConical,
  Layers,
  LayoutDashboard,
  Map,
  NotebookPen,
  Rocket,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const learningNav: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Course Roadmap", href: "/roadmap", icon: Map },
  { label: "All Modules", href: "/modules", icon: Layers },
  { label: "Practical Labs", href: "/labs", icon: FlaskConical },
  { label: "Assessments", href: "/assessments", icon: ClipboardCheck },
];

export const referenceNav: NavItem[] = [
  { label: "Python Handbook", href: "/reference/python", icon: FileCode2 },
  { label: "FastAPI Handbook", href: "/reference/fastapi", icon: Zap },
  { label: "LLM & Agents", href: "/reference/llm-agents", icon: Bot },
  { label: "AI Production", href: "/reference/ai-production", icon: Rocket },
  { label: "Cheat Sheets", href: "/cheatsheets", icon: Zap },
  { label: "Glossary", href: "/glossary", icon: BookOpen },
];

export const personalNav: NavItem[] = [
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "My Notes", href: "/notes", icon: NotebookPen },
  { label: "Learning Progress", href: "/progress", icon: TrendingUp },
];
