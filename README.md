# Carrito de Compras

Este es un proyecto de carrito de compras desarrollado con **React**, **TypeScript** y **Tailwind CSS**. Toda la lógica del carrito de compras está contenida en un archivo que utiliza el hook llamado `useReducer` el cual trabaja en conjunto del hook `useContext` para tener un estado global en toda la aplicación. El `useReducer` gestiona las acciones principales del carrito como agregar, eliminar y modificar productos, además de calcular el total de la compra y gestionar el almacenamiento local.

## Tecnologías utilizadas

- **React**: Para la creación de componentes interactivos.
  - Hooks utilizados: `useReducer`, `useContext`, `useEffect` y `useMemo`.
- **Tailwind CSS**: Para el estilizado de la interfaz.
- **TypeScript**: Para agregar tipado estático al proyecto.
- **Heroicons**: Íconos vectoriales de uso libre.
- **Headless UI**: Para manejar elementos de interfaz como el menú desplegable.
- **Tippy.js**: Para mostrar tooltips con información adicional.

## Funcionalidades

El proyecto cuenta con las siguientes funcionalidades:

- Agregar productos al carrito.
- Modificar la cantidad de productos en el carrito.
- Eliminar productos individualmente del carrito.
- Vaciar el carrito completamente.
- Persistencia en `localStorage` para mantener el estado del carrito entre sesiones.
- Cálculo automático del total de la compra.

## Estructura del proyecto

- `/db/data.ts`: Contiene la lista de productos.
- `/types`: Define los tipos para productos y carrito.
- `/context`: Define el contexto global de la aplicación para compartir estado entre componentes.
- `/reducers`: Carpeta donde se alojan los reducers. Estos se encargan de manejar la lógica de la aplicación a través de funciones que procesan diferentes acciones.
- `/components`: Contiene todos los componentes de la aplicación web.

## Demo

Puedes ver una demo del proyecto en el siguiente enlace: [Demo del Carrito de Compras](url).

---

# Shopping Cart

This is a shopping cart project developed with **React**, **TypeScript**, and **Tailwind CSS**. All the shopping cart logic is contained in a file that uses the `useReducer` hook, which works together with the `useContext` hook to provide global state throughout the application. The `useReducer` manages the main actions of the cart, such as adding, removing, and modifying products, as well as calculating the total purchase and handling local storage.

## Technologies used

- **React**: For creating interactive components.
  - Hooks used: `useReducer`, `useContext`, `useEffect`, and `useMemo`.
- **Tailwind CSS**: For styling the user interface.
- **TypeScript**: To add static typing to the project.
- **Heroicons**: Free-to-use vector icons.
- **Headless UI**: For handling interface elements such as dropdown menus.
- **Tippy.js**: To display tooltips with additional information.

## Features

The project includes the following features:

- Add products to the cart.
- Modify the quantity of products in the cart.
- Remove individual products from the cart.
- Empty the cart completely.
- Persistence in `localStorage` to maintain the cart state between sessions.
- Automatic calculation of the total purchase.

## Project structure

- `/db/data.ts`: Contains the product list.
- `/types`: Defines types for products and the cart.
- `/context`: Defines the global application context to share state between components.
- `/reducers`: Folder that houses the reducers. These handle the application logic through functions that process different actions.
- `/components`: Contains all the web application components.

## Demo

You can view a demo of the project at the following link: [Shopping Cart Demo](url).

