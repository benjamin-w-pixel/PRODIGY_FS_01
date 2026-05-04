"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShieldCheck, LogOut, User as UserIcon } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="glass sticky top-0 z-50 w-full border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-emerald-accent/10 rounded-xl group-hover:bg-emerald-accent/20 transition-colors">
              <ShieldCheck className="w-6 h-6 text-emerald-accent" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              Prodigy<span className="text-emerald-accent">Auth</span>
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-muted hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
                <div className="h-4 w-px bg-white/10" />
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-purple-accent/20 flex items-center justify-center border border-purple-accent/30">
                      <UserIcon className="w-4 h-4 text-purple-accent" />
                    </div>
                    <span className="text-sm font-medium hidden sm:block text-white">
                      {session.user?.name}
                    </span>
                  </div>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="p-2 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-muted hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium px-4 py-2 rounded-lg bg-emerald-accent text-background hover:bg-emerald-accent/90 transition-all shadow-[0_0_15px_rgba(0,179,138,0.3)]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
