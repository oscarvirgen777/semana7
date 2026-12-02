
import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { PacientesService } from '../pacientes/pacientes.service'

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacientesService: PacientesService,
  ) {}

  async create(data: {
    patientId: number
    doctorId: number
    date: string | Date
    notes?: string
  }) {
    // Buscamos al paciente reutilizando PacientesService
    const paciente = await this.pacientesService.findOne(data.patientId)

    // Si no existe, detenemos el proceso y devolvemos 404
    if (!paciente) {
      throw new NotFoundException('El paciente no existe')
    }

    // Si existe el paciente, creamos la cita
    return this.prisma.appointment.create({
      data: {
        patientId: data.patientId,
        doctorId: data.doctorId,
        date: new Date(data.date),
        notes: data.notes,
      },
    })
  }

  findAll() {
    return this.prisma.appointment.findMany()
  }
}
