import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdvanceEMIComponent } from './advance-emi/advance-emi.component';
import { ForeclosureComponent } from './foreclosure/foreclosure.component';
import { MissedEmiComponent } from './missed-emi/missed-emi.component';
import { PartPrePaymentComponent } from './part-pre-payment/part-pre-payment.component';
import { SettlementPendingComponent } from './settlement-pending/settlement-pending.component';
import { PayYourUpcomingEmiComponent } from './pay-your-upcoming-emi/pay-your-upcoming-emi.component';

const routes: Routes = [
  {
    path: 'advanceEMI',
    component: AdvanceEMIComponent,
  },
  {
    path: 'foreclosure',
    component: ForeclosureComponent,
  },
  {
    path: 'missedEMI',
    component: MissedEmiComponent,
  },
  {
    path: 'partPrePayment',
    component: PartPrePaymentComponent,
  },
  {
    path: 'payYourUpcomingEMI',
    component: PayYourUpcomingEmiComponent,
  },
  {
    path: 'settlementPending',
    component: SettlementPendingComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
