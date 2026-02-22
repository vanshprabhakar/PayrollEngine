import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { PayrollService } from './payroll.service';

@Controller('payroll')
export class PayrollController {
  constructor(private readonly service: PayrollService) {}

  @Post('cycle')
  createCycle(@Body() body: any) {
    return this.service.createCycle(body);
  }

  @Get('cycle')
  getAllCycles() {
    return this.service.getAllCycles();
  }

  @Post('run/:cycleId')
  runPayroll(@Param('cycleId') cycleId: string) {
    return this.service.runPayroll(cycleId);
  }

  @Get('run/:cycleId')
  getRuns(@Param('cycleId') cycleId: string) {
    return this.service.getRunsByCycle(cycleId);
  }

  @Post('finalize/:cycleId')
  finalize(@Param('cycleId') cycleId: string) {
    return this.service.finalizePayroll(cycleId);
  }
}