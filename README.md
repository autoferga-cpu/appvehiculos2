# Tienda de Vehículos Usados

Aplicación web para la gestión de vehículos usados en una tienda. Permite registrar, buscar, editar y eliminar vehículos usando la matrícula como identificador único.

## Características

- **Búsqueda por matrícula**: Localiza vehículos rápidamente usando su matrícula
- **Gestión completa**: Crear, leer, actualizar y eliminar vehículos
- **Campos incluidos**:
  - Matrícula (identificador único)
  - Marca
  - Modelo
  - Kilómetros
  - Precio de compra
  - Gastos
  - Precio de venta
  - Financiación

## Requisitos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

## Uso

1. Iniciar el servidor:
```bash
npm start
```

2. Abrir el navegador en: `http://localhost:3000`

## Funcionalidades

### Buscar Vehículo
- Ingrese la matrícula en el campo de búsqueda
- Haga clic en "Buscar" para localizar el vehículo
- El vehículo encontrado se cargará automáticamente en el formulario para edición

### Agregar Vehículo
1. Complete el formulario con los datos del vehículo
2. Haga clic en "Guardar"
3. El vehículo se agregará al inventario

### Editar Vehículo
1. Busque el vehículo por matrícula o haga clic en una tarjeta de la lista
2. Modifique los campos necesarios
3. Haga clic en "Actualizar"

### Eliminar Vehículo
1. Cargue el vehículo en el formulario (búsqueda o clic en tarjeta)
2. Haga clic en "Eliminar"
3. Confirme la eliminación

## Base de Datos

La aplicación utiliza SQLite para almacenar los datos. El archivo `vehiculos.db` se crea automáticamente al iniciar el servidor por primera vez.

## Estructura del Proyecto

```
tienda-vehiculos-usados/
├── server.js          # Servidor Express y API
├── package.json       # Dependencias del proyecto
├── vehiculos.db      # Base de datos SQLite (se crea automáticamente)
├── public/
│   ├── index.html    # Interfaz de usuario
│   ├── styles.css    # Estilos
│   └── app.js        # Lógica del frontend
└── README.md         # Este archivo
```

## API Endpoints

- `GET /api/vehiculos` - Obtener todos los vehículos
- `GET /api/vehiculos/:matricula` - Obtener vehículo por matrícula
- `POST /api/vehiculos` - Crear nuevo vehículo
- `PUT /api/vehiculos/:matricula` - Actualizar vehículo
- `DELETE /api/vehiculos/:matricula` - Eliminar vehículo

