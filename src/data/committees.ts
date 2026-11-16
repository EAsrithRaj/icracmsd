export type Official = {
  name: string;
  role: string;
  affiliation: string;
  phone?: string | undefined;
  email?: string | undefined;
  photo?: string | undefined;
};

export type CommitteeMember = {
  name: string;
  affiliation?: string | undefined;
  photo?: string | undefined;
};

export type CommitteeGroup = {
  id: string;
  label: string;
  variant: "leadership" | "members" | "list";
  members: CommitteeMember[];
};

export const organizingSecretary: Official = {
  name: "Dr. R. Kishore",
  role: "Organizing Secretary",
  affiliation: "Assistant Professor, Department of Chemistry, Anurag University",
  email: "icracmsd@gmail.com",
  photo: "/committee/Dr. R. Kishore.jpg",
};

export const convener: Official = {
  name: "Dr. E. Laxminarayana",
  role: "Convener",
  affiliation: "Professor & Chairman, BoS in Chemistry, Anurag University",
  email: "icracmsd@gmail.com",
  photo: "/committee/Dr. E. Laxminarayana.jpg",
};

export const conferenceLeadership: Official[] = [organizingSecretary, convener];

export const committeeGroups: CommitteeGroup[] = [
  {
    id: "chief-patron",
    label: "Chief Patron",
    variant: "leadership",
    members: [
      {
        name: "Dr. P. Rajeshwar Reddy, MLA",
        affiliation: "Chairman, Anurag University",
        photo: "/committee/Dr. P. Rajeshwar.jpg",
      },
      {
        name: "Mrs. S. Neelima",
        affiliation: "CEO, Anurag University",
        photo: "/committee/Mrs. S. Neelima.jpg",
      },
    ],
  },
  {
    id: "patrons",
    label: "Patrons",
    variant: "leadership",
    members: [
      {
        name: "Dr. U. B. Desai",
        affiliation: "Chancellor, Anurag University",
        photo: "/committee/Dr. U. B. Desai .jpg",
      },
      {
        name: "Dr. Archana Mantri",
        affiliation: "Vice-Chancellor, Anurag University",
        photo: "/committee/Dr. Archana Mantri .jpg",
      },
      {
        name: "Prof. Ch. Gopal Reddy",
        affiliation: "Registrar, Anurag University",
        photo: "/committee/Prof. Ch. Gopal Reddy.jpg",
      },
    ],
  },
  {
    id: "advisory-committee",
    label: "Advisory Committee",
    variant: "members",
    members: [
      {
        name: "Prof. V. Vijaya Kumar",
        affiliation: "Dean, School of Engineering, Anurag University",
        photo: "/committee/Prof. V. Vijaya Kumar.jpg",
      },
      {
        name: "Prof. M. Mutha Reddy",
        affiliation: "Dean, Examinations, Anurag University",
        photo: "/committee/Prof. M. Mutha Reddy .jpg",
      },
      {
        name: "Prof. V. Srinivas Rao",
        affiliation: "Dean, Student Affairs, Anurag University",
        photo: "/committee/Prof. V. Srinivas Rao.jpg",
      },
      {
        name: "Dr. K. Srinivasa Chalapathi",
        affiliation: "Associate Dean, School of Engineering, Anurag University",
        photo: "/committee/Dr. K. Srinivasa Chalapathi.jpg",
      },
    ],
  },
  {
    id: "conference-chair",
    label: "Conference Chair",
    variant: "leadership",
    members: [
      {
        name: "Dr. Savita Belwal",
        affiliation: "Professor & Head, Department of Chemistry, Anurag University",
        photo: "/committee/Dr. Savita Belwal .jpg",
      },
    ],
  },
  {
    id: "convener",
    label: "Convener",
    variant: "leadership",
    members: [{ name: convener.name, affiliation: convener.affiliation, photo: convener.photo }],
  },
  {
    id: "organizing-secretary",
    label: "Organizing Secretary",
    variant: "leadership",
    members: [
      {
        name: organizingSecretary.name,
        affiliation: organizingSecretary.affiliation,
        photo: organizingSecretary.photo,
      },
    ],
  },
  {
    id: "organising-committee",
    label: "Organising Committee",
    variant: "members",
    members: [
      { name: "Dr. B. Venkateswar Rao", affiliation: "Assistant Professor" },
      { name: "Dr. A. Swathi", affiliation: "Assistant Professor" },
      { name: "Dr. S. Shankar", affiliation: "Assistant Professor" },
      { name: "Dr. Srinivas Bathini", affiliation: "Associate Professor" },
      { name: "Dr. G. Mallesham", affiliation: "Assistant Professor" },
      { name: "Mr. Gaurav Singh", affiliation: "Assistant Professor" },
      { name: "Dr. M. Pradeep Kumar", affiliation: "Assistant Professor" },
      { name: "Dr. D. Ravi Kumar", affiliation: "Assistant Professor" },
      { name: "Dr. Challa Pradeep", affiliation: "Assistant Professor" },
      { name: "Dr. B. Saikrishna", affiliation: "Assistant Professor" },
      { name: "Dr. K. Sandhya", affiliation: "Assistant Professor" },
      { name: "Mr. B. Kiran Kumar", affiliation: "Assistant Professor" },
      { name: "Mr. Raju Mukkisa", affiliation: "Assistant Professor" },
      { name: "Mrs. K. Maheshwari" },
    ],
  },
  {
    id: "scientific-advisory-committee",
    label: "Scientific Advisory Committee",
    variant: "list",
    members: [
      { name: "Prof. Mitsumata Tetsu", affiliation: "Niigata University, Japan" },
      { name: "Dr. Anren Hu", affiliation: "Tzu Chi University, Hualien City, Taiwan" },
      { name: "Dr. Richa Singh", affiliation: "University College, Dublin, Irland" },
      {
        name: "Dr. Ramesh Kumar Chowdari",
        affiliation: "Marie Curie Fellow, University of Graz, Austria",
      },
      { name: "Dr. Putra Kumar Balla", affiliation: "Chungnam National University, South Korea" },
      { name: "Dr. Evangeline Amor", affiliation: "University of the Philippines Diliman" },
      { name: "Dr. Priyani A. Paranagama", affiliation: "University of Kelaniya, Srilanka" },
      { name: "Dr. Espenti Chandrasekhar", affiliation: "Yeungnam University, South Korea" },
      { name: "Dr. Raghu Chitta", affiliation: "Professor, NITW" },
      { name: "Dr. Merhawi. A. Gebreyesus", affiliation: "Aksun University Ethiopia" },
      { name: "Dr. M. Jaipal Reddy", affiliation: "Dean, Faculty of Science, Palamuru University" },
      { name: "Dr. M. Thirumala Chary", affiliation: "JNTU Hyderabad" },
      { name: "Dr. B. Sathyanarayana", affiliation: "JNTU Hyderabad" },
      { name: "Dr. B. Yadagiri", affiliation: "Osmania University" },
      { name: "Dr. B. P. Muralidhar Reddy", affiliation: "Osmania University" },
      { name: "Dr. Ch. Venkata Ramana Reddy", affiliation: "JNTU Hyderabad" },
      { name: "Dr. Someshwar Pola", affiliation: "Osmania University" },
      { name: "Dr. D. Nagaraju", affiliation: "Vignan's University Hyderabad Campus" },
      { name: "Dr. P. Aparna", affiliation: "JNTU Hyderabad" },
    ],
  },
];
