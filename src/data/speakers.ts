export type Speaker = {
  name: string;
  role?: string;
  organisation: string[];
  status: 'Speaker';
};

// Order supplied by the organisers: Japan, China, Taiwan, South Korea, Sai, VP.
export const speakers: Speaker[] = [
  {
    name: 'Prof. Mitsumata Tetsu',
    organisation: ['Niigata University, Faculty of Engineering', 'Japan'],
    status: 'Speaker',
  },
  {
    name: 'Prof. Z. Conrad Zhang',
    organisation: ['Dalian Institute of Chemical Physics', 'China'],
    status: 'Speaker',
  },
  {
    name: 'Dr. Anren Hu',
    organisation: ['Tzu Chi University', 'Taiwan'],
    status: 'Speaker',
  },
  {
    name: 'Dr. G. Gangaraju',
    organisation: ['Chung-Ang University', 'South Korea'],
    status: 'Speaker',
  },
  {
    name: 'Dr. A. S. S. Sainath',
    role: 'Chief Scientist and Head of the Safety Cell',
    organisation: ['Indan Institute of Chemical Technology', 'India'],
    status: 'Speaker',
  },
  {
    name: 'Dr. A. V. S. S. Prasad',
    role: 'Vice-President',
    organisation: ['Shilpa Pharma Life Sciences'],
    status: 'Speaker',
  },
  {
    name: 'Dr. Himanshu Agarwal',
    organisation: ['Editor, Asian Journal of Chemistry'],
    status: 'Speaker',
  },
  {
    name: 'Dr. K. Suresh Babu',
    role: 'Chief Scientist',
    organisation: ['IICT, Hyderabad'],
    status: 'Speaker',
  },
];

export const speakerGroups = [
  { status: 'Speaker' as const, label: 'Speaker' },
];
