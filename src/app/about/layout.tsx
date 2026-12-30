import React from "react";
import { LegacyShell } from "@/components/landingpage/legacy-shell";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <LegacyShell>{children}</LegacyShell>;
}
