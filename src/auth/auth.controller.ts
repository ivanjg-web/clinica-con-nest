import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Role } from '../generated/prisma/client.js';
import { Roles } from './decorators/roles.decorator.js';
import { RolesGuard } from './guards/roles.guard.js';
import { Public } from './decorators/public.decorator.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authService.register(body.email, body.password);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles('RECEPCIONISTA', 'GERENCIA')
  @Post('register-admin')
  registerAdmin(
    @Body() body: { email: string; password: string; role: Role },
    @Req() request: any,
  ) {
    return this.authService.registerAdmin(
      body.email,
      body.password,
      body.role,
      request.user.role,
    );
  }

  @Public()
  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
  }
}
