# Academia de Artes Marciales — Liga de MMA de Boyacá

## Estructura del proyecto

```text
Academia_Artes_Marciales_Proyecto/
├── index.html                        # Redirección al Panel Maestro
├── package.json                      # Scripts para ejecutar en terminal
├── server.js                         # Servidor local Node.js (una sola terminal)
└── Panel_Maestro/
    ├── assets/
    │   └── img/                      # Imágenes y avatares (logo, maestro, alumnos)
    ├── shared/
    │   └── layout.css                # Paleta, tipografía, sidebar, topbar y modales compartidos
    ├── panel.html                    # Vista unificada del Panel Maestro (SPA)
    ├── panel.css                     # Estilos del Dashboard Técnico
    ├── panel.js                      # Controlador principal y router SPA
    └── mis_alumnos/                  # Módulo Mis Alumnos
        ├── alumnos.css               # Estilos de Mis Alumnos
        ├── alumnos.js                # Lógica de filtros, evaluación y asistencia
        └── alumnos.html              # Redirección automática a ../panel.html#alumnos
```

## Cómo correr el proyecto desde una sola terminal

Desde la carpeta raíz (`Academia_Artes_Marciales_Proyecto`):

```bash
npm start
```

Luego abre una sola dirección en tu navegador:
- `http://127.0.0.1:3000`
