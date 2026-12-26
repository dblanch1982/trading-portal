import { Injectable, signal } from '@angular/core';
import { OperationDto, OrderSide } from './models/operation';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private readonly orderDraftState = signal<{ symbol: string; side: OrderSide } | null>(null);
  private readonly operationsState = signal<OperationDto[]>([
    {
      id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      symbol: 'AAPL',
      side: 'BUY',
      quantity: 12,
      price: 189.42,
      timestamp: '2026-12-18T09:32:00Z'
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440000',
      symbol: 'NVDA',
      side: 'SELL',
      quantity: 8,
      price: 478.15,
      timestamp: '2026-12-18T08:47:00Z'
    },
    {
      id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
      symbol: 'MSFT',
      side: 'BUY',
      quantity: 5,
      price: 421.8,
      timestamp: '2026-12-17T16:18:00Z'
    },
    {
      id: '6ba7b811-9dad-11d1-80b4-00c04fd430c8',
      symbol: 'TSLA',
      side: 'SELL',
      quantity: 10,
      price: 352.64,
      timestamp: '2026-12-17T13:05:00Z'
    },
    {
      id: '6ba7b812-9dad-11d1-80b4-00c04fd430c8',
      symbol: 'AMZN',
      side: 'BUY',
      quantity: 7,
      price: 227.31,
      timestamp: '2026-12-16T10:41:00Z'
    }
  ]);

  readonly operations = this.operationsState.asReadonly();

  prepareOrder(symbol: string, side: OrderSide): void {
    this.orderDraftState.set({ symbol, side });
  }

  consumeOrderDraft(): { symbol: string; side: OrderSide } | null {
    const draft = this.orderDraftState();
    this.orderDraftState.set(null);
    return draft;
  }

  addOperation(operation: Omit<OperationDto, 'id'>): void {
    const newOperation: OperationDto = {
      ...operation,
      id: crypto.randomUUID()
    };

    this.operationsState.update((operations) => [...operations, newOperation]);
  }

  deleteOperation(id: string): void {
    this.operationsState.update((operations) => operations.filter((operation) => operation.id !== id));
  }
}
