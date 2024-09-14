import { CarritoType } from '../Types'

export const useCarrito = () => {

    // Para recuperar datos del local storage
    const isLocalStorageEmpty = (): CarritoType[] => {
        const carritoStorage = localStorage.getItem('carrito')
        return carritoStorage ? JSON.parse(carritoStorage) : []
    }
    

    return {
        isLocalStorageEmpty
    }
} 