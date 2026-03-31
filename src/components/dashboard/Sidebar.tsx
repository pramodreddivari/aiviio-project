"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LucideIcon, Brain } from "lucide-react";
import { sidebarContent } from "@/config/content";

interface SidebarProps {
  links: {
    label: string;
    href: string;
    icon: LucideIcon;
  }[];
  title?: string;
}

export function Sidebar({ links, title = "Aiviio" }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img
            src="/assets/images/common/logo.png"
            alt="Aiviio Logo"
            className="h-12 w-auto"
          />
        </Link>
      </div>
      <div className="flex-1 py-8 overflow-y-auto px-4 custom-scrollbar">
        <nav className="space-y-1.5">
          {links.map((link, index) => {
            const Icon = link.icon;
            // Precise active matching: exact for home, prefix for others
            const isDashboard = link.href === "/student" || link.href === "/tutor" || link.href === "/admin";
            const isActive = isDashboard
              ? pathname === link.href
              : pathname.startsWith(link.href);

            return (
              <Link
                key={index}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 h-11 px-4 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 bg-primary rounded-r-full shadow-md shadow-primary/50" />
                )}
                <Icon className={cn("h-4.5 w-4.5 shrink-0 transition-colors", isActive ? "text-primary" : "group-hover:text-foreground")} />
                <span className="truncate">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-white/10">
        <div className="p-3 rounded-lg bg-muted border border-border">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Pro Account</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-medium">Valid until Feb 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
