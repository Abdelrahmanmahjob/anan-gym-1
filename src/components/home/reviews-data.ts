import type { AppLocale } from "@/i18n/routing";

export type ReviewEntry = Readonly<{
  quote: string;
  mobileQuote?: string;
  name: string;
  tenure: string;
}>;

export const reviews: Record<AppLocale, readonly ReviewEntry[]> = {
  en: [
    { quote: "I'd never been to a gym before. The free trial and the coaches made it easy to start.", name: "Abdullah S.", tenure: "Member since 2025" },
    { quote: "Booking classes in the app takes seconds, and the streak keeps me coming back.", name: "Khalid A.", tenure: "Member since 2024" },
    { quote: "Open till 1 AM is a game changer for my shifts. Clean, and never crowded late.", name: "Majed M.", tenure: "Member since 2025" },
    { quote: "The coaches actually check your form. I lifted more in 3 months than in a year training alone.", mobileQuote: "The coaches actually check your form. I lifted more in 3 months than in a year alone.", name: "Yazeed K.", tenure: "Member since 2025" },
    { quote: "Clean, well-equipped, and the app makes booking a class so easy.", name: "Nawaf R.", tenure: "Member since 2024" },
  ],
  ar: [
    { quote: "«لم أدخل ناديًا من قبل. التجربة المجانية والمدربون سهّلوا عليّ البداية.»", name: "عبدالله س.", tenure: "عضو منذ 2025" },
    { quote: "«حجز الكلاسات من التطبيق يأخذ ثواني، والسلسلة تجعلني أعود دائمًا.»", name: "خالد ع.", tenure: "عضو منذ 2024" },
    { quote: "«الدوام حتى 1 بعد منتصف الليل يناسب مناوباتي. نظيف ولا يزدحم في وقت متأخر.»", name: "ماجد م.", tenure: "عضو منذ 2025" },
    { quote: "«المدربين يتابعون أداءك فعلًا. تطورت في 3 شهور أكثر من سنة لحالي.»", name: "يزيد ك.", tenure: "عضو منذ 2025" },
    { quote: "«نادي نظيف ومجهّز، والتطبيق سهّل علي حجز الكلاسات.»", name: "نواف ر.", tenure: "عضو منذ 2024" },
  ],
};
