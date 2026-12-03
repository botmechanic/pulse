import { Suspense } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1">
      <div className="hidden md:block">
        <div className="sticky top-0 h-screen">
          <Suspense
            fallback={
              <aside className="h-full w-60 border-r border-pulse-border bg-pulse-panel" />
            }
          >
            <Sidebar />
          </Suspense>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-5 py-8 pb-28 md:px-10 md:pb-10">
          {children}
        </main>
        <Suspense fallback={null}>
          <MobileNav />
        </Suspense>
      </div>
    </div>
  );
}
