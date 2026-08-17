import { Gem, HandCoins, Timer } from "lucide-react";
import Reveal from "./Reveal";
import { SectionTag, LogoMark } from "./Brand";

const PLEDGES = [
  {
    icon: Gem,
    title: "جودة ثابتة",
    desc: "من اختيار الخامة لآخر تشطيبة — الشغل يطلع مظبوط من أول مرة.",
  },
  {
    icon: Timer,
    title: "سرعة في التنفيذ",
    desc: "بنلتزم بالمعاد اللي نقوله، وبنبعتلك تحديثات أول بأول.",
  },
  {
    icon: HandCoins,
    title: "سعر عادل",
    desc: "سعر الورشة على طول، من غير وسطاء ولا زيادات مخفية.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white md:py-32">
      <span
        className="font-display pointer-events-none absolute -bottom-8 right-0 text-[22vw] leading-none font-black italic select-none text-stroke-white opacity-40"
        aria-hidden
      >
        T3
      </span>
      <div
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full bg-brand/25 blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionTag>ليه تريبلز؟</SectionTag>
            <h2 className="mt-4 text-4xl leading-tight font-black md:text-6xl">
              تلاتة شركاء…
              <br />
              <span className="text-brand">وتلات تعهدات</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 font-semibold text-white/65">
              إحنا تلات أصحاب المكان، وكل واحد فينا واقف على شغلك بنفسه —
              مفيش وسطاء، ومفيش وعد بنقوله من غير تنفيذ. الفكرة بتدخل منك،
              وبتخرج من عندنا قطعة تتلمس.
            </p>
          </Reveal>

          <div className="mt-10 space-y-4">
            {PLEDGES.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 120}>
                  <div className="group flex items-start gap-5 border border-white/10 bg-white/[.03] p-5 transition-all duration-500 hover:border-brand/60 hover:bg-white/[.06]">
                    <span className="clip-corner-sm grid size-14 shrink-0 place-items-center bg-brand text-white shadow-lg shadow-brand/30 transition-transform duration-500 group-hover:-rotate-6">
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-black">{p.title}</h3>
                      <p className="mt-1 text-sm leading-7 font-semibold text-white/55">
                        {p.desc}
                      </p>
                    </div>
                    <span className="font-display mr-auto text-3xl font-black italic text-white/10">
                      0{i + 1}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={200} y={50}>
          <div className="relative mx-auto max-w-xl">
            <div
              className="clip-corner-lg absolute inset-0 -translate-x-4 translate-y-4 bg-brand"
              aria-hidden
            />
            <div className="clip-corner-lg relative overflow-hidden">
              <img
                src="/images/workshop.jpg"
                alt="داخل ورشة تريبلز"
                loading="lazy"
                className="h-[340px] w-full object-cover md:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-black">ورشتنا = بيتكم</div>
                  <div className="text-sm font-bold text-white/70">
                    إيد واحدة على كل مرحلة: تصميم، تنفيذ، تسليم
                  </div>
                </div>
                <LogoMark className="size-12 text-sm" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
