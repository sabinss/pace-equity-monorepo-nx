import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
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
  signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }
}
