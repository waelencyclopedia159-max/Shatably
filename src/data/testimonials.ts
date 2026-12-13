import type { Testimonial } from "@/types";

/** Sample testimonials. Replace with real, verified customer reviews before launch. */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "عرفت التكلفة التقريبية من أول يوم، وقارنت تلات عروض في ربع ساعة بدل ما أدوّر أسبوع. والمقاول خلّص قبل المعاد بأسبوع.",
    name: "م. أحمد فتحي",
    place: "التجمع الخامس",
    project: "شقة ١٢٠ م²",
    level: "سوبر لوكس",
    rating: 5,
    featured: true,
  },
  {
    id: "t2",
    quote: "الميزانية كانت ضيقة، وشطبلي رشحلي مستوى يناسبها من غير ما أحس إني بتنازل عن الجودة.",
    name: "مدام هبة سمير",
    place: "مدينة نصر",
    project: "شقة ٩٠ م²",
    level: "عادي",
    rating: 5,
  },
  {
    id: "t3",
    quote: "كل مرحلة كانت بتتصور وتتبعتلي، وأنا برا مصر. حسّيت إني واقف في الشقة.",
    name: "أستاذ كريم عادل",
    place: "٦ أكتوبر",
    project: "شقة ١٥٠ م²",
    level: "ألترا سوبر لوكس",
    rating: 5,
  },
];
