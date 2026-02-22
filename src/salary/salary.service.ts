import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalaryStructure } from './salary-structure.entity';

@Injectable()
export class SalaryService {
  constructor(
    @InjectRepository(SalaryStructure)
    private readonly repo: Repository<SalaryStructure>,
  ) {}

  async create(data: Partial<SalaryStructure>) {
    const salary = this.repo.create(data);
    return this.repo.save(salary);
  }

  async findAll() {
    return this.repo.find();
  }
}