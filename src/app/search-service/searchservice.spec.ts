import { TestBed } from '@angular/core/testing';

import { Searchservice } from './searchservice';

describe('Searchservice', () => {
  let service: Searchservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Searchservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
