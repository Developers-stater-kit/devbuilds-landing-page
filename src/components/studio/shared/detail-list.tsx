import type { TitledText } from "@/lib/studio/types";

export function DetailList({ items }: { items: TitledText[] }) {
  return (
    <ul className="border-b border-line">
      {items.map((item, index) => (
        <li
          key={index}
          className="grid gap-x-12 gap-y-1.5 border-t border-line py-[22px] mid:grid-cols-[5fr_7fr]"
        >
          <b>{item.title}</b>
          <span className="text-quiet">{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
