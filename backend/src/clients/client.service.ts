import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ClientService {
    constructor(private prisma: PrismaService) { }

    create(data: { name: string; document: string }) {
        return this.prisma.client.create({ data });
    }

    findAll() {
        return this.prisma.client.findMany({
            include: { starlinks: true },
        });
    }

    findById(id: string) {
        return this.prisma.client.findUnique({
            where: { id },
            include: { starlinks: true },
        });
    }
}
