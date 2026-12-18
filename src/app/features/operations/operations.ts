import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OperationService } from './operation.service';
import { OperationDto, OrderSide } from './models/operation';

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './operations.html',
  styleUrl: './operations.css'
})
export class Operations implements OnInit {
  private readonly operationService = inject(OperationService);

  readonly sideOptions: Array<'ALL' | OrderSide> = ['ALL', 'BUY', 'SELL'];
  operations: OperationDto[] = [];
  symbolFilter = '';
  sideFilter: 'ALL' | OrderSide = 'ALL';

  ngOnInit(): void {
    this.operations = this.operationService.getOperations();
  }

  get filteredOperations(): OperationDto[] {
    const symbol = this.symbolFilter.trim().toUpperCase();

    return [...this.operations]
      .filter((operation) => !symbol || operation.symbol.includes(symbol))
      .filter((operation) => this.sideFilter === 'ALL' || operation.side === this.sideFilter)
      .sort((left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp));
  }

  formatSide(side: OrderSide): string {
    return side === 'BUY' ? 'Kauf' : 'Verkauf';
  }

  resetFilters(): void {
    this.symbolFilter = '';
    this.sideFilter = 'ALL';
  }
}
