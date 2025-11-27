import { User, CropListing, Message, ScanResult } from "@/types";

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'John Doe',
    email: 'john@farm.com',
    password: 'farmer123',
    role: 'farmer',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    location: 'Iowa, USA',
    bio: 'Sustainable corn and soy farmer with 20 years of experience.'
  },
  {
    id: 'u2',
    name: 'Alice Smith',
    email: 'alice@market.com',
    password: 'buyer123',
    role: 'buyer',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    location: 'Chicago, IL',
    bio: 'Sourcing fresh produce for local restaurants.'
  }
];

export const MOCK_LISTINGS: CropListing[] = [
  {
    id: 'c1',
    farmerId: 'u1',
    title: 'Organic Sweet Corn',
    description: 'Freshly harvested sweet corn, grown without pesticides. Perfect for grilling.',
    pricePerUnit: 0.50,
    unit: 'ear',
    quantityAvailable: 5000,
    category: 'Vegetables',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    location: 'Iowa, USA',
    createdAt: '2023-10-01T10:00:00Z'
  },
  {
    id: 'c2',
    farmerId: 'u1',
    title: 'Heritage Soybeans',
    description: 'High-protein non-GMO soybeans.',
    pricePerUnit: 25.00,
    unit: 'bushel',
    quantityAvailable: 200,
    category: 'Grains',
    imageUrl: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=800&q=80',
    location: 'Iowa, USA',
    createdAt: '2023-10-05T14:30:00Z'
  },
  {
    id: 'c3',
    farmerId: 'u1',
    title: 'Red Delicious Apples',
    description: 'Crisp and sweet apples from our orchard.',
    pricePerUnit: 1.20,
    unit: 'lb',
    quantityAvailable: 1000,
    category: 'Fruits',
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
    location: 'Iowa, USA',
    createdAt: '2023-10-10T09:15:00Z'
  },
  {
    id: 'c4',
    farmerId: 'u1',
    title: 'Russet Potatoes',
    description: 'Classic russet potatoes, great for baking.',
    pricePerUnit: 0.80,
    unit: 'lb',
    quantityAvailable: 3000,
    category: 'Vegetables',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    location: 'Idaho, USA',
    createdAt: '2023-10-12T08:00:00Z'
  },
  {
    id: 'c5',
    farmerId: 'u1',
    title: 'Fresh Carrots',
    description: 'Crunchy orange carrots, harvested daily.',
    pricePerUnit: 1.50,
    unit: 'bunch',
    quantityAvailable: 500,
    category: 'Vegetables',
    imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80',
    location: 'California, USA',
    createdAt: '2023-10-13T11:20:00Z'
  },
  {
    id: 'c6',
    farmerId: 'u1',
    title: 'Wheat Grain',
    description: 'Hard red winter wheat, high protein content.',
    pricePerUnit: 0.30,
    unit: 'lb',
    quantityAvailable: 10000,
    category: 'Grains',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    location: 'Kansas, USA',
    createdAt: '2023-10-14T09:00:00Z'
  },
  {
    id: 'c7',
    farmerId: 'u1',
    title: 'Strawberries',
    description: 'Sweet and juicy organic strawberries.',
    pricePerUnit: 4.00,
    unit: 'lb',
    quantityAvailable: 200,
    category: 'Fruits',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4b0a6?auto=format&fit=crop&w=800&q=80',
    location: 'California, USA',
    createdAt: '2023-10-15T10:30:00Z'
  },
  {
    id: 'c8',
    farmerId: 'u1',
    title: 'Pumpkins',
    description: 'Large orange pumpkins, perfect for Halloween.',
    pricePerUnit: 5.00,
    unit: 'each',
    quantityAvailable: 100,
    category: 'Vegetables',
    imageUrl: 'https://images.unsplash.com/photo-1570527140771-020891229bb4?auto=format&fit=crop&w=800&q=80',
    location: 'New York, USA',
    createdAt: '2023-10-16T12:00:00Z'
  },
  {
    id: 'c9',
    farmerId: 'u1',
    title: 'Blueberries',
    description: 'Fresh picked blueberries, rich in antioxidants.',
    pricePerUnit: 6.00,
    unit: 'lb',
    quantityAvailable: 150,
    category: 'Fruits',
    imageUrl: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=800&q=80',
    location: 'Maine, USA',
    createdAt: '2023-10-17T14:15:00Z'
  },
  {
    id: 'c10',
    farmerId: 'u1',
    title: 'Barley',
    description: 'High quality barley for brewing or feed.',
    pricePerUnit: 0.25,
    unit: 'lb',
    quantityAvailable: 8000,
    category: 'Grains',
    imageUrl: 'https://images.unsplash.com/photo-1536510233921-8e5043fce771?auto=format&fit=crop&w=800&q=80',
    location: 'Montana, USA',
    createdAt: '2023-10-18T08:45:00Z'
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: 'u2',
    receiverId: 'u1',
    content: 'Hi John, is the corn still available?',
    timestamp: '2023-10-12T08:00:00Z',
    read: true
  },
  {
    id: 'm2',
    senderId: 'u1',
    receiverId: 'u2',
    content: 'Yes Alice, we have plenty left. How much do you need?',
    timestamp: '2023-10-12T08:05:00Z',
    read: false
  }
];

export const MOCK_SCAN_RESULTS: ScanResult[] = [
  {
    id: 's1',
    imageUrl: 'https://images.unsplash.com/photo-1596436592830-475252a81881?auto=format&fit=crop&w=800&q=80',
    diseaseName: 'Corn Rust',
    confidence: 0.95,
    description: 'Common fungal disease affecting corn leaves.',
    treatments: ['Apply fungicide', 'Rotate crops', 'Plant resistant hybrids'],
    date: '2023-10-11T16:20:00Z'
  }
];

export const MOCK_ORDERS = [
  {
    id: 'CC-12345',
    buyerId: 'u2',
    items: [
      { ...MOCK_LISTINGS[0], quantity: 10 },
      { ...MOCK_LISTINGS[4], quantity: 5 }
    ],
    totalAmount: 25.50,
    status: 'Shipped' as const,
    date: '2023-10-26T10:00:00Z'
  },
  {
    id: 'CC-12331',
    buyerId: 'u2',
    items: [
      { ...MOCK_LISTINGS[3], quantity: 20 },
      { ...MOCK_LISTINGS[6], quantity: 3 }
    ],
    totalAmount: 28.00,
    status: 'Processing' as const,
    date: '2023-10-22T14:30:00Z'
  },
  {
    id: 'CC-12298',
    buyerId: 'u2',
    items: [
      { ...MOCK_LISTINGS[2], quantity: 15 }
    ],
    totalAmount: 18.00,
    status: 'Delivered' as const,
    date: '2023-10-15T09:20:00Z'
  },
  {
    id: 'CC-12276',
    buyerId: 'u2',
    items: [
      { ...MOCK_LISTINGS[1], quantity: 2 },
      { ...MOCK_LISTINGS[5], quantity: 10 }
    ],
    totalAmount: 53.00,
    status: 'Delivered' as const,
    date: '2023-10-10T16:45:00Z'
  }
];
