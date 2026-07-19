const express = require('express');
const { readData, writeData, nextId } = require('../utils/db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// GET /api/products?search=&category=&brand=&minPrice=&maxPrice=&sort=&page=&limit=
router.get('/', (req, res) => {
  let products = readData('products');
  const { search, category, brand, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  if (category && category !== 'All') {
    products = products.filter((p) => p.category === category);
  }
  if (brand && brand !== 'All') {
    products = products.filter((p) => p.brand === brand);
  }
  if (minPrice) {
    products = products.filter((p) => (p.salePrice ?? p.price) >= Number(minPrice));
  }
  if (maxPrice) {
    products = products.filter((p) => (p.salePrice ?? p.price) <= Number(maxPrice));
  }

  switch (sort) {
    case 'price-asc':
      products.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
      break;
    case 'price-desc':
      products.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
      break;
    case 'rating':
      products.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      products.sort((a, b) => b.specs.releaseYear - a.specs.releaseYear);
      break;
    default:
      break;
  }

  const total = products.length;
  const start = (Number(page) - 1) * Number(limit);
  const paged = products.slice(start, start + Number(limit));

  res.json({
    products: paged,
    total,
    page: Number(page),
    totalPages: Math.max(1, Math.ceil(total / Number(limit))),
    categories: [...new Set(readData('products').map((p) => p.category))],
    brands: [...new Set(readData('products').map((p) => p.brand))],
  });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const products = readData('products');
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found.' });

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  res.json({ product, related });
});

// POST /api/products (admin only)
router.post('/', authenticate, requireAdmin, (req, res) => {
  const products = readData('products');
  const body = req.body;

  if (!body.name || !body.price || !body.category || !body.brand) {
    return res.status(400).json({ message: 'Name, brand, category, and price are required.' });
  }

  const product = {
    id: nextId(products),
    name: body.name,
    brand: body.brand,
    category: body.category,
    price: Number(body.price),
    salePrice: body.salePrice ? Number(body.salePrice) : null,
    colorway: body.colorway || '',
    bgColor: body.bgColor || '#EDEAE2',
    accentColor: body.accentColor || '#2F5EFF',
    sizes: body.sizes || [7, 8, 9, 10, 11],
    sku: body.sku || `SKU-${Date.now()}`,
    description: body.description || '',
    specs: body.specs || { weight: '—', drop: '—', cushion: '—', upper: '—', outsole: '—', releaseYear: new Date().getFullYear() },
    stock: Number(body.stock) || 0,
    rating: 0,
    reviewsCount: 0,
    featured: !!body.featured,
    tags: body.tags || [],
  };

  products.push(product);
  writeData('products', products);
  res.status(201).json({ product });
});

// PUT /api/products/:id (admin only)
router.put('/:id', authenticate, requireAdmin, (req, res) => {
  const products = readData('products');
  const idx = products.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: 'Product not found.' });

  products[idx] = { ...products[idx], ...req.body, id: products[idx].id };
  writeData('products', products);
  res.json({ product: products[idx] });
});

// DELETE /api/products/:id (admin only)
router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const products = readData('products');
  const idx = products.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: 'Product not found.' });

  const [removed] = products.splice(idx, 1);
  writeData('products', products);
  res.json({ product: removed });
});

module.exports = router;
