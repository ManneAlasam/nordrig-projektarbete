import { Router } from 'express';
import {
  getAllProducts,
  getProductBySlug,
  createProduct,
  deleteProduct,
} from '../services/productServices.js';

export const productsRouter = Router();

// Hämtar alla produkter i databasen
productsRouter.get('/', (req, res) => {
  res.json(getAllProducts());
});

// Söker produkter där namn innehåller söktermen och/eller filtrerar på kategori
productsRouter.get('/search', (req, res) => {
  const query = String(req.query.q ?? '');
  const category = String(req.query.category ?? '');
  res.json(getAllProducts(query, category || undefined));
});

// Hämtar en produkt baserat på dess slug, för produktdetaljsidan
productsRouter.get('/:slug', (req, res) => {
  const product = getProductBySlug(req.params.slug);

  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }

  res.json(product);
});

// Skapar en ny produkt
productsRouter.post('/', (req, res) => {
  const { name, description, brand, sku, price, image, publishDate, category } =
    req.body;

  if (!name) {
    return res.status(400).json({ message: 'Product name is required' });
  }
  if (!description) {
    return res.status(400).json({ message: 'Product description is required' });
  }
  if (!brand) {
    return res.status(400).json({ message: 'Product brand is required' });
  }
  if (!sku) {
    return res.status(400).json({ message: 'Product SKU is required' });
  }
  if (!price) {
    return res.status(400).json({ message: 'Product price is required' });
  }
  if (!image) {
    return res.status(400).json({ message: 'Product image is required' });
  }
  if (!publishDate) {
    return res
      .status(400)
      .json({ message: 'Product publish date is required' });
  }
  if (!category) {
    return res.status(400).json({ message: 'Product category is required' });
  }

  try {
    const id = createProduct({
      name,
      description,
      brand,
      sku,
      price,
      image,
      publishDate,
      category,
    });

    res.status(201).json({ id });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('UNIQUE constraint failed')
    ) {
      res
        .status(409)
        .json({ message: 'Ett SKU eller namn med samma värde finns redan' });
      return;
    }

    res.status(500).json({ message: 'Kunde inte skapa produkten' });
  }
});

// Tar bort en produkt
productsRouter.delete('/:id', (req, res) => {
  const deleted = deleteProduct(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.status(204).send();
});
