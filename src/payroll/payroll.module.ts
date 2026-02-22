import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PayrollController } from './payroll.controller';
import { PayrollService } from './payroll.service';
import { CalculatorService } from './calculator/calculator.service';

import { PayrollCycle } from './payroll-cycle.entity';
import { PayrollRun } from './payroll-run.entity';
import { SalaryStructure } from '../salary/salary-structure.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PayrollCycle,
      PayrollRun,
      SalaryStructure,
    ]),
  ],
  controllers: [PayrollController],
  providers: [
    PayrollService,
    CalculatorService,
  ],
})
export class PayrollModule {}