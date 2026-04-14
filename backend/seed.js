const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  // Electronics
  {
    name: 'Apple iPhone 15 Pro Max',
    price: 1199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    description: '6.7-inch Super Retina XDR display, A17 Pro chip, 48MP camera system',
    rating: 4.8,
    reviews: 2341
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    price: 1099.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
    description: '6.8-inch Dynamic AMOLED, Snapdragon 8 Gen 3, 200MP camera',
    rating: 4.7,
    reviews: 1876
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    price: 349.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    description: 'Industry-leading noise cancellation, 30-hour battery life',
    rating: 4.9,
    reviews: 5432
  },
  {
    name: 'MacBook Pro 14-inch M3',
    price: 1999.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    description: 'Apple M3 chip, 18-hour battery, Liquid Retina XDR display',
    rating: 4.9,
    reviews: 3210
  },
  {
    name: 'iPad Air 5th Generation',
    price: 599.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    description: '10.9-inch Liquid Retina, M1 chip, 5G capable',
    rating: 4.7,
    reviews: 1543
  },
  {
    name: 'Logitech MX Master 3S Mouse',
    price: 99.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    description: '8K DPI sensor, quiet clicks, USB-C charging',
    rating: 4.8,
    reviews: 4321
  },

  // Clothing
  {
    name: "Levi's 501 Original Jeans",
    price: 69.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&h=400&fit=crop',
    description: 'Classic straight fit, 100% cotton denim, iconic button fly',
    rating: 4.5,
    reviews: 8765
  },
  {
    name: 'Nike Air Max 270',
    price: 149.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Max Air unit, breathable mesh upper, iconic silhouette',
    rating: 4.6,
    reviews: 6543
  },
  {
    name: 'Adidas Ultraboost 23',
    price: 189.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop',
    description: 'Responsive Boost midsole, Primeknit+ upper, Continental rubber',
    rating: 4.7,
    reviews: 3421
  },
  {
    name: 'Champion Reverse Weave Hoodie',
    price: 59.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=400&fit=crop',
    description: 'Heavyweight fleece, reduced shrinkage, ribbed cuffs and waistband',
    rating: 4.4,
    reviews: 2198
  },
  {
    name: 'Uniqlo Ultra Light Down Jacket',
    price: 89.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&h=400&fit=crop',
    description: 'Lightweight, packable, 90% down fill, water-resistant',
    rating: 4.6,
    reviews: 4312
  },

  // Books
  {
    name: 'The Pragmatic Programmer',
    price: 49.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
    description: 'Your journey to mastery — 20th Anniversary Edition',
    rating: 4.8,
    reviews: 12543
  },
  {
    name: 'Clean Code by Robert Martin',
    price: 44.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=400&fit=crop',
    description: 'A Handbook of Agile Software Craftsmanship',
    rating: 4.7,
    reviews: 9876
  },
  {
    name: 'Atomic Habits by James Clear',
    price: 27.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=400&fit=crop',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones',
    rating: 4.9,
    reviews: 34521
  },
  {
    name: 'The Alchemist by Paulo Coelho',
    price: 14.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=400&fit=crop',
    description: 'A fable about following your dream and listening to your heart',
    rating: 4.7,
    reviews: 45321
  },

  // Home & Kitchen
  {
    name: 'Instant Pot Duo 7-in-1',
    price: 99.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    description: 'Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker',
    rating: 4.7,
    reviews: 23456
  },
  {
    name: 'Dyson V15 Detect Vacuum',
    price: 749.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    description: 'Laser dust detection, 60 min runtime, HEPA filtration',
    rating: 4.8,
    reviews: 5432
  },
  {
    name: 'Nespresso Vertuo Coffee Maker',
    price: 199.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    description: 'Centrifusion technology, 5 cup sizes, 37 oz water tank',
    rating: 4.6,
    reviews: 8765
  },
  {
    name: 'KitchenAid Stand Mixer',
    price: 449.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    description: '5 quart bowl, 10 speeds, tilt-head design, multiple attachments',
    rating: 4.9,
    reviews: 15432
  },

  // Sports
  {
    name: 'Yoga Mat Premium 6mm',
    price: 39.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925228565-16e2c9f8b5be?w=400&h=400&fit=crop',
    description: 'Non-slip surface, eco-friendly TPE material, alignment lines',
    rating: 4.5,
    reviews: 6789
  },
  {
    name: 'Bowflex SelectTech Dumbbells',
    price: 399.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=400&h=400&fit=crop',
    description: 'Adjusts from 5 to 52.5 lbs, replaces 15 sets of weights',
    rating: 4.7,
    reviews: 4321
  },
  {
    name: 'Fitbit Charge 6',
    price: 159.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd6b0?w=400&h=400&fit=crop',
    description: 'Heart rate tracking, GPS, sleep monitoring, 7-day battery',
    rating: 4.4,
    reviews: 3456
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`✅ Inserted ${products.length} products`);

    mongoose.connection.close();
    console.log('✅ Database seeded successfully! You can now start the server.');
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDB();
