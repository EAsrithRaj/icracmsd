export type Speaker = {
  name: string;
  role?: string;
  organisation: string[];
};

// Order supplied by the organisers: Japan, China, Taiwan, South Korea, Sai, VP.
export const speakers: Speaker[] = [
  {
    name: 'Prof. Mitsumata Tetsu',
    organisation: ['Niigata University, Faculty of Engineering', 'Japan'],
  },
  {
    name: 'Prof. Z. Conrad Zhang',
    organisation: ['Dalian Institute of Chemical Physics', 'China'],
  },
  {
    name: 'Dr. Anren Hu',
    organisation: ['Tzu Chi University', 'Taiwan'],
  },
  {
    name: 'Dr. G. Gangaraju',
    organisation: ['Chung-Ang University', 'South Korea'],
  },
  {
    name: 'Dr. A. S. S. Sainath',
    role: 'Chief Scientist and Head of the Safety Cell',
    organisation: ['Indan Institute of Chemical Technology', 'India'],
  },
  {
    name: 'Dr. A. V. S. S. Prasad',
    role: 'Vice-President',
    organisation: ['Shilpa Pharma Life Sciences'],
  },
  {
    name: 'Dr. Himanshu Agarwal',
    organisation: ['Editor, Asian Journal of Chemistry'],
  },
  {
    name: 'Dr. K. Suresh Babu',
    role: 'Chief Scientist',
    organisation: ['IICT, Hyderabad'],
  },
];
