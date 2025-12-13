export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: number;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Wireless Noise Cancelling Headphones',
        price: 299.99,
        description: 'Experience premium sound quality with our top-of-the-line noise cancelling headphones. Perfect for travel and work.',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
        rating: 4.8,
    },
    {
        id: '2',
        name: 'Smart Fitness Watch',
        price: 199.50,
        description: 'Track your health and fitness goals with this advanced smartwatch. Features heart rate monitoring and GPS.',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
        rating: 4.5,
    },
    {
        id: '3',
        name: 'Ergonomic Office Chair',
        price: 349.00,
        description: 'Work in comfort with this fully adjustable ergonomic office chair. Designed to support your back during long hours.',
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80',
        rating: 4.7,
    },
    {
        id: '4',
        name: 'Premium Leather Bag',
        price: 149.99,
        description: 'Handcrafted from genuine leather, this bag combines style and durability. Spacious enough for all your essentials.',
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80',
        rating: 4.9,
    },
    {
        id: '5',
        name: '4K Ultra HD Smart TV',
        price: 899.00,
        description: 'Immerse yourself in stunning visuals with this 55-inch 4K Smart TV. Supports all major streaming apps.',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&q=80',
        rating: 4.6,
    },
    {
        id: '6',
        name: 'Running Shoes',
        price: 129.95,
        description: 'Lightweight and breathable running shoes designed for maximum performance and comfort.',
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
        rating: 4.4,
    },
];

export const categories = [
    { id: 'electronics', name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=500&q=80' },
    { id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80' },
    { id: 'furniture', name: 'Furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80' },
    { id: 'home', name: 'Home & Garden', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&q=80' },
];
