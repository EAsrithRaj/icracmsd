export type ProgrammeKind =
  "general" | "break" | "discussion" | "keynote" | "invited" | "technical";

export type ProgrammeItem = {
  time: string;
  title: string;
  session?: string;
  speaker?: string;
  subtitle?: string;
  kind: ProgrammeKind;
};

export type ProgrammeDay = {
  id: "day-one" | "day-two";
  label: string;
  date: string;
  items: ProgrammeItem[];
};

export const programme: ProgrammeDay[] = [
  {
    id: "day-one",
    label: "Day 1",
    date: "18 December 2026",
    items: [
      {
        time: "08:45–09:30 AM",
        title: "Registration",
        kind: "general",
      },
      {
        time: "09:30–10:45 AM",
        title: "Inaugural Ceremony",
        kind: "general",
      },
      {
        time: "10:45–11:00 AM",
        title: "Tea Break",
        kind: "break",
      },
      {
        time: "11:00–11:40 AM",
        session: "Session I",
        title: "International Keynote Lecture I",
        speaker: "Prof. Z. Conrad Zhang",
        kind: "keynote",
      },
      {
        time: "11:40–11:45 AM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "11:45 AM–12:25 PM",
        session: "Session II",
        title: "International Keynote Lecture II",
        speaker: "Prof. Mitsumata Tetsu",
        kind: "keynote",
      },
      {
        time: "12:25–12:30 PM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "12:30–01:30 PM",
        title: "Lunch and Networking",
        kind: "break",
      },
      {
        time: "01:30–02:15 PM",
        session: "Session III",
        title: "Invited Lecture I",
        speaker: "Dr. Beeraiah Baire",
        kind: "invited",
      },
      {
        time: "02:15–02:30 PM",
        title: "Discussion and Interaction",
        kind: "discussion",
      },
      {
        time: "02:30–03:00 PM",
        session: "Session IV",
        title: "Invited Lecture II",
        speaker: "Dr. Himanshu Agrawal",
        kind: "invited",
      },
      {
        time: "03:00–03:15 PM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "03:15–03:30 PM",
        title: "Tea Break",
        kind: "break",
      },
      {
        time: "03:30–04:45 PM",
        session: "Session V",
        title: "Parallel Technical Sessions",
        subtitle: "Oral & Paper Poster Presentations",
        kind: "technical",
      },
    ],
  },
  {
    id: "day-two",
    label: "Day 2",
    date: "19 December 2026",
    items: [
      {
        time: "09:30–10:15 AM",
        session: "Session VI",
        title: "Invited Lecture III",
        speaker: "Dr. G. Gangaraju",
        kind: "invited",
      },
      {
        time: "10:15–10:30 AM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "10:30–11:15 AM",
        session: "Session VII",
        title: "Invited Lecture IV",
        speaker: "Dr. A. V. S. Sainath",
        kind: "invited",
      },
      {
        time: "11:15–11:30 AM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "11:30–11:45 AM",
        title: "Tea Break",
        kind: "break",
      },
      {
        time: "11:45 AM–12:30 PM",
        session: "Session VIII",
        title: "Invited Lecture V",
        speaker: "Dr. Koya Prabhakara Rao",
        kind: "invited",
      },
      {
        time: "12:30–12:45 PM",
        title: "Discussion and Q&A",
        kind: "discussion",
      },
      {
        time: "12:45–01:30 PM",
        title: "Lunch Break",
        kind: "break",
      },
      {
        time: "01:30–02:45 PM",
        session: "Session IX",
        title: "Parallel Technical Sessions",
        subtitle: "Oral & Poster Paper Presentations",
        kind: "technical",
      },
      {
        time: "02:45–03:00 PM",
        title: "Tea Break",
        kind: "break",
      },
    ],
  },
];
