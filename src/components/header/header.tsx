"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
    { href: "#skills", label: t.nav.skills },
  ];

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-[1000] transition-colors duration-300",
        scrolled ? "border-b border-border bg-background/75 backdrop-blur-md" : "border-b border-transparent"
      )}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ delay: loader ? 3.5 : 0, duration: 0.6 }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="font-display text-base tracking-tight text-foreground">
          {config.author}
          <span className="text-accent">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <FunnyThemeToggle className="w-6 h-6 hidden md:flex" />
          <div className="flex items-center rounded-md border border-border bg-card/60 p-0.5 font-mono text-xs" role="group" aria-label="Langue / Language">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={cn(
                  "rounded px-2.5 py-1 uppercase transition-colors",
                  lang === code ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
