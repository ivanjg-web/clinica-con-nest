import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PacientesService } from '../pacientes/pacientes.service.js';
import { AppointmentStatus } from '../generated/prisma/enums.js';

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacienteService: PacientesService,
  ) {}

  async create(data: {
    patientId: number;
    doctorId: number;
    scheduledAt: Date;
  }) {
    const paciente = await this.pacienteService.findOne(data.patientId);
    if (!paciente) throw new NotFoundException('El paciente no existe');

    return this.prisma.appointment.create({
      data: {
        patientId: data.patientId,
        doctorId: data.doctorId,
        scheduledAt: data.scheduledAt,
        status: AppointmentStatus.PROGRAMADA,
      },
    });
  }

  findAll() {
    return this.prisma.appointment.findMany();
  }
}
