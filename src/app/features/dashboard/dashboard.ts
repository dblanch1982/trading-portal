import { Component, signal } from '@angular/core';
import { Operations } from '../operations/operations';
import { Portfolio } from '../portafolio/portfolio';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Operations, Portfolio],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  readonly activeSection = signal<'portfolio' | 'operations'>('portfolio');

  showSection(section: 'portfolio' | 'operations'): void {
    this.activeSection.set(section);
  }
}
