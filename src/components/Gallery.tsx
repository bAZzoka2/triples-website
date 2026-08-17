import Reveal from "./Reveal";
import { SectionTag } from "./Brand";
import { waLink } from "../data";
import { ArrowLeft } from "lucide-react";

const WORKS = [
  { src: "/images/work-engrave.jpg", tag: "ليزر", title: "حفر صورة على الخشب" },
  { src: "/images/service-frames.jpg", tag: "براويز", title: "براويز بمقاسات مختلفة" },
  { src: "/images/work-trophy.jpg", tag: "ليزر", title: "درع تكريم محفور" },
  { src: "/images/service-boxes.jpg", tag: "بوكسات", title: "بوكس هدايا فاخر" },
  { src: "/images/service-tshirt.jpg", tag: "تيشيرتات", title: "طباعة تيشيرتات بتصميم خاص" },
  { src: "/images/work-sign.jpg", tag: "ستاندات", title: "حروف أكليريك مضيئة" },
  { src: "/images/service-weeding.jpg", tag: "ويدنج", title: "قص فينيل وويدنج دقيق" },
  { src: "/images/service-laser.jpg", tag: "ليزر", title: "بانل خشب مشربية" },
  { src: "/images/workshop.jpg", tag: "تريبلز", title: "من قلب الورشة" },
];

export default function Gallery() {
  return (
    <section id="work" className="relative scroll-mt-20 bg-paper py-24 md:py-32">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <SectionTag>شغلنا</SectionTag>
              <h2 className="mt-4 text-4xl leading-tight font-black md:text-6xl">
                أحدث اللي <span className="text-brand">طلع من المكان</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <a
              href={waLink("أهلاً تريبلز، شفت شغلكم وعايز أعمل حاجة شبهها")}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-black text-ink/70 transition-colors hover:text-brand"
            >
              عجبك حاجة؟ ابعتهالنا
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-5 lg:columns-3">
          {WORKS.map((work, i) => (
            <Reveal
              key={work.src}
              delay={(i % 3) * 100}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group clip-corner-sm relative overflow-hidden bg-ink">
                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute right-0 bottom-0 left-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="clip-corner-sm inline-block bg-brand px-3 py-1 text-[11px] font-black text-white">
                    {work.tag}
                  </span>
                  <div className="mt-2 text-base font-black text-white">
                    {work.title}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
