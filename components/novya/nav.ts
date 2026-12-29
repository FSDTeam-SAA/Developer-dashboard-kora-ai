// Sidebar navigation for every area of the Support dashboard (supporter-dashboard.pdf).
import type { LucideIcon } from "lucide-react";
import {
  Accessibility, BookOpen, Brain, Calendar, CheckSquare, ClipboardList, FileText, Folder,
  FolderKanban, Gauge, Globe, GraduationCap, HardDrive, History, Image, Inbox, Layers, LayoutGrid, LifeBuoy,
  ListChecks, Package, Presentation, Search, Settings, Shield, ShieldCheck, Sheet, SlidersHorizontal,
  Sparkles, TrendingUp, Upload, UserRound, Users, Workflow, Zap, Bell, Siren,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; title?: string };
export type NavArea = {
  key: string;
  match: (p: string) => boolean;
  back?: { href: string; label: string }[];
  items: NavItem[];
  recentConversations?: boolean;
};

export const mainNav: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid },
  { href: "/assistant", label: "Assistant", icon: Sparkles },
  { href: "/learn", label: "Learn", icon: GraduationCap },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/workflows", label: "Workflows", icon: Workflow },
  { href: "/workspace", label: "Workspace", icon: Package },
];
export const leadNav: NavItem = { href: "/team", label: "Teamleader", icon: Users };

mainNav.push({ href: "/app", label: "App", icon: Package });

const under = (base: string) => (p: string) => p === base || p.startsWith(base + "/");

export const areas: NavArea[] = [
  {
    key: "assistant",
    match: under("/assistant"),
    back: [{ href: "/dashboard", label: "Back to Dashboard" }],
    recentConversations: true,
    items: [
      { href: "/assistant", label: "New Chat", icon: Sparkles, title: "Assistant" },
      { href: "/assistant/folders", label: "Folders", icon: Folder, title: "Assistant · Folders" },
      { href: "/assistant/investigations", label: "Investigations", icon: Search, title: "Kora · Investigations" },
      { href: "/assistant/actions", label: "Actions", icon: Zap, title: "Assistant · Actions" },
      { href: "/assistant/brain", label: "Brain", icon: Brain, title: "Assistant · Brain" },
      { href: "/assistant/history", label: "History", icon: History, title: "Assistant · History" },
    ],
  },
  {
    key: "learn-help",
    match: under("/learn/help"),
    back: [
      { href: "/dashboard", label: "Back to Dashboard" },
      { href: "/learn", label: "Back to Learn" },
    ],
    items: [
      { href: "/learn", label: "Overview", icon: LayoutGrid, title: "Learn" },
      { href: "/learn/knowledge", label: "Knowledge", icon: BookOpen, title: "Learn" },
      { href: "/learn/courses", label: "Courses", icon: Layers, title: "Learn" },
      { href: "/learn/progress", label: "My Progress", icon: TrendingUp, title: "Learn" },
      { href: "/learn/help", label: "Help Center", icon: LifeBuoy, title: "Learn" },
    ],
  },
  {
    key: "learn",
    match: under("/learn"),
    back: [{ href: "/dashboard", label: "Back to Dashboard" }],
    items: [
      { href: "/learn", label: "Overview", icon: LayoutGrid, title: "Learn" },
      { href: "/learn/knowledge", label: "Knowledge", icon: BookOpen, title: "Learn" },
      { href: "/learn/courses", label: "Courses", icon: Layers, title: "Learn" },
      { href: "/learn/progress", label: "My Progress", icon: TrendingUp, title: "Learn" },
      { href: "/learn/help", label: "Help Center", icon: LifeBuoy, title: "Learn" },
    ],
  },
  {
    key: "developer-hub",
    match: under("/workspace/hub"),
    back: [{ href: "/workspace", label: "Back to Workspace" }],
    items: [
      { href: "/workspace/hub", label: "Overview", icon: LayoutGrid, title: "Developer Hub" },
      { href: "/workspace/hub/incidents", label: "Incidents", icon: Siren },
      { href: "/workspace/hub/escalations", label: "Escalations", icon: LifeBuoy },
      { href: "/workspace/hub/systems", label: "Systems & Services", icon: Layers },
      { href: "/workspace/hub/observability", label: "Observability", icon: Gauge },
      { href: "/workspace/hub/code-studio", label: "Code Studio", icon: FileText },
      { href: "/workspace/hub/deployments", label: "Deployments", icon: Upload },
      { href: "/workspace/hub/releases", label: "Releases", icon: Package },
      { href: "/workspace/hub/environments", label: "Environments", icon: Shield },
    ],
  },
  {
    key: "office",
    match: under("/workspace/office"),
    back: [
      { href: "/dashboard", label: "Back to Dashboard" },
      { href: "/workspace", label: "Back to Workspace" },
    ],
    items: [
      { href: "/workspace/office", label: "Overview", icon: LayoutGrid, title: "Office" },
      { href: "/workspace/office/docs", label: "Docs", icon: FileText, title: "Docs" },
      { href: "/workspace/office/sheets", label: "Sheets", icon: Sheet, title: "Sheets" },
      { href: "/workspace/office/presentations", label: "Presentations", icon: Presentation, title: "Presentations" },
      { href: "/workspace/office/transfers", label: "Imports & Exports", icon: Upload, title: "Imports & Exports" },
    ],
  },
  {
    key: "media",
    match: under("/workspace/media"),
    back: [
      { href: "/dashboard", label: "Back to Dashboard" },
      { href: "/workspace", label: "Back to Workspace" },
    ],
    items: [
      { href: "/workspace/media", label: "Overview", icon: LayoutGrid, title: "Media" },
      { href: "/workspace/media/library", label: "Library", icon: Image, title: "Media" },
      { href: "/workspace/media/upload", label: "Upload", icon: Upload, title: "Media" },
      { href: "/workspace/media/collections", label: "Collections", icon: Layers, title: "Media" },
      { href: "/workspace/media/brand-assets", label: "Brand Assets", icon: Sparkles, title: "Media" },
      { href: "/workspace/media/storage", label: "Storage", icon: HardDrive, title: "Media" },
    ],
  },
  {
    key: "workspace",
    match: (p) => p === "/workspace",
    back: [{ href: "/dashboard", label: "Back to Developer" }],
    items: [
      { href: "/workspace", label: "Overview", icon: LayoutGrid, title: "Workspace" },
      { href: "/workspace/hub", label: "Developer Hub", icon: Layers, title: "Developer Hub" },
      { href: "/workspace/office", label: "Office", icon: CheckSquare, title: "Office" },
      { href: "/workspace/media", label: "Media", icon: Image, title: "Media" },
    ],
  },
  {
    key: "team",
    match: under("/team"),
    back: [{ href: "/dashboard", label: "Back to Dashboard" }],
    items: [
      { href: "/team", label: "Overview", icon: LayoutGrid, title: "Teamleader" },
      { href: "/team/tasks", label: "Tasks", icon: ListChecks, title: "Tasks" },
      { href: "/team/developers", label: "Developers", icon: Users },
      { href: "/team/task-assignments", label: "Task Assignments", icon: ClipboardList },
      { href: "/team/projects", label: "Team Projects", icon: FolderKanban },
      { href: "/team/services", label: "Service Ownership", icon: Layers },
      { href: "/team/performance", label: "Performance & Coach", icon: TrendingUp },
      { href: "/team/access", label: "Access & Approvals", icon: ShieldCheck },
    ],
  },
  {
    key: "settings",
    match: under("/settings"),
    back: [{ href: "/dashboard", label: "Back to Dashboard" }],
    items: [
      // PDF 05 §50: personal Settings only. Profile, security, sessions and accessibility stay behind the avatar (accountMenu).
      { href: "/settings", label: "Overview", icon: LayoutGrid, title: "Developer Settings" },
      { href: "/settings/preferences", label: "Work Preferences", icon: SlidersHorizontal, title: "Developer Settings" },
      { href: "/settings/notifications", label: "Notifications", icon: Bell, title: "Developer Settings" },
      { href: "/settings/connections", label: "Connected Accounts", icon: Globe, title: "Developer Settings" },
      { href: "/settings/kora", label: "Kora & Brain", icon: Brain, title: "Developer Settings" },
      { href: "/settings/data-privacy", label: "Data & Privacy", icon: Shield, title: "Developer Settings" },
    ],
  },
];

/** Header titles for routes that are not sidebar items (design header text). */
const extraTitles: [string, string][] = [
  ["/assistant/c", "Assistant · Conversation"],
  ["/queue", "Queue"],
  ["/tasks", "Tasks"],
  ["/inbox", "Inbox"],
  ["/calendar", "Calendar"],
  ["/workflows", "Workflows"],
  ["/dashboard", "Overview"],
];

export function areaFor(pathname: string) {
  return areas.find((a) => a.match(pathname)) || null;
}

export function titleFor(pathname: string) {
  const area = areaFor(pathname);
  const candidates: [string, string][] = [
    ...(area?.items || []).map((i) => [i.href, i.title || i.label] as [string, string]),
    ...extraTitles,
    ...mainNav.map((i) => [i.href, i.label] as [string, string]),
  ];
  const hit = candidates
    .filter(([href]) => pathname === href || pathname.startsWith(href + "/"))
    .sort((a, b) => b[0].length - a[0].length)[0];
  return hit?.[1] || "Developer";
}

export const accountMenu: NavItem[] = [
  { href: "/settings/profile", label: "Profile", icon: UserRound },
  { href: "/settings/security", label: "Account & Security", icon: Shield },
  { href: "/settings/privacy", label: "Privacy & Sessions", icon: ShieldCheck },
  { href: "/settings/accessibility", label: "App & Accessibility", icon: Accessibility },
  { href: "/settings", label: "Settings", icon: Settings },
];

