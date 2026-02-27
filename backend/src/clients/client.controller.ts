import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ClientService } from './client.service';

@Controller('clients')
export class ClientController {
    constructor(private service: ClientService) { }

    @Post()
    create(@Body() body: { name: string; document: string }) {
        return this.service.create(body);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findById(id);
    }
}
