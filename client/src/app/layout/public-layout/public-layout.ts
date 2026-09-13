import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

// Layout för alla kundsidor (allt utom /admin/...). Låg tidigare direkt i
// app.html, men flyttades hit så att admin-routes kan visas under en egen
// AdminLayout utan header/footer, se app.routes.ts.
@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-public-layout',
  styleUrl: './public-layout.css',
  templateUrl: './public-layout.html',
})
export class PublicLayout {}
