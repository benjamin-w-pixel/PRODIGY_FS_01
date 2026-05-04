import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { ShieldCheck, Activity, Users, Zap } from "lucide-react";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex-1 p-6 sm:p-12 max-w-7xl mx-auto w-full">
      <div className="flex items-center space-x-4 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-accent to-purple-accent p-[2px]">
          <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center">
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-accent to-purple-accent">
              {session.user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {session.user?.name}!</h1>
          <p className="text-muted flex items-center mt-1">
            <ShieldCheck className="w-4 h-4 mr-2 text-emerald-accent" />
            Authenticated Session &bull; Role: {(session.user as any)?.role || "User"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-accent/10 rounded-full blur-3xl group-hover:bg-emerald-accent/20 transition-all" />
          <div className="w-12 h-12 bg-emerald-accent/20 rounded-2xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-emerald-accent" />
          </div>
          <h3 className="text-xl font-bold mb-2">Activity Overview</h3>
          <p className="text-muted text-sm">Your recent account activity and login attempts are secure.</p>
        </div>

        <div className="glass p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-accent/10 rounded-full blur-3xl group-hover:bg-purple-accent/20 transition-all" />
          <div className="w-12 h-12 bg-purple-accent/20 rounded-2xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-purple-accent" />
          </div>
          <h3 className="text-xl font-bold mb-2">Account Profile</h3>
          <p className="text-muted text-sm">Manage your personal information, email preferences, and settings.</p>
        </div>

        <div className="glass p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-accent/10 rounded-full blur-3xl group-hover:bg-emerald-accent/20 transition-all" />
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-accent to-purple-accent rounded-2xl flex items-center justify-center mb-4">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-2">Security Hub</h3>
          <p className="text-muted text-sm">Two-factor authentication and session management tools.</p>
        </div>
      </div>
    </div>
  );
}
