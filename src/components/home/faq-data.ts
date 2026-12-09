import type { AppLocale } from "@/i18n/routing";

export type FaqItem = Readonly<{ question: string; answer: string }>;

export const faqContent: Record<AppLocale, Readonly<{
  eyebrow: string;
  heading: readonly [string, string];
  contact: string;
  contactButton: string;
  items: readonly FaqItem[];
}>> = {
  en: {
    eyebrow: "08 — FAQ",
    heading: ["GOT", "QUESTIONS?"],
    contact: "Can't find your answer? Our team replies on WhatsApp within minutes.",
    contactButton: "Ask on WhatsApp",
    items: [
      { question: "Is there a long-term contract?", answer: "No. All plans are monthly or yearly, and you can cancel before your next billing date." },
      { question: "Can I freeze my membership?", answer: "Please contact our team to confirm the membership options currently available." },
      { question: "What are the opening hours?", answer: "Opening hours may vary. Please contact the club team for the current schedule." },
      { question: "Which payment methods do you accept?", answer: "Our team can confirm the payment methods currently accepted at the club." },
      { question: "Is there parking?", answer: "Please contact the club team for current parking information before your visit." },
      { question: "Can I bring a guest?", answer: "Our team can confirm whether guest access is available for your visit." },
    ],
  },
  ar: {
    eyebrow: "08 — الأسئلة الشائعة",
    heading: ["عندك", "سؤال؟"],
    contact: "لم تجد إجابتك؟ يرد فريقنا عبر واتساب خلال دقائق.",
    contactButton: "اسألنا على واتساب",
    items: [
      { question: "هل يوجد عقد طويل المدة؟", answer: "لا. جميع الباقات شهرية أو سنوية، ويمكنك الإلغاء قبل تاريخ التجديد." },
      { question: "هل يمكنني تجميد اشتراكي؟", answer: "يرجى التواصل مع فريقنا لمعرفة خيارات الاشتراك المتاحة حاليًا." },
      { question: "ما هي ساعات العمل؟", answer: "قد تختلف ساعات العمل. يرجى التواصل مع النادي لمعرفة الجدول الحالي." },
      { question: "ما طرق الدفع المتاحة؟", answer: "يمكن لفريقنا تأكيد طرق الدفع المقبولة حاليًا في النادي." },
      { question: "هل تتوفر مواقف سيارات؟", answer: "يرجى التواصل مع فريق النادي لمعرفة معلومات المواقف الحالية قبل زيارتك." },
      { question: "هل يمكنني إحضار ضيف؟", answer: "يمكن لفريقنا تأكيد إمكانية استقبال ضيف خلال زيارتك." },
    ],
  },
};
