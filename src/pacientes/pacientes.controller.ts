import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { PacientesService } from './pacientes.service.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { UpdatePacienteDto } from './dto/update-paciente.dto.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('Pacientes')
@Controller('pacientes')
@UseGuards(RolesGuard)
@Roles('RECEPCIONISTA', 'GERENCIA')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @ApiOperation({ summary: 'Lista todos los pacientes' })
  @Get()
  FindAll() {
    return this.pacientesService.findAll();
  }

  @ApiOperation({ summary: 'Busca un paciente por ID' })
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const paciente = await this.pacientesService.findOne(Number(id));

    if (!paciente) {
      throw new NotFoundException(`Paciente con id: ${id} no encontrado`);
    }

    return paciente;
  }

  @ApiOperation({ summary: 'Registra un nuevo paciente' })
  @Post()
  create(@Body() createPacienteDto: CreatePacienteDto) {
    return this.pacientesService.create(createPacienteDto);
  }

  @ApiOperation({ summary: 'Actualiza un paciente' })
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updatePacienteDto: UpdatePacienteDto,
  ) {
    const paciente = await this.pacientesService.findOne(Number(id));

    if (!paciente) {
      throw new NotFoundException(`Paciente con id: ${id} no encontrado`);
    }

    return this.pacientesService.update(Number(id), updatePacienteDto);
  }

  @ApiOperation({ summary: 'Elimina un paciente' })
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const paciente = await this.pacientesService.findOne(Number(id));

    if (!paciente) {
      throw new NotFoundException(`Paciente con id: ${id} no encontrado`);
    }

    return this.pacientesService.remove(Number(id));
  }
}
