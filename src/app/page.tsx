import { ProfessorDesktopDashboard } from "@/components/desktop/ProfessorDashboard";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-titanium-gradient text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-praksis-purple rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-karteira-orange rounded-full blur-[128px]" />
            </div>

            {/* Professor Dashboard */}
            <ProfessorDesktopDashboard />
        </main>
    );
}
