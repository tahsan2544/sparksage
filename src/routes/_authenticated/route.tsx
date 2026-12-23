// Gate + app shell for every protected route. `ssr: false` because the Supabase
// session lives in localStorage and cannot be read on the server; without this,
// a hard refresh on a protected page would loop through /auth.
import { createFileRoute, Outlet, redirect, useNavigate, useLocation } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { GlobalSearch } from "@/components/global-search";
import { FeedbackDialog } from "@/components/feedback-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandLogo } from "@/components/brand-logo";

import { getPublicSiteData } from "@/lib/settings.functions";
import { useServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  component: AuthedLayout,
});

function AuthedLayout() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { user } = Route.useRouteContext();
  const siteFn = useServerFn(getPublicSiteData);

  // Owners get extra nav entries; students never see admin tools.
  const { data: isOwner } = useQuery({
    queryKey: ["is-owner", user.id],
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: user.id, _role: "owner" });
      return Boolean(data);
    },
  });

  // Branding + announcement come from the Owner-managed settings table.
  const { data: site } = useQuery({ queryKey: ["site-data"], queryFn: () => siteFn() });
  const announcement = site?.settings.announcement?.trim();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar isOwner={Boolean(isOwner)} />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="relative h-16 border-b border-border sticky top-0 z-40 bg-background/80 backdrop-blur">
            <div aria-hidden className="header-glow-line absolute inset-x-0 bottom-0" />
            <div className="h-full px-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <SidebarTrigger aria-label="Toggle sidebar" />
                <BrandLogo variant="mark" className="h-8 w-8 shrink-0 sm:hidden" />
              </div>
              <div className="flex items-center gap-2">
                <GlobalSearch />
                <FeedbackDialog />
                <ThemeToggle />

                <Button variant="ghost" size="sm" onClick={signOut} aria-label="Sign out">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Sign out</span>
                </Button>
              </div>
            </div>
          </header>

          {announcement && (
            <div role="status" className="bg-accent/40 border-b border-border px-4 py-2 text-sm text-center">
              {announcement}
            </div>
          )}

          <main className="relative isolate flex-1 mx-auto w-full max-w-6xl px-4 py-8">
            <div aria-hidden className="blob -z-10 h-72 w-72 bg-primary/30 -top-10 right-0" />
            <div aria-hidden className="blob -z-10 h-64 w-64 bg-chart-3/25 top-1/2 -left-20 [animation-delay:-9s]" />
            <PageTransition />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

/** Fade-and-rise each page in when you move around the app. */
function PageTransition() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}
      className="page-stagger"
    >
      <Outlet />
    </motion.div>
  );
}
