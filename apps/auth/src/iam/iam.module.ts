import { Module } from '@nestjs/common';
import { HashingService } from './hashing/hashing.service';
import { BcryptService } from './hashing/bcrypt.service';
import { AuthenticationService } from './authentication/authentication.service';
import { PrismaModule } from '../app/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [
    {
      provide: HashingService,
      useClass: BcryptService,
    },
    AuthenticationService,
  ],
  exports: [AuthenticationService, HashingService],
})
export class IamModule {}
