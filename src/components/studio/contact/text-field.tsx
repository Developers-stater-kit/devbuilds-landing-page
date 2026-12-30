"use client";

import { useController, type Control } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { EnquiryValues } from "./enquiry-schema";

interface TextFieldProps {
  control: Control<EnquiryValues>;
  name: "name" | "email" | "change";
  label: string;
  help: string;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
}

export function TextField({
  control,
  name,
  label,
  help,
  type = "text",
  autoComplete,
  multiline = false,
}: TextFieldProps) {
  const id = `enquiry-${name}`;
  const { field, fieldState } = useController({ control, name });
  const { invalid, error, isTouched } = fieldState;
  const valid = isTouched && !invalid && field.value !== "";

  const shared = {
    ...field,
    id,
    autoComplete,
    "aria-invalid": invalid,
    "aria-describedby": `${id}-help`,
    className: cn(
      "block w-full resize-none rounded-field border border-quiet bg-transparent pr-[50px] pl-[18px] transition-colors duration-[160ms]",
      "hover:border-ink focus-visible:outline-offset-1",
      "aria-invalid:border-2 aria-invalid:border-error",
      multiline ? "h-28 pt-3.5" : "h-14"
    ),
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <div className="relative">
        {multiline ? <textarea {...shared} /> : <input type={type} {...shared} />}
        <i
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-5 right-[18px] size-4 rounded-full bg-dot transition-transform duration-[320ms] ease-pop",
            valid ? "scale-100" : "scale-0"
          )}
        />
      </div>
      <p
        id={`${id}-help`}
        className={cn(
          "min-h-5 text-small text-quiet",
          valid && "text-highlight",
          invalid && "font-medium text-error"
        )}
      >
        {error?.message ?? (valid ? "Looks good" : help)}
      </p>
    </div>
  );
}
