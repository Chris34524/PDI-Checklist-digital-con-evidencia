# PDI / Checklist digital con evidencia

## Descripción

Servicio backend para digitalizar la inspección final (PDI) por VIN en una planta
automotriz. Permite registrar resultados de checklist (OK/NG), severidad de las
no conformidades y comentarios por punto de inspección.

La meta es reemplazar formatos manuales / en papel por un flujo digital
que luego se pueda conectar con dashboards, incidencias y otros sistemas.

## Arquitectura actual (MVP 5/5)

- **Backend:** NestJS (Node.js)
- **Base de datos:** MySQL 8 en Docker
- **ORM:** TypeORM
- **Estilo de API:** REST (JSON)

Flujo básico:

1. Levanto MySQL en Docker (`docker compose up -d`).
2. Levanto el backend NestJS (`npm run start:dev`).
3. Envío un checklist real con `POST /checklists`.
4. Puedo consultar los PDI guardados por VIN con `GET /checklists/vin/:vin`.

## Cómo levantar el entorno

### 1. Base de datos (Docker + MySQL)

Desde la raíz del proyecto:

```bash
docker compose up -d
