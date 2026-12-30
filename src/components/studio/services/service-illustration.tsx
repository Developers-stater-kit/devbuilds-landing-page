import React from "react";
import { cn } from "@/lib/utils";
import { CheckRow } from "../shared/check-row";
import { StudioTag } from "../ui/tag";
import { Highlight, Title } from "../ui/typography";

function Panel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("theme-ivory absolute rounded-media px-[18px] py-4", className)}
      {...props}
    />
  );
}

function Websites() {
  return (
    <Panel className="top-[70px] -right-[6%] -bottom-5 left-[8%] p-8">
      <Title as="p">
        Breakfast, ready before you <Highlight>arrive</Highlight>.
      </Title>
      <p className="mt-4">Order now</p>
    </Panel>
  );
}

function Apps() {
  return (
    <Panel className="top-14 -bottom-10 left-[30%] w-[230px] rounded-[32px] px-5 py-[26px]">
      <b>Your bookings</b>
      {[
        ["Tue", "09:30"],
        ["Thu", "14:00"],
      ].map(([day, time]) => (
        <div key={day} className="flex min-h-[52px] items-center justify-between border-b border-line">
          <span>{day}</span>
          <span>{time}</span>
        </div>
      ))}
      <p className="mt-[18px] rounded-full bg-lime p-3 text-center font-medium">Book again</p>
    </Panel>
  );
}

function Automation() {
  return (
    <>
      <Panel className="top-[76px] left-[8%] w-[58%]">
        <b>Order arrives</b>
        <p className="text-small">From the website</p>
      </Panel>
      <Panel className="top-[166px] left-[22%] w-[58%] bg-lime">
        <b>Kitchen is told</b>
        <p className="text-small">On WhatsApp</p>
      </Panel>
      <Panel className="top-[256px] left-[36%] w-[58%]">
        <b>Stock updates</b>
        <p className="text-small">In the admin panel</p>
      </Panel>
    </>
  );
}

function Seo() {
  return (
    <>
      <Panel className="inset-x-[8%] top-[70px] rounded-full">coffee near me</Panel>
      <Panel className="inset-x-[8%] top-36">
        <b className="text-highlight">Corner Café, order ahead</b>
        <p className="text-small">Open now. Ready when you walk in.</p>
      </Panel>
      <Panel className="inset-x-[8%] top-[236px] opacity-55">
        <b>Another result</b>
        <p className="text-small">Further down the page</p>
      </Panel>
    </>
  );
}

const POSTS = ["bg-lime", "bg-ivory", "bg-green", "bg-stone", "bg-lime", "bg-ivory"];

function SocialMedia() {
  return (
    <div className="absolute inset-x-[8%] top-[70px] grid auto-rows-[140px] grid-cols-3 gap-2.5">
      {POSTS.map((tone, index) => (
        <i key={index} className={cn("rounded-media", tone)} />
      ))}
    </div>
  );
}

function Audit() {
  return (
    <Panel className="inset-x-[8%] top-[70px]">
      <b>Website check</b>
      <CheckRow label="Opens quickly on a phone" status="Fix" />
      <CheckRow label="Clear next step on each page" status="Fix" />
      <CheckRow label="Enquiries reach the owner" status="Good" />
    </Panel>
  );
}

const ILLUSTRATIONS: Record<string, React.ComponentType> = {
  websites: Websites,
  apps: Apps,
  automation: Automation,
  seo: Seo,
  "social-media": SocialMedia,
  "audit-and-rebuild": Audit,
};

/** A new service without a drawing simply shows none. */
export function ServiceIllustration({ slug }: { slug: string }) {
  const Illustration = ILLUSTRATIONS[slug];
  if (!Illustration) return null;

  return (
    <div
      role="img"
      aria-label="Concept illustration"
      className="relative h-[360px] overflow-hidden rounded-card border border-line bg-surface mid:h-[380px]"
    >
      <StudioTag className="absolute top-[18px] left-[18px]">Concept</StudioTag>
      <Illustration />
    </div>
  );
}
