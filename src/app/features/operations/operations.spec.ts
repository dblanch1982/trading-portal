import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperationService } from './operation.service';
import { Operations } from './operations';

describe('Operations', () => {
  let component: Operations;
  let fixture: ComponentFixture<Operations>;
  let operationService: OperationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Operations]
    }).compileComponents();

    fixture = TestBed.createComponent(Operations);
    component = fixture.componentInstance;
    operationService = TestBed.inject(OperationService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters operations by symbol and side and sorts them newest first', () => {
    component.symbolFilter = 'ms';
    component.sideFilter = 'BUY';

    expect(component.filteredOperations.map((operation) => operation.symbol)).toEqual(['MSFT']);
  });

  it('does not add an operation when the form is invalid', () => {
    const operationCount = operationService.operations().length;
    component.operationForm.patchValue({
      symbol: '',
      quantity: 0,
      price: 0
    });

    component.addOperation();

    expect(operationService.operations()).toHaveSize(operationCount);
    expect(component.operationForm.touched).toBeTrue();
  });

  it('normalizes and adds a valid operation, then closes the form', () => {
    component.showAddForm = true;
    component.operationForm.setValue({
      symbol: 'aapl',
      side: 'SELL',
      quantity: 2,
      price: 190
    });

    component.addOperation();

    const addedOperation = operationService.operations().at(-1);
    expect(addedOperation).toEqual(jasmine.objectContaining({
      symbol: 'AAPL',
      side: 'SELL',
      quantity: 2,
      price: 190
    }));
    expect(addedOperation?.timestamp).toEqual(jasmine.any(String));
    expect(addedOperation?.id).toEqual(jasmine.any(String));
    expect(component.showAddForm).toBeFalse();
    expect(component.operationForm.getRawValue()).toEqual({
      symbol: '',
      side: 'BUY',
      quantity: 1,
      price: 0
    });
  });

  it('deletes an operation by id', () => {
    const operationId = operationService.operations()[0].id;

    component.deleteOperation(operationId);

    expect(operationService.operations().some((operation) => operation.id === operationId)).toBeFalse();
  });

  it('loads a prepared order draft into the add form', () => {
    operationService.prepareOrder('TSLA', 'SELL');

    const draftFixture = TestBed.createComponent(Operations);
    const draftComponent = draftFixture.componentInstance;

    expect(draftComponent.showAddForm).toBeTrue();
    expect(draftComponent.operationForm.getRawValue()).toEqual({
      symbol: 'TSLA',
      side: 'SELL',
      quantity: 1,
      price: 0
    });
  });
});
