import { db } from './db.js';

// Skapar products-tabellen om den inte redan finns.
// Importeras i index.ts så att detta körs vid varje serverstart,
// inte bara vid manuell körning – annars "no such table" på en ren maskin.
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  brand TEXT NOT NULL,
  sku TEXT NOT NULL UNIQUE, 
  price INTEGER NOT NULL,
  image TEXT NOT NULL,
  publishDate TEXT NOT NULL,
  category TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE
  )
`);
