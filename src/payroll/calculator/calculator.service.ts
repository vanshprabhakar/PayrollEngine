import { Injectable } from '@nestjs/common';
import { SalaryStructure } from '../../salary/salary-structure.entity';

export interface PayrollBreakdown {
  gross: number;
  epfEmployee: number;
  epfEmployer: number;
  esiEmployee: number;
  esiEmployer: number;
  tds: number;
  totalDeductions: number;
  net: number;
}

@Injectable()
export class CalculatorService {

  private readonly EPF_RATE = 0.12;
  private readonly ESI_EMPLOYEE_RATE = 0.0075;
  private readonly ESI_EMPLOYER_RATE = 0.0325;
  private readonly EPF_WAGE_CAP = 15000;
  private readonly ESI_WAGE_LIMIT = 21000;
  private readonly TDS_THRESHOLD_ANNUAL = 700000;
  private readonly TDS_RATE = 0.10;

  calculate(structure: SalaryStructure, lopDays = 0, workingDays = 30): PayrollBreakdown {

    const basic = Number(structure.basic);
    const hra = Number(structure.hra);
    const special = Number(structure.specialAllowance);

    const grossFull = basic + hra + special;

    // LOP adjustment
    const perDaySalary = grossFull / workingDays;
    const lopDeduction = perDaySalary * lopDays;
    const gross = this.round(grossFull - lopDeduction);

    // EPF
    const pfWage = Math.min(basic, this.EPF_WAGE_CAP);
    const epfEmployee = this.round(pfWage * this.EPF_RATE);
    const epfEmployer = this.round(pfWage * this.EPF_RATE);

    // ESI
    let esiEmployee = 0;
    let esiEmployer = 0;

    if (gross <= this.ESI_WAGE_LIMIT) {
      esiEmployee = this.round(gross * this.ESI_EMPLOYEE_RATE);
      esiEmployer = this.round(gross * this.ESI_EMPLOYER_RATE);
    }

    // TDS (Simplified Regime)
    const annual = gross * 12;
    const tds = annual > this.TDS_THRESHOLD_ANNUAL
      ? this.round(gross * this.TDS_RATE)
      : 0;

    const totalDeductions = this.round(
      epfEmployee + esiEmployee + tds
    );

    const net = this.round(gross - totalDeductions);

    return {
      gross,
      epfEmployee,
      epfEmployer,
      esiEmployee,
      esiEmployer,
      tds,
      totalDeductions,
      net,
    };
  }

  private round(value: number): number {
    return Math.round(value);
  }
}