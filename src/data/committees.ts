export type Official = {
  name: string;
  role: string;
  affiliation: string;
  phone?: string;
};

export type CommitteeGroup = {
  id: string;
  label: string;
  variant: 'leadership' | 'members' | 'list';
  members: Array<{ name: string; affiliation?: string }>;
};

export const convener: Official = {
  name: 'Dr. E. Laxminarayana',
  role: 'Convener',
  affiliation: 'Professor of Chemistry, Anurag University',
  phone: '9989291441',
};

export const organizingSecretary: Official = {
  name: 'Dr. R. Kishore',
  role: 'Organizing Secretary',
  affiliation: 'Assistant Professor, Department of Chemistry, Anurag University',
  phone: '9492180096',
};

export const conferenceLeadership: Official[] = [convener, organizingSecretary];

export const committeeGroups: CommitteeGroup[] = [
  {
    id: 'chief-patron',
    label: 'Chief Patron',
    variant: 'leadership',
    members: [
      { name: 'Dr. P. Rajeshwar Reddy, MLA', affiliation: 'Chairman, Anurag University' },
      { name: 'Mrs. S. Neelima', affiliation: 'CEO, Anurag University' },
    ],
  },
  {
    id: 'patrons',
    label: 'Patrons',
    variant: 'leadership',
    members: [
      { name: 'Dr. U. B. Desai', affiliation: 'Chancellor, Anurag University' },
      { name: 'Dr. Archana Mantri', affiliation: 'Vice-Chancellor, Anurag University' },
    ],
  },
  {
    id: 'conference-chair',
    label: 'Conference Chair',
    variant: 'leadership',
    members: [
      { name: 'Dr. Savita Belwal', affiliation: 'Professor & Head, Department of Chemistry, Anurag University' },
    ],
  },
  {
    id: 'convener',
    label: 'Convener',
    variant: 'leadership',
    members: [{ name: convener.name, affiliation: convener.affiliation }],
  },
  {
    id: 'organizing-secretary',
    label: 'Organizing Secretary',
    variant: 'leadership',
    members: [{ name: organizingSecretary.name, affiliation: organizingSecretary.affiliation }],
  },
  {
    id: 'advisory-committee',
    label: 'Advisory Committee',
    variant: 'members',
    members: [
      { name: 'Prof. V. Vijaya Kumar', affiliation: 'Dean, School of Engineering, Anurag University' },
      { name: 'Prof. M. Mutha Reddy', affiliation: 'Dean, Examinations, Anurag University' },
      { name: 'Prof. V. Srinivas Rao', affiliation: 'Dean, Student Affairs, Anurag University' },
      { name: 'Dr. K. Srinivasa Chalapathi', affiliation: 'Associate Dean, School of Engineering, Anurag University' },
      { name: 'Dr. B. Venkateswar Rao', affiliation: 'Assistant Professor' },
      { name: 'Dr. A. Swathi', affiliation: 'Assistant Professor' },
      { name: 'Dr. S. Shankar', affiliation: 'Assistant Professor' },
      { name: 'Dr. Srinivas Bathini', affiliation: 'Assistant Professor' },
    ],
  },
  {
    id: 'organising-committee',
    label: 'Organising Committee',
    variant: 'members',
    members: [
      { name: 'Dr. G. Mallesham', affiliation: 'Assistant Professor' },
      { name: 'Mr. Gaurav Singh', affiliation: 'Assistant Professor' },
      { name: 'Dr. M. Pradeep Kumar', affiliation: 'Assistant Professor' },
      { name: 'Dr. Ravi', affiliation: 'Assistant Professor' },
      { name: 'Dr. Challa Pradeep', affiliation: 'Assistant Professor' },
      { name: 'Dr. B. Saikrishna', affiliation: 'Assistant Professor' },
      { name: 'Dr. K. Sandhya', affiliation: 'Assistant Professor' },
      { name: 'Mr. B. Kiran Kumar', affiliation: 'Assistant Professor' },
      { name: 'Mr. Raju Mukkisa', affiliation: 'Assistant Professor' },
      { name: 'Mrs. K. Maheshwari' },
    ],
  },
  {
    id: 'scientific-advisory-committee',
    label: 'Scientific Advisory Committee',
    variant: 'list',
    members: [
      { name: 'Dr. Thomas George Back', affiliation: 'University of Calgary' },
      { name: 'Prof. Mitsumata Tetsu', affiliation: 'Niigata University, Japan' },
      { name: 'Dr. Anren Hu', affiliation: 'Tzu Chi University, Hualien City, Taiwan' },
      { name: 'Dr. Ramesh Kumar Chowdari', affiliation: 'Marie Curie Fellow, University of Graz, Austria' },
      { name: 'Dr. Putrakumar Balla', affiliation: 'Chungnam National University, South Korea' },
      { name: 'Dr. Kummara', affiliation: 'Yeungnam University, South Korea' },
      { name: 'Dr. Evangeline Amor', affiliation: 'University of the Philippines Diliman' },
      { name: 'Dr. Raghu Chitta', affiliation: 'Professor, NITW' },
      { name: 'Dr. Umesh Kumar', affiliation: 'Vice-Chancellor, Satavahana University, Karimnagar' },
      { name: 'Dr. M. Jaipal Reddy', affiliation: 'Dean, Faculty of Science, Palamuru University' },
      { name: 'Dr. M. Thirumala Chary', affiliation: 'JNTU Hyderabad' },
      { name: 'Dr. B. Sathyanarayana', affiliation: 'JNTU Hyderabad' },
      { name: 'Dr. B. Yadagiri', affiliation: 'Osmania University' },
    ],
  },
];
