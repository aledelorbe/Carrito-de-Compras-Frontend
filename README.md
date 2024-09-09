# Carrito de Compras

Este es un proyecto de carrito de compras desarrollado con React, TypeScript y Tailwind CSS. Toda la lógica del carrito de compras está contenida en un hook personalizado llamado useCarrito. Este hook gestiona las acciones principales del carrito como agregar, eliminar y modificar productos, además de calcular el total de la compra y gestionar el almacenamiento local.

### Tecnologías utilizadas

- React: Para la creación de componentes interactivos.
  - Hooks utilizados: `useState`, `useEffect` y `useMemo`.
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
- `src/hooks/useCarrito.ts`: Hook personalizado que gestiona la lógica del carrito.
- `Componentes`: Los componentes principales están en la carpeta `src/components`.

### Uso

- El proyecto carga una lista de productos disponibles.
- El usuario puede agregar productos al carrito, aumentar o disminuir la cantidad y eliminarlos.
- El estado del carrito se guarda en `localStorage`, por lo que si el usuario recarga la página, el carrito mantiene su estado.
- El total de la compra se actualiza dinámicamente a medida que el usuario modifica el carrito.

### Demo

Puedes ver una demo del proyecto en el siguiente enlace: [Demo del Carrito de Compras](url).

---

# Shopping Cart

This is a shopping cart project developed with React, TypeScript, and Tailwind CSS. All the shopping cart logic is contained in a custom hook called `useCarrito`. This hook manages the main cart actions such as adding, removing, and modifying products, as well as calculating the total amount and handling local storage.

### Technologies Used

- React: For creating interactive components.
  - Hooks used: `useState`, `useEffect`, and `useMemo`.
- Tailwind CSS: For styling the interface.
- TypeScript: To add static typing to the project.
- Heroicons: Free vector icons.
- Headless UI: To manage interface elements like the dropdown menu.
- Tippy.js: To display tooltips with additional information.

### Features

The project includes the following features:

- Add products to the cart.
- Modify the quantity of products in the cart.
- Remove individual products.
- Completely empty the cart.
- Persistence in `localStorage` to maintain the cart state between sessions.
- Automatic calculation of the total amount.

### Project Structure

- `src/Db/data.ts`: Contains the product list.
- `src/Types`: Defines the types for products and the cart.
- `src/hooks/useCarrito.ts`: Custom hook that handles the cart logic.
- `Components`: The main components are in the `src/components` folder.

### Usage

- The project loads a list of available products.
- The user can add products to the cart, increase or decrease the quantity, and remove them.
- The cart state is saved in `localStorage`, so if the user refreshes the page, the cart retains its state.
- The total amount is dynamically updated as the user modifies the cart.

### Demo

You can see a demo of the project at the following link: [Shopping Cart Demo](url).

