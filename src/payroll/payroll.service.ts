import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PayrollCycle } from './payroll-cycle.entity';
import { PayrollRun } from './payroll-run.entity';
import { SalaryStructure } from '../salary/salary-structure.entity';
import { CalculatorService } from './calculator/calculator.service';

@Injectable()
export class PayrollService {
  constructor(
    @InjectRepository(PayrollCycle)
    private readonly cycleRepo: Repository<PayrollCycle>,

    @InjectRepository(PayrollRun)
    private readonly runRepo: Repository<PayrollRun>,

    @InjectRepository(SalaryStructure)
    private readonly salaryRepo: Repository<SalaryStructure>,

    private readonly calculator: CalculatorService,
  ) {}

  // =============================
  // CYCLE MANAGEMENT
  // =============================

  async createCycle(data: Partial<PayrollCycle>) {
    const existing = await this.cycleRepo.findOne({
      where: {
        month: data.month,
        year: data.year,
      },
    });

    if (existing) {
      throw new BadRequestException(
        'Payroll cycle already exists for this month and year',
      );
    }

    const cycle = this.cycleRepo.create(data);
    return this.cycleRepo.save(cycle);
  }

  async getAllCycles() {
    return this.cycleRepo.find();
  }

  // =============================
  // RUN PAYROLL
  // =============================

  async runPayroll(cycleId: string) {
    const cycle = await this.cycleRepo.findOne({
      where: { id: cycleId },
    });

    if (!cycle) {
      throw new NotFoundException('Payroll cycle not found');
    }

    if (cycle.status === 'FINALIZED') {
      throw new BadRequestException(
        'Payroll already finalized for this cycle',
      );
    }

    const existingRuns = await this.runRepo.count({
      where: {
        payrollCycle: { id: cycleId },
      },
    });

    if (existingRuns > 0) {
      throw new BadRequestException(
        'Payroll already processed for this cycle',
      );
    }
    
    const salaries = await this.salaryRepo.find({
      where: { isActive: true },
    });

    if (!salaries.length) {
      throw new BadRequestException(
        'No active salary structures found',
      );
    }

    const results: PayrollRun[] = [];

    for (const salary of salaries) {
      const breakdown = this.calculator.calculate(salary);

      const run = this.runRepo.create({
        payrollCycle: cycle,
        employee: salary.employee,
        gross: breakdown.gross,
        totalDeductions: breakdown.totalDeductions,
        net: breakdown.net,
        status: 'PREVIEW',
      });

      const saved = await this.runRepo.save(run);
      results.push(saved);
    }

    cycle.status = 'PROCESSING';
    await this.cycleRepo.save(cycle);

    return results;
  }

  async getRunsByCycle(cycleId: string) {
    return this.runRepo.find({
      where: {
        payrollCycle: {
          id: cycleId,
        },
      },
    });
  }

  async finalizePayroll(cycleId: string) {
    const cycle = await this.cycleRepo.findOne({
      where: { id: cycleId },
    });

    if (!cycle) {
      throw new NotFoundException('Cycle not found');
    }

    const runs = await this.runRepo.find({
      where: { payrollCycle: { id: cycleId } },
    });

    if (!runs.length) {
      throw new BadRequestException(
        'No payroll runs found for this cycle',
      );
    }

    for (const run of runs) {
      run.status = 'FINALIZED';
      await this.runRepo.save(run);
    }

    cycle.status = 'FINALIZED';
    await this.cycleRepo.save(cycle);

    return {
      message: 'Payroll finalized successfully',
      cycleId,
    };
  }
}