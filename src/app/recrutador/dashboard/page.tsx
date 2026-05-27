import RecruiterDashboardPanel from "@/components/recrutador/dashboard/RecruiterDashboardPanel";
import RecruiterSidebar from "@/components/recrutador/dashboard/RecruiterSidebar";

export default function RecruiterDashboardPage() {
  return (
    <main className="min-h-screen bg-(--background) xl:grid xl:grid-cols-[280px_1fr]">
      <RecruiterSidebar />
      <RecruiterDashboardPanel />
    </main>
  );
}