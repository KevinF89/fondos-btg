import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';

import { Fund } from '../../../core/models/fund.model';
import { FundsStore } from '../../../state/funds.store';

@Component({
  selector: 'app-subscribe-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatButtonModule
  ],
  templateUrl: './subscribe-dialog.component.html',
  styleUrls: ['./subscribe-dialog.component.scss']
})
export class SubscribeDialogComponent implements OnInit {

  form!: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Fund,
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<SubscribeDialogComponent>,
    private fundsStore: FundsStore
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      amount: [
        null,
        [Validators.required, Validators.min(this.data.minAmount)]
      ],
      notificationMethod: ['email', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.fundsStore.subscribeToFund(
      this.data.id,
      this.form.value.amount!,
      this.form.value.notificationMethod!
    );

    this.dialogRef.close();
  }
}