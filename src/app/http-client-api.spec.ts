import { TestBed } from '@angular/core/testing';

import { HttpClientApi } from './http-client-api';

describe('HttpClientApi', () => {
  let service: HttpClientApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpClientApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
