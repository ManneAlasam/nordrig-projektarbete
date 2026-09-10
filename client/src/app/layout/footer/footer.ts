import { Component } from '@angular/core';
import {
  LucideGlobe,
  LucidePlane,
  LucideShield,
  LucideSparkles,
} from '@lucide/angular';

@Component({
  imports: [LucideGlobe, LucidePlane, LucideShield, LucideSparkles],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {}
