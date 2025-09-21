import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const imageMap = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);

export const placeholderImages = {
  hero: imageMap['hero'],
  workshop1: imageMap['workshop1'],
  avatar1: imageMap['avatar1'],
  product1: imageMap['product1'],
  product2: imageMap['product2'],
  product3: imageMap['product3'],
  product4: imageMap['product4'],
  product5: imageMap['product5'],
  product6: imageMap['product6'],
  loginArt: imageMap['login-art'],
};

export type Product = {
  id: string;
  name: string;
  category: 'Pottery' | 'Jewelry' | 'Painting' | 'Textiles' | 'Woodwork' | 'Other';
  price: number;
  description: string;
  dimensions: string;
  creationTime: string;
  imageUrl: string;
  imageHint: string;
  artisanId: string;
};

export type Artisan = {
  id: string;
  name: string;
  craftType: string;
  location: string;
  experience: number;
  email: string;
  phone: string;
  bio: string;
  avatarUrl: string;
  avatarHint: string;
  workshopUrl: string;
  workshopHint: string;
};

export const artisans: Artisan[] = [
  {
    id: 'artisan-1',
    name: 'Elena Vance',
    craftType: 'Ceramics',
    location: 'Asheville, NC',
    experience: 15,
    email: 'elena.vance@example.com',
    phone: '555-0101',
    bio: 'Creating functional and sculptural ceramics inspired by the Appalachian mountains. Each piece is hand-thrown and uniquely glazed.',
    avatarUrl: placeholderImages.avatar1.imageUrl,
    avatarHint: placeholderImages.avatar1.imageHint,
    workshopUrl: placeholderImages.workshop1.imageUrl,
    workshopHint: placeholderImages.workshop1.imageHint,
  },
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Mountain Mist Vase',
    category: 'Pottery',
    price: 85.0,
    description: 'A tall, elegant vase with a cascading blue and white glaze, reminiscent of morning mist over the mountains.',
    dimensions: '12" H x 5" W',
    creationTime: '8 hours',
    imageUrl: placeholderImages.product1.imageUrl,
    imageHint: placeholderImages.product1.imageHint,
    artisanId: 'artisan-1',
  },
  {
    id: 'prod-2',
    name: 'Silver Fern Necklace',
    category: 'Jewelry',
    price: 120.0,
    description: 'A delicate sterling silver necklace featuring a hand-stamped fern design, perfect for nature lovers.',
    dimensions: '18" chain, 1" pendant',
    creationTime: '4 hours',
    imageUrl: placeholderImages.product2.imageUrl,
    imageHint: placeholderImages.product2.imageHint,
    artisanId: 'artisan-1',
  },
  {
    id: 'prod-3',
    name: 'Sunset Over the Ridge',
    category: 'Painting',
    price: 350.0,
    description: 'An original oil painting capturing the vibrant colors of a sunset over the Blue Ridge Parkway.',
    dimensions: '24" W x 18" H',
    creationTime: '25 hours',
    imageUrl: placeholderImages.product3.imageUrl,
    imageHint: placeholderImages.product3.imageHint,
    artisanId: 'artisan-1',
  },
  {
    id: 'prod-4',
    name: 'Indigo Weaver Throw',
    category: 'Textiles',
    price: 275.0,
    description: 'A handwoven throw blanket made with naturally dyed indigo yarn in a traditional pattern.',
    dimensions: '50" x 60"',
    creationTime: '40 hours',
    imageUrl: placeholderImages.product4.imageUrl,
    imageHint: placeholderImages.product4.imageHint,
    artisanId: 'artisan-1',
  },
  {
    id: 'prod-5',
    name: 'Live Edge Maple Bowl',
    category: 'Woodwork',
    price: 150.0,
    description: 'A beautiful and unique bowl carved from a single piece of maple wood, preserving the natural edge of the tree.',
    dimensions: '10" Diameter, 4" H',
    creationTime: '10 hours',
    imageUrl: placeholderImages.product5.imageUrl,
    imageHint: placeholderImages.product5.imageHint,
    artisanId: 'artisan-1',
  },
   {
    id: 'prod-6',
    name: 'Beeswax & Lavender Candles',
    category: 'Other',
    price: 45.0,
    description: 'Set of three hand-poured beeswax candles scented with pure lavender essential oil. Housed in amber glass jars.',
    dimensions: '3" H x 2.5" W each',
    creationTime: '3 hours',
    imageUrl: placeholderImages.product6.imageUrl,
    imageHint: placeholderImages.product6.imageHint,
    artisanId: 'artisan-1',
  },
];

export const user = artisans[0];
