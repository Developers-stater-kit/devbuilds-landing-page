"use client";

import { usePathname } from "next/navigation";
import React, { useCallback, useState } from "react";
import type { EnquiryMode } from "../contact/enquiry-schema";
import { EnquirySheet } from "../motion/enquiry-sheet";
import { PageChanges } from "../motion/page-changes";
import { ProjectPointer } from "../motion/project-pointer";
import { StudioNav } from "./studio-nav";

interface StudioShellProps {
  children: React.ReactNode;
  footer: React.ReactNode;
}

/** Nav, page and footer, with everything that moves between pages. */
export function StudioShell({ children, footer }: StudioShellProps) {
  const pathname = usePathname();
  const [enquiry, setEnquiry] = useState<{ mode: EnquiryMode; opener: HTMLElement } | null>(null);
  const closeEnquiry = useCallback(() => setEnquiry(null), []);

  /** "Book a call" and "Start a project" open the sheet, except on the page that has the form. */
  const onLink = (link: HTMLAnchorElement, url: URL) => {
    const mode = url.searchParams.get("mode");
    if (url.pathname !== "/contact" || pathname === "/contact" || !mode) return false;
    setEnquiry({ mode: mode === "project" ? "project" : "call", opener: link });
    return true;
  };

  return (
    <div className="studio font-ui text-body antialiased">
      <a
        href="#studio-main"
        className="theme-lime sr-only z-50 rounded-full px-5 py-3 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <PageChanges onLink={onLink}>
        <StudioNav />
        <div id="studio-page">
          <main id="studio-main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          {footer}
        </div>
        {enquiry && <EnquirySheet {...enquiry} onClosed={closeEnquiry} />}
      </PageChanges>
      <ProjectPointer />
    </div>
  );
}
