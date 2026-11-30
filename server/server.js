import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Product, Order, Contact, Newsletter } from './models/Schemas.js';
import { SEED_PRODUCTS } from './data/seedProducts.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let dbConnected = false;

async function connectDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.log('No MONGO_URI set — running with in-memory fallback catalog.');
    return;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    dbConnected = true;
    console.log('MongoDB connected successfully.');

    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(SEED_PRODUCTS);
      console.log('Seeded MongoDB with 12 VOLTEX products.');
    }
  } catch (err) {
    console.warn('MongoDB unavailable, using fallback data:', err.message);
    dbConnected = false;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', dbConnected });
});

app.get('/api/products', async (_req, res) => {
  try {
    if (dbConnected) {
      const products = await Product.find();
      return res.json(products);
    }
    return res.json(SEED_PRODUCTS);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const item = await Product.findOne({ id: req.params.id });
      if (!item) return res.status(404).json({ message: 'Product not found' });
      return res.json(item);
    }
    const item = SEED_PRODUCTS.find((p) => p.id === req.params.id);
    if (!item) return res.status(404).json({ message: 'Product not found' });
    return res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const orderNumber = 'VX-' + Math.floor(100000 + Math.random() * 900000);
    const payload = { ...req.body, orderNumber };
    if (dbConnected) {
      const created = await Order.create(payload);
      return res.status(201).json(created);
    }
    return res.status(201).json({ ...payload, status: 'Demo Order Confirmed (Offline Mode)' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    if (dbConnected) {
      const msg = await Contact.create(req.body);
      return res.status(201).json({ message: 'Message received!', data: msg });
    }
    return res.status(201).json({ message: 'Message received (Demo mode)!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });
    if (dbConnected) {
      await Newsletter.findOneAndUpdate({ email }, { email }, { upsert: true });
    }
    return res.status(201).json({ message: 'Subscribed to VOLTEX drops!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`VOLTEX API running on http://localhost:${PORT}`);
  });
});