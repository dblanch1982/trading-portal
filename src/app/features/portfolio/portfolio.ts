import { CommonModule } from '@angular/common';
import { Component, computed, inject, output, signal } from '@angular/core';
import { OperationService } from '../operations/operation.service';
import { OrderSide } from '../operations/models/operation';

interface PortfolioPosition {
  symbol: string;
  quantity: number;
  investedValue: number;
  averagePrice: number;
}

export interface TradeRequest {
  symbol: string;
  side: OrderSide;
}

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  private readonly operationService = inject(OperationService);
  readonly tradeRequested = output<TradeRequest>();
  readonly selectedSymbol = signal<string | null>(null);

  readonly positions = computed<PortfolioPosition[]>(() => {
    const positions = new Map<string, { quantity: number; investedValue: number }>();

    for (const operation of this.operationService.operations()) {
      const position = positions.get(operation.symbol) ?? { quantity: 0, investedValue: 0 };
      const direction = operation.side === 'BUY' ? 1 : -1;
      position.quantity += direction * operation.quantity;
      position.investedValue += direction * operation.quantity * operation.price;
      positions.set(operation.symbol, position);
    }

    return [...positions.entries()]
      .filter(([, position]) => Math.abs(position.quantity) > 0.000001)
      .map(([symbol, position]) => ({
        symbol,
        quantity: position.quantity,
        investedValue: position.investedValue,
        averagePrice: Math.abs(position.investedValue / position.quantity)
      }))
      .sort((left, right) => left.symbol.localeCompare(right.symbol));
  });

  readonly totalInvestedValue = computed(() =>
    this.positions().reduce((total, position) => total + position.investedValue, 0)
  );

  historyPoints(symbol: string): string {
    const cutoff = Date.now() - 2 * 365 * 24 * 60 * 60 * 1000;
    const operations = this.operationService.operations()
      .filter((operation) => operation.symbol === symbol && Date.parse(operation.timestamp) >= cutoff)
      .sort((left, right) => Date.parse(left.timestamp) - Date.parse(right.timestamp));

    let quantity = 0;
    const values = [0];
    for (const operation of operations) {
      quantity += operation.side === 'BUY' ? operation.quantity : -operation.quantity;
      values.push(quantity);
    }

    const minimum = Math.min(...values);
    const maximum = Math.max(...values);
    const range = maximum - minimum || 1;
    const lastIndex = Math.max(values.length - 1, 1);

    return values
      .map((value, index) => {
        const x = (index / lastIndex) * 220;
        const y = 58 - ((value - minimum) / range) * 50;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }

  toggleHistory(symbol: string): void {
    this.selectedSymbol.update((selectedSymbol) => selectedSymbol === symbol ? null : symbol);
  }

  requestTrade(symbol: string, side: OrderSide): void {
    this.tradeRequested.emit({ symbol, side });
  }
}
