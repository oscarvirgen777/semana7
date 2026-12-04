
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { CitasService } from './citas.service';
import { CreateCitaDto } from './dto/create-cita.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../generated/prisma/client';

@ApiTags('Citas')
@ApiBearerAuth()
@Controller('citas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.RECEPCIONISTA)
export class CitasController {
  constructor(
    private readonly citasService: CitasService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una cita',
    description:
      'Registra una cita para un paciente y un médico existentes.',
  })
  create(@Body() dto: CreateCitaDto) {
    return this.citasService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las citas',
    description: 'Devuelve el listado de citas registradas.',
  })
  findAll() {
    return this.citasService.findAll();
  }
}
