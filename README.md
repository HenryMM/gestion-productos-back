# Gestión Productos - Microservicio (NestJS)

Microservicio de ejemplo en NestJS usando arquitectura hexagonal (capas: domain, application, infrastructure) y principios SOLID. Expone un CRUD para la entidad Productos. Los datos están hardcodeados en un repositorio en memoria.

Requisitos:
- Node.js 16+ y npm

Instalación y ejecución (Windows PowerShell):

```powershell
cd "C:\Users\Henry\OneDrive\Documents\de una\gestion-productos-back"
npm install
npm run start:dev
```

Endpoints:
- GET /products -> lista todos los productos
- GET /products/:id -> obtener producto por id
- POST /products -> crear producto
- PUT /products/:id -> actualizar producto
- DELETE /products/:id -> eliminar producto

Estructura básica:
- src/products/domain -> entidades y contratos (repositorio)
- src/products/application -> casos de uso / servicios y DTOs
- src/products/infrastructure -> adaptadores (repositorio en memoria, controller)

Notas:
- Este proyecto usa datos quemados; para conectar una BD real, reemplazar `InMemoryProductRepository` por otra implementación y registrar el provider en `ProductsModule`.
