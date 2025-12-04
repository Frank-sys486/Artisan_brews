import latteImg from "@assets/generated_images/latte_art_in_a_ceramic_cup.png";
import espressoImg from "@assets/generated_images/double_espresso_shot_with_rich_crema.png";
import croissantImg from "@assets/generated_images/golden_flaky_butter_croissant.png";
import beansImg from "@assets/generated_images/premium_roasted_coffee_beans.png";
import icedAmericanoImg from "@assets/generated_images/iced_americano_with_condensation.png";
import caramelMacchiatoImg from "@assets/generated_images/caramel_macchiato_with_drizzle.png";
import matchaLatteImg from "@assets/generated_images/matcha_latte_with_green_foam.png";
import muffinImg from "@assets/generated_images/blueberry_muffin_with_crumble_top.png";
import avocadoToastImg from "@assets/generated_images/avocado_toast_on_sourdough.png";
import coldBrewImg from "@assets/generated_images/cold_brew_bottle.png";

export type MilkType = "whole" | "oat" | "almond" | "soy";
export type SweetnessLevel = "0%" | "25%" | "50%" | "75%" | "100%";
export type Temperature = "hot" | "iced";
export type Size = "regular" | "large";

export interface CustomizationOptions {
  milk?: boolean;
  sweetness?: boolean;
  temperature?: boolean;
  size?: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "coffee" | "pastry" | "beans" | "breakfast";
  image: string;
  customization?: CustomizationOptions;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Signature Latte",
    description: "Rich espresso with silky steamed milk and microfoam art.",
    price: 4.50,
    category: "coffee",
    image: latteImg,
    customization: { milk: true, sweetness: true, temperature: true, size: true }
  },
  {
    id: 2,
    name: "Double Espresso",
    description: "A concentrated dose of our house blend with rich crema.",
    price: 3.00,
    category: "coffee",
    image: espressoImg,
    customization: { size: false }
  },
  {
    id: 7,
    name: "Iced Americano",
    description: "Espresso poured over ice and water. Crisp and refreshing.",
    price: 3.75,
    category: "coffee",
    image: icedAmericanoImg,
    customization: { size: true, sweetness: true }
  },
  {
    id: 8,
    name: "Caramel Macchiato",
    description: "Espresso marked with caramel, vanilla syrup, and steamed milk.",
    price: 5.25,
    category: "coffee",
    image: caramelMacchiatoImg,
    customization: { milk: true, sweetness: true, temperature: true, size: true }
  },
  {
    id: 9,
    name: "Matcha Latte",
    description: "Premium ceremonial grade matcha whisked with milk.",
    price: 5.50,
    category: "coffee",
    image: matchaLatteImg,
    customization: { milk: true, sweetness: true, temperature: true, size: true }
  },
  {
    id: 10,
    name: "Cold Brew",
    description: "Steeped for 24 hours for a smooth, low-acid profile.",
    price: 4.75,
    category: "coffee",
    image: coldBrewImg,
    customization: { size: true, sweetness: true, milk: true }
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
    id: 6,
    name: "Almond Croissant",
    description: "Filled with almond cream and topped with sliced almonds.",
    price: 4.50,
    category: "pastry",
    image: croissantImg // Reusing
  },
  {
    id: 11,
    name: "Blueberry Muffin",
    description: "Moist muffin bursting with fresh blueberries and crumble top.",
    price: 3.50,
    category: "pastry",
    image: muffinImg
  },
  {
    id: 12,
    name: "Avocado Toast",
    description: "Sourdough toast topped with smashed avocado, radish, and chili.",
    price: 8.50,
    category: "breakfast",
    image: avocadoToastImg
  },
  {
    id: 4,
    name: "House Blend Beans",
    description: "340g bag of our signature medium roast beans.",
    price: 18.00,
    category: "beans",
    image: beansImg
  },
];
