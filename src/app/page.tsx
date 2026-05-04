"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Lock, UserPlus, Shield } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
      <div className="bg-gradient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <motion.div 
        className="w-full max-w-4xl text-center space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-accent animate-pulse" />
            <span>Task 01 - Secure Auth</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
            Secure User <br className="hidden sm:block" />
            <span className="text-gradient">Authentication</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            A production-ready authentication system built with Next.js, 
            NextAuth, and Prisma. Featuring secure password hashing, 
            session management, and protected routes.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-accent text-background font-bold text-lg hover:bg-emerald-accent/90 transition-all shadow-[0_0_20px_rgba(0,179,138,0.4)] hover:shadow-[0_0_30px_rgba(0,179,138,0.6)] flex items-center justify-center space-x-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/5 transition-colors flex items-center justify-center"
          >
            Sign In
          </Link>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 text-left">
          <div className="glass p-6 rounded-2xl space-y-4 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-12 h-12 rounded-xl bg-emerald-accent/10 flex items-center justify-center border border-emerald-accent/20">
              <UserPlus className="w-6 h-6 text-emerald-accent" />
            </div>
            <h3 className="text-xl font-semibold">User Registration</h3>
            <p className="text-muted text-sm leading-relaxed">
              Seamless onboarding process with strong password hashing and data validation.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl space-y-4 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-12 h-12 rounded-xl bg-purple-accent/10 flex items-center justify-center border border-purple-accent/20">
              <Lock className="w-6 h-6 text-purple-accent" />
            </div>
            <h3 className="text-xl font-semibold">Secure Login</h3>
            <p className="text-muted text-sm leading-relaxed">
              Robust session management utilizing encrypted JWTs and secure cookies.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl space-y-4 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-12 h-12 rounded-xl bg-emerald-accent/10 flex items-center justify-center border border-emerald-accent/20">
              <Shield className="w-6 h-6 text-emerald-accent" />
            </div>
            <h3 className="text-xl font-semibold">Protected Routes</h3>
            <p className="text-muted text-sm leading-relaxed">
              Advanced middleware to ensure sensitive pages are inaccessible to unauthenticated users.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
