import { Injectable } from '@nestjs/common';

@Injectable()
export class TaxService {
  calculateTax(income: number): number {
    if (income <= 18200) return 0;
    if (income <= 45000) {
      return (income - 18200) * 0.19;
    }
    if (income <= 120000) {
      return 5092 + (income - 45000) * 0.325;
    }
    if (income <= 180000) {
      return 29467 + (income - 120000) * 0.37;
    }
    return 51667 + (income - 180000) * 0.45;
  }
}
