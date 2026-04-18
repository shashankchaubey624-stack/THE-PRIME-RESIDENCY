import { Room, Package, FoodItem } from './types';

export const ROOMS: Room[] = [
  {
    id: 'r1',
    name: 'Royal Heritage Suite',
    category: '5-Star',
    price: 12500,
    description: 'Experience the ultimate luxury with a panoramic view of the Ganges. Traditional decor meets modern comfort.',
    amenities: ['King Size Bed', 'Private Balcony', 'Jacuzzi', '24/7 Butler Service', 'Mini Bar'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Hotel-suite-bedroom.jpg/1280px-Hotel-suite-bedroom.jpg'
  },
  {
    id: 'r2',
    name: 'Ganga View Deluxe',
    category: '5-Star',
    price: 9500,
    description: 'A premium stay with elegant interiors and a serene view of the sacred river.',
    amenities: ['Queen Size Bed', 'River View', 'Smart TV', 'Premium Toiletries'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Canopy_bed_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/1280px-Canopy_bed_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg'
  },
  {
    id: 'r3',
    name: 'Comfort Executive',
    category: '3-Star',
    price: 4200,
    description: 'Perfect balance of comfort and value. Ideal for families and business travelers.',
    amenities: ['Double Bed', 'Air Conditioning', 'High-speed Wi-Fi', 'Work Desk'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Suite_Bedroom_at_Beaufort_Sukhothai_Hotel.jpg/1280px-Suite_Bedroom_at_Beaufort_Sukhothai_Hotel.jpg'
  },
  {
    id: 'r4',
    name: 'Standard Comfort',
    category: '3-Star',
    price: 3500,
    description: 'Cozy rooms with all essential amenities for a pleasant stay in Banaras.',
    amenities: ['Double Bed', 'Wi-Fi', 'Tea/Coffee Maker', 'Room Service'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Intourist_Onego_Palace_Hotel_Suite_First_bedroom.jpg/1280px-Intourist_Onego_Palace_Hotel_Suite_First_bedroom.jpg'
  },
  {
    id: 'r5',
    name: 'Traveler\'s Nest',
    category: '2-Star',
    price: 1800,
    description: 'Budget-friendly option for solo travelers and backpackers. Clean and secure.',
    amenities: ['Single Bed', 'Ceiling Fan', 'Shared Lounge', 'City View'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Junior_Suite.jpg/1280px-Junior_Suite.jpg'
  }
];

export const PACKAGES: Package[] = [
  { id: 'p1', name: 'Free Meals', price: 1500, icon: '🍽️', description: 'Gourmet breakfast, lunch, and dinner with authentic Banarasi flavors included.', image: 'https://picsum.photos/seed/kashi-food/800/600' },
  { id: 'p2', name: 'Travel Vehicle', price: 2500, icon: '🚗', description: 'Private luxury car for city tours and airport transfers through the heart of Varanasi.', image: 'https://picsum.photos/seed/kashi-car/800/600' },
  { id: 'p3', name: 'Gym Access', price: 500, icon: '💪', description: '24/7 access to our state-of-the-art fitness center with personalized training options.', image: 'https://picsum.photos/seed/kashi-gym/800/600' },
  { id: 'p6', name: 'Pool Access', price: 800, icon: '🏊', description: 'Relax in our rooftop infinity pool with a panoramic view of the sunrise over the Ganges.', image: 'https://picsum.photos/seed/kashi-pool/800/600' },
  { id: 'p7', name: 'Ayurvedic Wellness', price: 1200, icon: '🌿', description: 'Authentic Shirodhara and Panchakarma treatments led by certified Ayurvedic practitioners.', image: 'https://picsum.photos/seed/kashi-ayurveda/800/600' },
  { id: 'p8', name: 'Yoga & Meditation', price: 600, icon: '🧘', description: 'Experience spiritual awakening with guided morning yoga and meditation at the Dashashwamedh Ghat.', image: 'https://picsum.photos/seed/kashi-yoga/800/600' }
];

export const FOOD_MENU: FoodItem[] = [
  {
    id: 'f1',
    name: 'Banarasi Thali',
    category: 'Indian',
    price: 450,
    description: 'Authentic local thali with seasonal vegetables, dal, rice, and sweets.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Vegetarian_Curry.jpeg'
  },
  {
    id: 'f2',
    name: 'Paneer Tikka',
    category: 'Indian',
    price: 320,
    description: 'Grilled cottage cheese marinated in aromatic spices.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Paneer_tikka.jpg/960px-Paneer_tikka.jpg'
  },
  {
    id: 'f6',
    name: 'Malai Kofta',
    category: 'Indian',
    price: 380,
    description: 'Dumplings of potato and paneer cooked in a rich, creamy cashew gravy.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Malai_Kofta_Curry.jpg/960px-Malai_Kofta_Curry.jpg'
  },
  {
    id: 'f7',
    name: 'Vegetable Dum Biryani',
    category: 'Indian',
    price: 350,
    description: 'Fragrant basmati rice cooked with fresh mixed vegetables, saffron, and slow-roasted spices.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Vegetable_Biryani_IMG_001.jpg/960px-Vegetable_Biryani_IMG_001.jpg'
  },
  {
    id: 'f8',
    name: 'Dal Makhani & Naan',
    category: 'Indian',
    price: 330,
    description: 'Overnight simmered black lentils finished with cream, served with hot butter naan.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Dal_Makhani.jpg'
  },
  {
    id: 'f9',
    name: 'Punjabi Samosa',
    category: 'Indian',
    price: 150,
    description: 'Crispy pastry filled with spiced potatoes and peas, served with mint chutney.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Samosachutney.jpg/960px-Samosachutney.jpg'
  },
  {
    id: 'f10',
    name: 'Masala Dosa',
    category: 'Indian',
    price: 250,
    description: 'Crispy fermented crepe filled with savory potato filling, served with sambar and coconut chutney.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg'
  },
  {
    id: 'f3',
    name: 'Penne Arrabbiata',
    category: 'Continental',
    price: 380,
    description: 'Al dente penne pasta tossed in a spicy, flavorful tomato basil sauce.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Penne_Arrabbiata.jpg/960px-Penne_Arrabbiata.jpg'
  },
  {
    id: 'f4',
    name: 'Masala Chai',
    category: 'Beverages',
    price: 80,
    description: 'Traditional Indian spiced tea.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Chai_In_Sakora.jpg'
  },
  {
    id: 'f11',
    name: 'Sweet Lassi',
    category: 'Beverages',
    price: 120,
    description: 'Chilled, sweet yogurt-based drink flavored with a hint of rose and cardamom.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Lassi_%28Sweet%29.JPG/960px-Lassi_%28Sweet%29.JPG'
  },
  {
    id: 'f5',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 120,
    description: 'Soft milk-based dumplings soaked in fragrant sugar syrup.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Bowl_of_Gulab_Jamuns.jpg/960px-Bowl_of_Gulab_Jamuns.jpg'
  },
  {
    id: 'f12',
    name: 'Rasmalai',
    category: 'Desserts',
    price: 180,
    description: 'Soft paneer discs soaked in thickened, sweetened milk flavored with saffron and pistachios.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Rasmalai_with_carrot.jpg/960px-Rasmalai_with_carrot.jpg'
  }
];
