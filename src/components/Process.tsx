import { PackageCheck, PenTool, Send, Zap, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import { SectionTag } from "./Brand";

type Step = { icon: LucideIcon; title: string; desc: string };

const STEPS: Step[] = [
  {
    icon: Send,
    title: "ابعتلنا فكرتك",
    desc: "صورة، ريفرنس، أو وصف سريع على الواتساب.",
  },
  {
    icon: PenTool,
    title: "نصمم ونأكد معاك",
    desc: "شكل ومقاسات وتكلفة واضحة قبل ما نبدأ.",
  },
  {
    icon: Zap,
    title: "نبدأ التنفيذ",
    desc: "شغل على الماكينات ومراجعة للتفاصيل أول بأول.",
  },
  {
    icon: PackageCheck,
    title: "تستلم في معادك",
    desc: "تغليف نضيف، واستلام من المكان أو شحن لحد عندك.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-brand py-24 text-white md:py-28">
      <div
        className="absolute inset-0 bg-[linear-gradient(160deg,#c40f16_0%,#8f080f_60%,#6b050b_100%)]"
        aria-hidden
      />
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-16 right-1/4 h-[140%] w-40 rotate-[24deg] bg-white/5" />
        <div className="absolute -top-16 right-[22%] h-[140%] w-6 rotate-[24deg] bg-white/8" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal className="text-center">
          <SectionTag light>بتوصل لشغلك إزاي؟</SectionTag>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl leading-tight font-black md:text-5xl">
            أربع خطوات… وشغلك <span className="underline decoration-white/40 decoration-4 underline-offset-8">في إيدك</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-9 right-0 left-0 hidden border-t-2 border-dashed border-white/25 lg:block"
            aria-hidden
          />
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 120} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="clip-corner-sm relative grid size-[74px] place-items-center bg-ink text-white shadow-2xl shadow-black/30">
                    <Icon className="size-7" />
                    <span className="font-display absolute -top-2 -left-2 grid size-7 place-items-center bg-white text-[11px] font-black text-brand-dark italic">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{step.title}</h3>
                  <p className="mt-2 max-w-[240px] text-sm leading-7 font-semibold text-white/75">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
