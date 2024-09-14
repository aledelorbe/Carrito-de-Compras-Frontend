import { useEffect, useMemo, useState } from 'react'
import { data } from '../Db/data'
import { CarritoType, ProductoType } from '../Types'

export const useCarrito = () => {

    // Para recuperar datos del local storage
    const isLocalStorageEmpty = (): CarritoType[] => {
        const carritoStorage = localStorage.getItem('carrito')
        return carritoStorage ? JSON.parse(carritoStorage) : []
    }
    
    const currentYear = new Date().getFullYear(); // Para imprimir el anio en el footer
    const [productos] = useState<ProductoType[]>(data); // Carga los datos de los productos
    const [carrito, setCarrito] = useState<CarritoType[]>(isLocalStorageEmpty); // Para manejar la info del carrito de compras
    
    // Para setear datos en el local storage cada que hay un cambio en el
    // arregloState
    useEffect( () => localStorage.setItem("carrito", JSON.stringify(carrito)), [carrito])
    
    // Para agregar productos en el carrito de compras
    // Esta funcion se pasa al componente productDetail porque ahi esta el boton/evento que
    // lanza esta accion.
    const agregarProducto = (producto: ProductoType) => {
        const posicion = carrito.findIndex(car => car.producto.id === producto.id);
        
        if(posicion === -1){
            setCarrito(prevCart => [...prevCart, {producto, cantidad: 1}])
        }
        else{
            const carritoCopia = [...carrito]
            carritoCopia[posicion].cantidad += 1 
            setCarrito(carritoCopia)
        }
    }
    
    // Para aumentar la cantidad de un producto en el carrito de compras
    const aumentarCantidadProducto = (id: ProductoType['id']) => {
        setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))
    
        const posicion = carrito.findIndex(car => car.producto.id === id);
        const carritoCopia = [...carrito]
        carritoCopia[posicion].cantidad++
        setCarrito(carritoCopia)
    }
    
    // Para disminuir la cantidad de un producto en el carrito de compras
    const disminuirCantidadProducto = (id: ProductoType['id']) => {
        const posicion = carrito.findIndex(car => car.producto.id === id);
        const carritoCopia = [...carrito]
        const cantidadActual = carritoCopia[posicion].cantidad
    
        if(cantidadActual - 1 === 0){
            setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))
        }
        else{
            carritoCopia[posicion].cantidad--
            setCarrito(carritoCopia)
        }
    }
    
    // Para eliminar un producto en el carrito de compras
    const eliminarProducto = (id: ProductoType['id']) => {
        setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))
    }
    
    // Para quitar todos los productos en el carrito de compras
    const vaciarCarrito = () => {
        setCarrito([])
    }

    // Para calcular la cantidad total de dinero que hay en el carrito de compras
    const total = useMemo( () => carrito.reduce( (sumaTotal, car) => {
        return sumaTotal + car.cantidad * car.producto.precio
    }, 0), [carrito])

    // Para saber si el carrito de compras esta vacio o no
    const hasCarrito = useMemo(() => carrito.length, [carrito])

    // Para saber la cantiad total de productos en el carrito
    const quantityProducts = useMemo(() => carrito.reduce( (sumaTotal, car) => {
        return sumaTotal + car.cantidad
    }, 0), [carrito])

    return {
        currentYear,
        productos,
        carrito,
        agregarProducto,
        aumentarCantidadProducto,
        disminuirCantidadProducto,
        eliminarProducto,
        vaciarCarrito,
        total, 
        hasCarrito,
        quantityProducts
    }
} 