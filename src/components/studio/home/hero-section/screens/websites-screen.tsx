import { Wordmark } from "../../../shell/wordmark";
import { Display, Highlight, Title } from "../../../ui/typography";
import { ConceptScreen, ScreenBar } from "./concept-screen";

const SWATCHES = ["bg-forest", "bg-green", "bg-lime", "bg-stone"];

export function WebsitesScreen() {
  return (
    <ConceptScreen
      service="websites"
      label="Websites"
      depth={0}
      className="theme-ivory top-[158px] left-[26px] h-[400px] w-[324px] mid:top-16 mid:left-[236px] mid:h-[580px] mid:w-[768px]"
    >
      <ScreenBar title="Websites" />
      <div className="grid h-[354px] grid-cols-2 grid-rows-[118px_96px_1fr] gap-2 p-2.5 *:overflow-hidden *:rounded-media mid:h-[534px] mid:grid-cols-4 mid:grid-rows-[212px_1fr_44px] mid:gap-2.5 mid:p-3.5">
        <div className="theme-forest col-span-2 flex items-center justify-center">
          <Wordmark className="w-[76%] mid:ml-[34px]" />
        </div>
        <div className="theme-lime flex flex-col justify-between px-4 py-2.5 mid:py-3.5">
          <Display as="p" className="italic">
            Aa
          </Display>
          <span className="text-small">Instrument Serif</span>
        </div>
        <div className="theme-stone flex flex-col justify-between px-4 py-2.5 mid:py-3.5">
          <span className="text-display font-medium tracking-[-0.05em]">Aa</span>
          <span className="text-small">Geist</span>
        </div>
        <div className="col-span-4 hidden bg-white px-7 py-[26px] mid:block">
          <Title as="p" className="ml-20 max-w-[430px]">
            Good technology should make business <Highlight>simpler</Highlight>.
          </Title>
          <span className="mt-[18px] ml-20 inline-block rounded-full bg-forest px-5 py-2.5 font-medium text-ivory">
            Book a call
          </span>
        </div>
        <div className="col-span-4 hidden mid:flex">
          {SWATCHES.map((swatch) => (
            <i key={swatch} className={`flex-1 ${swatch}`} />
          ))}
        </div>
      </div>
    </ConceptScreen>
  );
}
