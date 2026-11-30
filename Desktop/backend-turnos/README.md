# Backend Turnos - Administrador de Servicios

## Descripción

Proyecto desarrollado con Node.js y módulos ES (ESM) para administrar los servicios de un sistema de turnos y reservas.

El sistema contempla tres categorías de servicios:

- **Cabina solar:** sesiones de 8, 12 y 15 minutos.
- **Nutrición:** primera consulta y control nutricional.
- **Entrenamiento:** sesiones individuales.

El proyecto implementa una clase `ServiceManager` que permite consultar, agregar, actualizar y eliminar servicios, utilizando un archivo JSON como sistema de almacenamiento.

Esta es la primera etapa de un proyecto que evolucionará hacia una API de gestión de turnos, reservas, pagos y paquetes de sesiones.

## Tecnologías utilizadas

- Node.js
- JavaScript (ESM)
- npm
- dotenv
- File System (`fs/promises`)
- JSON

## Estructura del proyecto

```text
backend-turnos/
│
├── src/
│   ├── config/
│   │   └── env.config.js
│   │
│   ├── managers/
│   │   └── ServiceManager.js
│   │
│   ├── data/
│   │   └── services.json
│   │
│   └── app.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/backend-turnos.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd backend-turnos
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=8080
NODE_ENV=development
```

También se incluye un archivo `.env.example` como referencia para configurar las variables necesarias.

## Variables de entorno

| Variable | Descripción | Valor de desarrollo |
|---|---|---|
| PORT | Puerto de configuración de la aplicación | 8080 |
| NODE_ENV | Entorno de ejecución | development |

Las variables son cargadas mediante la dependencia `dotenv` y validadas al iniciar la aplicación.

## Ejecución

Para iniciar el proyecto, ejecutar:

```bash
npm start
```

La aplicación importa la configuración del entorno e instancia `ServiceManager` para consultar los servicios almacenados.

## Recurso: Services

El recurso `services` representa los servicios ofrecidos por el sistema.

Cada servicio contiene las siguientes propiedades:

| Propiedad | Tipo de dato | Descripción |
|---|---|---|
| id | Number | Identificador único generado automáticamente. |
| name | String | Nombre del servicio. |
| description | String | Descripción del servicio. |
| duration | Number | Duración en minutos. |
| price | Number | Precio del servicio. |
| category | String | Categoría del servicio. |
| available | Boolean | Indica si el servicio está disponible. |



