// Seeds the database with products.json: npm run populate
require('dotenv').config();

const connectDB = require('./db/connect');
const Product = require('./models/product');
const jsonProducts = require('./products.json');

const start = async () => {
  if (!process.env.MONGO_URI) {
    console.error('Missing MONGO_URI environment variable. Copy .env.example to .env and set it.');
    process.exit(1);
  }
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.create(jsonProducts);
    console.log(`Inserted ${jsonProducts.length} products`);
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

start();
