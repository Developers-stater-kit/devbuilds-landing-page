"use client";

import { useController, type Control } from "react-hook-form";
import { ChoicePill } from "../ui/pill-toggle";
import type { EnquiryValues } from "./enquiry-schema";

interface ChoiceFieldProps {
  control: Control<EnquiryValues>;
  name: "day" | "time" | "needs" | "budget" | "timing";
  legend: string;
  options: string[];
  optional?: boolean;
}

/** Pick one, or several when the field holds a list. */
export function ChoiceField({ control, name, legend, options, optional }: ChoiceFieldProps) {
  const errorId = `enquiry-${name}-error`;
  const { field, fieldState } = useController({ control, name });
  const { value } = field;

  const isPicked = (option: string) =>
    Array.isArray(value) ? value.includes(option) : value === option;

  const pick = (option: string) => {
    if (!Array.isArray(value)) {
      field.onChange(optional && value === option ? "" : option);
      return;
    }
    field.onChange(
      value.includes(option) ? value.filter((item) => item !== option) : [...value, option]
    );
  };

  return (
    <fieldset aria-describedby={fieldState.error ? errorId : undefined}>
      <legend className="mb-2.5 font-medium">
        {legend} {optional && <span className="font-normal text-quiet">(optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => (
          <ChoicePill
            key={option}
            ref={index === 0 ? field.ref : undefined}
            pressed={isPicked(option)}
            onClick={() => pick(option)}
          >
            {option}
          </ChoicePill>
        ))}
      </div>
      {fieldState.error && (
        <p id={errorId} className="mt-2 text-small font-medium text-error">
          {fieldState.error.message}
        </p>
      )}
    </fieldset>
  );
}
