export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "chocolate-chip",
    name: "Chocolate Chip",
    description: "Classic golden-brown butter cookies loaded with melting premium dark chocolate chips and a touch of sea salt.",
    price: 6000,
    image: "/images/chocolate_chip.png",
    category: "classic",
    badge: "Best Seller",
  },
  {
    id: "double-chocolate",
    name: "Double Chocolate",
    description: "Rich, decadent dark cocoa cookie dough stuffed with white, milk, and dark Belgian chocolate chunks.",
    price: 6000,
    image: "/images/double_chocolate.png",
    category: "classic",
    badge: "Popular",
  },
  {
    id: "matcha-cookies",
    name: "Matcha Cookies",
    description: "Infused with premium Japanese Uji Matcha powder and stuffed with sweet white chocolate chips for a balanced flavor.",
    price: 6000,
    image: "/images/matcha_cookies.png",
    category: "gourmet",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    description: "Crimson-colored cookie with a delicate cocoa flavor, filled with white chocolate chunks and a light cream cheese swirl.",
    price: 6000,
    image: "/images/red_velvet.png",
    category: "gourmet",
    badge: "New",
  },
  {
    id: "lotus-biscoff",
    name: "Lotus Biscoff",
    description: "Gourmet brown butter cookie filled with Biscoff cookie butter spread and topped with crispy Biscoff biscuit crumbs.",
    price: 6000,
    image: "/images/lotus_biscoff.png",
    category: "gourmet",
    badge: "Must Try",
  },
  {
    id: "oreo-cookies",
    name: "Oreo Cookies",
    description: "Sweet cream cookie loaded with crunchy Oreo biscuit chunks and white chocolate drizzle. Perfect for Oreo lovers.",
    price: 6000,
    image: "/images/oreo_cookies.png",
    category: "classic",
  },
];
