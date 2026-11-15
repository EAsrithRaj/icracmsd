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
    photo: "/speakers/Prof. Mitsumata Tetsu Niigata .jpeg",
  },
  {
    name: "Prof. Z. Conrad Zhang",
    organisation: ["Dalian Institute of Chemical Physics", "China"],
    photo: "/speakers/Prof. Z. Conrad Zhang Dalian .jpeg",
  },
  {
    name: "Dr. Anren Hu",
    organisation: ["Tzu Chi University", "Taiwan"],
    photo: "/speakers/Dr. Anren Hu Tzu Chi .jpeg",
  },
  {
    name: "Dr. Beeraiah Baire",
    organisation: ["Indian Institute of Technology Madras", "Chennai, India"],
    photo: "/speakers/beeraiah baire.jpeg",
  },
  {
    name: "Dr. G. Gangaraju",
    organisation: ["Chung-Ang University", "South Korea"],
    photo: "/speakers/Dr. G. Gangaraju .png",
  },
  {
    name: "Dr. A. V. S. Sainath",
    role: "Chief Scientist and Head of the Safety Cell",
    organisation: ["Indian Institute of Chemical Technology", "India"],
    photo: "/speakers/Dr. A. S. S. Sainath .jpg",
  },
  {
    name: "Dr. A. V. S. S. Prasad",
    role: "Vice-President",
    organisation: ["Shilpa Pharma Life Sciences"],
    photo: "/speakers/Dr. A. V. S. S. Prasad .jpeg",
  },
  {
    name: "Dr. Himanshu Agarwal",
    role: "Editor",
    organisation: ["Asian Journal of Chemistry"],
    photo: "/speakers/Dr. Himanshu Agarwal .jpg",
  },
  {
    name: "Dr. K. Suresh Babu",
    role: "Chief Scientist",
    organisation: ["IICT, Hyderabad"],
    photo: "/speakers/Dr. K. Suresh Babu .jpg",
  },
  {
    name: "Dr. Koya Prabhakara Rao",
    role: "Professor",
    organisation: ["Vignan University, Guntur"],
    photo: "/speakers/Dr. Koya Prabhakara Rao.jpeg",
  },
];
