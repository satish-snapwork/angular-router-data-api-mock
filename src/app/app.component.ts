import { Component, OnInit } from '@angular/core';
import { PageDataService } from './pages/services/page-data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'angular-router-data-api';

  constructor(private pageDataService: PageDataService) {}

  ngOnInit(): void {
    // Initialize some sample data in sessionStorage
    // In a real application, this would come from an API call or user input
    this.pageDataService.setData({
      loanId: 'LOAN123456',
      customerId: 'CUST78910',
      loanAmount: 500000,
      emiAmount: 15000,
      outstandingAmount: 350000,
      nextEmiDate: '2025-12-01',
    });
  }
}
