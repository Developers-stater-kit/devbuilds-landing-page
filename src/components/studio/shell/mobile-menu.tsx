"use client";

import Link from "next/link";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/studio/site";
import { ContactActions } from "../shared/contact-actions";

interface MobileMenuProps {
  open: boolean;
  /** A link was followed: close, and let the new page take focus. */
  onNavigate: () => void;
  /** Dismissed without leaving: close, and return focus to the button. */
  onClose: () => void;
}

const LINKS = [{ name: "Home", href: "/" }, ...NAV_LINKS];

export function MobileMenu({ open, onNavigate, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("studio-page");
    const wide = window.matchMedia("(min-width: 62.5625rem)");
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();

    page?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onNavigate);
    return () => {
      page?.removeAttribute("inert");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onNavigate);
    };
  }, [open, onClose, onNavigate]);

  return (
    <div
      id="studio-menu"
      inert={!open}
      className={cn(
        "theme-forest fixed inset-0 z-38 flex flex-col justify-between gap-8 overflow-y-auto bg-forest-raised px-6 pt-24 pb-8 wide:hidden",
        "transition-[clip-path,visibility] duration-[440ms] ease-swing",
        open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      )}
    >
      <nav aria-label="Menu">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className="block min-h-[58px] font-display text-display tracking-[-0.02em] transition-[translate,color] duration-[320ms] ease-settle active:translate-x-6 active:text-lime"
          >
            {link.name}
          </Link>
        ))}
      </nav>
      <div onClick={onNavigate}>
        <ContactActions />
      </div>
    </div>
  );
}
