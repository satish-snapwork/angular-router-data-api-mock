import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { AdvanceEMIComponent } from './advance-emi/advance-emi.component';
import { ForeclosureComponent } from './foreclosure/foreclosure.component';
import { PartPrePaymentComponent } from './part-pre-payment/part-pre-payment.component';
import { MissedEmiComponent } from './missed-emi/missed-emi.component';
import { PayYourUpcomingEmiComponent } from './pay-your-upcoming-emi/pay-your-upcoming-emi.component';
import { SettlementPendingComponent } from './settlement-pending/settlement-pending.component';


@NgModule({
  declarations: [
    AdvanceEMIComponent,
    ForeclosureComponent,
    PartPrePaymentComponent,
    MissedEmiComponent,
    PayYourUpcomingEmiComponent,
    SettlementPendingComponent
  ],
  imports: [
    CommonModule,
    PagesRoutingModule
  ]
})
export class PagesModule { }
