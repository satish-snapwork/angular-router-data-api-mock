import { TestBed } from '@angular/core/testing';
import { PageDataService } from './page-data.service';

describe('PageDataService', () => {
  let service: PageDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PageDataService);
    // Clear sessionStorage before each test
    sessionStorage.clear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return empty object when no data in sessionStorage', (done) => {
    service.getData().subscribe((data) => {
      expect(data).toEqual({});
      done();
    });
  });

  it('should store and retrieve data from sessionStorage', (done) => {
    const testData = {
      loanId: 'TEST123',
      customerId: 'CUST456',
      loanAmount: 100000,
    };

    service.setData(testData);

    service.getData().subscribe((data) => {
      expect(data).toEqual(testData);
      done();
    });
  });

  it('should clear data from sessionStorage', (done) => {
    const testData = { loanId: 'TEST123' };

    service.setData(testData);
    service.clearData();

    service.getData().subscribe((data) => {
      expect(data).toEqual({});
      done();
    });
  });

  it('should get data synchronously', () => {
    const testData = {
      loanId: 'SYNC123',
      emiAmount: 5000,
    };

    service.setData(testData);
    const result = service.getDataSync();

    expect(result).toEqual(testData);
  });
});
