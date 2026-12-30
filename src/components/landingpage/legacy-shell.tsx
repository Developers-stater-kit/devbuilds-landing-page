import React from "react";
import AppProvider from "@/app/Provider";
import { LayoutContainer, SectionWrapper } from "./container";
import Footer from "./footer";
import { NavBar } from "./nav-bar";

/** The previous site's nav and footer, still used by /templates, /ui and /about. */
export function LegacyShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppProvider>
        <NavBar />
        {children}
      </AppProvider>
      <div className="w-full border-t-2 ">
        <LayoutContainer classname="border-x-2 border-dashed">
          <SectionWrapper borders={{ left: true, right: true }}>
            <Footer />
          </SectionWrapper>
        </LayoutContainer>
      </div>
    </>
  );
}
