import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("employees")
export class Employee {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", length: 255, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 30 })
  phone!: string;

  @Column({ type: "varchar", length: 255, select: false })
  password!: string;

  @Column({ type: "int" })
  age!: number;

  @Column({ name: "years_of_working", type: "int" })
  yearsOfWorking!: number;
}
