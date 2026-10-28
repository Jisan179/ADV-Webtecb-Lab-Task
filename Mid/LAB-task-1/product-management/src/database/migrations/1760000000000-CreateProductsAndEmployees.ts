import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProductsAndEmployees1760000000000
  implements MigrationInterface
{
  name = "CreateProductsAndEmployees1760000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "products" (
        "id" SERIAL NOT NULL,
        "name" character varying(255) NOT NULL,
        "category" character varying(255) NOT NULL,
        "price" numeric(12,2) NOT NULL,
        "quantity" integer NOT NULL,
        CONSTRAINT "PK_products_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "employees" (
        "id" SERIAL NOT NULL,
        "name" character varying(255) NOT NULL,
        "email" character varying(255) NOT NULL,
        "phone" character varying(30) NOT NULL,
        "password" character varying(255) NOT NULL,
        "age" integer NOT NULL,
        "years_of_working" integer NOT NULL,
        CONSTRAINT "UQ_employees_email" UNIQUE ("email"),
        CONSTRAINT "PK_employees_id" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "employees"`);
    await queryRunner.query(`DROP TABLE "products"`);
  }
}
