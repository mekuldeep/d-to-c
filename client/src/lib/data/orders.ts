export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  size?: string;
  color?: string;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  statusLabel: string;
  total: number;
  itemCount: number;
  paymentMethod: string;
  address: string;
  items: OrderItem[];
}

export const orders: Order[] = [
  {
    id: "ORD-2024-9876",
    date: "2024-12-15",
    status: "delivered",
    statusLabel: "Delivered on Dec 18",
    total: 8999,
    itemCount: 1,
    paymentMethod: "Card",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD002",
        name: "Obsidian Leather Tote",
        price: 8999,
        qty: 1,
        color: "Obsidian Black",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      },
    ],
  },
  {
    id: "ORD-2024-8765",
    date: "2024-12-10",
    status: "shipped",
    statusLabel: "In Transit",
    total: 6298,
    itemCount: 2,
    paymentMethod: "UPI",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD001",
        name: "Noir Silk Kurta Set",
        price: 4299,
        qty: 1,
        size: "M",
        color: "Midnight Black",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
      },
      {
        productId: "PRD003",
        name: "Aurora Eau de Parfum",
        price: 1999,
        qty: 1,
        size: "50ml",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
      },
    ],
  },
  {
    id: "ORD-2024-7762",
    date: "2024-12-05",
    status: "delivered",
    statusLabel: "Delivered on Dec 8",
    total: 2799,
    itemCount: 1,
    paymentMethod: "Credit Card",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD005",
        name: "24K Gold Revival Serum",
        price: 2799,
        qty: 1,
        size: "30ml",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
      },
    ],
  },
  {
    id: "ORD-2024-6543",
    date: "2024-11-28",
    status: "returned",
    statusLabel: "Return Processed",
    total: 11999,
    itemCount: 1,
    paymentMethod: "UPI",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD004",
        name: "Structured Wool Blazer",
        price: 11999,
        qty: 1,
        size: "42",
        color: "Charcoal Grey",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
      },
    ],
  },
  {
    id: "ORD-2024-5432",
    date: "2024-11-20",
    status: "delivered",
    statusLabel: "Delivered on Nov 23",
    total: 15498,
    itemCount: 2,
    paymentMethod: "Card",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD008",
        name: "Cashmere Sweater - Cream",
        price: 7499,
        qty: 1,
        size: "M",
        color: "Cream",
        image: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=600&q=80",
      },
      {
        productId: "PRD015",
        name: "Premium Yoga Mat",
        price: 3999,
        qty: 1,
        color: "Sage Green",
        image: "https://images.unsplash.com/photo-1601925228913-b1c429024c07?w=600&q=80",
      },
    ],
  },
  {
    id: "ORD-2024-4321",
    date: "2024-11-10",
    status: "delivered",
    statusLabel: "Delivered on Nov 13",
    total: 3999,
    itemCount: 1,
    paymentMethod: "UPI",
    address: "B-204, Emerald Heights, Bandra West, Mumbai 400050",
    items: [
      {
        productId: "PRD021",
        name: "Noir Cologne",
        price: 3999,
        qty: 1,
        size: "50ml",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80",
      },
    ],
  },
];

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function getOrdersByStatus(status: Order["status"]): Order[] {
  return orders.filter((o) => o.status === status);
}
