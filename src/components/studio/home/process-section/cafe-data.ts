/** The same six objects through all stages: a note, then a need, then a part of the system. */
export const CAFE_OBJECTS = [
  { note: "Orders in a notebook", need: "Order ahead", why: "So nobody has to queue", paper: "#f5f4ef", launch: "#c6df9b" },
  { note: "Old menu photo", need: "A menu they can edit", why: "So prices are right", paper: "#c6df9b", launch: "#ffffff" },
  { note: "Missed calls", need: "Alerts on WhatsApp", why: "So no order is missed", paper: "#ffffff", launch: "#19251f" },
  { note: "Which list is right?", need: "One order list", why: "So everyone sees the same", paper: "#f5f4ef", launch: "#ffffff" },
  { note: "“Are you open?”", need: "Found in search", why: "So people know before they walk", paper: "#a9bf9d", launch: "#ffffff" },
  { note: "Receipts in a jar", need: "A daily summary", why: "So the owner can plan", paper: "#ffffff", launch: "#d8d9d0", evolve: "#78966b" },
];

export type CafeObjectData = (typeof CAFE_OBJECTS)[number];
