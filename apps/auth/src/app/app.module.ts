import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { IamModule } from '../iam/iam.module';

@Module({
  imports: [PrismaModule, ConfigModule, IamModule],
  controllers: [AppController],
})
export class AppModule {}
