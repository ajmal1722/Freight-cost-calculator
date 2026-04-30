"use client";

import Link from "next/link";
import { Ship, Menu, Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass-effect border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <Ship className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground hidden sm:inline-block">
                Logi<span className="text-primary">Calc</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 ml-8">
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Shipments
              </Link>
              <Link
                href="#"
                className="text-sm font-medium text-primary"
              >
                Calculator
              </Link>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                History
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <div className="h-8 w-[1px] bg-border/60 hidden sm:block"></div>
            <button className="flex items-center gap-2 rounded-full bg-muted p-1 pr-3 hover:bg-muted/80 transition-colors">
              <div className="h-7 w-7 rounded-full bg-slate-200 flex items-center justify-center">
                <User className="h-4 w-4 text-slate-500" />
              </div>
              <span className="text-xs font-medium text-slate-700 hidden lg:inline-block">
                Ajmal
              </span>
            </button>
            <button className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg hover:bg-muted">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
