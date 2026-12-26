import { Component, inject, signal } from '@angular/core';
import { Operations } from '../operations/operations';
import { OperationService } from '../operations/operation.service';
import { Portfolio, TradeRequest } from '../portafolio/portfolio';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Operations, Portfolio],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private readonly operationService = inject(OperationService);
  readonly activeSection = signal<'portfolio' | 'operations'>('portfolio');

  showSection(section: 'portfolio' | 'operations'): void {
    this.activeSection.set(section);
  }

  openTradeForm(request: TradeRequest): void {
    this.operationService.prepareOrder(request.symbol, request.side);
    this.showSection('operations');
  }
}
