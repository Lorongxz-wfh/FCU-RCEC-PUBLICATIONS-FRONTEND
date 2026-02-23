import { apiGet } from "@/lib/api";

export type Health = { status: string };

export function getHealth() {
  return apiGet<Health>("/api/health");
}
