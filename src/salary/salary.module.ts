import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalaryService } from './salary.service';
import { SalaryController } from './salary.controller';
import { SalaryStructure } from './salary-structure.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SalaryStructure])],
  controllers: [SalaryController],
  providers: [SalaryService],
})
export class SalaryModule {}