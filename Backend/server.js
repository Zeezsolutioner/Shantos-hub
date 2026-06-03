import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security configuration
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

// Prevent basic brute force attacks
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

// Complete structured database mock data tailored for Bangladesh footprint
const mockProducts = [
  {
    id: 1,
    name: "Shanto Air Pro Kicks 2026",
    slug: "shanto-air-pro-kicks-2026",
    description: "Premium engineered dynamic responsive mesh running shoe designed for heavy urban environments and premium fashion statement look.",
    base_price: 4200.00,
    category: "Sneakers",
    target_audience: "Men",
    is_flash_sale: true,
    flash_sale_price: 3500.00,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 101, size: "41", color: "Crimson Red", stock: 14 },
      { id: 102, size: "42", color: "Crimson Red", stock: 5 },
      { id: 103, size: "43", color: "Stealth Black", stock: 9 }
    ]
  },
  {
    id: 2,
    name: "Urban Alpha Street Retro",
    slug: "urban-alpha-street-retro",
    description: "Vintage vulcanized classic design lines optimized for premium daily lifestyle pairing and casual street presence.",
    base_price: 2990.00,
    category: "Casual Shoes",
    target_audience: "Men",
    is_flash_sale: false,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 104, size: "40", color: "Off-White Classic", stock: 15 },
      { id: 105, size: "42", color: "Off-White Classic", stock: 22 }
    ]
  },
  {
    id: 3,
    name: "Velocity Sports Trainer Matrix",
    slug: "velocity-sports-trainer-matrix",
    description: "Ultra-light breathable performance matrix weave tailored explicitly for athletic stability, gym workouts, and intense tracking routine.",
    base_price: 3800.00,
    category: "Sports Shoes",
    target_audience: "Women",
    is_flash_sale: true,
    flash_sale_price: 3100.00,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 106, size: "38", color: "Neon Pink Matrix", stock: 8 },
      { id: 107, size: "39", color: "Neon Pink Matrix", stock: 11 }
    ]
  }
];

// Complete API endpoints
app.get('/api/products', (req, res) => {
  const { category, target_audience, search } = req.query;
  let data = [...mockProducts];

  if (category) data = data.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (target_audience) data = data.filter(p => p.target_audience.toLowerCase() === target_audience.toLowerCase());
  if (search) data = data.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  res.json({ success: true, count: data.length, data });
});

app.get('/api/products/:slug', (req, res) => {
  const product = mockProducts.find(p => p.slug === req.params.slug);
  if (!product) return res.status(404).json({ success: false, message: 'Product route mismatch' });
  res.json({ success: true, data: product });
});

app.post('/api/orders', (req, res) => {
  const { cart, checkoutInfo } = req.body;
  if (!cart || cart.length === 0) return res.status(400).json({ success: false, message: 'Empty Cart' });
  
  const invoiceNumber = "SSH-" + Math.floor(100000 + Math.random() * 900000);
  res.status(201).json({
    success: true,
    message: 'Order created successfully!',
    invoiceNumber,
    trackingCode: "TRACK-" + Math.floor(1000000 + Math.random() * 9000000)
  });
});

app.listen(PORT, () => {
  console.log(`Shanto API backend running on port ${PORT}`);
});
