"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ThreeDLogoIcon } from "@/components/ui/ThreeDLogoIcon";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 pb-2 bg-transparent">
      <nav className="container mx-auto flex h-14 items-center justify-between px-6 rounded-full border border-border/30 bg-background/70 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:border-primary/20 max-w-5xl">
        {/* 3D Tilting Logo */}
        <Link href="/" className="relative group overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.02, rotateY: 12, rotateX: -6 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            {/* Spinning 3D Neural Core Icon */}
            <ThreeDLogoIcon />

            <div className="flex flex-col sm:flex-row sm:items-baseline">
              <span className="text-base font-bold bg-clip-text text-foreground group-hover:text-primary transition-colors duration-300">
                Vishal Patel
              </span>
              <span className="sm:ml-2 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                AI Engineer
              </span>
            </div>
          </motion.div>
        </Link>

        {/* Desktop Navigation with Sliding Pill */}
        <div className="hidden md:flex items-center gap-1">
          {navigation.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative px-4 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-full"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <span className="relative z-10">{item.name}</span>
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-full bg-primary/10 border border-primary/20 -z-0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </AnimatePresence>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          {/* Animated Interactive CTA Button */}
          <Button
            asChild
            className="hidden md:inline-flex relative overflow-hidden bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 hover:border-primary/50 shadow-[0_0_15px_rgba(14,165,233,0.1)] group transition-all duration-300 h-9 rounded-full px-4"
          >
            <Link href="/contact">
              <span className="relative z-10 flex items-center gap-1 text-xs font-semibold">
                Get in Touch
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <ArrowRight className="h-3 w-3" />
                </motion.span>
              </span>
              {/* Pulse scanning line */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out" />
            </Link>
          </Button>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-full border border-border/40 hover:bg-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 px-4"
          >
            <div className="rounded-2xl border border-border/40 bg-background/90 backdrop-blur-md p-4 space-y-3 shadow-xl">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-2 border-t border-border/20">
                <Button asChild className="w-full rounded-xl">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

