import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../app/prisma/prisma.service';
// import { HashingService } from '../hashing/hashing.service';
import { SignInDto } from './dto/sign-in.dto/sign-in.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly _prisma: PrismaService, // private readonly _hashingService: HashingService
    private readonly _jwtService: JwtService
  ) {}

  async signIn(signInDto: SignInDto) {
    const { email } = signInDto;
    const user = await this._prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return user;
    // const isPasswordValid = await this._hashingService.compare(
    //   password,
    //   user.password
    // );
    // if (!isPasswordValid) {
    //   throw new UnauthorizedException('Invalid credentials');
    // }
  }
}
