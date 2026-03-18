import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

import {  map, Observable } from 'rxjs';
import { UserStore } from '../../state/user.store';
import { InvestedFund } from '../../core/models/user.model';
import { FundsStore } from '../../state/funds.store';


@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule
  ],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent {

    balance$!: Observable<number>;
    user$!: Observable<any>;
    investedFunds$!: Observable<InvestedFund[]>;

  constructor( private userStore: UserStore,
    private fundStore: FundsStore
  ) {
  }


  ngOnInit(): void {
    this.user$ = this.userStore.user$;
    this.balance$ = this.userStore.user$.pipe(map(user => user.balance));
    this.investedFunds$ = this.userStore.user$.pipe(
      map(u => u.investedFunds)
    );
  }

  
cancel(fundId: number) {
    this.fundStore.cancelSubscription(fundId);
  }



}