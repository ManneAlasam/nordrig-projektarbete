import { Routes } from '@angular/router';

export const routes: Routes = [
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
    loadComponent: () => import('./pages/basket/basket').then((m) => m.Basket),
  },

  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout/checkout').then((m) => m.Checkout),
  },

  {
    path: 'admin/products',
    loadComponent: () =>
      import('./pages/admin-product-list/admin-product-list').then(
        (m) => m.AdminProductList,
      ),
  },

  {
    path: 'admin/products/new',
    loadComponent: () =>
      import('./pages/admin-new-product/admin-new-product').then(
        (m) => m.AdminNewProduct,
      ),
  },
];
