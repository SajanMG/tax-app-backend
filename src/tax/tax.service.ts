import { BadRequestException, Injectable } from '@nestjs/common';
import * as taxBrackets from './tax-bracket.data.json';

interface TaxBracket {
  // shape of a tax bracket
  limit: number | string;
  baseTax: number;
  rate: number;
}

interface TaxDatabase {
  //collection of tax brackets grouped by year using index signature syntax, TaxDatabase object will use year as a key and the value must be an array of TaxBracket
  [year: string]: TaxBracket[];
}

@Injectable()
export class TaxService {
  private taxDatabase: TaxDatabase = taxBrackets;

  calculateTax(income: number, year: string): number {
    //first find the taxbracket by looking the input year
    const taxBracketForGivenYear: TaxBracket[] = this.taxDatabase[year];

    if (!taxBracketForGivenYear) {
      throw new BadRequestException(`Tax brackets not found for ${year}`);
    }

    const taxBracketForGivenYearIndex = taxBracketForGivenYear.findIndex(
      (b) => income <= Number(b.limit),
    );
    if (taxBracketForGivenYearIndex === -1) {
      throw new BadRequestException(`Tax bracket not found`);
    }
    const taxBracket = taxBracketForGivenYear[taxBracketForGivenYearIndex];

    const previousLimit =
      taxBracketForGivenYearIndex === 0
        ? 0
        : Number(taxBracketForGivenYear[taxBracketForGivenYearIndex - 1].limit);

    return taxBracket.baseTax + (income - previousLimit) * taxBracket.rate;
  }
}
