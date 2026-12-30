import React from "react";
import { StudioFooter } from "@/components/studio/shell/studio-footer";
import { StudioShell } from "@/components/studio/shell/studio-shell";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <StudioShell footer={<StudioFooter />}>{children}</StudioShell>;
}
