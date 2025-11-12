import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-settlement-pending',
  templateUrl: './settlement-pending.component.html',
  styleUrls: ['./settlement-pending.component.scss'],
})
export class SettlementPendingComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log(
        'Settlement Pending - Resolved Page Data from Parent Route:',
        this.pageData
      );
    });
  }
}
