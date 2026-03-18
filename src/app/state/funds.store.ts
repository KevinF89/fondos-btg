import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Fund } from '../core/models/fund.model';
import { FundsService } from '../core/services/funds.service';
import { TransactionsService } from '../core/services/transactions.service';
import { TransactionsStore } from './transactions.store';
import { UserStore } from './user.store';

@Injectable({
  providedIn: 'root'
})
export class FundsStore {

  private fundsSubject = new BehaviorSubject<Fund[]>([]);
  funds$ = this.fundsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  constructor(
    private fundsService: FundsService,
    private transactionsService: TransactionsService,
    private transactionsStore: TransactionsStore,
    private userStore: UserStore
  ) {}

  loadFunds(): void {
    this.loadingSubject.next(true);

    this.fundsService.getFunds().subscribe({
      next: (funds) => {
        this.fundsSubject.next(funds);
        this.loadingSubject.next(false);
      },
      error: () => this.loadingSubject.next(false)
    });
  }

 subscribeToFund(fundId: number, amount: number, notification: 'email' | 'sms') {

  const balance = this.userStore.balance;
  if (amount > balance) {
    alert('Saldo insuficiente');
    return;
  }

  this.fundsService.subscribeToFund(fundId, amount, notification).subscribe(() => {

    const funds = this.fundsSubject.value;
    const fund = funds.find(f => f.id === fundId);

    if (!fund) {
      alert('Error: fondo no encontrado');
      return;
    }

    this.userStore.updateBalance(balance - amount);

    this.userStore.addInvestedFund(fundId, fund.name, amount);

    this.transactionsService.simulateTransaction('SUBSCRIPTION', fundId, amount)
.subscribe(tx => {
     this.transactionsStore.addTransaction(tx);
  });


    alert('✔ Suscripción exitosa');
  });
}

  cancelSubscription(fundId: number) {

  const invested = this.userStore.removeInvestedFund(fundId);

  if (!invested) {
    alert('No tienes monto invertido en este fondo');
    return;
  }

  const { amount } = invested;
  const newBalance = this.userStore.balance + amount;

  this.userStore.updateBalance(newBalance);

  this.transactionsService.simulateTransaction(
    'CANCELLATION',
    fundId,
    amount
  ).subscribe(tx => {this.transactionsStore.addTransaction(tx)});

  alert(`✔ Cancelación exitosa. Se devolvieron ${amount}`);
}
}