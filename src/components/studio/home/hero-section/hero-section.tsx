import { ContactActions } from "../../shared/contact-actions";
import { Display, Highlight, NoWrap, Stop } from "../../ui/typography";
import { ConceptScreens } from "./concept-screens";

export function HeroSection() {
  return (
    <section
      data-m="hero"
      data-band="forest"
      className="theme-forest sticky top-0 overflow-hidden px-gutter pt-26 text-center mid:pt-31"
    >
      <Display as="h1">
        Creativity with{" "}
        <NoWrap>
          <Highlight>Purpose</Highlight>
          <Stop />
        </NoWrap>
        <br />
        Technology with{" "}
        <NoWrap>
          <Highlight>Intent</Highlight>
          <Stop name="stop" />
        </NoWrap>
      </Display>
      <p data-enter className="mx-auto mt-4 mb-5 max-w-[340px] text-balance text-quiet mid:mt-5 mid:mb-6 mid:max-w-[560px]">
        We design and engineer websites, apps and automation for businesses that want to grow.
      </p>
      <div data-enter>
        <ContactActions className="justify-center" />
      </div>
      <ConceptScreens />
    </section>
  );
}
