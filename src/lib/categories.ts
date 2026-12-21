export const CATEGORIES = [
  "Threat Intelligence",
  "AI Security",
  "Network Security",
  "Cloud Security",
  "Security Operations (SOC)",
  "Vulnerability Management",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ResourceOrigin = "verified" | "sample";

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: Category;
  source: string;
  url: string;
  origin: ResourceOrigin;
  tags: string[];
}
