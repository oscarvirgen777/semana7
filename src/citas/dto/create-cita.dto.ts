
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCitaDto {
  @ApiProperty({
    example: 1,
    description: 'ID del paciente',
  })
  @IsInt()
  @Min(1)
  patientId!: number;

  @ApiProperty({
    example: 1,
    description: 'ID del médico',
  })
  @IsInt()
  @Min(1)
  doctorId!: number;

  @ApiProperty({
    example: '2026-12-15T10:00:00.000Z',
    description: 'Fecha y hora de la cita en formato ISO 8601',
  })
  @IsDateString()
  date!: string;

  @ApiPropertyOptional({
    example: 'Consulta general',
    description: 'Notas adicionales de la cita',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  notes?: string;
}
