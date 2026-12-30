import { CheckRow } from "../../../shared/check-row";
import { ConceptScreen, ScreenBar } from "./concept-screen";

export function AuditScreen() {
  return (
    <ConceptScreen
      service="audit-and-rebuild"
      label="Audit and rebuild"
      depth={4}
      className="theme-stone hidden mid:top-[484px] mid:left-[596px] mid:block mid:h-40 mid:w-[352px]"
    >
      <ScreenBar title="Audit" />
      <div className="px-5 py-0.5">
        <CheckRow label="Opens fast on a phone" status="Fix" />
        <CheckRow label="Enquiries reach you" status="Good" />
      </div>
    </ConceptScreen>
  );
}
