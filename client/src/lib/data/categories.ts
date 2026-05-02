export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  color: string;
  itemCount: number;
}

export const categories: Category[] = [
  {
    id: "CAT001",
    slug: "women",
    name: "Women",
    description: "Curated collection of premium women's fashion and accessories",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    color: "#A78BFA",
    itemCount: 124,
  },
  {
    id: "CAT002",
    slug: "men",
    name: "Men",
    description: "Sophisticated menswear and accessories for the modern man",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
    color: "#2D7D7A",
    itemCount: 98,
  },
  {
    id: "CAT003",
    slug: "beauty",
    name: "Beauty",
    description: "Luxury skincare, fragrances, and beauty products",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    color: "#E05C3A",
    itemCount: 87,
  },
  {
    id: "CAT004",
    slug: "accessories",
    name: "Accessories",
    description: "Premium bags, jewelry, watches, and accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    color: "#C4922A",
    itemCount: 73,
  },
  {
    id: "CAT005",
    slug: "home-living",
    name: "Home & Living",
    description: "Elegant home decor, furniture, and lifestyle products",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    color: "#C4922A",
    itemCount: 56,
  },
  {
    id: "CAT006",
    slug: "wellness",
    name: "Wellness",
    description: "Premium wellness, fitness, and mindfulness products",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    color: "#2D7D4F",
    itemCount: 45,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
