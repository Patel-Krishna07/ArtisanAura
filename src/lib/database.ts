// This is a mock database that reads and writes to a JSON file.
import fs from 'fs/promises';
import path from 'path';
import type { Artisan, Product } from './placeholder-data';

const DB_FILE = path.join(process.cwd(), 'src', 'lib', 'db.json');

type DbData = {
  artisans: Artisan[];
  products: Product[];
};

async function readDb(): Promise<DbData> {
  try {
    const data = await fs.readFile(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, we can initialize with placeholder data
    const initialArtisans = [{
      id: 'artisan-1',
      name: 'Elena Vance',
      craftType: 'Ceramics',
      location: 'Asheville, NC',
      experience: 15,
      email: 'elena.vance@example.com',
      phone: '555-0101',
      bio: 'Creating functional and sculptural ceramics inspired by the Appalachian mountains. Each piece is hand-thrown and uniquely glazed.',
      avatarUrl: 'https://picsum.photos/seed/avatar1/100/100',
      avatarHint: 'person portrait',
      workshopUrl: 'https://picsum.photos/seed/workshop1/800/600',
      workshopHint: 'artisan workshop'
    }];
    const initialProducts = [
      {
        id: 'prod-1',
        name: 'Mountain Mist Vase',
        category: 'Pottery',
        price: 6500,
        description: 'A tall, elegant vase with a cascading blue and white glaze, reminiscent of morning mist over the mountains.',
        dimensions: '12" H x 5" W',
        creationTime: '8 hours',
        imageUrl: 'https://picsum.photos/seed/product1/400/300',
        imageHint: 'ceramic vase',
        artisanId: 'artisan-1',
      },
      {
        id: 'prod-2',
        name: 'Silver Fern Necklace',
        category: 'Jewelry',
        price: 9000,
        description: 'A delicate sterling silver necklace featuring a hand-stamped fern design, perfect for nature lovers.',
        dimensions: '18" chain, 1" pendant',
        creationTime: '4 hours',
        imageUrl: 'https://picsum.photos/seed/product2/400/300',
        imageHint: 'silver necklace',
        artisanId: 'artisan-1',
      },
      {
        id: 'prod-3',
        name: 'Sunset Over the Ridge',
        category: 'Painting',
        price: 26000,
        description: 'An original oil painting capturing the vibrant colors of a sunset over the Blue Ridge Parkway.',
        dimensions: '24" W x 18" H',
        creationTime: '25 hours',
        imageUrl: 'https://picsum.photos/seed/product3/400/300',
        imageHint: 'oil painting',
        artisanId: 'artisan-1',
      },
      {
        id: 'prod-4',
        name: 'Indigo Weaver Throw',
        category: 'Textiles',
        price: 20000,
        description: 'A handwoven throw blanket made with naturally dyed indigo yarn in a traditional pattern.',
        dimensions: '50" x 60"',
        creationTime: '40 hours',
        imageUrl: 'https://picsum.photos/seed/product4/400/300',
        imageHint: 'woven textile',
        artisanId: 'artisan-1',
      },
      {
        id: 'prod-5',
        name: 'Live Edge Maple Bowl',
        category: 'Woodwork',
        price: 11000,
        description: 'A beautiful and unique bowl carved from a single piece of maple wood, preserving the natural edge of the tree.',
        dimensions: '10" Diameter, 4" H',
        creationTime: '10 hours',
        imageUrl: 'https://picsum.photos/seed/product5/400/300',
        imageHint: 'wooden bowl',
        artisanId: 'artisan-1',
      },
       {
        id: 'prod-6',
        name: 'Beeswax & Lavender Candles',
        category: 'Other',
        price: 3500,
        description: 'Set of three hand-poured beeswax candles scented with pure lavender essential oil. Housed in amber glass jars.',
        dimensions: '3" H x 2.5" W each',
        creationTime: '3 hours',
        imageUrl: 'https://picsum.photos/seed/product6/400/300',
        imageHint: 'handmade candles',
        artisanId: 'artisan-1',
      },
    ];
    const data = { artisans: initialArtisans, products: initialProducts };
    await writeDb(data);
    return data;
  }
}

async function writeDb(data: DbData): Promise<void> {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export async function getProducts(): Promise<Product[]> {
  const db = await readDb();
  return db.products;
}

export async function getArtisan(id: string): Promise<Artisan | undefined> {
  const db = await readDb();
  return db.artisans.find(a => a.id === id);
}

export async function updateArtisan(artisan: Artisan): Promise<void> {
    const db = await readDb();
    const index = db.artisans.findIndex(a => a.id === artisan.id);
    if (index > -1) {
        db.artisans[index] = artisan;
    } else {
        db.artisans.push(artisan);
    }
    await writeDb(db);
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const db = await readDb();
    const newProduct: Product = {
        ...product,
        id: `prod-${Date.now()}`
    };
    db.products.push(newProduct);
    await writeDb(db);
    return newProduct;
}
