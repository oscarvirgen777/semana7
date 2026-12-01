
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreatePacienteDto {
  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre completo del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name!: string;

  @ApiProperty({
    example: 'juan@gmail.com',
    description: 'Correo electrónico del paciente',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email!: string;

  @ApiProperty({
    example: '6441234567',
    description: 'Teléfono del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  phone!: string;

  @ApiProperty({
    example: '1995-06-15',
    description: 'Fecha de nacimiento del paciente',
  })
  @IsDateString({}, { message: 'La fecha de nacimiento no es válida' })
  dateOfBirth!: string;

  @ApiProperty({
    example: 'Ciudad Obregón, Sonora',
    description: 'Dirección del paciente',
    required: false,
  })
  @IsOptional()
  @IsString()
  address?: string;
}
