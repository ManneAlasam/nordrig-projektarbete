import { Component, signal } from '@angular/core';
import {
  LucideGlobe,
  LucidePlane,
  LucideShield,
  LucideSparkles,
  LucideChevronDown,
} from '@lucide/angular';

type FooterSection = 'categories' | 'pages' | 'support';

@Component({
  imports: [
    LucideGlobe,
    LucidePlane,
    LucideShield,
    LucideSparkles,
    LucideChevronDown,
  ],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  // Vilken footer-sektion som är utfälld på mobil (endast en åt gången, enligt wireframe)
  // Ignoreras helt utanför mobile version.
  openSection = signal<FooterSection | null>('categories');

  toggleSection(section: FooterSection): void {
    this.openSection.update((current) =>
      current === section ? null : section,
    );
  }
}
