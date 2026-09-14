import { db } from '../db/db.js';
import type { Product } from '../models/products.js';

// Gör om ett produktnamn till en URL-vänlig slug
// T.ex. "RTX 5080 Astral" blir "rtx-5080-astral"
function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/å/g, 'a')
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Hämtar alla produkter eller filtrerar på söktermen om den finns
// Sorterat på nyaste publicerad först
export function getAllProducts(query?: string, category?: string): Product[] {
  const conditions: string[] = ['publishDate <= ?'];
  const params: string[] = [new Date().toISOString()];

  if (query) {
    conditions.push('name LIKE ?');
    params.push(`%${query}%`);
  }

  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }

  return db
    .prepare(
      `SELECT * FROM products WHERE ${conditions.join(' AND ')} ORDER BY publishDate DESC`,
    )
    .all(...params) as Product[];
}

// Hämtar en enskild produkt baserat på dess slug.
// Returnerar undefined om ingen produkt matchar.
export function getProductBySlug(slug: string): Product | undefined {
  return db.prepare(`SELECT * FROM products WHERE slug = ?`).get(slug) as
    Product | undefined;
}

// Skapar en ny produkt. Genererar sluggen automatiskt från namnet.
// Returnerar id på den nya raden
export function createProduct(data: {
  name: string;
  description: string;
  brand: string;
  sku: string;
  price: number;
  image: string;
  publishDate: string;
  category: string;
}): number {
  const slug = createSlug(data.name);

  const result = db
    .prepare(
      `
      INSERT INTO products (
      name,
      description,
      brand,
      sku,
      price,
      image,
      publishDate,
      category,
      slug
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
    )
    .run(
      data.name,
      data.description,
      data.brand,
      data.sku,
      data.price,
      data.image,
      data.publishDate,
      data.category,
      slug,
    );

  return result.lastInsertRowid as number;
}

// Tar bort en produkt baserat på dess id.
// Returnerar true om en rad faktiskt togs bort, annars false.
export function deleteProduct(id: string): boolean {
  const result = db.prepare(`DELETE FROM products WHERE id = ?`).run(id);

  return result.changes > 0;
}
