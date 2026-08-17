import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS, waLink } from "../data";
import { LogoFull, LogoMark } from "./Brand";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/90 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 md:px-8">
          <LogoFull dark />

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-bold text-white/80 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1.5 right-0 h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={waLink("أهلاً تريبلز، عايز أستفسر عن خدمة")}
              target="_blank"
              rel="noreferrer"
              className="clip-corner-sm hidden items-center gap-2 bg-brand px-5 py-2.5 text-sm font-black text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-brand sm:inline-flex"
            >
              <MessageCircle className="size-4" />
              اطلب دلوقتي
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center border border-white/20 text-white lg:hidden"
              aria-label="افتح القائمة"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* قائمة الموبايل */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <LogoFull dark />
          <button
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center border border-white/20 text-white"
            aria-label="اقفل القائمة"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`py-3 text-3xl font-black text-white/85 transition-all duration-500 hover:text-brand ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${100 + i * 70}ms` }}
            >
              {link.label}
            </a>
          ))}

          <a
            href={waLink("أهلاً تريبلز، عايز أطلب خدمة")}
            target="_blank"
            rel="noreferrer"
            className={`clip-corner mt-8 inline-flex items-center gap-3 bg-brand px-8 py-4 text-lg font-black text-white transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            <MessageCircle className="size-5" />
            كلمنا على واتساب
          </a>
        </nav>

        <div className="flex items-center justify-center gap-2 pb-10">
          <LogoMark className="size-8 text-[10px] opacity-60" />
          <span className="font-display text-sm font-black tracking-[0.3em] text-white/40 italic">
            TRIPLES
          </span>
        </div>
      </div>
    </>
  );
}
