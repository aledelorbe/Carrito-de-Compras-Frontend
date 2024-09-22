import { useContext } from 'react'
import { CarritoContext } from '../Context/carritoContext'

export const useNombreVariableReducer = () => {
   const context = useContext(CarritoContext)
   return context
}