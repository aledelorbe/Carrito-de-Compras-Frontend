import { useReducer, createContext, Dispatch, ReactNode } from 'react'
import { carritoReducer, CarritoActions, CarritoState, initialState } from '../Reducers/carrito-reducer'

type carritoContextProps = {
    state: CarritoState // Si se llama asi
    dispatch: Dispatch<CarritoActions>
}

type carritoProviderProps = {
    children: ReactNode
}

export const CarritoContext = createContext<carritoContextProps>(null!)

export const CarritoProvider = ({ children }: carritoProviderProps) => {
    const [state, dispatch] = useReducer(carritoReducer, initialState)

    // Variables extra calculadas

    return (
        <CarritoContext.Provider
            value={{
                state,
                dispatch
            }}
        >
            {children}
        </CarritoContext.Provider>
    )
}