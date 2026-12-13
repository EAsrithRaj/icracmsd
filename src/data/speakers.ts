export type Speaker = {
  name: string;
  role?: string;
  organisation: string[];
  photo?: string;
};

// Order supplied by the organisers: Japan, China, Taiwan, South Korea, Sai, VP.
export const speakers: Speaker[] = [
  {
    name: "Prof. Mitsumata Tetsu",
    organisation: ["Niigata University, Faculty of Engineering", "Japan"],
    photo: "/speakers/standardized/mitsumata-tetsu.jpg",
  },
  {
    name: "Prof. Z. Conrad Zhang",
    organisation: ["Dalian Institute of Chemical Physics", "China"],
    photo: "/speakers/standardized/z-conrad-zhang.jpg",
  },
  {
    name: "Dr. Anren Hu",
    organisation: ["Tzu Chi University", "Taiwan"],
    photo: "/speakers/standardized/anren-hu.jpg",
  },
  {
    name: "Dr. Beeraiah Baire",
    organisation: ["Indian Institute of Technology Madras", "Chennai, India"],
    photo: "/speakers/standardized/beeraiah-baire.jpg",
  },
  {
    name: "Dr. G. Gangaraju",
    organisation: ["Chung-Ang University", "South Korea"],
    photo: "/speakers/standardized/g-gangaraju.jpg",
  },
  {
    name: "Dr. A. V. S. Sainath",
    role: "Chief Scientist and Head of the Safety Cell",
    organisation: ["Indian Institute of Chemical Technology", "India"],
    photo: "/speakers/standardized/a-v-s-sainath.jpg",
  },
  {
    name: "Dr. A. V. S. S. Prasad",
    role: "Vice-President",
    organisation: ["Shilpa Pharma Life Sciences"],
    photo: "/speakers/standardized/a-v-s-s-prasad.jpg",
  },
  {
    name: "Dr. Himanshu Agarwal",
    role: "Editor",
    organisation: ["Asian Journal of Chemistry"],
    photo: "/speakers/standardized/himanshu-agarwal.jpg",
  },
  {
    name: "Dr. K. Suresh Babu",
    role: "Chief Scientist",
    organisation: ["IICT, Hyderabad"],
    photo: "/speakers/standardized/k-suresh-babu.jpg",
  },
  {
    name: "Dr. Koya Prabhakara Rao",
    role: "Professor",
    organisation: ["Vignan University, Guntur"],
    photo: "/speakers/standardized/koya-prabhakara-rao.jpg",
  },
];
