export interface User {
  name: string;
  email: string;
  phone: string;
  balance: number;
  investedFunds: InvestedFund[];
}


export interface InvestedFund {
  fundId: number;
  amount: number;
  date: string;
  name: string;
}
