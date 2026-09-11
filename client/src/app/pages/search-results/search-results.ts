import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { Product } from '../../models/products';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-search-results',
  styleUrl: './search-results.css',
  templateUrl: './search-results.html',
})
export class SearchResults {
  // Bindas automatiskt från query-parametern ?q=... tack vare
  // withComponentInputBinding() i app.config.ts. Det blir samma mekanik
  // som slug i product-detail fast här är det en query-param och inte en path-param
  q = input<string>('');

  // Körs om automatiskt varje gång q() ändras (t.ex. ny sökning från
  // samma sida). encodeURIComponent skyddar mot mellanslag/speciella tecken
  // i söktermen som annars skulle sabba URL:en
  results = httpResource<Product[]>(
    () => `/api/products/search?q=${encodeURIComponent(this.q())}`,
    { defaultValue: [] },
  );
}
