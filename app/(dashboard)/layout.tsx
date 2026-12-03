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
              <aside className="h-full w-56 border-r border-pulse-border bg-pulse-panel/80" />
            }
          >
            <Sidebar />
          </Suspense>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-4 py-6 pb-24 md:px-8 md:pb-8">{children}</main>
        <Suspense fallback={null}>
          <MobileNav />
        </Suspense>
      </div>
    </div>
  );
}
