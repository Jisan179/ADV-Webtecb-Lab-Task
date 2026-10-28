import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as argon2 from "argon2";
import { Employee } from "@/modules/employees/entities/employee.entity";
import { CreateEmployeeDto } from "@/modules/employees/dto/create-employee.dto";
import { UpdateEmployeeDto } from "@/modules/employees/dto/update-employee.dto";

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  private async assertEmailFree(email: string, exceptId?: number) {
    const existing = await this.employeeRepository.findOneBy({ email });
    if (existing && existing.id !== exceptId) {
      throw new ConflictException(`Email ${email} is already in use`);
    }
  }

  // password is select:false, so re-reading a row returns it without the hash
  private async findWithoutPassword(id: number): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ id });
    if (!employee) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return employee;
  }

  async create(dto: CreateEmployeeDto): Promise<Employee> {
    await this.assertEmailFree(dto.email);
    const saved = await this.employeeRepository.save(
      this.employeeRepository.create({
        ...dto,
        password: await argon2.hash(dto.password),
      }),
    );
    return this.findWithoutPassword(saved.id);
  }

  findAll(): Promise<Employee[]> {
    return this.employeeRepository.find({ order: { id: "ASC" } });
  }

  findOne(id: number): Promise<Employee> {
    return this.findWithoutPassword(id);
  }

  async update(id: number, dto: UpdateEmployeeDto): Promise<Employee> {
    await this.findWithoutPassword(id);
    if (dto.email) {
      await this.assertEmailFree(dto.email, id);
    }
    const changes = { ...dto };
    if (changes.password) {
      changes.password = await argon2.hash(changes.password);
    }
    if (Object.keys(changes).length > 0) {
      await this.employeeRepository.update(id, changes);
    }
    return this.findWithoutPassword(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findWithoutPassword(id);
    await this.employeeRepository.delete(id);
    return { message: `Employee with id ${id} deleted` };
  }
}
