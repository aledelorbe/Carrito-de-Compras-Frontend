# Carrito de Compras

Este es un proyecto de carrito de compras desarrollado con React, TypeScript y Tailwind CSS. Toda la lógica del carrito de compras está contenida en un archivo que utiliza el hook llamado `useReducer` el cual trabajo en conjunto del hook `useContext` para tener un estado global en toda la aplicación. El `useReducer` gestiona las acciones principales del carrito como agregar, eliminar y modificar productos, además de calcular el total de la compra y gestionar el almacenamiento local.

### Tecnologías utilizadas

- React: Para la creación de componentes interactivos.
  - Hooks utilizados: `useReducer`, `useContext`, `useEffect` y `useMemo`.
- Tailwind CSS: Para el estilizado de la interfaz.
- TypeScript: Para agregar tipado estático al proyecto.
- Heroicons: Íconos vectoriales de uso libre.
- Headless UI: Para manejar elementos de interfaz como el menú desplegable.
- Tippy.js: Para mostrar tooltips con información adicional.

### Funcionalidades

El proyecto cuenta con las siguientes funcionalidades:

- Agregar productos al carrito.
- Modificar la cantidad de productos en el carrito.
- Eliminar productos individuales.
- Vaciar el carrito completamente.
- Persistencia en `localStorage` para mantener el estado del carrito entre sesiones.
- Cálculo automático del total de la compra.

### Estructura del proyecto

- `src/Db/data.ts`: Contiene la lista de productos.
- `src/Types`: Define los tipos para productos y carrito.
- `src/Context`: Define el contexto global de la aplicación para compartir estado entre componentes.
- `src/Reducers`: Carpeta donde se alojan los reducers. Estos se encargan de manejar la lógica de la aplicación a través de funciones que procesan diferentes acciones.
- `src/Componentes`: Contiene todos los componentes de la aplicación web.

### Uso

- El proyecto carga una lista de productos disponibles.
- El usuario puede agregar productos al carrito, aumentar o disminuir la cantidad y eliminarlos.
- El estado del carrito se guarda en `localStorage`, por lo que si el usuario recarga la página, el carrito mantiene su estado.
- El total de la compra se actualiza dinámicamente a medida que el usuario modifica el carrito.

### Demo

Puedes ver una demo del proyecto en el siguiente enlace: [Demo del Carrito de Compras](url).

---

# Shopping Cart

This is a shopping cart project developed with React, TypeScript, and Tailwind CSS. All the shopping cart logic is contained in a file that uses the `useReducer` hook, which works together with the `useContext` hook to provide a global state across the application. The `useReducer` manages the main cart actions such as adding, removing, and modifying products, as well as calculating the total purchase and managing local storage.

### Technologies used

- React: For creating interactive components.
  - Hooks used: `useReducer`, `useContext`, `useEffect`, and `useMemo`.
- Tailwind CSS: For styling the interface.
- TypeScript: To add static typing to the project.
- Heroicons: Free-to-use vector icons.
- Headless UI: To handle UI elements like the dropdown menu.
- Tippy.js: To display tooltips with additional information.

### Features

The project includes the following features:

- Add products to the cart.
- Modify the quantity of products in the cart.
- Remove individual products.
- Completely empty the cart.
- Persistence in `localStorage` to maintain the cart state between sessions.
- Automatic calculation of the total purchase.

### Project structure

- `src/Db/data.ts`: Contains the product list.
- `src/Types`: Defines the types for products and the cart.
- `src/Context`: Defines the global application context for sharing state across components.
- `src/Reducers`: Folder where the reducers are located. These handle the application logic through functions that process different actions.
- `src/Components`: Contains all the components of the web application.

### Usage

- The project loads a list of available products.
- The user can add products to the cart, increase or decrease the quantity, and remove them.
- The cart state is saved in `localStorage`, so if the user reloads the page, the cart retains its state.
- The total purchase is dynamically updated as the user modifies the cart.

### Demo

You can view a demo of the project at the following link: [Shopping Cart Demo](url).
