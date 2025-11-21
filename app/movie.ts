import care from "@/assets/images/take care.png";
import strange from "@/assets/images/stranger.png";
import edwall from "@/assets/images/edwall.png";

// interface prod {
//   id: number;
//   name: string;
//   price: string;
//   image: string;
// }

type move = {
  id: number;
  title: string;
  year: string;
  image: string;
};

const movie: move[] = [
  {
    id: 1,
    title: "Take Care of You",
    year: "Admina Thembi",
    image: care,
  },
  {
    id: 2,
    title: "The stranger inside You",
    year: "Jeane Lebras",
    image: strange,
  },
  {
    id: 3,
    title: "Edwall of Beauty mind",
    year: "Jacob Givson",
    image: edwall,
  },
  {
    id: 4,
    title: "Edwall of Beauty mind",
    year: "Jacob Givson",
    image: edwall,
  },
  
];

export default movie;
