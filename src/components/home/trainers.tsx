import { existsSync } from "node:fs";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import { trainers } from "./trainers-data";
import { TrainersInteractive } from "./trainers-interactive";

export function Trainers({ locale }: { locale: AppLocale }) {
  const imagesAvailable = Object.fromEntries(
    trainers.map(({ id, image }) => [
      id,
      existsSync(path.join(process.cwd(), "public", image.slice(1))),
    ]),
  );

  return <TrainersInteractive imagesAvailable={imagesAvailable} locale={locale} />;
}
