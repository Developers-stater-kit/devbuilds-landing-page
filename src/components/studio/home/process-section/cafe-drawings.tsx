const SALES = [45, 80, 60, 100];

export function CoffeeCup() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="cafe-cup absolute -right-10 -bottom-[60px] -z-1 w-[150px] mid:-right-[70px] mid:-bottom-[90px] mid:w-[250px]"
    >
      <circle cx="160" cy="160" r="150" className="fill-green" />
      <circle cx="160" cy="160" r="108" fill="#fff" />
      <circle cx="160" cy="160" r="86" className="fill-forest" />
      <path
        d="M110 138c28-34 72-34 98 0"
        strokeWidth="6"
        strokeLinecap="round"
        className="fill-none stroke-lime"
      />
    </svg>
  );
}

export function MapSketch() {
  return (
    <span className="absolute inset-x-0 bottom-0 h-[30%] bg-ivory mid:h-[38%]">
      <i className="absolute inset-x-0 top-[60%] h-2 -translate-y-1/2 bg-stone" />
      <i className="absolute inset-y-0 left-[34%] w-2 -translate-x-1/2 bg-stone" />
      <i className="absolute top-[60%] left-[34%] size-6 -translate-1/2 rounded-full bg-green" />
    </span>
  );
}

export function SalesBars() {
  return (
    <span className="absolute inset-x-4 bottom-4 flex h-[34%] items-end gap-2 mid:h-[42%]">
      {SALES.map((height) => (
        <i
          key={height}
          style={{ height: `${height}%` }}
          className="flex-1 rounded-t-[6px] bg-forest"
        />
      ))}
    </span>
  );
}
