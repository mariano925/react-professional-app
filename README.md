# React Profesional App

Aplicación desarrollada con **React y Vite** como parte del aprendizaje de desarrollo frontend. El proyecto incorpora organización por componentes, contextos, hooks y servicios para consumir una API REST mediante Fetch API.

## 🚀 Tecnologías utilizadas

- React
- Vite
- JavaScript
- Fetch API
- ESLint
- JSONPlaceholder (API REST de prueba)

## 📋 Funcionalidades

### Consumo de API con Fetch

El proyecto implementa dos operaciones HTTP:

- **GET:** obtiene el listado de usuarios desde JSONPlaceholder.
- **POST:** permite enviar datos de un usuario mediante una solicitud HTTP.

Las solicitudes están centralizadas en `src/services/api.js`, separando la lógica de comunicación con la API de los componentes visuales.

### Gestión de estados

El componente `UserList` utiliza los hooks de React:

- `useState` para administrar los datos, la carga y los errores.
- `useEffect` para ejecutar la solicitud al montar el componente.

La interfaz contempla estados de carga, errores y visualización de resultados.

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── BookCard.jsx
│   ├── SearchBar.jsx
│   └── UserList.jsx
├── context/
│   ├── BookContext.jsx
│   └── bookContextValue.js
├── hooks/
│   ├── useBooks.jsx
│   └── useFetch.jsx
├── services/
│   ├── api.js
│   └── bookService.js
├── App.jsx
└── main.jsx
```

## ⚙️ Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/mariano925/react-professional-app.git
```

### 2. Ingresar al proyecto

```bash
cd react-profesional-app
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para acceder a la aplicación.

## 🧪 Verificaciones

El proyecto incluye los siguientes comandos:

```bash
npm run lint
```

Ejecuta ESLint para verificar el código.

```bash
npm run build
```

Genera la versión optimizada para producción.

## 🌐 API utilizada

**JSONPlaceholder**

https://jsonplaceholder.typicode.com/

Se utiliza para practicar solicitudes HTTP sin necesidad de desarrollar un backend propio.

**Importante:** JSONPlaceholder simula las operaciones de escritura. Las solicitudes POST devuelven una respuesta de prueba, pero no guardan los datos de manera permanente.

## 🔐 Mantenimiento y seguridad

- Dependencias revisadas mediante `npm audit`.
- Sin vulnerabilidades conocidas en la última auditoría realizada.
- Rama principal `master` protegida mediante GitHub Rulesets contra eliminación y empujes forzados.

## 📦 Repositorio

https://github.com/mariano925/react-professional-app