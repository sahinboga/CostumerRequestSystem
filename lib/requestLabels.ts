import type { Language } from "@/types";
import type { RequestCategory, RequestStatus } from "@/types";
import { getTranslations } from "@/lib/translations";

const categoryKeys: Record<RequestCategory, keyof ReturnType<typeof getTranslations>> = {
  technical: "categoryTechnical",
  billing: "categoryBilling",
  support: "categorySupport",
  other: "categoryOther",
};

const statusKeys: Record<RequestStatus, keyof ReturnType<typeof getTranslations>> = {
  pending: "statusPending",
  in_progress: "statusInProgress",
  resolved: "statusResolved",
  rejected: "statusRejected",
};

export function getCategoryLabel(category: RequestCategory, lang: Language): string {
  const t = getTranslations(lang);
  return t[categoryKeys[category]];
}

export function getStatusLabel(status: RequestStatus, lang: Language): string {
  const t = getTranslations(lang);
  return t[statusKeys[status]];
}
