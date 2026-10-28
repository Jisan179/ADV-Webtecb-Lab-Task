import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateProductDto {
  @ApiProperty({ example: "Notebook" })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: "Stationery" })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ example: 120.5 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price!: number;

  @ApiProperty({ example: 25 })
  @IsInt()
  @Min(0)
  quantity!: number;
}
