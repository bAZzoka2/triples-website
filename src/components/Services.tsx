import { ArrowLeft } from "lucide-react";
import { SERVICES, waLink } from "../data";
import { SectionTag } from "./Brand";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 bg-paper py-24 md:py-32">
      <span
        className="font-display pointer-events-none absolute top-6 left-0 text-[18vw] leading-none font-black italic select-none text-stroke-ink"
        aria-hidden
      >
        SERVICES
      </span>

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <SectionTag>خدماتنا</SectionTag>
              <h2 className="mt-4 max-w-2xl text-4xl leading-tight font-black md:text-6xl">
                كل اللي محتاجه…
                <br />
                <span className="text-brand">تحت سقف واحد</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="max-w-sm text-sm leading-7 font-semibold text-ink/60">
              من غير ما تلف على ورش كتير — احنا بنصمم وننفذ ونسلّم. اختار
              الخدمة اللي محتاجها وابعتلنا فكرتك.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden border border-ink/5 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/10">
                  <div className="clip-corner-sm relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute top-0 right-0 h-1.5 w-16 bg-brand transition-all duration-500 group-hover:w-full" />
                    <div className="absolute right-3 bottom-3 grid size-11 translate-y-3 place-items-center bg-brand text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <Icon className="size-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center bg-brand/10 text-brand">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="text-xl font-black">{service.title}</h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 font-semibold text-ink/60">
                      {service.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-paper px-2.5 py-1 text-[11px] font-bold text-ink/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={waLink(`أهلاً تريبلز، عايز أطلب خدمة: ${service.title}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 border-t border-ink/8 pt-4 text-sm font-black text-brand transition-colors hover:text-brand-dark"
                    >
                      اطلب الخدمة
                      <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
