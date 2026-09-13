import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// Egen layout för /admin/... — topprad + sidomeny, ingen kund-header/
// footer. RouterOutlet behövs eftersom AdminLayout är en förälder-route
// med egna barn-routes (admin-product-list, admin-new-product), se
// app.routes.ts.
@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.css',
  templateUrl: './admin-layout.html',
})
export class AdminLayout {}
