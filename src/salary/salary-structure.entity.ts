import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Employee } from '../employees/employee.entity';

@Entity()
export class SalaryStructure {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Employee, { eager: true })
  employee: Employee;

  @Column('decimal')
  basic: number;

  @Column('decimal')
  hra: number;

  @Column('decimal')
  specialAllowance: number;

  @Column({ type: 'date' })
  effectiveFrom: Date;

  @Column({ default: true })
  isActive: boolean;
}