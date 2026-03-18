import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'funds',
    loadComponent: () =>
      import('./features/funds/funds/funds.component')
        .then(m => m.FundsComponent)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transactions.component')
        .then(m => m.TransactionsComponent)
  },
  {
    path: 'user',
    loadComponent: () =>
      import('./features/user/user.component')
        .then(m => m.UserComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];