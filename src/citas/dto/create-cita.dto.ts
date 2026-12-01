
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateCitaDto {
  @ApiProperty({
    example: 1,
    description: 'ID del paciente',
  })
  @IsInt()
  patientId!: number;

  @ApiProperty({
    example: 1,
    description: 'ID del médico',
  })
  @IsInt()
  doctorId!: number;

  @ApiProperty({
    example: '2026-12-15T10:00:00.000Z',
    description: 'Fecha y hora de la cita en formato ISO 8601',
  })
  @IsDateString()
  date!: string;

  @ApiProperty({
    example: 'Consulta general',
    description: 'Notas adicionales de la cita',
    required: false,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
