import { cn } from "@/lib/utils";

/** One line of the website audit illustration. */
export function CheckRow({ label, status }: { label: string; status: "Fix" | "Good" }) {
  return (
    <div className="flex min-h-[52px] items-center justify-between gap-3 border-b border-line last:border-0">
      <span>{label}</span>
      <span
        className={cn(
          "rounded-full px-3 py-[5px] text-small text-forest",
          status === "Good" ? "bg-lime" : "bg-ivory"
        )}
      >
        {status}
      </span>
    </div>
  );
}
