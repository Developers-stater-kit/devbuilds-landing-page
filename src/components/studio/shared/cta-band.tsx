import { Band, SplitEnd } from "../ui/band";
import { Display, Highlight } from "../ui/typography";
import { ContactActions } from "./contact-actions";

export function CtaBand() {
  return (
    <Band theme="lime">
      <SplitEnd>
        <Display>
          Tell us what is <Highlight>stuck</Highlight>.
        </Display>
        <div>
          <p className="mb-5">A short call is enough to find out if we can help.</p>
          <ContactActions />
        </div>
      </SplitEnd>
    </Band>
  );
}
