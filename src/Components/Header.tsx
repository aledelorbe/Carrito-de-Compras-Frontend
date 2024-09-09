import { ShoppingCartIcon, XCircleIcon } from '@heroicons/react/24/solid'
import type { CarritoType, ProductoType } from '../Types'
import { useMemo } from 'react';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

type HeaderProps = {
    carrito: CarritoType[];
    aumentarCantidadProducto: (id: ProductoType['id']) => void;
    disminuirCantidadProducto: (id: ProductoType['id']) => void;
    eliminarProducto: (id: ProductoType['id']) => void;
    vaciarCarrito: () => void;
}

export default function Header({
    carrito, 
    aumentarCantidadProducto, 
    disminuirCantidadProducto, 
    eliminarProducto,
    vaciarCarrito
}: HeaderProps) {

    
    const total = carrito.reduce( (sumaTotal, car) => {
        return sumaTotal + car.cantidad * car.producto.precio
    }, 0)
    

    const hasCarrito = useMemo(() => carrito.length, [carrito])

    // todo: agregar la cantidad total de productos del carrito encima del carrito

    return (
        <>
            <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
                <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>
                    <div className="relative group inline-block">

                        <ShoppingCartIcon className="size-14 text-yellow-500 " />

                        <div className='absolute right-0 top-full mt-2 p-4 bg-white border border-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                            {!hasCarrito ? ( <p className="text-center font-semibold w-44 ">El carrito esta vacio </p> 
                                ) : 
                                ( 
                                    <>
                                        <table className="w-96 table bg-zinc-100 shadow-lg rounded-lg">
                                            <thead>
                                                <tr>
                                                    <th></th>
                                                    <th>Nombre</th>
                                                    <th>Precio</th>
                                                    <th>Cantidad</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>

                                                {carrito.map(car => (
                                                    <tr key={car.producto.id}>
                                                        <td>
                                                            <img 
                                                                className="w-16"
                                                                alt={car.producto.nombre} 
                                                                src={car.producto.imagen} 
                                                            />
                                                        </td>
                                                        <td>
                                                            <Tippy content={car.producto.nombre}>
                                                                <span>
                                                                    {car.producto.nombre.length > 16 
                                                                        ? `${car.producto.nombre.slice(0, 16)}...` 
                                                                        : car.producto.nombre
                                                                    }
                                                                </span>
                                                            </Tippy>
                                                        </td>
                                                        <td className="fw-bold text-center">
                                                            ${car.producto.precio} 
                                                        </td>
                                                        <td className="text-center">
                                                            <button
                                                                type="button"
                                                                className="table-cell align-middle text-center bg-violet-900 text-white rounded-md px-1 font-bold"
                                                                onClick={() => disminuirCantidadProducto(car.producto.id)}
                                                            >
                                                                -
                                                            </button>
                                                            <span className='px-2'>
                                                                {car.cantidad} 
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="table-cell align-middle text-center bg-violet-900 text-white rounded-md px-1 font-bold"
                                                                onClick={() => aumentarCantidadProducto(car.producto.id)}
                                                            >
                                                                +
                                                            </button>
                                                        </td>
                                                        <td className='text-center'>
                                                            <button
                                                                className="btn btn-danger"
                                                                type="button"
                                                                onClick={() => eliminarProducto(car.producto.id)}
                                                            >
                                                                <XCircleIcon className="size-10 text-red-500 ">

                                                                </XCircleIcon>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>

                                        <p 
                                            className="text-end font-bold mt-3"
                                        >
                                            Total pagar: {' '} <span className="fw-bold">${total}</span>
                                        </p>
                                        <div className='flex justify-center'>
                                            <button 
                                                className="btn bg-violet-900 text-white rounded-md w-40 mt-3 p-2"
                                                onClick={() => vaciarCarrito()}    
                                            >
                                                    Vaciar Carrito
                                            </button>
                                        </div>
                                    </>
                                )}
                        </div>
                    </div>
            </header>
        </>
    )
}
