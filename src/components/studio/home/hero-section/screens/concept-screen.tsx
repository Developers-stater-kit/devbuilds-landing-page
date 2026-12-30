import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";
import { StudioTag } from "../../../ui/tag";

interface ConceptScreenProps {
  service: string;
  label: string;
  /** Which drift it follows; see DRIFT in home-motion.ts. */
  depth: number;
  className?: string;
  children: React.ReactNode;
}

/** One screen of the hero. The whole screen links to its service page. */
export function ConceptScreen({ service, label, depth, className, children }: ConceptScreenProps) {
  return (
    <Link
      href={`/services/${service}`}
      aria-label={`${label}, concept`}
      data-m="hero-screen"
      data-depth={depth}
      className={cn(
        "absolute block overflow-hidden will-change-transform rounded-[24px] text-body text-ink shadow-[0_50px_90px_-40px_rgba(0,0,0,0.7)]",
        "hover:outline-3 hover:-outline-offset-1 hover:outline-lime",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function ScreenBar({ title, className }: { title: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-[46px] items-center justify-between gap-3 border-b border-line px-5 text-small",
        className
      )}
    >
      <b>{title}</b>
      <StudioTag>Concept</StudioTag>
    </div>
  );
}
