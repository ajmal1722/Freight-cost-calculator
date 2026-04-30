"use client";

import { ReactElement } from "react";
import Link from "next/link";
import { Ship, Menu, Bell, User } from "lucide-react";

const Header = (): ReactElement => {
  return (
    <header className="sticky top-0 z-50 w-full glass-effect border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-premium transition-transform group-hover:scale-105">
                <Ship className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden sm:inline-block">
                Logi<span className="text-primary">Calc</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <div className="h-6 w-px bg-border/60 hidden sm:block"></div>
            <button className="flex items-center gap-3 rounded-xl bg-white border border-border px-3 py-1.5 shadow-soft hover:bg-slate-50 transition-colors">
              <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm font-semibold text-slate-700 hidden lg:inline-block">
                Ajmal
              </span>
            </button>
            <button className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl hover:bg-muted">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
