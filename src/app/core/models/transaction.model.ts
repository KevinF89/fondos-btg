
export interface Transaction {
  id: number;
  fundId: number;
  type: 'SUBSCRIPTION' | 'CANCELLATION';
  amount: number;
  date: string;
}
