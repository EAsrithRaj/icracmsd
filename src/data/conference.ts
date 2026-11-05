export const conference = {
  acronym: "ICRACMSD-2026",
  title:
    "International Conference on Recent Advances in Chemical Science, Materials for Sustainable Development",
  department: "Department of Chemistry, Anurag University",
  dates: "18–19 December 2026",
  location: "Anurag University, Hyderabad, Telangana, India",
  timezone: "Asia/Kolkata",
};

export interface ProgrammeOutcome {
  number: string;
  title: string;
  description?: string;
}

export const programmeOutcomes: readonly ProgrammeOutcome[] = [
  {
    number: "01",
    title: "Awareness Towards Sustainable Development Goals (SDGs)",
  },
  {
    number: "02",
    title: "Exchange of Recent Scientific Knowledge",
  },
  {
    number: "03",
    title: "Promotion of Interdisciplinary Research",
  },
  {
    number: "04",
    title: "Industry–Academia Interaction",
  },
];
