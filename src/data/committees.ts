export type Official = {
  name: string;
  role: string;
  affiliation: string;
  phone?: string;
};

export const conferenceLeadership: Official[] = [
  {
    name: 'Dr. E. Laxminarayana',
    role: 'Convener',
    affiliation: 'Anurag University',
    phone: '9989291441',
  },
  {
    name: 'Dr. R. Kishore',
    role: 'Organizing Secretary',
    affiliation: 'Department of Chemistry, Anurag University',
    phone: '9492180096',
  },
];

export const committees: Array<{ title: string; description: string }> = [];
