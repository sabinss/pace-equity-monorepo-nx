import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma.user.findMany();
  }
  getData(): { message: string } {
    return { message: 'Hello API' };
  }
}
