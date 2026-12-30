import type { EnquiryValues } from "./enquiry-schema";

/** Sends only the fields of the chosen mode. Throws when it did not arrive. */
export async function sendEnquiry(values: EnquiryValues) {
  const url = process.env.NEXT_PUBLIC_FORM_SPREE_URL;
  if (!url) throw new Error("NEXT_PUBLIC_FORM_SPREE_URL is not set");

  const { mode, name, email, _gotcha } = values;
  const details =
    mode === "call"
      ? {
          day: values.day,
          time: values.time,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }
      : {
          needs: values.needs.join(", "),
          change: values.change,
          budget: values.budget,
          timing: values.timing,
        };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ mode, name, email: email.trim(), _gotcha, ...details }),
  });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
}
