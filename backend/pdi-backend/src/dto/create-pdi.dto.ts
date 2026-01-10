export class PdiItemDto {
  codigo: string;
  descripcion: string;
  zona: string;
  resultado: 'OK' | 'NG';
  severidad: 'BAJA' | 'MEDIA' | 'ALTA';
  comentario?: string;
}

export class CreatePdiDto {
  vin: string;
  modelo: string;
  fecha: string; // "2025-12-16"
  inspector: string;
  items: PdiItemDto[];
}
