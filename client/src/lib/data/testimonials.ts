export interface Testimonial {
  id: string;
  customerName: string;
  initials: string;
  rating: number;
  review: string;
  productName: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "TST001",
    customerName: "Priya M.",
    initials: "PM",
    rating: 5,
    review:
      "The Noir Kurta Set is absolutely stunning. The silk quality is unmatched and the gold embroidery is so detailed. Wore it to a wedding and got compliments all night.",
    productName: "Noir Silk Kurta Set",
    date: "2024-12-10",
  },
  {
    id: "TST002",
    customerName: "Arjun K.",
    initials: "AK",
    rating: 5,
    review:
      "The Structured Wool Blazer fits like it was made for me. Premium fabric, perfect slim fit. Worth every rupee. My go-to for client meetings now.",
    productName: "Structured Wool Blazer",
    date: "2024-12-08",
  },
  {
    id: "TST003",
    customerName: "Sneha R.",
    initials: "SR",
    rating: 5,
    review:
      "Obsessed with the 24K Gold Revival Serum. Used it for 4 weeks and my skin is visibly glowing. The packaging itself feels so luxurious.",
    productName: "24K Gold Revival Serum",
    date: "2024-12-05",
  },
  {
    id: "TST004",
    customerName: "Rahul S.",
    initials: "RS",
    rating: 4,
    review:
      "The Obsidian Leather Tote is exactly what I was looking for. Quality is premium, and it holds everything I need. Highly recommend!",
    productName: "Obsidian Leather Tote",
    date: "2024-11-28",
  },
  {
    id: "TST005",
    customerName: "Anjali D.",
    initials: "AD",
    rating: 5,
    review:
      "The cashmere sweater is incredibly soft and warm. Perfect for the winters. The quality justifies the price. Will definitely buy again.",
    productName: "Cashmere Sweater - Cream",
    date: "2024-11-20",
  },
];

export function getTestimonialById(id: string): Testimonial | undefined {
  return testimonials.find((t) => t.id === id);
}

export function getRandomTestimonials(count: number): Testimonial[] {
  const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
