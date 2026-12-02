import { IsDateString, IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePacienteDto {
  @ApiProperty({
    example: 'Ana Pérez',
    description: 'Nombre completo del paciente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name!: string;

  @ApiProperty({
    example: 'ana@mail.com',
    description: 'Correo electrónico del paciente',
  })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email!: string;

  @ApiProperty({
    example: '1990-01-01',
    description: 'Fecha de nacimiento del paciente',
  })
  @IsDateString({}, { message: 'La fecha debe ser una fecha válida' })
  birthDate!: string;
}
