# NordRig

**NordRig** is a webshop for computer components, built as a school project for the JavaScript 3 course (EC Utbildning, YH). The project is structured as a monorepo with an Angular client and an Express server and follows a wireframe with seven pages: home, search results, product detail, basket, checkout, admin product list and admin new-product form.

## Installation

1. Unzip the project folder and open a terminal in it.
2. Install the server's dependencies (Express, better-sqlite3, TypeScript, tsx):
   ```
   cd server
   npm install
   ```
3. Create a `.env` file in `server/` based on `.env.example` and set a port, e.g.:
   ```
   cd server
   copy .env.example .env
   ```
   Then open `server/.env` and set:
   ```
   PORT=3000
   ```
4. Install the client's dependencies (Angular, @lucide/angular, RxJS, Tailwind CSS, TypeScript, Vitest):
   ```
   cd client
   npm install
   ```
5. Start the server:
   ```
   cd server
   npm run dev
   ```
6. Start the client in a new terminal window:
   ```
   cd client
   npm start
   ```
7. Open `http://localhost:4200` in your browser. The client's dev server proxies all `/api` requests to the server on port 3000 (see `client/proxy.conf.json`).

All `cd` commands above start from the project's root folder (where you unzipped it), not from each other, so each step works whether or not you open a new terminal window.

## How the server project was set up

The `server/` project was scaffolded from scratch with the following commands, run in this order:

```
npx tsc --init
npm init -y
npm install express
npm install -D typescript tsx @types/node @types/express
npm install better-sqlite3
npm install -D @types/better-sqlite3
```

- `npx tsc --init` and `npm init -y` created the initial `tsconfig.json` and `package.json`.
- `npm install express` added Express as a runtime dependency.
- `npm install -D typescript tsx @types/node @types/express` added TypeScript itself, `tsx` (runs TypeScript directly during development via `npm run dev`), and the type definitions needed for Node and Express.
- `npm install better-sqlite3` added the database driver as a runtime dependency.
- `npm install -D @types/better-sqlite3` added its type definitions the same way as for Express above.

This section is just documentation of how the project came to be, running `npm install` as described under **Installation** installs everything from `package.json` in one go, so these commands don't need to be run again.

## Pages

- **Home** - hero section, three category spotlights ("Spots"), and a product grid with a "New" badge for products published in the last 7 days.
- **Search results** - filters products by name via the search field in the header, or by category via the Spots links.
- **Product detail** . a single product with a dynamic page title and a carousel of similar products.
- **Basket** - edit quantities or remove products, with a grand total, saved to the browser's localStorage.
- **Checkout** - customer details form and a summary of the basket.
- **Admin: product list** (`/admin/products`) - table of all products with the ability to delete.
- **Admin: new product** (`/admin/products/new`) - form for adding a new product.

## Tech stack

**Client**

- Angular 22 (standalone components, signals, zoneless change detection)
- Tailwind CSS v4
- @lucide/angular for icons
- TypeScript

**Server**

- Express 5
- better-sqlite3
- TypeScript (NodeNext modules)

## Project structure

<details>
<summary>Root</summary>

```txt
client/
server/
.gitignore
.prettierrc
package.json
products.http
```

</details>

<details>
<summary>client/src/app/</summary>

```txt
layout/
  header/
  footer/
  public-layout/
  admin-layout/
pages/
  home/
  search-results/
  product-detail/
  basket/
  checkout/
  admin-product-list/
  admin-new-product/
models/
  products.ts
  basket.ts
services/
  basket.ts
app.routes.ts
app.config.ts
app.ts
app.html
```

</details>

<details>
<summary>server/src/</summary>

```txt
db/
  db.ts
  schema.ts
models/
  products.ts
services/
  productServices.ts
routes/
  products.ts
index.ts
```

</details>

## API

The server exposes a REST API under `/api/products`:

| Method | Endpoint                  | Description                          |
| ------ | ------------------------- | ------------------------------------ |
| GET    | `/api/products`           | Get all products                     |
| GET    | `/api/products/search?q=` | Search products by name matching `q` |
| GET    | `/api/products/:slug`     | Get a single product by its slug     |
| POST   | `/api/products`           | Create a new product                 |
| DELETE | `/api/products/:id`       | Delete a product                     |

The database (`server/nordrig-server.db`, SQLite) is created automatically on server start if it doesn't already exist.

## Project by

> Manne
