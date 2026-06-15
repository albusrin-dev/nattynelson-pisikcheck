import type { Address } from "@/types";

export function formatAddress(a: Address): string {
  const parts = [
    a.houseNumber,
    a.street,
    a.barangay,
    a.city,
    a.province,
    a.country,
  ].filter(Boolean);
  return parts.join(", ");
}
