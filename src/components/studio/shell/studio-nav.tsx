"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CALL_HREF, NAV_LINKS } from "@/lib/studio/site";
import { DotsIcon } from "../ui/close-button";
import { StudioButton } from "../ui/studio-button";
import { NavLink } from "../ui/text-link";
import { MobileMenu } from "./mobile-menu";
import { useNavState } from "./use-nav-state";
import { Wordmark } from "./wordmark";

export function StudioNav() {
  const pathname = usePathname();
  const { theme, compact } = useNavState(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <>
      <header
        id="studio-header"
        className={cn(
          `theme-${menuOpen ? "forest" : theme}`,
          "fixed inset-x-0 top-0 z-40 flex h-18 items-center gap-[30px] px-gutter",
          "transition-[height,background-color,color] duration-[280ms,180ms,180ms] ease-settle",
          menuOpen && "bg-forest-raised",
          compact && !menuOpen ? "mid:h-15" : "mid:h-22"
        )}
      >
        <Link
          href="/"
          aria-label="DevBuilds Studio, homepage"
          onClick={() => setMenuOpen(false)}
          className="mr-auto flex h-12 items-center"
          data-nav-mark
        >
          <Wordmark className="h-7 mid:h-[31px]" />
        </Link>

        <nav aria-label="Main" className="hidden gap-7 text-small wide:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              aria-current={
                pathname === link.href
                  ? "page"
                  : pathname.startsWith(`${link.href}/`)
                    ? "true"
                    : undefined
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <StudioButton asChild size="nav" className="hidden wide:inline-block">
          <Link href={CALL_HREF}>Book a call</Link>
        </StudioButton>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="studio-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative -mr-3.5 size-12 wide:hidden"
        >
          <DotsIcon crossed={menuOpen} />
        </button>
      </header>
      <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} onClose={closeMenu} />
    </>
  );
}
