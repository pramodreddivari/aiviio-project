"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Bell, Search, LogOut, Settings, User, Menu, LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { headerContent } from "@/config/content";

interface HeaderProps {
  title?: string;
  role?: "student" | "tutor" | "admin";
  links?: {
    label: string;
    href: string;
    icon: LucideIcon;
  }[];
}

export function Header({ title, role, links }: HeaderProps) {
  const profileLink = role === "tutor" ? "/profile?role=tutor&tab=details" : "/profile?tab=details";
  const settingsLink = role === "admin" ? "/admin/settings" : (role === "tutor" ? "/profile?role=tutor&tab=preferences" : "/profile?tab=preferences");
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = () => {
    router.push("/login");
  };

  const menuLinks = links || [];

  return (
    <>
      <header className="flex h-16 items-center gap-4 border-b border-white/10 glass px-4 md:px-6 sticky top-0 z-40">
        <div className="md:hidden">
          {isMounted ? (
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mr-2 hover:bg-muted transition-colors">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] bg-background border-border p-0 text-foreground shadow-2xl">
                <SheetHeader className="p-6 border-b border-white/10">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Image
                      src={headerContent.logo.src}
                      alt={headerContent.logo.alt}
                      width={headerContent.logo.width}
                      height={headerContent.logo.height}
                      className="h-10 w-auto"
                    />
                  </Link>
                </SheetHeader>
                <nav className="flex-1 py-4 px-2 space-y-1">
                  {menuLinks.map((link, index) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                    return (
                      <Link
                        key={index}
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                        )}
                      >
                        <Icon className={cn("h-4.5 w-4.5", isActive && "text-primary")} />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </nav>
                <SheetDescription className="sr-only">Mobile Navigation Menu</SheetDescription>
              </SheetContent>
            </Sheet>
          ) : (
            <Button variant="ghost" size="icon" className="mr-2 opacity-50">
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>

        <h1 className="text-lg font-semibold text-foreground hidden md:block">{title || "Dashboard"}</h1>
        <div className="flex-1" />
        <div className="relative w-64 hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={headerContent.search.placeholder}
            className="w-full bg-muted border-border pl-8 md:w-[200px] lg:w-[300px] focus:bg-muted transition-colors"
          />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted">
          <Bell className="h-4 w-4" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full" suppressHydrationWarning>
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-user.jpg" alt="@user" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">User Name</p>
                <p className="text-xs leading-none text-muted-foreground">
                  user@example.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href={profileLink} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={settingsLink} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-red-500 focus:text-red-500 cursor-pointer"
              onSelect={(e) => {
                e.preventDefault();
                setShowLogoutDialog(true);
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent className="bg-background border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle>{headerContent.logoutDialog.title}</AlertDialogTitle>
            <AlertDialogDescription>{headerContent.logoutDialog.description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border hover:bg-muted">{headerContent.logoutDialog.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white border-0">{headerContent.logoutDialog.confirm}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
