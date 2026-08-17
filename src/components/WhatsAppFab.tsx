import { MessageCircle } from "lucide-react";
import { waLink } from "../data";

export default function WhatsAppFab() {
  return (
    <a
      href={waLink("أهلاً تريبلز، عايز أطلب خدمة")}
      target="_blank"
      rel="noreferrer"
      aria-label="كلمنا على واتساب"
      className="group fixed bottom-6 left-6 z-50"
    >
      <span className="animate-ping-slow absolute inset-0 rounded-full bg-[#25d366]" aria-hidden />
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-2xl shadow-black/40 transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="size-7" />
      </span>
    </a>
  );
}
