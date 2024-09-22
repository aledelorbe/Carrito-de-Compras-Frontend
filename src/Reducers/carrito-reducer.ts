import { CarritoType, ProductoType } from "../Types";
import { data } from '../Db/data';

export type CarritoActions = 
    { type: 'addProduct', payload: { product: ProductoType } } |
    { type: 'increseQuantity', payload: { id: ProductoType['id'] } } |
    { type: 'decreaseQuantity', payload: { id: ProductoType['id'] } } |
    { type: 'deleteProduct', payload: { id: ProductoType['id'] } } |
    { type: 'vaciarCarrito' } 

export type CarritoState = {
    carrito: CarritoType[],
    products: ProductoType[]
}

// Para recuperar datos del local storage si es que hay
const isLocalStorageEmpty = (): CarritoType[] => {
    const carritoStorage = localStorage.getItem('carrito')
    return carritoStorage ? JSON.parse(carritoStorage) : []
}

export const initialState: CarritoState = {
    carrito: isLocalStorageEmpty(),
    products: data
}

export const carritoReducer = (
    state: CarritoState = initialState,
    action: CarritoActions
    ) => {
    
    if (action.type === 'addProduct') {
        const existsProduct = state.carrito.some(car => car.producto.id === action.payload.product.id);

        let carritoAux: CarritoType[] = [];
    
        // Si el producto no está en el carrito, lo agregamos
        if (!existsProduct) {
            carritoAux = [...state.carrito, { producto: action.payload.product, cantidad: 1 }];
        } else {
            // Si el producto ya está en el carrito, aumentamos su cantidad en 1
            carritoAux = state.carrito.map(car => {
                if (car.producto.id === action.payload.product.id) {
                    return { ...car, cantidad: car.cantidad + 1 }
                }
                return car
            })
        }

        return {
            ...state,
            carrito: carritoAux,
        }
    }
    
    if(action.type === 'increseQuantity'){
        // Busca al producto en el carrito de compras que se desea aumentar su cantidad
        const carritoCopia = state.carrito.map(car => {
            if (car.producto.id === action.payload.id) {
                return { ...car, cantidad: car.cantidad + 1 }
            }
            return car
        })

        return {
            ...state, 
            carrito: carritoCopia
        }
    }

    if(action.type === 'decreaseQuantity') {
        // Usamos filter para obtener el objeto que se solicito decrementar su cantidad
        const selectProduct = state.carrito.filter(car => car.producto.id === action.payload.id)[0]
        const cantidadActual = selectProduct.cantidad

        // Si la cantidad actual al restarle 1 queda en cero significa que se debe 
        // sacar el producto del carrito
        let carritoAux: CarritoType[] = []
        if(cantidadActual - 1 === 0){
            const carritoCopia = [...state.carrito]
            carritoAux = carritoCopia.filter(car => car.producto.id != action.payload.id)
        }
        // En caso contrario solo se disminuira la cantidad
        else{
            carritoAux = state.carrito.map(car => {
                if (car.producto.id === action.payload.id) {
                    return { ...car, cantidad: car.cantidad - 1 }
                }
                return car
            })
        }

        return {
            ...state, 
            carrito: carritoAux
        }
    }

    // Para sacar un producto del carrito
    if(action.type === 'deleteProduct'){
        return {
            ...state, 
            carrito: state.carrito.filter(car => car.producto.id != action.payload.id)
        }
    }

    // Para vaciar el carrito
    if(action.type === 'vaciarCarrito'){
        return {
            ...state,
            carrito: []
        }
    }

    return state
} 