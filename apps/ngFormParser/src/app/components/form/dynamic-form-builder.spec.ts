import { TestBed } from '@angular/core/testing';

import { DynamicFormBuilder } from './dynamic-form-builder';

describe('DynamicFormBuilder', () => {
  let service: DynamicFormBuilder;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DynamicFormBuilder);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
