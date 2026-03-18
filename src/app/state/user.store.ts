import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { InvestedFund, User } from '../core/models/user.model';



@Injectable({
  providedIn: 'root'
})
export class UserStore {

  private userSubject = new BehaviorSubject<User>({
    name: 'Kevin Jackson Forero',
    email: 'knfa@gft.com',
    phone: '3192262018',
    balance: 500000,
    investedFunds: []
  });

  user$ = this.userSubject.asObservable();

  
updateBalance(amount: number) {
    const user = this.userSubject.value;
    this.userSubject.next({
      ...user,
      balance: amount
    });
  }

  
addInvestedFund(fundId: number,name: string, amount: number) {
    const current = this.userSubject.value;
    const updated = {
      ...current,
      investedFunds: [
        ...current.investedFunds,
        { fundId, amount, date: new Date().toISOString(), name }
      ]
    };
    this.userSubject.next(updated);
  }

  
removeInvestedFund(fundId: number): InvestedFund | null {
    const current = this.userSubject.value;
    const fund = current.investedFunds.find(f => f.fundId === fundId);

    if (!fund) return null;

    const updated = {
      ...current,
      investedFunds: current.investedFunds.filter(f => f.fundId !== fundId)
    };

    this.userSubject.next(updated);

    return fund;
  }

  updateUser(partial: Partial<User>) {
    this.userSubject.next({
      ...this.userSubject.value,
      ...partial
    });
  }

  get balance() {
    return this.userSubject.value.balance;
  }

  
get investedFunds() {
    return this.userSubject.value.investedFunds;
  }

}