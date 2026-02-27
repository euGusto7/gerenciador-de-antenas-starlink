import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { PrismaService } from '../prisma.service';
import { stringify } from 'csv-stringify';

@Controller('export')
export class ExportController {
    constructor(private prisma: PrismaService) { }

    @Get('starlinks')
    async export(@Res() res: Response) {
        const data = await this.prisma.starlink.findMany();

        stringify(data, { header: true }, (err, output) => {
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader(
                'Content-Disposition',
                'attachment; filename="starlinks.csv"',
            );
            res.send(output);
        });
    }
}
