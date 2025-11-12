import { TestBed } from '@angular/core/testing';
import { PageDataResolver } from './page-data.resolver';
import { PageDataService } from '../services/page-data.service';
import { of } from 'rxjs';

describe('PageDataResolver', () => {
  let resolver: PageDataResolver;
  let pageDataService: jasmine.SpyObj<PageDataService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('PageDataService', ['getData']);

    TestBed.configureTestingModule({
      providers: [
        PageDataResolver,
        { provide: PageDataService, useValue: spy },
      ],
    });

    resolver = TestBed.inject(PageDataResolver);
    pageDataService = TestBed.inject(
      PageDataService
    ) as jasmine.SpyObj<PageDataService>;
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });

  it('should resolve data from PageDataService', (done) => {
    const testData = {
      loanId: 'LOAN123',
      customerId: 'CUST456',
      loanAmount: 250000,
    };

    pageDataService.getData.and.returnValue(of(testData));

    resolver.resolve({} as any, {} as any).subscribe((data) => {
      expect(data).toEqual(testData);
      expect(pageDataService.getData).toHaveBeenCalled();
      done();
    });
  });
});
