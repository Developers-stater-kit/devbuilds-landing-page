import { z } from "zod";
import { SERVICES } from "@/lib/studio/services";

export type EnquiryMode = "call" | "project";

export const NOT_SURE = "Not sure yet";
export const NEEDS = [...SERVICES.map((service) => service.name), NOT_SURE];
export const CALL_TIMES = ["10:00", "12:30", "16:00", "18:30"];
export const BUDGETS = ["Under $5k", "$5k to $10k", "$10k to $20k", "Over $20k"];
export const TIMINGS = ["As soon as possible", "In 1 to 3 months", "Just exploring"];

/** Both modes share one form, so switching keeps what was typed. Only the open mode is checked. */
export const enquirySchema = z
  .object({
    mode: z.enum(["call", "project"]),
    day: z.string(),
    time: z.string(),
    needs: z.array(z.string()),
    change: z.string(),
    budget: z.string(),
    timing: z.string(),
    name: z.string(),
    email: z.string(),
    /** Hidden from people. Formspree drops messages where a bot filled it in. */
    _gotcha: z.string(),
  })
  .superRefine((values, context) => {
    const require = (valid: boolean, path: string, message: string) => {
      if (!valid) context.addIssue({ code: "custom", path: [path], message });
    };

    if (values.mode === "call") {
      require(values.day !== "", "day", "Please pick a day.");
      require(values.time !== "", "time", "Please pick a time.");
    } else {
      require(
        values.needs.length > 0,
        "needs",
        `Please pick at least one, or “${NOT_SURE}”.`
      );
      require(values.change.trim().length >= 10, "change", "A few more words will help us");
    }
    require(values.name.trim() !== "", "name", "Please add your name");
    require(
      z.string().email().safeParse(values.email.trim()).success,
      "email",
      "Please add an email like name@company.com"
    );
  });

export type EnquiryValues = z.infer<typeof enquirySchema>;

export const EMPTY_ENQUIRY: Omit<EnquiryValues, "mode"> = {
  day: "",
  time: "",
  needs: [],
  change: "",
  budget: "",
  timing: "",
  name: "",
  email: "",
  _gotcha: "",
};

/** The next four weekdays, written for people. */
export function getCallDays(from = new Date()) {
  const days: string[] = [];
  const date = new Date(from);
  while (days.length < 4) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() % 6 !== 0) {
      days.push(
        date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
      );
    }
  }
  return days;
}
