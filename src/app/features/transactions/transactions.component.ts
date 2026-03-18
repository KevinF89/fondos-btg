import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

import { Observable } from 'rxjs';
import { Transaction } from '../../core/models/transaction.model';
import { TransactionsStore } from '../../state/transactions.store';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule
  ],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {

  displayedColumns = ['type', 'fundId', 'amount', 'date'];
  transactions$!: Observable<Transaction[]>;

  constructor(private txStore: TransactionsStore) {}

  ngOnInit(): void {
    this.txStore.loadHistory();
    this.transactions$ = this.txStore.transactions$;
  }
}