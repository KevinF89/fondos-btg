import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of, delay } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Transaction } from '../../core/models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {

  private apiUrl = 'http://localhost:3002/transactions';

  constructor(private http: HttpClient) {}

  getHistory(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, transaction).pipe(
      catchError(this.handleError)
    );
  }

  simulateTransaction(
    type: 'SUBSCRIPTION' | 'CANCELLATION',
    fundId: number,
    amount: number
  ): Observable<Transaction> {
    const tx: Transaction = {
      id: Math.floor(Math.random() * 100000),
      fundId,
      amount,
      type,
      date: new Date().toISOString()
    };

    return of(tx).pipe(
      delay(500),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Error desconocido';

    if (error.error instanceof ErrorEvent) {
      message = `Error del cliente: ${error.error.message}`;
    } else {
      message = `Error del servidor (${error.status}): ${error.message}`;
    }

    console.error('[TransactionsService] Error ->', message);

    return throwError(() => new Error(message));
  }
}