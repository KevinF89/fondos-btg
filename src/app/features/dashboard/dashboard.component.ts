import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { map, Observable } from 'rxjs';

import { FundsStore } from '../../state/funds.store';
import { TransactionsStore } from '../../state/transactions.store';
import { UserStore } from '../../state/user.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  balance$!: Observable<number>;
  funds$!: Observable<any[]>;
  transactions$!: Observable<any[]>;

  constructor(
    private fundsStore: FundsStore,
    private txStore: TransactionsStore,
    private userStore: UserStore
  ) {}

  ngOnInit(): void {
    this.balance$ = this.userStore.user$.pipe(map(u => u.balance));
    this.fundsStore.loadFunds();
    this.funds$ = this.fundsStore.funds$;

    this.txStore.loadHistory();
    this.transactions$ = this.txStore.transactions$;
  }
}