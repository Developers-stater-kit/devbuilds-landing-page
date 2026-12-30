import type { Metadata } from "next";
import { NotFoundBand } from "@/components/studio/shared/not-found-band";
import { StudioFooter } from "@/components/studio/shell/studio-footer";
import { StudioShell } from "@/components/studio/shell/studio-shell";

export const metadata: Metadata = { title: "Page not found" };

/** Unknown addresses. These have no layout around them, so the shell is added here. */
export default function NotFound() {
  return (
    <StudioShell footer={<StudioFooter />}>
      <NotFoundBand />
    </StudioShell>
  );
}
