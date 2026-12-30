import { Highlight, Title } from "../../ui/typography";
import { OrderDemo } from "./order-demo";

export function OrderSection() {
  return (
    <section data-m="panel" data-band="ivory" className="relative z-2">
      <div className="theme-ivory rounded-t-panel px-gutter pt-24 pb-20 mid:pt-28 mid:pb-[130px]">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid items-end gap-x-10 gap-y-3.5 pb-7 mid:grid-cols-[7fr_5fr] mid:pb-11">
            <Title>
              One order comes in.
              <br />
              The whole café knows, <Highlight>instantly</Highlight>.
            </Title>
            <p className="max-w-[460px] text-quiet">
              This is what we mean by connected systems. Place a sample order and follow the dot.
            </p>
          </div>
          <OrderDemo />
          <p className="mt-7 text-small text-quiet">Sample order. Not a real café or customer.</p>
        </div>
      </div>
    </section>
  );
}
