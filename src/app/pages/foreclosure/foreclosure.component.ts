import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-foreclosure',
  templateUrl: './foreclosure.component.html',
  styleUrls: ['./foreclosure.component.scss'],
})
export class ForeclosureComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log(
        'Foreclosure - Resolved Page Data from Parent Route:',
        this.pageData
      );
    });
  }
}
