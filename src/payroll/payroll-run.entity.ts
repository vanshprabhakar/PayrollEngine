import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';

import { PayrollCycle } from './payroll-cycle.entity';
import { Employee } from '../employees/employee.entity';

@Entity()
@Unique(['employee', 'payrollCycle'])
export class PayrollRun {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => PayrollCycle, { eager: true })
  payrollCycle: PayrollCycle;

  @ManyToOne(() => Employee, { eager: true })
  employee: Employee;

  @Column('decimal')
  gross: number;

  @Column('decimal')
  totalDeductions: number;

  @Column('decimal')
  net: number;

  @Column({ default: 'PREVIEW' })
  status: string;
}