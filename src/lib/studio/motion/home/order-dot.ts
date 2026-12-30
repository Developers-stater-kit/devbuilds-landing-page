import { easeInOut, hump, lasting, mix, range } from "../curves";
import { mixSpot, spotOnScreen, type Spot } from "../dom";
import type { HomeElements } from "./elements";
import type { Measures } from "./measure";
import type { HomeSignals } from "./signals";

const LIME = "#c6df9b";
const GREEN = "#78966b";
export const ORDER_MS = 3100;

function arc(from: Spot, to: Spot, t: number, height: number): Spot {
  const spot = mixSpot(from, to, easeInOut(t));
  return { ...spot, y: spot.y - hump(easeInOut(t)) * height };
}

/** From the headline to "Place order", through the demo, and on to the end of "simpler". */
export function orderDot(
  { one }: HomeElements,
  m: Measures,
  signals: HomeSignals,
  now: number,
  scroll: { smooth: number; real: number; still: boolean }
) {
  const { H, W, mobile, heroHeight } = m;
  const stop = spotOnScreen(one.stop);
  const web = spotOnScreen(one["order-web"]);
  const phone = spotOnScreen(one["order-phone"]);
  const admin = spotOnScreen(one["order-admin"]);

  let place = signals.orderDone ? admin : web;
  let squash = 0;
  if (signals.orderStartedAt !== null) {
    const time = now - signals.orderStartedAt;
    const height = mobile ? 0 : 90;
    if (time < 250) place = web;
    else if (time < 1150) place = arc(web, phone, (time - 250) / 900, height);
    else if (time < 1750) place = phone;
    else if (time < 2650) place = arc(phone, admin, (time - 1750) / 900, height);
    else place = admin;
    squash =
      hump(lasting(time, 0, 250)) * 0.6 +
      hump(lasting(time, 1130, 260)) +
      hump(lasting(time, 2630, 260));
  }

  const down = scroll.still
    ? Number(scroll.smooth > heroHeight - H * 0.5)
    : easeInOut(range(scroll.smooth, H * 0.06, heroHeight - H * 0.14));
  let spot: Spot = {
    x: mix(stop.x, place.x, down),
    y: mix(stop.y, place.y, down) - hump(down) * H * 0.06,
    d: mix(stop.d, mobile ? 16 : 20, down),
  };

  const p = (scroll.smooth - m.trackTop) / H;
  const onIvory = spot.y > one.panel.getBoundingClientRect().top - W * 0.02;
  const onButton =
    onIvory && signals.orderStartedAt === null && !signals.orderDone && web.y - spot.y < 24;
  let color = !onIvory || (onButton && p < -0.75) ? LIME : GREEN;

  if (p > -0.75) {
    const t = easeInOut(scroll.still ? Number(p > -0.4) : range(p, -0.75, 0.3));
    const notPinnedYet = Math.max(0, m.trackTop - scroll.real);
    spot = {
      x: mix(spot.x, m.stopSimpler.x, t),
      y: mix(spot.y, m.stopSimpler.y + notPinnedYet, Math.pow(t, 1.2)),
      d: mix(spot.d, m.stopSimpler.d, t),
    };
    if (!scroll.still) squash += hump(range(p, 0.27, 0.42));
    if (t > 0) color = GREEN;
  }
  // At the very top the headline shows its own full stop.
  return { spot, squash, color, hidden: down <= 0 };
}
