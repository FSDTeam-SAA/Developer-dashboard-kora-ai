"use client";
// Route map for the Developer dashboard. Every screen lives under one catch-all route
// so the shell (sidebar/header/Kora) stays mounted while navigating.
import { AssistantPage } from "@/components/pages/assistant";
import { LearnPage } from "@/components/pages/learn";
import { CalendarPage, InboxPage } from "@/components/sp/communication-pages";
import { MediaPage } from "@/components/sp/media-pages";
import { OfficePage } from "@/components/sp/office-pages";
import { SettingsPage } from "@/components/sp/settings-pages";
import { OverviewPage } from "@/components/pages/developer-overview";
import { TeamPage } from "@/components/pages/developer-team";
import { DeveloperHubPage, WorkspaceOverview } from "@/components/pages/developer-hub";
import { TasksPage } from "@/components/pages/work";
import { WorkflowsPage } from "@/components/pages/developer-workflows";
import { CodeStudioPage } from "@/components/pages/code-studio";
import { DeveloperHelpPage } from "@/components/pages/developer-help";
import { usePathname, useSearchParams } from "next/navigation";
import { Button, Empty } from "./ui";


export default function DeveloperExperience() {
  const pathname = usePathname();
  const search = useSearchParams();
  const [root, section, id, ...more] = pathname.split("/").filter(Boolean);
  if (root === "dashboard") return <OverviewPage />;
  if (root === "learn" && section === "help") return <DeveloperHelpPage parts={[id, ...more].filter(Boolean)} />;
  if (root === "learn") return <LearnPage parts={[section, id, ...more].filter(Boolean)} search={search} />;
  if (root === "tasks") return <TasksPage id={section} />;
  if (root === "workflows") return <WorkflowsPage id={section} />;
  if (root === "workspace" && section === "hub" && id === "code-studio") return <CodeStudioPage parts={more} />;
  if (root === "workspace" && section === "hub") return <DeveloperHubPage parts={[id, ...more].filter(Boolean)} />;
  if (root === "workspace" && !section) return <WorkspaceOverview />;
  if (root === "team") return <TeamPage parts={[section, id, ...more].filter(Boolean)} search={search} />;
  if (root === "inbox") return <InboxPage />;
  if (root === "calendar") return <CalendarPage />;
  if (root === "workspace" && section === "office") return <OfficePage section={id} id={more[0]} />;
  if (root === "workspace" && section === "media") return <MediaPage section={id} id={more[0]} detailTab={more[1]} />;
  if (root === "app") return <div className="sa-page"><h1>NOVYA Go</h1><p className="nv-caption">Your personal companion for schedule, inbox, tasks, time and learning.</p><div className="sa-panel"><h2>Stay connected to your engineering day</h2><p>Use your invited work account. Mobile access follows your assigned role and device policy.</p><p>Contact your administrator for your organization’s approved app distribution link.</p><Button href="/settings/security">Account &amp; Security</Button></div></div>;
  if (root === "settings") {
    const map: Record<string, [string, boolean]> = { profile: ["", true], security: ["security", true], privacy: ["sessions", true], accessibility: ["accessibility", true], notifications: ["notifications", false], preferences: ["preferences", false], connections: ["connections", false], kora: ["kora", false], "data-privacy": ["privacy", false] };
    const [sec, account] = map[section || ""] || ["", false];
    return <SettingsPage section={sec} account={account} />;
  }
  if (root === "assistant") return <AssistantPage section={section} id={id} search={search} />;
  return <Empty title="Page not found" description="Choose an available view from your sidebar." action={<Button href="/dashboard">Back to Overview</Button>} />;
}
