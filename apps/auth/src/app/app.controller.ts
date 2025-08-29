import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { SignInDto } from '../iam/authentication/dto/sign-in.dto/sign-in.dto';
import { AuthenticationService } from '../iam/authentication/authentication.service';

@Controller()
export class AppController {
  constructor(private readonly authService: AuthenticationService) {}

  @Get('health-check')
  healthCheck() {
    return 'Auth service is up and running';
  }

  @HttpCode(HttpStatus.OK)
  @Post('sign-in')
  async signIn(
    @Res({ passthrough: true }) response: Response,
    @Body() signInDto: SignInDto
  ) {
    const accessToken = await this.authService.signIn(signInDto);
    response.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 * 30,
    });
    return accessToken;
  }
}
