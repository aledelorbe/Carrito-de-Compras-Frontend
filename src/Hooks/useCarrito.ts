import { useContext } from 'react'
import { CarritoContext } from '../Context/carritoContext'

export const useCarrito = () => {
   const context = useContext(CarritoContext)
   return context
}