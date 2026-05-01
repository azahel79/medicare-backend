# Medicare Backend - API de Gestión Clínica

Este proyecto es una API REST profesional desarrollada con **NestJS**, **TypeORM** y **MySQL**. Está diseñada para gestionar la operativa de una clínica (Pacientes, Médicos, Citas y Recetas) utilizando **Docker** para garantizar un despliegue rápido, consistente y sin errores de configuración local.

---

##  Requisitos Previos

Antes de comenzar, asegúrate de tener instalados los siguientes programas:
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Debe estar abierto antes de ejecutar los comandos).
* Un cliente para base de datos (Ej: **HeidiSQL**, **DBeaver** o **MySQL Workbench**).
* [Postman](https://www.postman.com/) para probar los endpoints.

---

## ⚙️ Instalación y Despliegue

Sigue estos pasos para levantar el entorno completo:

1.  **Clonar el repositorio:**
    ```bash
    git clone <tu-url-del-repositorio>
    cd medicare-backend
    ```

2.  **Configurar Variables de Env (Archivo .env):**
    Crea un archivo `.env` en la raíz (si no existe) con estos valores:
    ```env
    PORT=3000
    DB_PASSWORD=root
    DB_NAME=ClinicaMediCare
    DB_PORT=3307
    DB_USERNAME=root
    DB_HOST=localhost
    ```

3.  **Desplegar con Docker (Comando único):**
    ```bash
    docker-compose up --build
    ```
    *Este comando descargará las imágenes, configurará MySQL con la base de datos `ClinicaMediCare` y encenderá la API de NestJS.*

---

## 🚀 Diccionario de Endpoints (API Reference)

### 👥 Gestión de Pacientes (`/patients`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/patients` | Obtener lista de todos los pacientes registrados. |
| **GET** | `/patients/:id` | Obtener detalles de un paciente específico. |
| **POST** | `/patients` | Registrar un nuevo paciente (Usa DTO de validación). |
| **PATCH** | `/patients/:id` | Actualizar información de un paciente. |
| **DELETE** | `/patients/:id` | Eliminar permanentemente a un paciente. |

### 👨‍⚕️ Gestión de Médicos y Especialidades (`/doctors`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/doctors` | Lista de todos los médicos con su especialidad. |
| **POST** | `/doctors` | Registrar un nuevo médico (Vinculado a un SpecialtyID). |
| **GET** | `/doctors/specialty/:id` | Filtrar todos los médicos de una especialidad específica. |

### 📅 Gestión de Citas Médicas (`/appointments`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/appointments` | Listado global de citas con datos de paciente y médico. |
| **POST** | `/appointments` | Crear una nueva cita programada. |
| **PATCH** | `/appointments/:id` | Actualizar estado (Programada, Completada, Cancelada). |
| **DELETE** | `/appointments/:id` | Cancelar y eliminar una cita. |

### 📄 Gestión de Recetas (`/prescriptions`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/prescriptions` | Ver historial de todas las recetas emitidas. |
| **POST** | `/prescriptions` | Generar receta (Vinculada 1:1 a una Cita ID). |
| **GET** | `/prescriptions/:id` | Ver detalle de una receta y sus instrucciones de dosis. |

### 📊 Reportes Especializados e Interactivos (`/reports`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/reports/integral` | **Reporte Maestro**: Cruce de Paciente, Médico y Especialidad. |
| **GET** | `/reports/medicos/:id` | **Interactivo**: Filtra doctores por especialidad vía URL. |
| **GET** | `/reports/citas?estado=X` | **Query**: Filtra por estado (ej. `?estado=Completada`). |
| **GET** | `/reports/pacientes/conteo?genero=X` | **Query**: Conteo dinámico por género (ej. `?genero=M`). |
| **GET** | `/reports/buscar-receta?nombre=X` | **Búsqueda**: Encuentra recetas por nombre de fármaco. |

---

## 🗄️ Acceso Directo a la Base de Datos

Si necesitas realizar auditoría manual de las tablas en MySQL, usa estos datos en tu gestor SQL:
* **Host:** `127.0.0.1`
* **Puerto:** `3307`
* **Usuario:** `root`
* **Contraseña:** `root`
* **Base de Datos:** `ClinicaMediCare`

---

## 🐳 Comandos de Mantenimiento

* **Detener el sistema:** `Ctrl + C` en la terminal.
* **Apagar contenedores:** `docker-compose down`.
* **Reset Total (Limpiar DB y reiniciar):** `docker-compose down -v`.
* **Reconstruir tras cambios de código:** `docker-compose up --build`.

---
**Desarrollado para el proyecto de Gestión de Base de Datos - 2026.**