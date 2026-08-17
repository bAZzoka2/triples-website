import { useState, type FormEvent } from "react";
import {
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { BRAND, SERVICES, waLink } from "../data";
import Reveal from "./Reveal";
import { SectionTag } from "./Brand";

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "واتساب",
    value: BRAND.phoneDisplay,
    href: waLink("أهلاً تريبلز، عايز أستفسر"),
  },
  {
    icon: Phone,
    label: "تليفون",
    value: BRAND.phoneDisplay,
    href: `tel:+${BRAND.whatsapp}`,
  },
  { icon: FacebookIcon, label: "فيسبوك", value: "Triples", href: BRAND.facebook },
  { icon: InstagramIcon, label: "انستجرام", value: "@trriples3", href: BRAND.instagram },
  { icon: MapPin, label: "العنوان", value: BRAND.address },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [details, setDetails] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "أهلاً تريبلز,",
      `الاسم: ${name || "—"}`,
      `رقم الموبايل: ${phone || "—"}`,
      `الخدمة المطلوبة: ${service}`,
      details ? `التفاصيل: ${details}` : "",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank");
  };

  const inputCls =
    "w-full border border-ink/10 bg-paper px-4 py-3.5 text-sm font-bold text-ink placeholder:font-semibold placeholder:text-ink/35 outline-none transition-all focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(227,20,28,0.22),transparent_55%)]"
        aria-hidden
      />
      <span
        className="font-display pointer-events-none absolute -top-6 right-0 text-[16vw] leading-none font-black italic select-none text-stroke-white opacity-50"
        aria-hidden
      >
        CALL US
      </span>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-5">
        {/* معلومات التواصل */}
        <div className="lg:col-span-2">
          <Reveal>
            <SectionTag light>تواصل معانا</SectionTag>
            <h2 className="mt-4 text-4xl leading-tight font-black md:text-5xl">
              قولنا فكرتك…
              <br />
              <span className="text-brand">والباقي علينا</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-8 font-semibold text-white/60">
              ابعتلنا رسالة على الواتساب أو املا الفورم وهنرد عليك في أسرع
              وقت. وممكن تشرفنا في المكان وتشوف الشغل بإيدك.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {CHANNELS.map((ch, i) => {
              const Icon = ch.icon;
              const inner = (
                <>
                  <span className="clip-corner-sm grid size-11 shrink-0 place-items-center bg-white/8 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-white/50">
                      {ch.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-black" dir="auto">
                      {ch.value}
                    </span>
                  </span>
                </>
              );
              const cls =
                "group flex items-center gap-4 border border-white/10 bg-white/[.04] p-4 transition-all duration-300 hover:border-brand/60 hover:bg-white/[.08]";
              return (
                <Reveal key={ch.label} delay={i * 80}>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* الفورم */}
        <Reveal delay={200} y={40} className="lg:col-span-3">
          <form
            onSubmit={submit}
            className="clip-corner relative bg-white p-7 text-ink shadow-2xl shadow-black/50 md:p-10"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-black md:text-3xl">
                اطلب <span className="text-brand">خدمتك</span>
              </h3>
              <span className="hidden text-xs font-bold text-ink/40 sm:block">
                الفورم بيفتح واتساب برسالة جاهزة
              </span>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-black text-ink/60">
                  اسمك
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="اكتب اسمك"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-black text-ink/60">
                  رقم الموبايل
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01xxxxxxxxx"
                  inputMode="tel"
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-black text-ink/60">
                  نوع الخدمة
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputCls}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="خدمة تانية">خدمة تانية</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-black text-ink/60">
                  تفاصيل الطلب
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="احكيلنا عن فكرتك: المقاسات، الخامة، الكمية…"
                  rows={4}
                  className={`${inputCls} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="clip-corner-sm mt-7 inline-flex w-full items-center justify-center gap-3 bg-brand px-8 py-4 text-base font-black text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark sm:w-auto"
            >
              <Send className="size-5 -scale-x-100" />
              ابعت الطلب على واتساب
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
