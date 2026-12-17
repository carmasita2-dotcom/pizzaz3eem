// Stable slugs aligned by index with i18n `services.items` order.
export const SERVICE_SLUGS = [
  "financial-advisory",
  "management-consultancy",
  "legal-advisory",
  "financing-consultations",
  "real-estate-loans",
  "feasibility-studies",
  "commercial-collection",
  "project-asset-management",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function getServiceIndex(slug: string): number {
  return SERVICE_SLUGS.indexOf(slug as ServiceSlug);
}
