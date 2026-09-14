export type ProgrammeKind =
  | 'registration'
  | 'opening'
  | 'break'
  | 'keynote'
  | 'lunch'
  | 'oral'
  | 'invited'
  | 'poster'
  | 'valedictory'
  | 'certificates';

export type ProgrammeItem = {
  time: string;
  title: string;
  kind: ProgrammeKind;
};

export type ProgrammeDay = {
  id: 'day-one' | 'day-two';
  label: string;
  date: string;
  items: ProgrammeItem[];
};

export const programme: ProgrammeDay[] = [
  {
    id: 'day-one',
    label: 'Day 1',
    date: '18 December 2026',
    items: [
      { time: '09:00 AM – 10:00 AM', title: 'Registration', kind: 'registration' },
      { time: '10:00 AM – 11:00 AM', title: 'Inaugural Session', kind: 'opening' },
      { time: '11:00 AM – 11:30 AM', title: 'Tea Break', kind: 'break' },
      { time: '11:30 AM – 1:00 PM', title: 'Keynote Lecture', kind: 'keynote' },
      { time: '1:00 PM – 2:00 PM', title: 'Lunch', kind: 'lunch' },
      { time: '2:00 PM – 3:00 PM', title: 'Oral Presentations', kind: 'oral' },
      { time: '3:00 PM – 3:15 PM', title: 'Tea Break', kind: 'break' },
      { time: '3:15 PM – 4:15 PM', title: 'Invited Lecture-1', kind: 'invited' },
      { time: '4:15 PM – 5:00 PM', title: 'Poster Presentations', kind: 'poster' },
    ],
  },
  {
    id: 'day-two',
    label: 'Day 2',
    date: '19 December 2026',
    items: [
      { time: '9:00 AM – 10:00 AM', title: 'Invited Lecture-2', kind: 'invited' },
      { time: '10:00 AM – 11:00 AM', title: 'Invited Lecture-3', kind: 'invited' },
      { time: '11:00 AM – 11:15 AM', title: 'Tea Break', kind: 'break' },
      // The duplicated Invited Lecture-3 is retained exactly as supplied in the brochure.
      { time: '11:15 AM – 12:15 PM', title: 'Invited Lecture-3', kind: 'invited' },
      { time: '12:15 PM – 1:00 PM', title: 'Poster Presentations', kind: 'poster' },
      { time: '1:00 PM – 2:00 PM', title: 'Lunch', kind: 'lunch' },
      { time: '2:00 PM – 3:00 PM', title: 'Oral Presentations', kind: 'oral' },
      { time: '3:00 PM – 3:15 PM', title: 'Tea Break', kind: 'break' },
      { time: '3:15 PM – 4:15 PM', title: 'Valedictory', kind: 'valedictory' },
      { time: '4:15 PM – 5:00 PM', title: 'Distribution of Certificates', kind: 'certificates' },
    ],
  },
];