"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import { HomeMotion } from "@/lib/studio/motion/home/home-motion";

const HomeMotionContext = createContext<React.RefObject<HomeMotion | null> | null>(null);

/** Gives the homepage controls access to the motion. Read `.current` in event handlers only. */
export function useHomeMotion() {
  const motion = useContext(HomeMotionContext);
  if (!motion) throw new Error("useHomeMotion needs <HomeExperience> above it");
  return motion;
}

/** Starts the scroll story for everything inside it. */
export function HomeExperience({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const motion = useRef<HomeMotion | null>(null);

  useEffect(() => {
    if (!root.current) return;
    const home = new HomeMotion(root.current);
    motion.current = home;
    return () => {
      home.destroy();
      motion.current = null;
    };
  }, []);

  return (
    <HomeMotionContext.Provider value={motion}>
      <div ref={root} data-home>
        {children}
      </div>
    </HomeMotionContext.Provider>
  );
}
