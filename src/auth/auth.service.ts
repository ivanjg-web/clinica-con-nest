import { Role } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async register(email: string, password: string) {
    const passwordHash = await bcrypt.hash(password, 10);
    return this.prisma.user.create({
      data: { email, password: passwordHash, role: Role.PACIENTE },
      select: { id: true, email: true, role: true },
    });
  }

  async registerAdmin(
    email: string,
    password: string,
    role: Role,
    creatorRole: Role,
  ) {
    if (creatorRole === Role.RECEPCIONISTA && role !== Role.MEDICO) {
      throw new ForbiddenException(
        'El rol RECEPCIONISTA solo puede registrar médicos',
      );
    }

    if (creatorRole !== Role.RECEPCIONISTA && creatorRole !== Role.GERENCIA) {
      throw new ForbiddenException('No tienes permiso para registrar usuarios');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    return this.prisma.user.create({
      data: { email, password: passwordHash, role },
      select: { id: true, email: true, role: true },
    });
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      this.configService.getOrThrow<string>('JWT_SECRET'),
      { expiresIn: '8h' },
    );
    return { token };
  }
}
