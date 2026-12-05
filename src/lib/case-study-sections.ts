export type CaseStudySection = {
  id: string;
  label: string;
  number: string;
};

export const DOMIS_SECTIONS: CaseStudySection[] = [
  { id: "hero", label: "Intro", number: "00" },
  { id: "overview", label: "Overview", number: "01" },
  { id: "users", label: "Users", number: "02" },
  { id: "challenge", label: "Principle", number: "03" },
  { id: "setup", label: "Home setup", number: "04" },
  { id: "items", label: "Item capture", number: "05" },
  { id: "tasks", label: "Video to task", number: "06" },
  { id: "triage", label: "Triage", number: "07" },
  { id: "results", label: "Results", number: "08" },
  { id: "next", label: "Next", number: "09" },
];

export const VIRDIO_SECTIONS: CaseStudySection[] = [
  { id: "hero", label: "Intro", number: "00" },
  { id: "problem", label: "Problem", number: "01" },
  { id: "insight", label: "Insight", number: "02" },
  { id: "solution", label: "Solution", number: "03" },
  { id: "role-impact", label: "Role & Impact", number: "04" },
];

export const OBSCURA_SECTIONS: CaseStudySection[] = [
  { id: "hero", label: "Intro", number: "00" },
  { id: "overview", label: "Overview", number: "01" },
  { id: "intent", label: "Intent", number: "02" },
  { id: "blueprint", label: "Ideation", number: "03" },
  { id: "prototyping", label: "Prototyping", number: "04" },
  { id: "exhibition", label: "Exhibition", number: "05" },
  { id: "press", label: "Press", number: "06" },
  { id: "reflection", label: "Reflection", number: "07" },
];

export const MEMORY_CARE_SECTIONS: CaseStudySection[] = [
  { id: "hero", label: "Intro", number: "00" },
  { id: "connection", label: "Connection", number: "01" },
  { id: "accessibility", label: "Adapting haptics", number: "02" },
  { id: "caregiver", label: "Caregiver", number: "03" },
  { id: "impact", label: "Impact", number: "04" },
  { id: "reflection", label: "Reflection", number: "05" },
];

/** Sheet keys that show a floating TOC. */
export const SHEET_SECTIONS: Record<string, CaseStudySection[]> = {
  domis: DOMIS_SECTIONS,
  virdio: VIRDIO_SECTIONS,
  obscura: OBSCURA_SECTIONS,
  "memory-care": MEMORY_CARE_SECTIONS,
};
