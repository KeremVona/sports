export interface Product {
  id: string;
  name: string;
  category: "Apparel" | "Footwear" | "Equipment";
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
  badge?: "NEW" | "HOT" | "SALE" | "LIMIT-ED";
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "AeroDry™ Training Tee",
    category: "Apparel",
    price: 45.00,
    originalPrice: 55.00,
    image: "/images/product_apparel.png",
    description: "Ultra-breathable, moisture-wicking training shirt engineered for peak performance and zero distractions.",
    rating: 4.8,
    reviewsCount: 124,
    badge: "HOT"
  },
  {
    id: "p2",
    name: "Apex Velocity Runner v2",
    category: "Footwear",
    price: 180.00,
    image: "/images/product_footwear.png",
    description: "Propulsive carbon-fiber plate runner with nitro-infused foam for maximum energy return.",
    rating: 4.9,
    reviewsCount: 342,
    badge: "NEW"
  },
  {
    id: "p3",
    name: "Titan Grip Adjustable Dumbbells",
    category: "Equipment",
    price: 349.00,
    originalPrice: 399.00,
    image: "/images/product_equipment_dumbbells.png",
    description: "Space-saving heavy-duty iron dumbbells adjusting from 5 to 40 kg with a smooth dial mechanism.",
    rating: 4.7,
    reviewsCount: 89,
    badge: "SALE"
  },
  {
    id: "p4",
    name: "Titan-CF Carbon Padel Racket",
    category: "Equipment",
    price: 220.00,
    image: "/images/product_equipment_racket.png",
    description: "Premium carbon fiber padel racket designed for precision, explosive power, and ergonomic grip.",
    rating: 5.0,
    reviewsCount: 56,
    badge: "LIMIT-ED"
  }
];

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  itemCount: number;
}

export const CATEGORIES: Category[] = [
  {
    id: "c1",
    name: "Apparel",
    image: "/images/product_apparel.png",
    description: "High-performance compression wear, jerseys, and training apparel.",
    itemCount: 142
  },
  {
    id: "c2",
    name: "Footwear",
    image: "/images/product_footwear.png",
    description: "Carbon-plated road runners, training sneakers, and trail shoes.",
    itemCount: 85
  },
  {
    id: "c3",
    name: "Equipment",
    image: "/images/product_equipment_dumbbells.png",
    description: "Adjustable weights, professional rackets, and training accessories.",
    itemCount: 64
  }
];
