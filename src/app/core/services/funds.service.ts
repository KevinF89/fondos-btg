import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, delay, map } from 'rxjs/operators';
import { Fund } from '../../core/models/fund.model';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FundsService {

  private apiUrl = 'http://localhost:3000/funds';

  constructor(private http: HttpClient) {}

  getFunds(): Observable<Fund[]> {
    return this.http.get<Fund[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  subscribeToFund(fundId: number, amount: number, notification: 'email' | 'sms'): Observable<any> {
    const body = {
      fundId,
      amount,
      notification,
      date: new Date().toISOString(),
      type: 'SUBSCRIPTION'
    };

    return of({ success: true, transaction: body }).pipe(
      delay(500),
      catchError(this.handleError)
    );
  }

  cancelSubscription(fundId: number, amount: number): Observable<any> {
    const body = {
      fundId,
      amount,
      date: new Date().toISOString(),
      type: 'CANCELLATION'
    };

    return of({ success: true, transaction: body }).pipe(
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

    console.error('[FundsService] Error ->', message);
    return throwError(() => new Error(message));
  }
}
