export type Speaker = {
  name: string;
  role?: string;
  organisation: string[];
  status: 'Keynote Speaker' | 'Invited Speaker';
};

// Order supplied by the organisers: Japan, China, Taiwan, South Korea, Sai, VP.
export const speakers: Speaker[] = [
  {
    name: 'Prof. Mitsumata Tetsu',
    organisation: ['Niigata University, Faculty of Engineering', 'Niigata City, 950-2181, Japan'],
    status: 'Invited Speaker',
  },
  {
    name: 'Prof. Z. Conrad Zhang',
    role: 'Chinese Central Government “Thousand Talent” expert',
    organisation: ['Dalian Institute of Chemical Physics', 'Chinese Academy of Sciences', 'Dalian, China (116023)'],
    status: 'Invited Speaker',
  },
  {
    name: 'Dr. Anren Hu',
    role: 'Professor',
    organisation: ['Tzu Chi University', 'Taiwan'],
    status: 'Invited Speaker',
  },
  {
    name: 'Dr. G. Gangaraju',
    role: 'Professor',
    organisation: ['Chung-Ang University', 'South Korea'],
    status: 'Keynote Speaker',
  },
  {
    name: 'Dr. A. S. S. Sainath',
    role: 'Chief Scientist and Head of the Safety Cell',
    organisation: ['Indan Institute of Chemical Technology', 'Hyderabad, India'],
    status: 'Invited Speaker',
  },
  {
    name: 'Dr. A. V. S. S. Prasad',
    role: 'Vice-President',
    organisation: ['Shilpa Pharma Life Sciences'],
    status: 'Invited Speaker',
  },
];

export const speakerGroups = [
  { status: 'Keynote Speaker' as const, label: 'Keynote Speaker' },
  { status: 'Invited Speaker' as const, label: 'Invited Speakers' },
];
