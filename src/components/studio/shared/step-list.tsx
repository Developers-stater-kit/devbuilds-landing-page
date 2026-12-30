import type { TitledText } from "@/lib/studio/types";

export function StepList({ steps }: { steps: TitledText[] }) {
  return (
    <ol className="grid gap-x-7 gap-y-5 mid:grid-flow-col mid:auto-cols-fr">
      {steps.map((step) => (
        <li key={step.title} className="border-t border-ink pt-4">
          <b>{step.title}</b>
          <p className="text-quiet">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
