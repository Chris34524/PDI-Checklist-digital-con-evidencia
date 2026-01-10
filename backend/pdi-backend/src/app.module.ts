import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PdiHeader } from './pdi-header.entity';
import { PdiItemResult } from './pdi-item-result.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',   // Nos conectamos al puerto mapeado del contenedor
      port: 3307,          // <- el que definimos en docker-compose
      username: 'pdi_user',
      password: 'pdi_password',
      database: 'pdi_db',
      entities: [PdiHeader, PdiItemResult],
      synchronize: false,  // usamos las tablas que ya creaste
    }),
    TypeOrmModule.forFeature([PdiHeader, PdiItemResult]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
