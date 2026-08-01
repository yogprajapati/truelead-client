export const SECTORS = ["IT", "Manufacturing", "Finance", "Healthcare", "Others"] as const;

export type Sector = (typeof SECTORS)[number];

// Sentinel value shared by both the sector select and every sub-sector
// list below. Picking it (for sector OR sub-sector) reveals a free-text
// input, and the typed text is what actually gets submitted — never the
// literal word "Others".
export const OTHERS_VALUE = "Others" as const;

// Every sector's sub-sector dropdown always ends with OTHERS_VALUE, so a
// custom sub-sector can always be entered regardless of which sector was
// picked. Add every sector's fixed sub-sector options here — form code
// reads this table generically and must never special-case a sector by
// name (e.g. no `if (sector === "IT")`).
export const SECTOR_SUB_SECTORS: Record<Sector, readonly string[]> = {
  IT: ["Product-Based", "Service-Based", OTHERS_VALUE],
  Manufacturing: ["Discrete Manufacturing", "Process Manufacturing", OTHERS_VALUE],
  Finance: ["Banking", "Insurance", "Investment/Wealth Management", OTHERS_VALUE],
  Healthcare: ["Hospital/Clinical Care", "Pharmaceuticals", "Health-Tech", OTHERS_VALUE],
  Others: [OTHERS_VALUE],
};
