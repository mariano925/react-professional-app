# React Profesional App

Aplicación desarrollada con React y Vite. La pantalla principal incluye un buscador de personajes de Rick and Morty implementado con Fetch API y hooks personalizados.

## Tecnologías

- React 19
- Vite 8
- JavaScript
- Fetch API nativa
- Context API
- ESLint
- [The Rick and Morty API](https://rickandmortyapi.com/)

## Funcionalidades

### Búsqueda de personajes

El componente `SearchBoard` consulta personajes por nombre y muestra nombre, imagen, especie y estado. El término se codifica para formar la URL de la API.

### Hooks personalizados

- `useDebounce` espera 500 ms después de la última modificación del término y limpia el temporizador anterior.
- `useFetch` realiza la petición y expone los estados `idle`, `loading`, `success` y `error`.

### Caché y cancelación de peticiones

`useFetch` mantiene una caché en memoria con un `Map`, usando la URL como clave y almacenando solo respuestas exitosas. Utiliza `AbortController` y la limpieza del efecto para cancelar peticiones anteriores; ignora los errores de cancelación.

### Contexto de libros

El proyecto conserva `BookContext`, `BookProvider`, `useBooks` y el servicio de búsqueda de libros. El contexto envuelve la aplicación; la búsqueda visible en la pantalla principal corresponde a Rick and Morty.

## Estructura del proyecto

```text
src/
├── assets/
│   └── .gitkeep
├── components/
│   ├── BookCard.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── MainContent.jsx
│   ├── SearchBar.jsx
│   ├── SearchBoard.jsx
│   └── UserList.jsx
├── context/
│   ├── BookContext.jsx
│   └── bookContextValue.js
├── hooks/
│   ├── useBooks.jsx
│   ├── useDebounce.jsx
│   └── useFetch.jsx
├── services/
│   ├── api.js
│   └── bookService.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Instalación y ejecución local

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

## Verificaciones

```bash
npm run lint
npm run build
```

- `lint` ejecuta ESLint.
- `build` genera la versión optimizada para producción.

## API utilizada

[The Rick and Morty API](https://rickandmortyapi.com/) proporciona los datos de personajes utilizados por el buscador.

## Repositorio

https://github.com/mariano925/react-professional-app
