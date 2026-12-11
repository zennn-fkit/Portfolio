import type { Locale } from "@/components/LanguageProvider";
import { cvData, type CvData } from "@/data/cv";
import { cvDataId } from "@/data/cv.id";

export function getCvData(locale: Locale): CvData {
  return locale === "id" ? cvDataId : cvData;
}
