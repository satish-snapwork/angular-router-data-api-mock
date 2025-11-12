import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-missed-emi',
  templateUrl: './missed-emi.component.html',
  styleUrls: ['./missed-emi.component.scss'],
})
export class MissedEmiComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log(
        'Missed EMI - Resolved Page Data from Parent Route:',
        this.pageData
      );
    });
  }
}
