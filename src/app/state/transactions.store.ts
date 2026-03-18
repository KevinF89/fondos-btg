import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Transaction } from '../core/models/transaction.model';
import { TransactionsService } from '../core/services/transactions.service';

@Injectable({
  providedIn: 'root'
})
export class TransactionsStore {

  private txSubject = new BehaviorSubject<Transaction[]>([]);
  transactions$ = this.txSubject.asObservable();

  constructor(private txService: TransactionsService) {}

 
loadHistory(): void {
  this.txService.getHistory().subscribe({
    next: (txList) => {
      const previous = this.txSubject.value;
      this.txSubject.next([...txList, ...previous]);
    },
    error: () => console.error('Error cargando historial')
  });
}

 
addTransaction(tx: Transaction): void {
   console.log('Agregando transacción:', tx);
  this.txSubject.next([
    ...this.txSubject.value,
    tx
  ]);
}

}