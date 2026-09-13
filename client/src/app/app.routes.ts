import { Routes } from '@angular/router';

// Två föräldra-routes, en per layout. En barn-routes path läggs ihop med
// förälderns path (t.ex. '' + 'search' = '/search', 'admin' + 'products'
// = '/admin/products') — samma URL:er som innan, bara nästlade under rätt
// layout-komponent.
export const routes: Routes = [
  {
    // Kundsidorna: header + router-outlet + footer (PublicLayout).
    path: '',
    loadComponent: () =>
      import('./layout/public-layout/public-layout').then(
        (m) => m.PublicLayout,
      ),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./pages/search-results/search-results').then(
            (m) => m.SearchResults,
          ),
      },
      {
        path: 'products/:slug',
        loadComponent: () =>
          import('./pages/product-detail/product-detail').then(
            (m) => m.ProductDetail,
          ),
      },
      {
        path: 'basket',
        loadComponent: () =>
          import('./pages/basket/basket').then((m) => m.Basket),
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('./pages/checkout/checkout').then((m) => m.Checkout),
      },
    ],
  },

  {
    // Adminsidorna: egen topprad ("Administration") + sidomeny +
    // router-outlet (AdminLayout) — ingen kund-header/footer här.
    path: 'admin',
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/admin-product-list/admin-product-list').then(
            (m) => m.AdminProductList,
          ),
      },
      {
        path: 'products/new',
        loadComponent: () =>
          import('./pages/admin-new-product/admin-new-product').then(
            (m) => m.AdminNewProduct,
          ),
      },
    ],
  },
];
