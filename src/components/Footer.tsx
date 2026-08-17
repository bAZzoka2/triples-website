import { MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { BRAND, NAV_LINKS, SERVICES, waLink } from "../data";
import { LogoFull, Slashes } from "./Brand";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pt-16 pb-8 text-white">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <LogoFull dark />
            <p className="mt-5 max-w-sm text-sm leading-8 font-semibold text-white/55">
              تريبلز — مكان تلاتة شركاء بيقدموا شغل الليزر، الويدنج، البراويز،
              والبوكسات. بنصمم وننفذ ونسلّم، وكل ده من غير وسطاء.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: FacebookIcon, href: BRAND.facebook, label: "فيسبوك" },
                { icon: InstagramIcon, href: BRAND.instagram, label: "انستجرام" },
                {
                  icon: MessageCircle,
                  href: waLink("أهلاً تريبلز"),
                  label: "واتساب",
                },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center border border-white/15 text-white/70 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-sm font-black text-white/90">
              <Slashes bar="bg-brand" size="sm" />
              روابط سريعة
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-bold text-white/55 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-sm font-black text-white/90">
              <Slashes bar="bg-brand" size="sm" />
              خدماتنا
            </h4>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-sm font-bold text-white/55 transition-colors hover:text-brand"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs font-bold text-white/45">
            © 2026 تريبلز TRIPLES — جميع الحقوق محفوظة
          </p>
          <p className="font-display text-xs font-black tracking-[0.35em] text-white/35 italic">
            ADVERTISING • PRINTING • LASER
          </p>
        </div>
      </div>
    </footer>
  );
}
