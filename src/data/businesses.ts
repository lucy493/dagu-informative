import { Hotel, Hospital, ShoppingBag, MapPin, Phone, ExternalLink } from 'lucide-react';

export type Category = 'Hotels' | 'Hospitals' | 'Shops';

export interface Business {
  id: string;
  name: string;
  category: Category;
  phone: string;
  location: string;
  mapsUrl: string;
  image: string;
  description: string;
}

export const CATEGORIES: { name: Category; icon: any; color: string; image: string }[] = [
  { 
    name: 'Hotels', 
    icon: Hotel, 
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7d6e1024-0d13-4623-9238-4f498ca78b53/hotels-category-hero-62c3e20e-1775678686128.webp'
  },
  { 
    name: 'Hospitals', 
    icon: Hospital, 
    color: 'bg-red-100 text-red-700 border-red-200',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7d6e1024-0d13-4623-9238-4f498ca78b53/hospitals-category-hero-05540362-1775678686244.webp'
  },
  { 
    name: 'Shops', 
    icon: ShoppingBag, 
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7d6e1024-0d13-4623-9238-4f498ca78b53/shops-category-hero-390a7769-1775678685713.webp'
  },
];

export const BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Agda Hotel',
    category: 'Hotels',
    phone: '+251 33 666 0123',
    location: 'Main Road, Near Regional Administration',
    mapsUrl: 'https://www.google.com/maps/search/Agda+Hotel+Semera',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    description: 'Premier luxury accommodation in the heart of Semera with modern amenities and conference facilities.'
  },
  {
    id: '2',
    name: 'Dalifagi Hotel',
    category: 'Hotels',
    phone: '+251 33 666 0456',
    location: 'Central Square, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Dalifagi+Hotel+Semera',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    description: 'Comfortable stay with traditional Ethiopian hospitality and an excellent restaurant.'
  },
  {
    id: '3',
    name: 'Semera Holiday Hotel',
    category: 'Hotels',
    phone: '+251 33 666 0789',
    location: 'Airport Road, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Semera+Holiday+Hotel',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
    description: 'Conveniently located for travelers, offering quiet rooms and prompt service.'
  },
  {
    id: '4',
    name: 'Semera Public Hospital',
    category: 'Hospitals',
    phone: '+251 33 666 1111',
    location: 'Health District, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Semera+Public+Hospital',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=800',
    description: 'Leading public healthcare facility providing emergency and specialized medical services.'
  },
  {
    id: '5',
    name: 'Afar Referral Hospital',
    category: 'Hospitals',
    phone: '+251 33 666 2222',
    location: 'University Area, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Afar+Referral+Hospital+Semera',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    description: 'Modern referral center equipped with advanced diagnostic tools and specialized clinics.'
  },
  {
    id: '6',
    name: 'Semera Central Market',
    category: 'Shops',
    phone: '+251 33 666 3333',
    location: 'Downtown Market Square',
    mapsUrl: 'https://www.google.com/maps/search/Semera+Central+Market',
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800',
    description: 'The hub for local trade, offering everything from fresh produce to traditional crafts.'
  },
  {
    id: '7',
    name: 'Afar Electronics',
    category: 'Shops',
    phone: '+251 33 666 4444',
    location: 'Commercial Block B, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Afar+Electronics+Semera',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800',
    description: 'Your one-stop shop for mobile phones, laptops, and household electronic appliances.'
  },
  {
    id: '8',
    name: 'Nomad Boutique',
    category: 'Shops',
    phone: '+251 33 666 5555',
    location: 'Agda Plaza, Semera',
    mapsUrl: 'https://www.google.com/maps/search/Nomad+Boutique+Semera',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    description: 'Elegant local and modern fashion for men and women in a boutique setting.'
  }
];