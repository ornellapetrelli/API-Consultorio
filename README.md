# API Consultorio

API REST desarrollada con Node.js y Express para gestionar usuarios, profesionales y turnos de un consultorio.

El proyecto fue desarrollado como práctica académica con el objetivo de implementar un backend organizado utilizando una arquitectura basada en rutas, controladores, modelos y esquemas, incorporando autenticación y persistencia de datos mediante MongoDB.

## Funcionalidades

### Usuarios

* Registro de usuarios.
* Inicio de sesión.
* Encriptación de contraseñas mediante bcrypt.
* Autenticación mediante JSON Web Token (JWT).
* Obtención de información de usuarios.
* Protección de rutas mediante middleware de autenticación.

### Profesionales

* Registro y gestión de profesionales.
* Asociación de profesionales con usuarios.
* Especialidad profesional.
* Número de matrícula.
* Consulta de profesionales.

### Turnos

* Creación de turnos.
* Consulta de turnos.
* Consulta de un turno específico.
* Consulta de turnos asociados al usuario.
* Actualización del estado de un turno.
* Cancelación de turnos.
* Estados de los turnos:

  * `pending`
  * `confirmed`
  * `cancelled`
  * `completed`

### Base de datos

La información se almacena en MongoDB utilizando Mongoose como ODM.

Las principales entidades del sistema son:

* Usuarios
* Profesionales
* Turnos

## Tecnologías utilizadas

### Backend

* Node.js
* Express
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcrypt
* dotenv
* CORS

### Herramientas

* Git
* GitHub
* Visual Studio Code
* MongoDB Atlas
* Thunder Client

## Arquitectura

La API utiliza una arquitectura organizada por responsabilidades:

```text
Cliente
   |
   | HTTP
   v
Routes
   |
   v
Controllers
   |
   v
Models
   |
   v
MongoDB
```

Las rutas reciben las solicitudes HTTP y las derivan a los controladores correspondientes. Los controladores contienen la lógica de la aplicación y utilizan los modelos de Mongoose para interactuar con MongoDB.

La autenticación se implementa mediante un middleware que verifica el token enviado por el cliente.

## Modelos principales

### User

Representa a los usuarios registrados en el sistema.

Entre sus principales datos se encuentran:

* Nombre
* Email
* Contraseña

Las contraseñas son almacenadas de forma segura utilizando hashing con bcrypt.

### Professional

Representa a los profesionales del consultorio.

Contiene información como:

* Usuario asociado
* Especialidad
* Número de matrícula

El profesional se relaciona con un usuario mediante una referencia de MongoDB.

### Appointment

Representa los turnos del consultorio.

Un turno contiene información como:

* Usuario
* Profesional
* Fecha
* Hora
* Motivo
* Estado

Los estados disponibles son:

```text
pending
confirmed
cancelled
completed
```

## Endpoints principales

### Usuarios

```text
POST /users/register
POST /users/login
```

### Profesionales

```text
POST /professionals
GET  /professionals
GET  /professionals/:id
```

### Turnos

```text
POST   /appointments
GET    /appointments
GET    /appointments/my
GET    /appointments/:id
PATCH  /appointments/:id
PATCH  /appointments/:id/cancel
```

> Los endpoints exactos pueden depender de la configuración de las rutas dentro de `app.js`.

## Autenticación

La autenticación utiliza JSON Web Token.

El flujo básico es:

```text
Registro
   |
   v
Usuario y contraseña
   |
   v
bcrypt
   |
   v
Usuario almacenado en MongoDB


Inicio de sesión
   |
   v
Validación de credenciales
   |
   v
JWT
   |
   v
Token enviado al cliente
   |
   v
Middleware de autenticación
   |
   v
Acceso a rutas protegidas
```

Las rutas que requieren autenticación utilizan el middleware correspondiente para verificar el token recibido.

## Variables de entorno

El proyecto utiliza variables de entorno para evitar almacenar información sensible directamente en el código.

Crear un archivo `.env` dentro de la carpeta `backend`.

Tomar como referencia:

```text
.env.examples
```

Ejemplo:

```env
PORT=5001
MONGODB_URI=tu_conexion_de_mongodb
JWT_SECRET=tu_clave_secreta
```

No se debe subir el archivo `.env` al repositorio.

## Instalación

### Requisitos

* Node.js
* npm
* MongoDB o MongoDB Atlas
* Git

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd API-Consultorio
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear:

```text
.env
```

y completar las variables necesarias tomando como referencia:

```text
.env.examples
```

### 4. Ejecutar el servidor

```bash
npm start
```

El servidor quedará disponible en el puerto configurado en las variables de entorno.

## Pruebas

Durante el desarrollo, los endpoints fueron probados mediante Thunder Client.

Se verificaron operaciones relacionadas con:

* Registro de usuarios.
* Inicio de sesión.
* Autenticación.
* Gestión de profesionales.
* Creación de turnos.
* Consulta de turnos.
* Actualización de estados.
* Cancelación de turnos.

## Objetivo del proyecto

El objetivo principal fue desarrollar una API REST para un sistema de gestión de turnos de un consultorio, aplicando conceptos de desarrollo backend, bases de datos NoSQL, autenticación y organización del código mediante una estructura modular.

El proyecto también permitió trabajar con relaciones entre documentos mediante referencias de MongoDB y Mongoose.

## Estado del proyecto

Proyecto académico de práctica backend.

Actualmente cuenta con:

* API REST.
* Persistencia con MongoDB.
* Gestión de usuarios.
* Gestión de profesionales.
* Gestión de turnos.
* Autenticación mediante JWT.
* Hashing de contraseñas con bcrypt.
* Middleware de autenticación.
* Validación y manejo de estados de turnos.

## Autora

**Ornella Petrelli**

Estudiante de Ingeniería Informática.

GitHub: https://github.com/ornellapetrelli
