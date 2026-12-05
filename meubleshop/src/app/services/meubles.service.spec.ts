import { TestBed } from '@angular/core/testing';

import { MeublesService } from './meubles.service';

describe('MeublesService', () => {
  let service: MeublesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MeublesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
