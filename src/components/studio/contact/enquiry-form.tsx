"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ChoicePill } from "../ui/pill-toggle";
import { StudioButton } from "../ui/studio-button";
import { ChoiceField } from "./choice-field";
import { EnquiryFailed, EnquirySent } from "./enquiry-result";
import {
  BUDGETS,
  CALL_TIMES,
  EMPTY_ENQUIRY,
  NEEDS,
  TIMINGS,
  enquirySchema,
  type EnquiryMode,
  type EnquiryValues,
} from "./enquiry-schema";
import { sendEnquiry } from "./send-enquiry";
import { TextField } from "./text-field";

const MODES: { value: EnquiryMode; name: string }[] = [
  { value: "call", name: "Book a call" },
  { value: "project", name: "Start a project" },
];

type Status = "idle" | "sending" | "sent" | "failed";

interface EnquiryFormProps {
  initialMode: EnquiryMode;
  callDays: string[];
}

export function EnquiryForm({ initialMode, callDays }: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const { control, register, handleSubmit, setValue, clearErrors, reset, getValues } =
    useForm<EnquiryValues>({
      resolver: zodResolver(enquirySchema),
      mode: "onTouched",
      defaultValues: { ...EMPTY_ENQUIRY, mode: initialMode },
    });
  const mode = useWatch({ control, name: "mode" });

  const send = async (values: EnquiryValues) => {
    setStatus("sending");
    try {
      await sendEnquiry(values);
      setStatus("sent");
    } catch (error) {
      console.error("Enquiry was not sent:", error);
      setStatus("failed");
    }
  };

  const switchMode = (next: EnquiryMode) => {
    setValue("mode", next);
    clearErrors();
  };

  const startAgain = () => {
    reset({ ...EMPTY_ENQUIRY, mode });
    setStatus("idle");
  };

  if (status === "sent") return <EnquirySent sent={getValues()} onAgain={startAgain} />;
  if (status === "failed") return <EnquiryFailed onRetry={() => send(getValues())} />;

  return (
    <form noValidate onSubmit={handleSubmit(send)} className="flex flex-col gap-[22px]">
      <fieldset>
        <legend className="mb-2.5 font-medium">I would like to</legend>
        <div className="flex flex-wrap gap-2">
          {MODES.map(({ value, name }) => (
            <ChoicePill key={value} pressed={mode === value} onClick={() => switchMode(value)}>
              {name}
            </ChoicePill>
          ))}
        </div>
      </fieldset>

      {mode === "call" ? (
        <>
          <ChoiceField control={control} name="day" legend="Pick a day" options={callDays} />
          <ChoiceField control={control} name="time" legend="Pick a time" options={CALL_TIMES} />
          <p className="text-small text-quiet">Times are in your own time zone.</p>
        </>
      ) : (
        <>
          <ChoiceField control={control} name="needs" legend="What do you need?" options={NEEDS} />
          <TextField
            control={control}
            name="change"
            label="What should change for your business?"
            help="One or two lines are enough"
            multiline
          />
          <ChoiceField control={control} name="budget" legend="Budget" options={BUDGETS} optional />
          <ChoiceField control={control} name="timing" legend="When" options={TIMINGS} optional />
        </>
      )}

      <TextField
        control={control}
        name="name"
        label="Your name"
        help="So we know what to call you"
        autoComplete="name"
      />
      <TextField
        control={control}
        name="email"
        type="email"
        label="Email"
        help="We reply here"
        autoComplete="email"
      />
      <input
        {...register("_gotcha")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex min-h-[52px] items-center">
        {status === "sending" ? (
          <p role="status" className="flex items-center font-medium">
            <span className="mr-[74px] size-3.5 animate-sending rounded-full bg-dot" />
            Sending
          </p>
        ) : (
          <StudioButton type="submit">
            {mode === "call" ? "Request this call" : "Send project"}
          </StudioButton>
        )}
      </div>
    </form>
  );
}
