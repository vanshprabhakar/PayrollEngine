import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class PayrollCycle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: number;

  @Column()
  year: number;

  @Column({ default: 'DRAFT' })
  status: string;

  @Column({ default: false })
  attendanceLocked: boolean;
}