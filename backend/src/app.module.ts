import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { StarlinkModule } from './starlinks/starlink.module';
import { ExportModule } from './export/export.module';
import { ClientModule } from './clients/clients.moule';

@Module({
    imports: [
        StarlinkModule,
        ClientModule,
        ExportModule
    ],
    providers: [PrismaService],
})
export class AppModule { }
