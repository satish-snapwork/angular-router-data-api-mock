import { Injectable } from '@angular/core';
import {
  Resolve,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { Observable } from 'rxjs';
import { PageDataService, PageData } from '../services/page-data.service';

@Injectable({
  providedIn: 'root',
})
export class PageDataResolver implements Resolve<PageData> {
  constructor(private pageDataService: PageDataService) {}

  /**
   * Resolve method that fetches data from sessionStorage before route activation
   * This data will be available to all components via ActivatedRoute.data
   * @param route Current route snapshot
   * @param state Router state snapshot
   * @returns Observable of PageData
   */
  resolve(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<PageData> {
    return this.pageDataService.getData();
  }
}
