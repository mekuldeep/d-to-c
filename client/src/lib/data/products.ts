export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isNew: boolean;
  isBestseller: boolean;
  tags: string[];
  images: string[];
  variants: {
    sizes?: string[];
    colors?: Array<{ name: string; hex: string }>;
  };
  description: string;
  seoDescription: string;
  specifications: Record<string, string>;
}

export const products: Product[] = [
  // Women Category
  {
    id: "PRD001",
    slug: "noir-silk-kurta-set",
    name: "Noir Silk Kurta Set",
    brand: "Aura Collective",
    category: "women",
    subcategory: "ethnic-wear",
    price: 4299,
    originalPrice: 6499,
    discount: 34,
    rating: 4.7,
    reviewCount: 284,
    stock: 18,
    isNew: false,
    isBestseller: true,
    tags: ["ethnic", "silk", "festive", "women"],
    images: [
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    ],
    variants: {
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: [
        { name: "Midnight Black", hex: "#1A1A1A" },
        { name: "Ivory Cream", hex: "#F5F0E8" },
        { name: "Deep Wine", hex: "#6B2D3E" },
      ],
    },
    description:
      "Draped in pure dupion silk, the Noir Kurta Set combines traditional craftsmanship with a contemporary silhouette. Hand-embroidered gold zari detailing at the neckline and cuffs. Comes with matching palazzo pants and a sheer dupatta.",
    seoDescription:
      "Buy Noir Silk Kurta Set online. Pure dupion silk, hand-embroidered gold zari. Free delivery. Easy returns. Shop ethnic wear for women.",
    specifications: {
      material: "100% Pure Dupion Silk",
      care: "Dry Clean Only",
      origin: "Made in India",
      includes: "Kurta + Palazzo + Dupatta",
    },
  },
  {
    id: "PRD002",
    slug: "obsidian-leather-tote",
    name: "Obsidian Leather Tote",
    brand: "Maison Craft",
    category: "accessories",
    subcategory: "bags",
    price: 8999,
    originalPrice: 12999,
    discount: 31,
    rating: 4.9,
    reviewCount: 521,
    stock: 7,
    isNew: false,
    isBestseller: true,
    tags: ["leather", "tote", "premium", "accessories"],
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80"],
    variants: {
      colors: [
        { name: "Obsidian Black", hex: "#0D0D0D" },
        { name: "Cognac Brown", hex: "#7B4F2E" },
        { name: "Forest Green", hex: "#2D4A35" },
      ],
    },
    description:
      "Full-grain Italian leather tote with 14-carat gold-plated hardware. Structured silhouette with a deceptively spacious main compartment, interior suede lining, and a slip pocket for essentials. Handcrafted in small batches.",
    seoDescription:
      "Buy Obsidian Leather Tote online. Full-grain Italian leather, gold-plated hardware. Premium bags for women. Shop now.",
    specifications: {
      material: "Full-Grain Italian Leather",
      lining: "Suede",
      hardware: "14K Gold-Plated",
      dimensions: "38cm × 30cm × 14cm",
    },
  },
  {
    id: "PRD003",
    slug: "aurora-perfume-50ml",
    name: "Aurora Eau de Parfum",
    brand: "Sillage",
    category: "beauty",
    subcategory: "fragrance",
    price: 3499,
    originalPrice: 4500,
    discount: 22,
    rating: 4.6,
    reviewCount: 189,
    stock: 45,
    isNew: true,
    isBestseller: false,
    tags: ["perfume", "fragrance", "beauty", "gift"],
    images: ["https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80"],
    variants: {
      sizes: ["30ml", "50ml", "100ml"],
    },
    description:
      "A warm oriental fragrance opening with bergamot and pink pepper, blooming into a heart of Bulgarian rose and jasmine, settling into a base of sandalwood, amber, and musk. Long-lasting 8-10 hour projection.",
    seoDescription:
      "Buy Aurora Eau de Parfum 50ml. Oriental fragrance with rose, jasmine, sandalwood. Shop luxury perfumes online in India.",
    specifications: {
      concentration: "Eau de Parfum",
      volume: "50ml",
      projection: "8-10 hours",
      notes: "Top: Bergamot, Pink Pepper | Heart: Rose, Jasmine | Base: Sandalwood, Amber",
    },
  },
  {
    id: "PRD004",
    slug: "structured-blazer-charcoal",
    name: "Structured Wool Blazer",
    brand: "Sartorial Studio",
    category: "men",
    subcategory: "formal",
    price: 11999,
    originalPrice: 17999,
    discount: 33,
    rating: 4.8,
    reviewCount: 412,
    stock: 12,
    isNew: false,
    isBestseller: true,
    tags: ["blazer", "wool", "formal", "men"],
    images: ["https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80", "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80"],
    variants: {
      sizes: ["36", "38", "40", "42", "44", "46"],
      colors: [
        { name: "Charcoal Grey", hex: "#36454F" },
        { name: "Navy Blue", hex: "#000080" },
        { name: "Black", hex: "#000000" },
      ],
    },
    description:
      "A timeless charcoal wool blazer tailored for the modern professional. Features a slim fit, notch lapels, and functioning cuff buttons. The fabric is a premium Italian wool blend that drapes beautifully and resists wrinkles.",
    seoDescription:
      "Buy Structured Wool Blazer online. Premium Italian wool, slim fit, perfect for formal wear. Shop men's blazers.",
    specifications: {
      material: "100% Italian Wool",
      fit: "Slim Fit",
      lining: "Viscose",
      care: "Dry Clean Only",
    },
  },
  {
    id: "PRD005",
    slug: "24k-gold-revival-serum",
    name: "24K Gold Revival Serum",
    brand: "Lumière Botanics",
    category: "beauty",
    subcategory: "skincare",
    price: 2799,
    originalPrice: 3999,
    discount: 30,
    rating: 4.5,
    reviewCount: 267,
    stock: 32,
    isNew: true,
    isBestseller: false,
    tags: ["serum", "skincare", "luxury", "beauty"],
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"],
    variants: {
      sizes: ["30ml", "50ml"],
    },
    description:
      "A luxurious serum infused with 24-karat gold particles and botanical extracts. Designed to brighten, firm, and rejuvenate tired skin. The lightweight formula absorbs quickly without leaving residue.",
    seoDescription:
      "Buy 24K Gold Revival Serum. Luxury skincare with gold particles and botanicals. Shop premium serums for glowing skin.",
    specifications: {
      concentration: "24K Gold + Botanical Extract",
      volume: "30ml",
      skinType: "All Skin Types",
      application: "Morning & Evening",
    },
  },
  {
    id: "PRD006",
    slug: "emerald-silk-saree",
    name: "Emerald Silk Saree",
    brand: "Heritage Weaves",
    category: "women",
    subcategory: "ethnic-wear",
    price: 5499,
    originalPrice: 8499,
    discount: 35,
    rating: 4.8,
    reviewCount: 156,
    stock: 9,
    isNew: false,
    isBestseller: true,
    tags: ["saree", "silk", "ethnic", "women"],
    images: ["https://images.unsplash.com/photo-1610189444498-22d98eb96c82?w=600&q=80", "https://images.unsplash.com/photo-1595341595379-cf1cd0ed7ad1?w=600&q=80"],
    variants: {
      colors: [
        { name: "Emerald Green", hex: "#50C878" },
        { name: "Royal Blue", hex: "#4169E1" },
        { name: "Burgundy", hex: "#800020" },
      ],
    },
    description:
      "A stunning handwoven silk saree with intricate temple border work. The emerald green hue is achieved through natural dyes. Perfect for weddings and festive occasions.",
    seoDescription:
      "Buy Emerald Silk Saree online. Handwoven silk with temple border. Shop traditional ethnic wear for women.",
    specifications: {
      material: "100% Mulberry Silk",
      weave: "Handwoven",
      length: "5.5 meters",
      blouse: "Included",
    },
  },
  {
    id: "PRD007",
    slug: "minimalist-watch-gold",
    name: "Minimalist Watch - Gold",
    brand: "Temporal Luxe",
    category: "accessories",
    subcategory: "watches",
    price: 6999,
    originalPrice: 9999,
    discount: 30,
    rating: 4.7,
    reviewCount: 334,
    stock: 25,
    isNew: false,
    isBestseller: true,
    tags: ["watch", "minimalist", "gold", "accessories"],
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80"],
    variants: {
      colors: [
        { name: "Gold", hex: "#FFD700" },
        { name: "Silver", hex: "#C0C0C0" },
        { name: "Rose Gold", hex: "#B76E79" },
      ],
    },
    description:
      "A sleek minimalist watch with a gold-plated stainless steel case and genuine leather strap. Features a quartz movement and water resistance up to 30m. The clean dial design makes it versatile for any occasion.",
    seoDescription:
      "Buy Minimalist Watch in Gold. Premium stainless steel, leather strap, water-resistant. Shop luxury watches.",
    specifications: {
      material: "Gold-Plated Stainless Steel",
      strap: "Genuine Leather",
      movement: "Quartz",
      waterResistance: "30m",
    },
  },
  {
    id: "PRD008",
    slug: "cashmere-sweater-cream",
    name: "Cashmere Sweater - Cream",
    brand: "Luxe Knits",
    category: "women",
    subcategory: "knitwear",
    price: 7499,
    originalPrice: 11999,
    discount: 37,
    rating: 4.9,
    reviewCount: 198,
    stock: 14,
    isNew: true,
    isBestseller: false,
    tags: ["cashmere", "sweater", "knitwear", "women"],
    images: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80"],
    variants: {
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        { name: "Cream", hex: "#FFFDD0" },
        { name: "Charcoal", hex: "#36454F" },
        { name: "Blush", hex: "#FFB6C1" },
      ],
    },
    description:
      "A luxuriously soft cashmere sweater crafted from premium grade 2-ply cashmere. The cream color is timeless and pairs beautifully with any wardrobe. Features a relaxed fit and ribbed cuffs.",
    seoDescription:
      "Buy Cashmere Sweater in Cream. Premium 2-ply cashmere, soft and warm. Shop luxury knitwear for women.",
    specifications: {
      material: "100% Premium Cashmere",
      ply: "2-Ply",
      fit: "Relaxed",
      care: "Hand Wash Cold",
    },
  },
  {
    id: "PRD009",
    slug: "oxford-shoes-brown",
    name: "Oxford Shoes - Brown",
    brand: "Heritage Footwear",
    category: "men",
    subcategory: "footwear",
    price: 8499,
    originalPrice: 12999,
    discount: 35,
    rating: 4.6,
    reviewCount: 289,
    stock: 20,
    isNew: false,
    isBestseller: true,
    tags: ["shoes", "oxford", "formal", "men"],
    images: ["https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80"],
    variants: {
      sizes: ["6", "7", "8", "9", "10", "11", "12", "13"],
      colors: [
        { name: "Brown", hex: "#8B4513" },
        { name: "Black", hex: "#000000" },
        { name: "Tan", hex: "#D2B48C" },
      ],
    },
    description:
      "Classic oxford shoes handcrafted from premium full-grain leather. The brown leather develops a beautiful patina over time. Features a leather sole and comfortable insole for all-day wear.",
    seoDescription:
      "Buy Oxford Shoes in Brown. Full-grain leather, handcrafted, perfect for formal occasions. Shop men's shoes.",
    specifications: {
      material: "Full-Grain Leather",
      sole: "Leather",
      insole: "Cushioned",
      care: "Polish Regularly",
    },
  },
  {
    id: "PRD010",
    slug: "rose-clay-mask",
    name: "Rose Clay Detox Mask",
    brand: "Lumière Botanics",
    category: "beauty",
    subcategory: "skincare",
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    rating: 4.4,
    reviewCount: 412,
    stock: 78,
    isNew: false,
    isBestseller: false,
    tags: ["mask", "skincare", "clay", "beauty"],
    images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80"],
    variants: {
      sizes: ["50ml", "100ml"],
    },
    description:
      "A purifying rose clay mask that detoxifies and rejuvenates the skin. Infused with rose water and botanical extracts, it leaves skin feeling soft and refreshed. Perfect for weekly treatments.",
    seoDescription:
      "Buy Rose Clay Detox Mask. Natural clay, rose water, botanical extracts. Shop skincare masks for all skin types.",
    specifications: {
      concentration: "Rose Clay + Botanical Extract",
      volume: "50ml",
      frequency: "1-2 times per week",
      application: "10-15 minutes",
    },
  },
  // Home & Living Category
  {
    id: "PRD011",
    slug: "marble-coffee-table",
    name: "Marble Coffee Table",
    brand: "Interior Luxe",
    category: "home-living",
    subcategory: "furniture",
    price: 15999,
    originalPrice: 24999,
    discount: 36,
    rating: 4.7,
    reviewCount: 78,
    stock: 5,
    isNew: false,
    isBestseller: true,
    tags: ["furniture", "marble", "home", "living"],
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"],
    variants: {
      colors: [
        { name: "White Marble", hex: "#F5F5F5" },
        { name: "Black Marble", hex: "#1C1C1C" },
      ],
    },
    description:
      "An elegant marble coffee table with a black metal frame. The white marble top features natural veining. Perfect for adding a touch of luxury to any living space.",
    seoDescription:
      "Buy Marble Coffee Table online. White marble top, black metal frame. Shop luxury home furniture.",
    specifications: {
      material: "White Marble + Metal",
      dimensions: "100cm × 60cm × 45cm",
      weight: "35kg",
      care: "Wipe with Soft Cloth",
    },
  },
  {
    id: "PRD012",
    slug: "silk-pillowcase-set",
    name: "Silk Pillowcase Set",
    brand: "Luxe Linens",
    category: "home-living",
    subcategory: "bedding",
    price: 2499,
    originalPrice: 3999,
    discount: 37,
    rating: 4.8,
    reviewCount: 567,
    stock: 42,
    isNew: true,
    isBestseller: false,
    tags: ["pillowcase", "silk", "bedding", "home"],
    images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"],
    variants: {
      colors: [
        { name: "Ivory", hex: "#FFFFF0" },
        { name: "Champagne", hex: "#F7E7CE" },
        { name: "Blush", hex: "#FFB6C1" },
      ],
    },
    description:
      "A luxurious set of 2 silk pillowcases made from 100% mulberry silk. Gentle on hair and skin, these pillowcases help reduce friction and prevent wrinkles. Perfect for beauty sleep.",
    seoDescription:
      "Buy Silk Pillowcase Set. 100% mulberry silk, gentle on hair and skin. Shop luxury bedding.",
    specifications: {
      material: "100% Mulberry Silk",
      count: "2 Pillowcases",
      size: "Standard",
      care: "Hand Wash",
    },
  },
  {
    id: "PRD013",
    slug: "scented-candle-amber",
    name: "Scented Candle - Amber",
    brand: "Lumière Botanics",
    category: "home-living",
    subcategory: "decor",
    price: 1899,
    originalPrice: 2899,
    discount: 34,
    rating: 4.6,
    reviewCount: 234,
    stock: 89,
    isNew: false,
    isBestseller: false,
    tags: ["candle", "scented", "home", "decor"],
    images: ["https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600&q=80"],
    variants: {
      sizes: ["200g", "400g"],
    },
    description:
      "A hand-poured soy candle with a warm amber fragrance. Made from sustainable soy wax and natural essential oils. Burns for up to 40 hours and comes in a reusable glass jar.",
    seoDescription:
      "Buy Scented Candle in Amber. Soy wax, natural essential oils, long-burning. Shop luxury home decor.",
    specifications: {
      material: "100% Soy Wax",
      weight: "200g",
      burnTime: "40 hours",
      fragrance: "Amber, Sandalwood, Vanilla",
    },
  },
  {
    id: "PRD014",
    slug: "throw-blanket-charcoal",
    name: "Throw Blanket - Charcoal",
    brand: "Luxe Linens",
    category: "home-living",
    subcategory: "bedding",
    price: 3499,
    originalPrice: 5499,
    discount: 36,
    rating: 4.7,
    reviewCount: 189,
    stock: 31,
    isNew: false,
    isBestseller: true,
    tags: ["blanket", "throw", "home", "comfort"],
    images: ["https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80"],
    variants: {
      colors: [
        { name: "Charcoal", hex: "#36454F" },
        { name: "Cream", hex: "#FFFDD0" },
        { name: "Navy", hex: "#000080" },
      ],
    },
    description:
      "A cozy throw blanket made from premium merino wool and cashmere blend. Perfect for draping over sofas or using as an extra layer on chilly evenings. Soft, warm, and luxuriously comfortable.",
    seoDescription:
      "Buy Throw Blanket in Charcoal. Merino wool and cashmere blend. Shop luxury home comfort items.",
    specifications: {
      material: "80% Merino Wool, 20% Cashmere",
      dimensions: "150cm × 200cm",
      weight: "1.2kg",
      care: "Dry Clean Only",
    },
  },
  // Wellness Category
  {
    id: "PRD015",
    slug: "yoga-mat-premium",
    name: "Premium Yoga Mat",
    brand: "Zenith Wellness",
    category: "wellness",
    subcategory: "fitness",
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    rating: 4.8,
    reviewCount: 445,
    stock: 56,
    isNew: false,
    isBestseller: true,
    tags: ["yoga", "mat", "fitness", "wellness"],
    images: ["https://images.unsplash.com/photo-1601925228913-b1c429024c07?w=600&q=80"],
    variants: {
      colors: [
        { name: "Sage Green", hex: "#9DC183" },
        { name: "Charcoal", hex: "#36454F" },
        { name: "Blush", hex: "#FFB6C1" },
      ],
    },
    description:
      "A premium yoga mat made from eco-friendly natural rubber and jute. Non-slip surface provides excellent grip, and the cushioning is perfect for joint protection. Lightweight and easy to carry.",
    seoDescription:
      "Buy Premium Yoga Mat. Natural rubber and jute, non-slip, eco-friendly. Shop yoga mats for fitness.",
    specifications: {
      material: "Natural Rubber + Jute",
      thickness: "5mm",
      dimensions: "183cm × 61cm",
      weight: "1.6kg",
    },
  },
  {
    id: "PRD016",
    slug: "meditation-cushion",
    name: "Meditation Cushion",
    brand: "Zenith Wellness",
    category: "wellness",
    subcategory: "meditation",
    price: 1999,
    originalPrice: 3299,
    discount: 39,
    rating: 4.5,
    reviewCount: 267,
    stock: 38,
    isNew: true,
    isBestseller: false,
    tags: ["cushion", "meditation", "wellness"],
    images: ["https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&q=80"],
    variants: {
      colors: [
        { name: "Charcoal", hex: "#36454F" },
        { name: "Sage", hex: "#9DC183" },
      ],
    },
    description:
      "A comfortable meditation cushion (zafu) filled with buckwheat hulls. Promotes proper posture and spinal alignment during meditation. The removable cover is machine washable.",
    seoDescription:
      "Buy Meditation Cushion. Buckwheat fill, removable cover, supports proper posture. Shop wellness items.",
    specifications: {
      material: "Cotton Cover + Buckwheat Fill",
      height: "15cm",
      diameter: "35cm",
      weight: "2kg",
    },
  },
  {
    id: "PRD017",
    slug: "essential-oil-diffuser",
    name: "Essential Oil Diffuser",
    brand: "Lumière Botanics",
    category: "wellness",
    subcategory: "aromatherapy",
    price: 2299,
    originalPrice: 3599,
    discount: 36,
    rating: 4.6,
    reviewCount: 389,
    stock: 67,
    isNew: false,
    isBestseller: false,
    tags: ["diffuser", "aromatherapy", "wellness"],
    images: ["https://images.unsplash.com/photo-1519589945616-5d09b8db1c0d?w=600&q=80"],
    variants: {
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Black", hex: "#000000" },
      ],
    },
    description:
      "An ultrasonic essential oil diffuser with a 300ml capacity. Features 7 LED color options and 4 misting modes. Whisper-quiet operation makes it perfect for bedrooms and meditation spaces.",
    seoDescription:
      "Buy Essential Oil Diffuser. Ultrasonic, 300ml, 7 LED colors. Shop aromatherapy wellness products.",
    specifications: {
      capacity: "300ml",
      operation: "Ultrasonic",
      colors: "7 LED Options",
      modes: "4 Misting Modes",
    },
  },
  {
    id: "PRD018",
    slug: "herbal-tea-collection",
    name: "Herbal Tea Collection",
    brand: "Zenith Wellness",
    category: "wellness",
    subcategory: "nutrition",
    price: 1599,
    originalPrice: 2499,
    discount: 36,
    rating: 4.7,
    reviewCount: 156,
    stock: 102,
    isNew: true,
    isBestseller: false,
    tags: ["tea", "herbal", "wellness", "nutrition"],
    images: ["https://images.unsplash.com/photo-1564890369478-c89ca3d9cde5?w=600&q=80"],
    variants: {
      sizes: ["50g", "100g"],
    },
    description:
      "A curated collection of 5 premium herbal teas including chamomile, peppermint, ginger, turmeric, and lavender. Each blend is carefully selected for its wellness benefits and exceptional taste.",
    seoDescription:
      "Buy Herbal Tea Collection. Premium blends, wellness benefits. Shop organic herbal teas.",
    specifications: {
      includes: "5 Herbal Tea Blends",
      weight: "50g Total",
      origin: "Organic Sources",
      servings: "25+ Cups",
    },
  },
  // More Women Category
  {
    id: "PRD019",
    slug: "linen-shirt-white",
    name: "Linen Shirt - White",
    brand: "Aura Collective",
    category: "women",
    subcategory: "casual",
    price: 2999,
    originalPrice: 4499,
    discount: 33,
    rating: 4.5,
    reviewCount: 178,
    stock: 44,
    isNew: false,
    isBestseller: false,
    tags: ["shirt", "linen", "casual", "women"],
    images: ["https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80"],
    variants: {
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Beige", hex: "#F5F5DC" },
        { name: "Sage", hex: "#9DC183" },
      ],
    },
    description:
      "A breathable linen shirt perfect for warm weather. The relaxed fit and natural texture make it versatile for both casual and semi-formal occasions. Pairs beautifully with jeans or linen trousers.",
    seoDescription:
      "Buy Linen Shirt in White. Breathable, relaxed fit, perfect for summer. Shop women's casual wear.",
    specifications: {
      material: "100% Linen",
      fit: "Relaxed",
      care: "Machine Wash Cold",
      origin: "Made in India",
    },
  },
  {
    id: "PRD020",
    slug: "gold-hoop-earrings",
    name: "Gold Hoop Earrings",
    brand: "Maison Craft",
    category: "accessories",
    subcategory: "jewelry",
    price: 3499,
    originalPrice: 5499,
    discount: 36,
    rating: 4.8,
    reviewCount: 289,
    stock: 67,
    isNew: false,
    isBestseller: true,
    tags: ["earrings", "gold", "jewelry", "accessories"],
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80"],
    variants: {
      sizes: ["Small", "Medium", "Large"],
      colors: [
        { name: "Gold", hex: "#FFD700" },
        { name: "Rose Gold", hex: "#B76E79" },
      ],
    },
    description:
      "Classic gold hoop earrings crafted from 18-karat gold-plated sterling silver. The timeless design works with any outfit and occasion. Lightweight and comfortable for all-day wear.",
    seoDescription:
      "Buy Gold Hoop Earrings. 18K gold-plated sterling silver, classic design. Shop luxury jewelry.",
    specifications: {
      material: "18K Gold-Plated Sterling Silver",
      sizes: "Small, Medium, Large",
      weight: "2g per pair",
      closure: "Push Back",
    },
  },
  {
    id: "PRD021",
    slug: "men-cologne-noir",
    name: "Noir Cologne",
    brand: "Sillage",
    category: "men",
    subcategory: "fragrance",
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    rating: 4.7,
    reviewCount: 234,
    stock: 38,
    isNew: false,
    isBestseller: true,
    tags: ["cologne", "fragrance", "men"],
    images: ["https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80"],
    variants: {
      sizes: ["50ml", "100ml"],
    },
    description:
      "A sophisticated cologne with top notes of bergamot and black pepper, heart notes of cedarwood and leather, and a base of musk and amber. Perfect for the modern man who appreciates quality.",
    seoDescription:
      "Buy Noir Cologne 50ml. Sophisticated fragrance for men. Shop luxury colognes.",
    specifications: {
      concentration: "Eau de Cologne",
      volume: "50ml",
      projection: "6-8 hours",
      notes: "Top: Bergamot, Black Pepper | Heart: Cedarwood, Leather | Base: Musk, Amber",
    },
  },
  {
    id: "PRD022",
    slug: "wool-coat-navy",
    name: "Wool Coat - Navy",
    brand: "Heritage Weaves",
    category: "women",
    subcategory: "outerwear",
    price: 12999,
    originalPrice: 19999,
    discount: 35,
    rating: 4.8,
    reviewCount: 145,
    stock: 8,
    isNew: false,
    isBestseller: true,
    tags: ["coat", "wool", "outerwear", "women"],
    images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80"],
    variants: {
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        { name: "Navy", hex: "#000080" },
        { name: "Black", hex: "#000000" },
        { name: "Camel", hex: "#C19A6B" },
      ],
    },
    description:
      "A classic wool coat in navy blue with a tailored silhouette. Features a double-breasted front, notch lapels, and functional pockets. Perfect for layering during colder months.",
    seoDescription:
      "Buy Wool Coat in Navy. Tailored fit, double-breasted, premium wool. Shop women's outerwear.",
    specifications: {
      material: "100% Wool",
      fit: "Tailored",
      lining: "Viscose",
      care: "Dry Clean Only",
    },
  },
  {
    id: "PRD023",
    slug: "sunscreen-spf50",
    name: "Sunscreen SPF 50",
    brand: "Lumière Botanics",
    category: "beauty",
    subcategory: "skincare",
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    rating: 4.6,
    reviewCount: 567,
    stock: 156,
    isNew: false,
    isBestseller: false,
    tags: ["sunscreen", "skincare", "beauty", "protection"],
    images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80"],
    variants: {
      sizes: ["50ml", "100ml"],
    },
    description:
      "A lightweight sunscreen with SPF 50 protection. Infused with botanical extracts and antioxidants, it protects against UVA and UVB rays without leaving a white cast. Suitable for all skin types.",
    seoDescription:
      "Buy Sunscreen SPF 50. Lightweight, botanical extracts, broad-spectrum protection. Shop skincare.",
    specifications: {
      spf: "SPF 50",
      volume: "50ml",
      protection: "UVA + UVB",
      application: "Daily",
    },
  },
  {
    id: "PRD024",
    slug: "leather-belt-black",
    name: "Leather Belt - Black",
    brand: "Heritage Footwear",
    category: "men",
    subcategory: "accessories",
    price: 2499,
    originalPrice: 3999,
    discount: 37,
    rating: 4.7,
    reviewCount: 198,
    stock: 52,
    isNew: false,
    isBestseller: false,
    tags: ["belt", "leather", "accessories", "men"],
    images: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80"],
    variants: {
      sizes: ["28", "30", "32", "34", "36", "38"],
      colors: [
        { name: "Black", hex: "#000000" },
        { name: "Brown", hex: "#8B4513" },
        { name: "Tan", hex: "#D2B48C" },
      ],
    },
    description:
      "A classic leather belt crafted from full-grain leather with a brushed metal buckle. Versatile and durable, it complements both casual and formal outfits. The leather develops character over time.",
    seoDescription:
      "Buy Leather Belt in Black. Full-grain leather, metal buckle, versatile. Shop men's accessories.",
    specifications: {
      material: "Full-Grain Leather",
      buckle: "Brushed Metal",
      width: "3.5cm",
      care: "Condition Regularly",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.isBestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}
