"use client";
import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto flex w-full max-w-7xl shrink-0 flex-col items-center gap-2 border-t border-border px-6 py-8 sm:flex-row md:px-10 sm:justify-between">
      <p className="font-mono text-xs text-muted-foreground">
        © {year} {config.author}. {t.footer.rights}
      </p>
      <SocialMediaButtons />
      <nav className="flex gap-4 sm:gap-6 z-10">
        {footer.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              key={`l_${index}`}
            >
              <Button variant={"link"}>{title}</Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
