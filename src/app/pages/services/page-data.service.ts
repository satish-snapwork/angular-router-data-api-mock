import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface PageData {
  loanId?: string;
  customerId?: string;
  loanAmount?: number;
  emiAmount?: number;
  outstandingAmount?: number;
  nextEmiDate?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root',
})
export class PageDataService {
  private readonly STORAGE_KEY = 'pageData';

  constructor() {}

  /**
   * Get data from sessionStorage
   * @returns Observable with the stored data or default empty object
   */
  getData(): Observable<PageData> {
    try {
      const storedData = sessionStorage.getItem(this.STORAGE_KEY);
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        return of(parsedData);
      }
    } catch (error) {
      console.error('Error reading from sessionStorage:', error);
    }
    return of({});
  }

  /**
   * Save data to sessionStorage
   * @param data Data to store
   */
  setData(data: PageData): void {
    try {
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to sessionStorage:', error);
    }
  }

  /**
   * Clear data from sessionStorage
   */
  clearData(): void {
    try {
      sessionStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing sessionStorage:', error);
    }
  }

  /**
   * Get synchronous data from sessionStorage
   * @returns The stored data or empty object
   */
  getDataSync(): PageData {
    try {
      const storedData = sessionStorage.getItem(this.STORAGE_KEY);
      if (storedData) {
        return JSON.parse(storedData);
      }
    } catch (error) {
      console.error('Error reading from sessionStorage:', error);
    }
    return {};
  }
}
