import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  MinLength,
} from "class-validator";

export class CreateEmployeeDto {
  @ApiProperty({ example: "Jane Doe" })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: "jane@example.com" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: "01712345678" })
  @IsString()
  @IsNotEmpty()
  phone!: string;

  @ApiProperty({ example: "dummy123" })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiProperty({ example: 28 })
  @IsInt()
  @Min(18)
  age!: number;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(0)
  yearsOfWorking!: number;
}
