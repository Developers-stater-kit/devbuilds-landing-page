import { cn } from "@/lib/utils";
import { ConceptScreen, ScreenBar } from "./concept-screen";

const STEPS = ["New enquiry", "A founder is told", "Call is booked"];

export function AutomationScreen() {
  return (
    <ConceptScreen
      service="automation"
      label="Automation"
      depth={1}
      className="theme-forest top-[396px] left-0 h-[326px] w-[226px] border border-forest-line bg-forest-raised mid:top-[150px] mid:h-[290px] mid:w-[282px]"
    >
      <ScreenBar
        title="Automation"
        className="max-mid:h-auto max-mid:w-[166px] max-mid:flex-wrap max-mid:gap-1.5 max-mid:border-0 max-mid:p-3.5"
      />
      <div className="relative flex flex-col gap-[18px] px-3.5 py-[18px] mid:p-5">
        <i className="absolute top-[34px] bottom-10 left-[35px] w-0.5 bg-green mid:left-[41px]" />
        {STEPS.map((step, index) => {
          const last = index === STEPS.length - 1;
          return (
            <span
              key={step}
              className={cn(
                "relative rounded-field bg-forest-line py-[13px] pr-3.5 pl-[42px]",
                "before:absolute before:top-1/2 before:left-4 before:-mt-1.5 before:size-3 before:rounded-full before:bg-green before:content-['']",
                last && "bg-lime font-medium text-forest before:bg-forest"
              )}
            >
              {step}
            </span>
          );
        })}
      </div>
    </ConceptScreen>
  );
}
