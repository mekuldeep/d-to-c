export interface Address {
  id: string;
  label: string;
  isDefault: boolean;
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  initials: string;
  memberSince: string;
  tier: string;
  totalOrders: number;
  totalSpend: number;
  loyaltyPoints: number;
  addresses: Address[];
}

export const dummyUser: UserProfile = {
  id: "USR-10042",
  name: "Priya Mehta",
  email: "priya.mehta@gmail.com",
  phone: "+91 98765 43210",
  avatar: null,
  initials: "PM",
  memberSince: "March 2023",
  tier: "Gold Member",
  totalOrders: 12,
  totalSpend: 87420,
  loyaltyPoints: 4371,
  addresses: [
    {
      id: "ADDR001",
      label: "Home",
      isDefault: true,
      name: "Priya Mehta",
      phone: "+91 98765 43210",
      line1: "B-204, Emerald Heights",
      line2: "Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
    },
    {
      id: "ADDR002",
      label: "Office",
      isDefault: false,
      name: "Priya Mehta",
      phone: "+91 98765 43210",
      line1: "Unit 12A, WeWork BKC",
      line2: "Bandra Kurla Complex",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400051",
    },
  ],
};
