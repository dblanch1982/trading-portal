export type OrderSide = 'BUY' | 'SELL';

export interface OperationDto {
  id: string;
  symbol: string;
  side: OrderSide;
  quantity: number;
  price: number;
  timestamp: string;
}
