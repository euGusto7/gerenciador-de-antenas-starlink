import {
    Controller,
    Get,
    Post,
    Put,
    Param,
    Body,
} from '@nestjs/common';
import { StarlinkService } from './starlink.service';

@Controller('starlinks')
export class StarlinksController {
    constructor(private readonly service: StarlinkService) { }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    // ✅ BUSCAR UMA STARLINK (EDITAR)
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Post()
    create(@Body() body: any) {
        return this.service.create(body, 'admin');
    }

    // ✅ ATUALIZAR STARLINK
    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.service.update(id, body);
    }
}
