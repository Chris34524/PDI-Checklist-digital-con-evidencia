import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { CreatePdiDto } from './dto/create-pdi.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'pdi-checklist-api',
      version: '0.2.0',
    };
  }

  @Get('checklists/demo')
  getDemoChecklist() {
    return {
      vin: 'LDRTEST1234567890',
      modelo: 'S3',
      fecha: '2025-12-16',
      zonas: [],
    };
  }

  @Post('checklists')
  async createPdi(@Body() dto: CreatePdiDto) {
    const saved = await this.appService.createPdi(dto);
    return { id: saved.id, vin: saved.vin, createdAt: saved.createdAt };
  }

  @Get('checklists/vin/:vin')
  async getByVin(@Param('vin') vin: string) {
    return this.appService.findByVin(vin);
  }
}
