import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", length: 255 })
  category!: string;

  @Column({
    type: "numeric",
    precision: 12,
    scale: 2,
    transformer: {
      to: (value?: number) => value,
      from: (value: string | null) =>
        value === null ? null : parseFloat(value),
    },
  })
  price!: number;

  @Column({ type: "int" })
  quantity!: number;
}
