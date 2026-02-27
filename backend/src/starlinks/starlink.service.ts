import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class StarlinkService {
    constructor(private prisma: PrismaService) { }

    create(data: any, userId: string) {
        return this.prisma.starlink.create({ data });
    }

    findAll() {
        return this.prisma.starlink.findMany({
            orderBy: {
                serial: 'asc',
            },
        });
    }

    update(id: string, data: any) {
        return this.prisma.starlink.update({
            where: { id },
            data,
        });
    }

    async findOne(id: string) {
        const starlink = await this.prisma.starlink.findUnique({
            where: { id },
        });

        if (!starlink) {
            throw new NotFoundException('Starlink não encontrada');
        }

        return starlink;
    }

}
