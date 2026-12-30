import React from "react";
import { Title } from "../../ui/typography";
import { CoffeeCup, MapSketch, SalesBars } from "./cafe-drawings";

const MENU = [
  ["Berry waffle", "$8"],
  ["Cold coffee", "$5"],
  ["Orange juice", "$4"],
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <Title as="p" className="leading-none">
      {children}
    </Title>
  );
}

function OrderAhead() {
  return (
    <>
      <Heading>
        Breakfast, before you <i>arrive</i>
      </Heading>
      <span className="mt-2 inline-block rounded-full bg-forest px-3.5 py-[5px] font-medium text-ivory mid:mt-3.5 mid:px-5 mid:py-[9px]">
        Order now
      </span>
      <CoffeeCup />
    </>
  );
}

function Menu() {
  return (
    <>
      <Heading>Menu</Heading>
      <div className="mt-2.5">
        {MENU.map(([item, price]) => (
          <p
            key={item}
            className="flex justify-between gap-2 border-t border-stone py-[5px] text-small max-mid:last:hidden mid:py-2"
          >
            <span>{item}</span>
            <span>{price}</span>
          </p>
        ))}
      </div>
    </>
  );
}

function NewOrder() {
  return (
    <>
      <Heading>New order</Heading>
      <p className="mt-0.5 text-small max-mid:hidden">Sent to WhatsApp</p>
    </>
  );
}

function Confirmed() {
  return (
    <>
      <Heading>Confirmed</Heading>
      <p className="mt-0.5 text-small max-mid:hidden">Shown in the admin panel</p>
    </>
  );
}

function OpenNow() {
  return (
    <>
      <Heading>Open now</Heading>
      <p className="mt-1.5 text-small">Shown when people search for coffee nearby</p>
      <MapSketch />
    </>
  );
}

function Today() {
  return (
    <>
      <Heading>Today</Heading>
      <p className="mt-1.5 text-small">What sold, by item</p>
      <SalesBars />
    </>
  );
}

/** In the order of CAFE_OBJECTS. */
export const CAFE_SCREENS = [OrderAhead, Menu, NewOrder, Confirmed, OpenNow, Today];
