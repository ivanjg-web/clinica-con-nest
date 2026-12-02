import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({ example: 1, description: 'Identificador del paciente' })
  @IsInt()
  patientId!: number;

  @ApiProperty({ example: 2, description: 'Identificador del médico' })
  @IsInt()
  doctorId!: number;

  @ApiProperty({
    example: '2026-12-05T09:00:00.000Z',
    description: 'Fecha y hora programada para la cita',
  })
  @IsDateString()
  scheduledAt!: string;
}
