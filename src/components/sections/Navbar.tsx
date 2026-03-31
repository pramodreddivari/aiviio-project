"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navbarContent } from "@/config/content";
import { DesktopNav } from "@/components/layout/navbar/DesktopNav";
import { MobileNav } from "@/components/layout/navbar/MobileNav";

export function Navbar() {
  const pathname = usePathname();
  const isDiscoveryMode = pathname?.startsWith("/learning-path-finder");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setIsScrolled(latest > 20);
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "glass shadow-lg py-3 md:py-4" 
          : "bg-transparent py-5 md:py-6"
      }`}
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" }
      }}
      initial="visible"
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={navbarContent.logo.src}
              alt={navbarContent.logo.alt}
              width={navbarContent.logo.width}
              height={navbarContent.logo.height}
              className="h-12 md:h-14 w-auto"
              priority
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <DesktopNav isDiscoveryMode={isDiscoveryMode} />

        {/* Mobile Nav */}
        <MobileNav
          isOpen={isMobileMenuOpen}
          setIsOpen={setIsMobileMenuOpen}
          isDiscoveryMode={isDiscoveryMode}
        />
      </div>
    </motion.nav>
  );
}
