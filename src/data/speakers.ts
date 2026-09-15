export type Speaker = {
  name: string;
  role: string;
  organisation: string;
  status: 'Keynote Speaker' | 'Invited Speaker';
};

export const speakers: Speaker[] = [
  {
    name: 'Dr. G. Gangaraju',
    role: 'Professor',
    organisation: 'Chung-Ang University, South Korea',
    status: 'Keynote Speaker',
  },
  {
    name: 'Dr. A. V. S. S. Prasad',
    role: 'Vice Chancellor',
    organisation: 'Shilpa Pharma Life Sciences',
    status: 'Invited Speaker',
  },
];

export const speakerGroups = [
  { status: 'Keynote Speaker' as const, label: 'Keynote Speaker' },
  { status: 'Invited Speaker' as const, label: 'Invited Speaker' },
];
