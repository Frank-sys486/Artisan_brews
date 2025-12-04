import latteImg from "@assets/generated_images/latte_art_in_a_ceramic_cup.png";
import espressoImg from "@assets/generated_images/double_espresso_shot_with_rich_crema.png";
import croissantImg from "@assets/generated_images/golden_flaky_butter_croissant.png";
import beansImg from "@assets/generated_images/premium_roasted_coffee_beans.png";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "coffee" | "pastry" | "beans";
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Signature Latte",
    description: "Rich espresso with silky steamed milk and microfoam art.",
    price: 4.50,
    category: "coffee",
    image: latteImg
  },
  {
    id: 2,
    name: "Double Espresso",
    description: "A concentrated dose of our house blend with rich crema.",
    price: 3.00,
    category: "coffee",
    image: espressoImg
  },
  {
    id: 3,
    name: "Butter Croissant",
    description: "Classic French pastry, flaky and buttery, baked fresh daily.",
    price: 3.75,
    category: "pastry",
    image: croissantImg
  },
  {
    id: 4,
    name: "House Blend Beans",
    description: "340g bag of our signature medium roast beans.",
    price: 18.00,
    category: "beans",
    image: beansImg
  },
  {
    id: 5,
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and foam.",
    price: 4.25,
    category: "coffee",
    image: latteImg // Reusing for now as placeholder
  },
  {
    id: 6,
    name: "Almond Croissant",
    description: "Filled with almond cream and topped with sliced almonds.",
    price: 4.50,
    category: "pastry",
    image: croissantImg // Reusing
  }
];
