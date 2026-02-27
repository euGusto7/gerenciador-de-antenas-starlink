import { Module } from '@nestjs/common';
import { StarlinkService } from './starlink.service';
import { PrismaService } from '../prisma.service';
import { StarlinksController } from './starlink.controller';

@Module({
    controllers: [StarlinksController],
    providers: [StarlinkService, PrismaService],
})
export class StarlinkModule { }
