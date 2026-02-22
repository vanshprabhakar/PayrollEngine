import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';
import { SalaryModule } from './salary/salary.module';
import { PayrollModule } from './payroll/payroll.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'payroll.db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    EmployeesModule,
    SalaryModule,
    PayrollModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}