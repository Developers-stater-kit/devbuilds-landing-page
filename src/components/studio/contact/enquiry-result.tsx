"use client";

import React, { useEffect, useRef } from "react";
import { CONTACT } from "@/lib/studio/site";
import { StudioButton } from "../ui/studio-button";
import { Highlight, Title } from "../ui/typography";
import type { EnquiryValues } from "./enquiry-schema";

/** Takes focus when it appears, because the button that was pressed is gone. */
function Result({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="flex flex-col items-start gap-[22px] py-6 focus-visible:outline-none"
    >
      {children}
    </div>
  );
}

export function EnquirySent({ sent, onAgain }: { sent: EnquiryValues; onAgain: () => void }) {
  const isCall = sent.mode === "call";
  return (
    <Result>
      <span aria-hidden="true" className="size-11 rounded-full bg-dot" />
      <Title as="p">
        {isCall ? "Your call is" : "Your project is"}{" "}
        <Highlight>{isCall ? "requested" : "with us"}</Highlight>.
      </Title>
      <p className="text-quiet">
        {isCall && `${sent.day}, ${sent.time}, your time. `}A founder will reply to your email.
      </p>
      <StudioButton onClick={onAgain}>Send another</StudioButton>
    </Result>
  );
}

export function EnquiryFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <Result>
      <Title as="p">
        That did not <Highlight>send</Highlight>.
      </Title>
      <p className="text-quiet">
        Everything you typed is still here. Check your connection and try again, or write to{" "}
        {CONTACT.email}.
      </p>
      <StudioButton onClick={onRetry}>Try again</StudioButton>
    </Result>
  );
}
