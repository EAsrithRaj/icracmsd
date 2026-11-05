export type ProgrammeKind =
  | "registration"
  | "opening"
  | "break"
  | "keynote"
  | "lunch"
  | "oral"
  | "invited"
  | "poster"
  | "valedictory"
  | "certificates";

export type ProgrammeItem = {
  time: string;
  title: string;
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
      { time: "09:00 AM – 10:00 AM", title: "Registration" },
      { time: "10:00 AM – 11:00 AM", title: "Inaugural Session" },
      { time: "11:00 AM – 11:30 AM", title: "Tea Break" },
      { time: "11:30 AM – 1:00 PM", title: "Keynote Lecture" },
      { time: "1:00 PM – 2:00 PM", title: "Lunch" },
      { time: "2:00 PM – 3:00 PM", title: "Oral Presentations" },
      { time: "3:00 PM – 3:15 PM", title: "Tea Break" },
      { time: "3:15 PM – 4:15 PM", title: "Invited Lecture-1" },
      { time: "4:15 PM – 5:00 PM", title: "Poster Presentations" },
    ],
  },
  {
    id: "day-two",
    label: "Day 2",
    date: "19 December 2026",
    items: [
      { time: "9:00 AM – 10:00 AM", title: "Invited Lecture-2" },
      { time: "10:00 AM – 11:00 AM", title: "Invited Lecture-3" },
      { time: "11:00 AM – 11:15 AM", title: "Tea Break" },
      // The duplicated Invited Lecture-3 is retained exactly as supplied in the brochure.
      { time: "11:15 AM – 12:15 PM", title: "Invited Lecture-4" },
      { time: "12:15 PM – 1:00 PM", title: "Poster Presentations" },
      { time: "1:00 PM – 2:00 PM", title: "Lunch" },
      { time: "2:00 PM – 3:00 PM", title: "Oral Presentations" },
      { time: "3:00 PM – 3:15 PM", title: "Tea Break" },
      { time: "3:15 PM – 4:15 PM", title: "Valedictory" },
      { time: "4:15 PM – 5:00 PM", title: "Distribution of Certificates" },
    ],
  },
];
