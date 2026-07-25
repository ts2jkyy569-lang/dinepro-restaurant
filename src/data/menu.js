import steak from "../assets/images/steak.webp";
import pasta from "../assets/images/pasta.webp";
import seafood from "../assets/images/seafood.webp";
import burger from "../assets/images/burger.webp";
import alfredo from "../assets/images/alfredo.webp";
import dessert from "../assets/images/dessert.webp";

const menu = [
  {
    id: 1,
    name: "Grilled Steak",
    category: "Main",
    price: "$35",
    rating: 5,
    image: steak,
    description: "Premium grilled steak served with vegetables."
  },
  {
    id: 2,
    name: "Italian Pasta",
    category: "Main",
    price: "$22",
    rating: 5,
    image: pasta,
    description: "Fresh handmade pasta with creamy sauce."
  },
  {
    id: 3,
    name: "Seafood Deluxe",
    category: "Seafood",
    price: "$40",
    rating: 5,
    image: seafood,
    description: "Fresh seafood prepared by our chef."
  },
  {
    id: 4,
    name: "Signature Burger",
    category: "Burger",
    price: "$18",
    rating: 4,
    image: burger,
    description: "Double beef burger with cheese."
  },
  {
    id: 5,
    name: "Chicken Alfredo",
    category: "Main",
    price: "$24",
    rating: 5,
    image: alfredo,
    description: "Creamy Alfredo pasta with grilled chicken."
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "Dessert",
    price: "$12",
    rating: 5,
    image: dessert,
    description: "Rich chocolate dessert with molten center."
  }
];

export default menu;