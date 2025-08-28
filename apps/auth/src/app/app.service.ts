import { Injectable } from '@nestjs/common';
// import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  // private readonly prisma: PrismaService)
  constructor() {
    // this.prisma.user.findMany();
  }
  getData(): { message: string } {
    // const users = this.prisma.user.findMany();
    return { message: 'Hello API' };
  }
}
