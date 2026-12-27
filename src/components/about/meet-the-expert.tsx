import { existsSync } from "node:fs";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import { trainers } from "@/components/home/trainers-data";
import { SectionReveal } from "./section-reveal";
import { MeetTheExpertInteractive } from "./meet-the-expert-interactive";

const aboutImages = {
  faisal: "/images/about/meet-the-expert/faisal-al-harbi.webp",
  saad: "/images/about/meet-the-expert/saad-al-otaibi.webp",
  omar: "/images/about/meet-the-expert/omar-haddad.webp",
  majed: "/images/about/meet-the-expert/majed-al-shehri.webp",
  yousef: "/images/about/meet-the-expert/yousef-al-dosari.webp",
} as const;

export function MeetTheExpert({ locale }: { locale: AppLocale }) {
  const imagesAvailable = Object.fromEntries(
    Object.entries(aboutImages).map(([id, image]) => [
      id,
      existsSync(path.join(process.cwd(), "public", image.slice(1))),
    ]),
  );
  const coaches = trainers.map((trainer) => ({
    ...trainer,
    image: aboutImages[trainer.id],
  }));
  return (
    <SectionReveal className="about-expert-reveal">
      <MeetTheExpertInteractive coaches={coaches} imagesAvailable={imagesAvailable} locale={locale} />
    </SectionReveal>
  );
}
