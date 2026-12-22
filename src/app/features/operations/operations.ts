import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OperationService } from './operation.service';
import { OperationDto, OrderSide } from './models/operation';

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './operations.html',
  styleUrl: './operations.css'
})
export class Operations implements OnInit {
  private readonly operationService = inject(OperationService);
  private readonly formBuilder = inject(FormBuilder);

  operations: OperationDto[] = [];
  symbolFilter = '';
  sideFilter: 'ALL' | OrderSide = 'ALL';
  showAddForm = false;
  readonly operationForm = this.formBuilder.nonNullable.group({
    symbol: ['', [Validators.required, Validators.pattern(/^[A-Za-z.]+$/)]],
    side: ['BUY' as OrderSide, Validators.required],
    quantity: [1, [Validators.required, Validators.min(0.0001)]],
    price: [0, [Validators.required, Validators.min(0.01)]]
  });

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

  updateSymbolFilter(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.symbolFilter = event.target.value;
    }
  }

  updateSideFilter(event: Event): void {
    if (!(event.target instanceof HTMLSelectElement)) {
      return;
    }

    const value = event.target.value;
    this.sideFilter = value === 'BUY' || value === 'SELL' ? value : 'ALL';
  }

  resetFilters(): void {
    this.symbolFilter = '';
    this.sideFilter = 'ALL';
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }

  addOperation(): void {
    if (this.operationForm.invalid) {
      this.operationForm.markAllAsTouched();
      return;
    }

    const value = this.operationForm.getRawValue();
    const operation = this.operationService.addOperation({
      symbol: value.symbol.trim().toUpperCase(),
      side: value.side,
      quantity: value.quantity,
      price: value.price,
      timestamp: new Date().toISOString()
    });

    this.operations = [...this.operations, operation];
    this.operationForm.reset({ symbol: '', side: 'BUY', quantity: 1, price: 0 });
    this.showAddForm = false;
  }

  deleteOperation(id: string): void {
    this.operationService.deleteOperation(id);
    this.operations = this.operations.filter((operation) => operation.id !== id);
  }
}
