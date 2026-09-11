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

export function getAllProducts(query?: string): Product[] {
  if (query) {
    return db
      .prepare(
        `SELECT * FROM products WHERE name LIKE ? AND publishDate <= ? ORDER BY publishDate DESC`,
      )
      .all(`%${query}%`, new Date().toISOString()) as Product[];
  }
  return db
    .prepare(
      `SELECT * FROM products WHERE publishDate <= ? ORDER BY publishDate DESC`,
    )
    .all(new Date().toISOString()) as Product[];
}

// Hämtar en enskild produkt baserat på dess slug.
// Returnerar undefined om ingen produkt matcher.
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
      slug
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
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
