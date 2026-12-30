import Link from "next/link";
import { cn } from "@/lib/utils";
import { CALL_HREF, PROJECT_HREF } from "@/lib/studio/site";
import { StudioButton } from "../ui/studio-button";

export function ContactActions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2 mid:gap-3", className)}>
      <StudioButton asChild>
        <Link href={CALL_HREF}>Book a call</Link>
      </StudioButton>
      <StudioButton asChild variant="secondary">
        <Link href={PROJECT_HREF}>Start a project</Link>
      </StudioButton>
    </div>
  );
}
