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
  category = input<string>('');

  // Körs om automatiskt varje gång q() eller category() ändras (t.ex. ny sökning
  // från samma sida, eller en klick på en Spot-komponent på startsidan).
  // encodeURIComponent skyddar mot mellanslag/speciella tecken som annars
  // skulle sabba URL:en
  results = httpResource<Product[]>(
    () => {
      // Angulars withComponentInputBinding() sätter inputen till undefined
      // (inte '') när query-parametern saknas i URL:en, så vi faller
      // tillbaka på tomt värde manuellt istället för att lita på
      // input()-standardvärdet.
      const q = this.q() ?? '';
      const category = this.category() ?? '';
      return `/api/products/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`;
    },
    { defaultValue: [] },
  );
}
