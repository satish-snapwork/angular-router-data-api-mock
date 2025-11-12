import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-advance-emi',
  templateUrl: './advance-emi.component.html',
  styleUrls: ['./advance-emi.component.scss'],
})
export class AdvanceEMIComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Access the resolved data from the parent route
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log('Resolved Page Data from Parent Route:', this.pageData);
    });
  }
}
