import { CommonModule } from '@angular/common';
import { Component, computed, inject, output } from '@angular/core';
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

  requestTrade(symbol: string, side: OrderSide): void {
    this.tradeRequested.emit({ symbol, side });
  }
}
