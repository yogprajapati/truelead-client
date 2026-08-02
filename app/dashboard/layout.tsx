import type { Metadata } from "next";
import ProtectedRoute from "@/app/components/auth/ProtectedRoute";
import Sidebar from "@/app/dashboard/components/Sidebar";

// Not a public route — excluded from indexing rather than given full SEO
// metadata, per CLAUDE.md's SEO rule applying to *public* routes.
export const metadata: Metadata = {
  title: "Dashboard | TrueLead",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      {/* Column below lg (mobile top bar above scrollable content), row at
          lg+ (permanent sidebar beside content) — see Sidebar.tsx for how
          it renders itself differently across that same breakpoint.
          Exactly viewport height, never taller — without this, tall page
          content (e.g. a long report) grows the whole flex row past the
          viewport, and since Sidebar isn't fixed/sticky, it scrolls away
          along with everything else instead of staying put. */}
      <div className="flex h-screen flex-col overflow-hidden bg-background lg:flex-row">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10">{children}</main>
      </div>
    </ProtectedRoute>
  );
}
