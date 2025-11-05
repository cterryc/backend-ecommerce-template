# Ecommerce Template

Template de ecommerce backend construido con Node.js, Express, Sequelize y PostgreSQL.

## 🚀 Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web para Node.js
- **PostgreSQL** - Base de datos relacional
- **Sequelize** - ORM para Node.js
- **JWT** - Autenticación basada en tokens
- **Bcrypt** - Encriptación de contraseñas
- **Brevo (Sendinblue)** - Servicio de envío de emails
- **Cookie Parser** - Manejo de cookies
- **CORS** - Compartición de recursos entre dominios
- **Morgan** - Logger para HTTP requests

## 📦 Instalación

1. **Clonar el repositorio:**

```bash
git clone <url-del-repositorio>
cd ecommerce-template
```

2. **Instalar dependencias:**

```bash
npm install
```

3. **Configurar variables de entorno:**
   Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Configuración de la base de datos
DB_NAME=nombre_de_tu_base_de_datos
DB_USER=usuario_de_postgres
DB_PASSWORD=contraseña_de_postgres
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres

# Configuración JWT
JWT_SECRET=tu_secreto_jwt
JWT_SECRET_LOCAL=tu_secreto_jwt_local_opcional

# Configuración de entorno
PRODUCTION=development

# Configuración de Brevo (Sendinblue)
BREVO_API_KEY=tu_api_key_de_brevo
EMAIL_FROM_NAME=Nombre del remitente
EMAIL_FROM_ADDRESS=email@remitente.com
FRONTEND_URL=http://localhost:5173

# Configuración de cookies
```

4. **Crear la base de datos en PostgreSQL:**

```sql
CREATE DATABASE nombre_de_tu_base_de_datos;
```

5. **Ejecutar las migraciones (si existen) o sincronizar modelos:**
   El proyecto se sincroniza automáticamente con la base de datos al iniciar.

6. **Iniciar el servidor:**

```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

## 🔄 Scripts Disponibles

- `npm run dev` - Inicia el servidor en modo desarrollo con watch
- `npm start` - Inicia el servidor en modo producción

## 🛠️ Estructura del Proyecto

```
ecommerce-template/
├── config/
│   ├── config.js
│   └── db.js
├── controllers/
│   ├── order.controller.js
│   ├── product.controller.js
│   ├── review.controller.js
│   └── user.controller.js
├── helpers/
│   └── index.helper.js
├── middleware/
│   ├── auth.middleware.js
│   └── admin.middleware.js
├── models/
│   ├── index.js
│   ├── orderItems.model.js
│   ├── orders.model.js
│   ├── products.model.js
│   ├── reviews.model.js
│   └── user.model.js
├── routes/
│   ├── order.routes.js
│   ├── product.routes.js
│   ├── review.routes.js
│   └── user.routes.js
├── services/
│   ├── email.service.js
│   ├── order.service.js
│   ├── product.service.js
│   ├── review.service.js
│   └── user.service.js
├── app.js
└── index.js
```

## 🌐 Endpoints de la API

### 🔐 Autenticación & 👥 Usuarios (`/api/auth`)

| Método | Endpoint                              | Descripción                              | Autenticación | Rol        |
| ------ | ------------------------------------- | ---------------------------------------- | ------------- | ---------- |
| POST   | `/api/auth/register`                  | Registrar nuevo usuario                  | No            | -          |
| POST   | `/api/auth/login`                     | Iniciar sesión                           | No            | -          |
| GET    | `/api/auth/logout`                    | Cerrar sesión                            | No            | -          |
| GET    | `/api/auth/me`                        | Obtener perfil del usuario               | Sí            | user/admin |
| GET    | `/api/auth/`                          | Listar todos los usuarios                | Sí            | admin      |
| PATCH  | `/api/auth/:id`                       | Actualizar usuario                       | Sí            | admin      |
| DELETE | `/api/auth/:id`                       | Eliminar usuario (soft delete)           | Sí            | admin      |
| POST   | `/api/auth/restore`                   | Restaurar usuario eliminado              | No            | -          |
| POST   | `/api/auth/forgot-password`           | Solicitar restablecimiento de contraseña | No            | -          |
| GET    | `/api/auth/verify-reset-token/:token` | Verificar token de restablecimiento      | No            | -          |
| POST   | `/api/auth/reset-password`            | Restablecer contraseña                   | No            | -          |

#### Registro de Usuario

- **POST** `/api/auth/register`
- **Body:**

```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

#### Iniciar Sesión

- **POST** `/api/auth/login`
- **Body:**

```json
{
  "email": "string",
  "password": "string"
}
```

#### Cerrar Sesión

- **GET** `/api/auth/logout`

#### Verificar Autenticación

- **GET** `/api/auth/me`
- **Headers:** `Authorization: Bearer <token>`

#### Recuperar Contraseña

- **POST** `/api/auth/forgot-password`
- **Body:**

```json
{
  "email": "string"
}
```

#### Verificar Token de Reset

- **GET** `/api/auth/verify-reset-token/:token`

#### Resetear Contraseña

- **POST** `/api/auth/reset-password`
- **Body:**

```json
{
  "token": "string",
  "newPassword": "string"
}
```

#### Obtener Todos los Usuarios (Admin)

- **GET** `/api/auth/`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin

#### Actualizar Usuario

- **PATCH** `/api/auth/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**

```json
{
  "name": "string (opcional)",
  "email": "string (opcional)",
  "password": "string (opcional)",
  "newPassword": "string (opcional)"
}
```

#### Eliminar Usuario (Admin)

- **DELETE** `/api/auth/:id`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin

#### Restaurar Usuario Eliminado

- **POST** `/api/auth/restore`
- **Body:**

```json
{
  "email": "string"
}
```

### 🛍️ Productos (`/api/products`)

| Método | Endpoint            | Descripción                | Autenticación | Rol   |
| ------ | ------------------- | -------------------------- | ------------- | ----- |
| GET    | `/api/products`     | Listar todos los productos | No            | -     |
| POST   | `/api/products`     | Crear nuevo producto       | Sí            | admin |
| PUT    | `/api/products/:id` | Actualizar producto        | Sí            | admin |
| DELETE | `/api/products/:id` | Eliminar producto          | Sí            | admin |

#### Obtener Todos los Productos

- **GET** `/api/products/`

#### Crear Producto(s) (Admin)

- **POST** `/api/products/`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin
- **Body:**

```json
// Para crear uno o múltiples productos:
[
  {
    "name": "string",
    "description": "string",
    "price": "number",
    "stock": "number",
    "image": "string (opcional)"
  }
]
```

#### Actualizar Producto (Admin)

- **PUT** `/api/products/:id`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin
- **Body:**

```json
{
  "name": "string (opcional)",
  "description": "string (opcional)",
  "price": "number (opcional)",
  "stock": "number (opcional)",
  "image": "string (opcional)"
}
```

#### Eliminar Producto (Admin)

- **DELETE** `/api/products/:id`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin

### 📦 Órdenes (`/api/orders`)

| Método | Endpoint                | Descripción              | Autenticación | Rol        |
| ------ | ----------------------- | ------------------------ | ------------- | ---------- |
| GET    | `/api/orders`           | Obtener mis órdenes      | Sí            | user/admin |
| POST   | `/api/orders`           | Crear nueva orden        | Sí            | user/admin |
| DELETE | `/api/orders/:id`       | Eliminar orden           | Sí            | user/admin |
| GET    | `/api/orders/admin`     | Listar todas las órdenes | Sí            | admin      |
| PUT    | `/api/orders/admin/:id` | Cambiar estado de orden  | Sí            | admin      |

#### Crear Orden

- **POST** `/api/orders/`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**

```json
{
  "items": [
    {
      "productId": "number",
      "quantity": "number"
    }
  ]
}
```

#### Obtener Mis Órdenes

- **GET** `/api/orders/`
- **Headers:** `Authorization: Bearer <token>`

#### Obtener Todas las Órdenes (Admin)

- **GET** `/api/orders/admin`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin

#### Eliminar Orden

- **DELETE** `/api/orders/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Cambiar Estado de Orden (Admin)

- **PUT** `/api/orders/admin/:id`
- **Headers:** `Authorization: Bearer <token>` + Rol Admin
- **Body:**

```json
{
  "status": "pending|paid|shipped|cancelled"
}
```

### ⭐ Reseñas (`/api/reviews`)

| Método | Endpoint                  | Descripción                    | Autenticación | Rol        |
| ------ | ------------------------- | ------------------------------ | ------------- | ---------- |
| GET    | `/api/reviews/:productId` | Obtener reseñas de un producto | No            | -          |
| POST   | `/api/reviews/:productId` | Crear reseña para un producto  | Sí            | user/admin |

#### Obtener Reseñas de un Producto

- **GET** `/api/reviews/:productId`

#### Crear Reseña

- **POST** `/api/reviews/:productId`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**

```json
{
  "rating": "number (1-5)",
  "comment": "string (opcional)"
}
```

## 🔐 Roles de Usuario

- **user**: Usuario regular con permisos limitados
- **admin**: Usuario administrador con acceso completo

## 📧 Funcionalidades de Email

- Envío de email de bienvenida al registrarse
- Envío de email para recuperación de contraseña
- Verificación de tokens de reset

## 🛡️ Seguridad

- Contraseñas encriptadas con Bcrypt
- Autenticación con JWT
- Validación de roles para endpoints administrativos
- Protección CSRF con configuración de cookies
- Validación de datos en modelos Sequelize

## 📝 Notas Importantes

1. **Gestión de Estados de Órdenes**: Los estados de órdenes (`pending`, `paid`, `shipped`, `cancelled`) se gestionan manualmente por administradores ya que no hay integración con pasarela de pago.

2. **Soft Delete**: Los usuarios se eliminan de forma lógica (soft delete) y pueden ser restaurados.

3. **Tokens JWT**: Expiran en 1 hora por configuración.

4. **Cookies**: Se configuran de forma segura según el entorno (desarrollo/producción).

## 🤝 Contribución

1. Fork del repositorio
2. Crear rama de feature (`git checkout -b feature/NuevaFeature`)
3. Commit cambios (`git commit -m 'Agregar nueva feature'`)
4. Push a la rama (`git push origin feature/NuevaFeature`)
5. Abrir Pull Request

## 📄 Licencia

ISC License
