import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageDataResolver } from './pages/resolvers/page-data.resolver';

const routes: Routes = [
  {
    path: 'pages',
    loadChildren: () =>
      import('./pages/pages.module').then((m) => m.PagesModule),
    resolve: { pageData: PageDataResolver },
  },
  {
    path: '',
    redirectTo: 'pages',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
