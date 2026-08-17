import {
  Scissors,
  Frame,
  Package,
  Zap,
  Shirt,
  Presentation,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------
   عدّل بيانات التواصل من هنا فقط — هتتغير في الموقع كله
------------------------------------------------------------------- */
export const BRAND = {
  nameAr: "تريبلز",
  nameEn: "TRIPLES",
  tagline: "إعلان • طباعة • ليزر",
  phoneDisplay: "+20 101 355 8017",
  whatsapp: "201013558017",
  address: "كفر الشيخ — مدينة بيلا",
  facebook: "https://www.facebook.com/profile.php?id=61593203767873",
  instagram: "https://www.instagram.com/trriples3/",
};

export const waLink = (message: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

/* ------------------------------ الخدمات ------------------------------ */
export type Service = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  image: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    id: "laser",
    title: "شغل الليزر",
    desc: "قص وحفر بالليزر على الخشب والأكليريك والجلد — دقة في التفاصيل وتشطيب نضيف من أول مرة.",
    tags: ["ميداليات ودروع", "ديكورات حائط", "هدايا مخصصة"],
    image: "/images/service-laser.jpg",
    icon: Zap,
  },
  {
    id: "weeding",
    title: "الويدنج والفينيل",
    desc: "قص فينيل واستيكرات بأي مقاس، وويدنج دقيق لأصغر التفاصيل — من غير قصور ولا أخطاء.",
    tags: ["استيكرات", "ملصقات محلات", "ديكور زجاج"],
    image: "/images/service-weeding.jpg",
    icon: Scissors,
  },
  {
    id: "frames",
    title: "البراويز",
    desc: "براويز خشب ومودرن بكل المقاسات، تنفيذ حسب الطلب للصور واللوحات وهدايا المناسبات.",
    tags: ["مقاسات خاصة", "تجهيز هدايا", "تشطيب فاخر"],
    image: "/images/service-frames.jpg",
    icon: Frame,
  },
  {
    id: "boxes",
    title: "البوكسات",
    desc: "علب هدايا وتغليف وباكدجينج مخصص باسمك أو لوجو البرند بتاعك — منتجك يستاهل يبان فخم.",
    tags: ["علب هدايا", "تغليف منتجات", "باكدجينج برندات"],
    image: "/images/service-boxes.jpg",
    icon: Package,
  },
  {
    id: "tshirts",
    title: "طباعة التيشيرتات",
    desc: "طباعة على التيشيرتات بأي تصميم — قطعة واحدة أو كمية لفريق أو مناسبة، بألوان تثبت وما تبهتش.",
    tags: ["تيشيرتات فرق", "هدايا وذكرى", "يونيفورم شركات"],
    image: "/images/service-tshirt.jpg",
    icon: Shirt,
  },
  {
    id: "stands",
    title: "الستاندات",
    desc: "ستاندات دعاية ولافتات وحروف بارزة لمحلك أو معرضك — تصميم يلفت النظر وتنفيذ متين.",
    tags: ["رول أب", "لافتات محلات", "حروف بارزة"],
    image: "/images/work-sign.jpg",
    icon: Presentation,
  },
];

/* ------------------------------ التنقل ------------------------------ */
export const NAV_LINKS = [
  { label: "الرئيسية", href: "#home" },
  { label: "خدماتنا", href: "#services" },
  { label: "ليه تريبلز", href: "#why" },
  { label: "شغلنا", href: "#work" },
  { label: "تواصل معانا", href: "#contact" },
];
