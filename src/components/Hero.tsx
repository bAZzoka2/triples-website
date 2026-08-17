import { ArrowDown, BadgeCheck, MessageCircle, Timer, Zap } from "lucide-react";
import { waLink } from "../data";
import { LogoMark, Slashes } from "./Brand";
import Reveal from "./Reveal";

const CHIPS = ["ليزر", "ويدنج", "براويز", "بوكسات", "تيشيرتات", "ستاندات"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-brand text-white"
    >
      {/* خلفية الأحمر المتدرج + شرائط مائلة */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#c40f16_0%,#9c0a11_45%,#6b050b_100%)]" />
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-24 -left-32 h-[130%] w-56 rotate-[24deg] bg-white/6" />
        <div className="absolute -top-24 -left-56 h-[130%] w-10 rotate-[24deg] bg-white/8" />
        <div className="absolute -bottom-40 -right-40 h-[130%] w-72 rotate-[24deg] bg-black/12" />
        <div className="absolute -bottom-40 -right-72 h-[130%] w-12 rotate-[24deg] bg-white/6" />
        <span className="font-display absolute -bottom-10 left-0 text-[26vw] leading-none font-black tracking-tight italic select-none text-stroke-white opacity-60">
          T3
        </span>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 pt-36 pb-20 md:px-8 lg:grid-cols-2 lg:items-center lg:pt-44 lg:pb-28">
        {/* المحتوى */}
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-3 border border-white/25 bg-black/15 px-4 py-2 backdrop-blur-sm">
              <Slashes bar="bg-white" size="sm" />
              <span className="text-xs font-bold text-white/90 md:text-sm">
                إعلان • طباعة • ليزر — كلها في مكان واحد
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-5xl leading-[1.08] font-black md:text-7xl">
              بنحوّل فكرتك
              <span className="mt-3 inline-block -skew-x-3 bg-white px-4 pb-2 text-brand clip-corner-sm">
                لشغل حقيقي
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg md:leading-9">
              «تريبلز» ورشة تلاتة شركاء بيقدموا شغل الليزر، الويدنج والفينيل،
              البراويز، والبوكسات — من أول التصميم لحد ما تستلم قطعتك في إيدك.
              جودة تليق باسمك، وتسليم في المعاد.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-extrabold backdrop-blur-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={waLink("أهلاً تريبلز، عندي فكرة وعايز أنفذها")}
                target="_blank"
                rel="noreferrer"
                className="clip-corner group inline-flex items-center gap-3 bg-white px-8 py-4 text-base font-black text-brand-dark shadow-2xl shadow-black/30 transition-all duration-300 hover:-translate-y-1"
              >
                <MessageCircle className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
                اطلب على واتساب
              </a>
              <a
                href="#work"
                className="clip-corner inline-flex items-center gap-3 border-2 border-white/40 px-8 py-4 text-base font-black text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                شوف شغلنا
                <ArrowDown className="size-5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-7">
              {[
                { num: "+500", label: "مشروع اتنفذ" },
                { num: "3", label: "شركاء على الشغل مباشرة" },
                { num: "6", label: "خدمات تحت سقف واحد" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-black italic">
                    {s.num}
                  </div>
                  <div className="mt-1 text-sm font-bold text-white/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* الصورة */}
        <Reveal delay={250} y={50} className="relative">
          <div className="relative mx-auto max-w-xl">
            <div className="clip-corner-lg absolute inset-0 translate-x-4 translate-y-4 border-2 border-white/25" aria-hidden />
            <div className="clip-corner-lg relative overflow-hidden shadow-2xl shadow-black/50">
              <img
                src="/images/hero-laser.jpg"
                alt="ماكينة ليزر أثناء القص والحفر"
                className="h-[320px] w-full object-cover md:h-[480px]"
              />
              {/* خط الليزر المتحرك */}
              <div
                className="animate-laser absolute right-0 left-0 h-0.5 bg-gradient-to-l from-transparent via-white to-transparent shadow-[0_0_18px_4px_rgba(255,60,50,0.9)]"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-5 flex items-center gap-2 text-sm font-black">
                <Zap className="size-4 text-brand" />
                شغل ليزر بدقة عالية
              </div>
            </div>

            {/* كروت عائمة */}
            <div className="animate-floaty absolute -top-5 -right-3 md:-right-8">
              <div className="clip-corner-sm flex items-center gap-2.5 bg-ink px-4 py-3 text-sm font-black text-white shadow-xl shadow-black/40">
                <Timer className="size-4 text-brand" />
                تسليم في المعاد
              </div>
            </div>
            <div className="animate-floaty-late absolute -bottom-6 -left-2 md:-left-8">
              <div className="clip-corner-sm flex items-center gap-2.5 bg-white px-4 py-3 text-sm font-black text-ink shadow-xl shadow-black/30">
                <BadgeCheck className="size-4 text-brand" />
                جودة مضمونة
              </div>
            </div>

            <LogoMark className="absolute -top-6 left-4 size-14 rotate-6 text-base shadow-xl shadow-black/40" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
