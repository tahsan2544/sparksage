// Collapsible app sidebar. Collapse state is persisted by the shadcn
// SidebarProvider cookie, so it is remembered between visits.
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutDashboard,
  Mic,
  FileText,
  MessagesSquare,
  CalendarDays,
  LineChart,
  Settings as SettingsIcon,
  ShieldCheck,
  SlidersHorizontal,
  Gauge,
  Brain,
  GraduationCap,
  Megaphone,
  Inbox,
  Library,
  BookMarked,
  Palette,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { BrandLogo } from "@/components/brand-logo";

export type NavTarget =
  | "/dashboard"
  | "/documents"
  | "/library"
  | "/sources"
  | "/chat"
  | "/voice"
  | "/image-studio"
  | "/planner"
  | "/progress"
  | "/review"
  | "/exam"
  | "/settings"
  | "/admin"
  | "/owner"
  | "/owner/announcements"
  | "/owner/feedback"
  | "/site-settings";

const studyItems: { title: string; url: NavTarget; icon: typeof FileText }[] = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "Materials library", url: "/library", icon: Library },
  { title: "Study sources", url: "/sources", icon: BookMarked },
  { title: "Chat with AI", url: "/chat", icon: MessagesSquare },
  { title: "Image studio", url: "/image-studio", icon: Palette },
  { title: "Voice tutor", url: "/voice", icon: Mic },
  { title: "Study planner", url: "/planner", icon: CalendarDays },
  { title: "Daily review", url: "/review", icon: Brain },
  { title: "Exam prep", url: "/exam", icon: GraduationCap },
  { title: "Progress", url: "/progress", icon: LineChart },
];

const accountItems: { title: string; url: NavTarget; icon: typeof FileText }[] = [
  { title: "Settings", url: "/settings", icon: SettingsIcon },
];

const ownerItems: { title: string; url: NavTarget; icon: typeof FileText }[] = [
  { title: "Overview", url: "/owner", icon: Gauge },
  { title: "Announcements", url: "/owner/announcements", icon: Megaphone },
  { title: "Feedback", url: "/owner/feedback", icon: Inbox },
  { title: "Members", url: "/admin", icon: ShieldCheck },
  { title: "Site settings", url: "/site-settings", icon: SlidersHorizontal },
];

export function AppSidebar({ isOwner }: { isOwner: boolean }) {
  const { state } = useSidebar();
  const prefersReducedMotion = useReducedMotion();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (url: string) => pathname === url || pathname.startsWith(`${url}/`);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link to="/dashboard" className="flex items-center gap-2 px-2 py-1.5 font-semibold">
          {collapsed ? (
            <BrandLogo variant="mark" className="h-8 w-8 shrink-0" />
          ) : (
            <BrandLogo className="h-10 w-auto max-w-[190px] object-contain" />
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Study</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {studyItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="relative flex items-center gap-2">
                      {isActive(item.url) && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : "sidebar-active-indicator"}
                          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.65 }}
                          className="absolute inset-y-1 left-0 w-1 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                      )}
                      <item.icon className="h-4 w-4" aria-hidden />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="relative flex items-center gap-2">
                      {isActive(item.url) && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : "sidebar-active-indicator"}
                          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.65 }}
                          className="absolute inset-y-1 left-0 w-1 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                      )}
                      <item.icon className="h-4 w-4" aria-hidden />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isOwner && (
          <SidebarGroup>
            <SidebarGroupLabel>Owner</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ownerItems.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                      <Link to={item.url} className="relative flex items-center gap-2">
                        {isActive(item.url) && (
                          <motion.span
                            layoutId={prefersReducedMotion ? undefined : "sidebar-active-indicator"}
                            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.65 }}
                            className="absolute inset-y-1 left-0 w-1 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                        )}
                        <item.icon className="h-4 w-4" aria-hidden />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
