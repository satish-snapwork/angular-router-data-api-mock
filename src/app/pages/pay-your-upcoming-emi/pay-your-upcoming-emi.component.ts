import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-pay-your-upcoming-emi',
  templateUrl: './pay-your-upcoming-emi.component.html',
  styleUrls: ['./pay-your-upcoming-emi.component.scss'],
})
export class PayYourUpcomingEmiComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log(
        'Pay Your Upcoming EMI - Resolved Page Data from Parent Route:',
        this.pageData
      );
    });
  }
}
