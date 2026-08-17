import { Slashes } from "./Brand";

const ITEMS = [
  "قص وحفر ليزر",
  "ويدنج وفينيل",
  "براويز حسب الطلب",
  "بوكسات وتغليف",
  "طباعة تيشيرتات",
  "ستاندات ولافتات",
  "هدايا مخصصة",
];

export default function Marquee({ dark = true }: { dark?: boolean }) {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={key + item} className="flex items-center">
          <span className="px-6 text-lg font-black whitespace-nowrap md:text-xl">
            {item}
          </span>
          <Slashes bar={dark ? "bg-brand" : "bg-white"} size="sm" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee relative overflow-hidden py-4 ${
        dark ? "bg-ink text-white" : "bg-brand text-white"
      }`}
      dir="ltr"
    >
      <div className="marquee-track flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
