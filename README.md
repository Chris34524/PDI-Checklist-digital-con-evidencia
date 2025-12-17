# PDI / Checklist digital con evidencia

## Descripción

Sistema para digitalizar la inspección final (PDI) de las unidades,
registrando checklist por VIN, hallazgos y evidencias, y dejando la base
para generar reportes automáticos (PDF) y trazabilidad completa.

## Problema

Actualmente el PDI se realiza con formatos en papel o Excel, lo que hace
difícil:

- Tener trazabilidad robusta por VIN.
- Vincular hallazgos con fotos/evidencia.
- Generar reportes de forma automática y estandarizada.

## Objetivo

Digitalizar el proceso de PDI para que:

- El inspector pueda trabajar desde un dispositivo (PC / tablet / cel).
- Se registre un checklist estructurado por zonas y puntos de inspección.
- Se deje la base para asociar fotos, firmas y generar PDF por VIN.

## Estado actual (MVP técnico)

Backend NestJS (`backend/pdi-backend`) con:

- `GET /health`
  - Verifica que el servicio está vivo.
  - Respuesta de ejemplo:

    ```json
    {
      "status": "ok",
      "service": "pdi-checklist-api",
      "version": "0.1.0"
    }
    ```

- `GET /checklists/demo`
  - Devuelve un checklist de ejemplo para un VIN ficticio.
  - Estructura (simplificada):

    ```json
    {
      "vin": "LDRTEST1234567890",
      "modelo": "S3",
      "fecha": "2025-12-16",
      "zonas": [
        {
          "nombre": "Frente exterior",
          "items": [
            {
              "codigo": "FR-001",
              "descripcion": "Defensa delantera (alineación, daños)",
              "tipo": "visual"
            }
          ]
        }
      ]
    }
    ```

## Próximos pasos

- Definir estructura real del checklist por modelo y zona.
- Agregar persistencia (BD) para guardar resultados por VIN.
- Añadir autenticación/roles (inspectores, calidad, etc.).
- Generar y guardar PDF de PDI en la nube por VIN.
