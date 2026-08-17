/* ------- شعار T3 المبسّط + موتيف الخطوط المائلة من الهوية ------- */

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid shrink-0 place-items-center bg-brand text-white select-none ${className}`}
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 68%, 68% 100%, 0 100%)",
      }}
      aria-hidden
    >
      <span className="font-display leading-none font-black tracking-tight italic">
        T3
      </span>
    </div>
  );
}

export function LogoFull({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-3">
      <LogoMark className="size-11 text-lg shadow-lg shadow-brand/30" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-black tracking-wide italic ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          TRIPLES
        </span>
        <span
          className={`mt-1 text-[11px] font-bold ${
            dark ? "text-white/60" : "text-ink/50"
          }`}
        >
          تريبلز — شغل يعتمد عليه
        </span>
      </span>
    </a>
  );
}

/* الثلاث خطوط المائلة اللي في الهوية */
export function Slashes({
  className = "",
  bar = "bg-brand",
  size = "md",
}: {
  className?: string;
  bar?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg"
      ? "h-6 w-2"
      : size === "sm"
        ? "h-3 w-1"
        : "h-4 w-1.5";
  return (
    <span className={`inline-flex items-end gap-1 ${className}`} aria-hidden>
      <span className={`block ${dims} -skew-x-[28deg] ${bar} opacity-40`} />
      <span className={`block ${dims} -skew-x-[28deg] ${bar} opacity-70`} />
      <span className={`block ${dims} -skew-x-[28deg] ${bar}`} />
    </span>
  );
}

/* تاج قسم موحّد */
export function SectionTag({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-sm font-extrabold ${
        light ? "text-white" : "text-brand"
      }`}
    >
      <Slashes bar={light ? "bg-white" : "bg-brand"} />
      <span>{children}</span>
    </div>
  );
}
