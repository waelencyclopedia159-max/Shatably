import { AppWindow, DoorOpen, Droplets, Fan, Grid3x3, Hammer, Lightbulb, PaintRoller, Zap } from "lucide-react";
import type { ServiceCategory } from "@/types";

export const serviceCategories: ServiceCategory[] = [
  { slug: "ceramic", title: "سيراميك وبورسلين", blurb: "تركيب أرضيات وحمامات ومطابخ بدقة المللي، من أبسط خامة لأفخمها.", icon: Grid3x3, featured: true },
  { slug: "plastering", title: "محارة وتأسيس", blurb: "حوائط مستوية وأركان معتدلة قبل أي تشطيب.", icon: Hammer },
  { slug: "electrical", title: "كهرباء", blurb: "تأسيس نقاط وتابلوهات بخامات معتمدة.", icon: Zap },
  { slug: "plumbing", title: "سباكة", blurb: "مواسير وصرف وأدوات صحية بضمان على الشغل.", icon: Droplets },
  { slug: "painting", title: "نقاشة", blurb: "معجون ودهانات ونقوش بألوان تناسب بيتك.", icon: PaintRoller },
  { slug: "carpentry", title: "نجارة وأبواب", blurb: "أبواب وشبابيك ومطابخ خشب بمقاسات دقيقة.", icon: DoorOpen },
  { slug: "gypsum", title: "جبس بورد وإضاءة", blurb: "أسقف مخفية وإضاءة غير مباشرة.", icon: Lightbulb },
  { slug: "aluminum", title: "ألوميتال", blurb: "شبابيك وواجهات وسواتر بعزل جيد.", icon: AppWindow },
  { slug: "ac", title: "تكييف", blurb: "تأسيس وتركيب وصيانة تكييفات الشقة.", icon: Fan },
];
