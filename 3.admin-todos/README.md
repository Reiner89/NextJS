# Admin Todos

Aplicación de gestión de tareas desarrollada con Next.js, TypeScript, Prisma ORM y PostgreSQL.

## Tecnologías

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma ORM 6.19.3
- PostgreSQL 15.3
- Docker

## Requisitos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js 24
- npm
- Docker Desktop
- Git

## Development

Pasos para ejecutar el proyecto en un entorno de desarrollo.

### 1. Instalar las dependencias

```bash
npm install
```

### 2. Levantar la base de datos

Asegúrate de que Docker Desktop esté ejecutándose.

```bash
docker compose up -d
```

### 3. Configurar las variables de entorno

Crear una copia del archivo `.env.template` con el nombre `.env`.

```bash
cp .env.template .env
```

Configurar las variables de entorno con las credenciales correspondientes a la base de datos local.

### 4. Configurar Prisma

Ejecutar las migraciones de la base de datos:

```bash
npx prisma migrate dev
```

Generar el cliente de Prisma:

```bash
npx prisma generate
```

### 5. Iniciar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:3000

## Prisma commands

Comandos útiles para trabajar con Prisma durante el desarrollo.

| Comando                     | Descripción                                                 |
| --------------------------- | ----------------------------------------------------------- |
| `npx prisma init`           | Inicializar Prisma en un proyecto nuevo.                    |
| `npx prisma validate`       | Validar el esquema de Prisma.                               |
| `npx prisma format`         | Formatear el archivo `schema.prisma`.                       |
| `npx prisma migrate dev`    | Crear y aplicar migraciones en desarrollo.                  |
| `npx prisma generate`       | Generar el cliente de Prisma.                               |
| `npx prisma studio`         | Visualizar y administrar los registros de la base de datos. |
| `npx prisma migrate status` | Consultar el estado de las migraciones.                     |

## Docker commands

| Comando                  | Descripción                                       |
| ------------------------ | ------------------------------------------------- |
| `docker compose up -d`   | Iniciar los servicios en segundo plano.           |
| `docker compose ps`      | Consultar el estado de los servicios.             |
| `docker compose logs -f` | Visualizar los registros de los servicios.        |
| `docker compose stop`    | Detener los servicios.                            |
| `docker compose down`    | Detener y eliminar los contenedores del proyecto. |

## NPM commands

| Comando         | Descripción                             |
| --------------- | --------------------------------------- |
| `npm run dev`   | Iniciar el servidor de desarrollo.      |
| `npm run build` | Compilar la aplicación para producción. |
| `npm run start` | Ejecutar la aplicación compilada.       |
| `npm run lint`  | Revisar el código con ESLint.           |

## Consideraciones

- Mantener Docker en ejecución mientras se utiliza la base de datos.
- No incluir el archivo `.env` en el repositorio.
- Mantener las versiones de Prisma y Prisma Client sincronizadas.
- Ejecutar las migraciones después de modificar el esquema de Prisma.
