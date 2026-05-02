export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  color: string;
}

export const categories: Category[] = [
  {
    id: "CAT001",
    slug: "women",
    name: "Women",
    description: "Curated collection of premium women's fashion and accessories",
    image: "/images/categories/women.jpg",
    color: "#A78BFA",
  },
  {
    id: "CAT002",
    slug: "men",
    name: "Men",
    description: "Sophisticated menswear and accessories for the modern man",
    image: "/images/categories/men.jpg",
    color: "#4ECDC4",
  },
  {
    id: "CAT003",
    slug: "beauty",
    name: "Beauty",
    description: "Luxury skincare, fragrances, and beauty products",
    image: "/images/categories/beauty.jpg",
    color: "#FF6B6B",
  },
  {
    id: "CAT004",
    slug: "accessories",
    name: "Accessories",
    description: "Premium bags, jewelry, watches, and accessories",
    image: "/images/categories/accessories.jpg",
    color: "#C8A96E",
  },
  {
    id: "CAT005",
    slug: "home-living",
    name: "Home & Living",
    description: "Elegant home decor, furniture, and lifestyle products",
    image: "/images/categories/home.jpg",
    color: "#E8C98A",
  },
  {
    id: "CAT006",
    slug: "wellness",
    name: "Wellness",
    description: "Premium wellness, fitness, and mindfulness products",
    image: "/images/categories/wellness.jpg",
    color: "#22C55E",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
