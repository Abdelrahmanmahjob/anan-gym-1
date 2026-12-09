import { existsSync } from "node:fs";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import { classCards } from "./classes-data";
import { ClassesInteractive } from "./classes-interactive";

export function Classes({ locale }: { locale: AppLocale }) {
  const imagesAvailable = Object.fromEntries(
    classCards.map(({ id, image }) => [
      id,
      existsSync(path.join(process.cwd(), "public", image.slice(1))),
    ]),
  );

  return <ClassesInteractive imagesAvailable={imagesAvailable} locale={locale} />;
}
