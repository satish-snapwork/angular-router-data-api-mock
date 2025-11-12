import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageData } from '../services/page-data.service';

@Component({
  selector: 'app-part-pre-payment',
  templateUrl: './part-pre-payment.component.html',
  styleUrls: ['./part-pre-payment.component.scss'],
})
export class PartPrePaymentComponent implements OnInit {
  pageData: PageData = {};
  Object = Object;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.parent?.data.subscribe((data) => {
      this.pageData = data['pageData'];
      console.log(
        'Part Pre Payment - Resolved Page Data from Parent Route:',
        this.pageData
      );
    });
  }
}
