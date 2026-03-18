import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Observable } from 'rxjs';
import { Fund } from '../../../core/models/fund.model';
import { FundsStore } from '../../../state/funds.store';
import { SubscribeDialogComponent } from '../subscribe-dialog/subscribe-dialog.component';

@Component({
  selector: 'app-funds',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './funds.component.html',
  styleUrls: ['./funds.component.scss']
})
export class FundsComponent implements OnInit {

  funds$!: Observable<Fund[]>;

  constructor(
    private fundsStore: FundsStore,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fundsStore.loadFunds();
    this.funds$ = this.fundsStore.funds$;
  }

  openSubscribeDialog(fund: Fund) {
    this.dialog.open(SubscribeDialogComponent, {
      width: '450px',
      data: fund
    });
  }
}