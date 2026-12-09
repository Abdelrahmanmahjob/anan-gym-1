export type PlanId = "basic" | "pro" | "elite" | "student";

export const yearlyDiscount = 0.15;

export const plans: Array<{
  id: PlanId;
  price: number;
  featured?: boolean;
  en: { name: string; description: string; button: string; features: string[] };
  ar: { name: string; description: string; button: string; features: string[] };
}> = [
  {
    id: "basic",
    price: 199,
    en: {
      name: "BASIC",
      description: "For getting started.",
      button: "Choose Basic",
      features: ["Gym floor access", "2 classes a week", "App & QR check-in", "Locker"],
    },
    ar: {
      name: "أساسية",
      description: "للبداية.",
      button: "اختر الأساسية",
      features: ["دخول صالة الأجهزة", "كلاسان أسبوعيًا", "التطبيق والدخول برمز QR", "خزانة"],
    },
  },
  {
    id: "pro",
    price: 299,
    featured: true,
    en: {
      name: "PRO",
      description: "For training most days.",
      button: "Choose Pro",
      features: ["Everything in Basic", "Unlimited classes", "Recovery zone", "1 PT session a month"],
    },
    ar: {
      name: "برو",
      description: "للتمرين أغلب الأيام.",
      button: "اختر برو",
      features: ["كل مزايا الأساسية", "كلاسات بلا حدود", "منطقة الاستشفاء", "جلسة تدريب شخصي شهريًا"],
    },
  },
  {
    id: "elite",
    price: 449,
    en: {
      name: "ELITE",
      description: "For serious progress.",
      button: "Choose Elite",
      features: ["Everything in Pro", "4 PT sessions a month", "Nutrition plan", "2 guest passes a month"],
    },
    ar: {
      name: "النخبة",
      description: "لتقدّم جاد.",
      button: "اختر النخبة",
      features: ["كل مزايا برو", "4 جلسات تدريب شخصي شهريًا", "خطة تغذية", "دعوتان لضيوف شهريًا"],
    },
  },
  {
    id: "student",
    price: 149,
    en: {
      name: "STUDENT",
      description: "For university students.",
      button: "Choose Student",
      features: ["Gym floor access", "Unlimited off-peak classes", "App & QR check-in", "Valid student ID required"],
    },
    ar: {
      name: "طلاب",
      description: "لطلاب الجامعات.",
      button: "اختر الطلاب",
      features: ["دخول صالة الأجهزة", "كلاسات بلا حدود خارج الذروة", "التطبيق والدخول برمز QR", "يشترط بطاقة جامعية سارية"],
    },
  },
];

export const planPerks = {
  en: ["No joining fee", "No long-term contract", "Freeze up to 30 days", "Pay with Mada, Visa or Apple Pay"],
  ar: ["بدون رسوم تسجيل", "بدون عقود طويلة", "تجميد حتى 30 يومًا", "ادفع بمدى أو فيزا أو Apple Pay"],
};
