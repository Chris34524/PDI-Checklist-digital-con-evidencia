import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PdiHeader } from './pdi-header.entity';
import { PdiItemResult } from './pdi-item-result.entity';
import { CreatePdiDto } from './dto/create-pdi.dto';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(PdiHeader)
    private readonly headerRepo: Repository<PdiHeader>,
    @InjectRepository(PdiItemResult)
    private readonly itemRepo: Repository<PdiItemResult>,
  ) {}

  async createPdi(dto: CreatePdiDto): Promise<PdiHeader> {
    const header = new PdiHeader();
    header.vin = dto.vin;
    header.modelo = dto.modelo;
    header.fecha = new Date(dto.fecha);
    header.inspector = dto.inspector;
    header.status = 'OPEN';

    const items: PdiItemResult[] = dto.items.map((i) => {
      const item = new PdiItemResult();
      item.codigo = i.codigo;
      item.descripcion = i.descripcion;
      item.zona = i.zona;
      item.resultado = i.resultado;
      item.severidad = i.severidad;
      item.comentario = i.comentario;
      // 👇 IMPORTANTE: amarrar el header
      item.header = header;
      return item;
    });

    header.items = items;

    // 👇 Con cascade en OneToMany, guarda header + items
    return this.headerRepo.save(header);
  }

  async findByVin(vin: string): Promise<PdiHeader[]> {
    return this.headerRepo.find({
      where: { vin },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
  }
}
