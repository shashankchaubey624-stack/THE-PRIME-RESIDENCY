export interface Room {
  id: string;
  name: string;
  category: '2-Star' | '3-Star' | '5-Star';
  price: number;
  description: string;
  amenities: string[];
  image: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  icon: string;
  description: string;
  image?: string;
}

export interface FoodItem {
  id: string;
  name: string;
  category: 'Indian' | 'Continental' | 'Beverages' | 'Desserts';
  price: number;
  description: string;
  image: string;
}

export interface Booking {
  id: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  packages: string[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  userName: string;
  userEmail: string;
}
