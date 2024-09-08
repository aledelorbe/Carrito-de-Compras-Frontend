import { ShoppingCartIcon, XCircleIcon } from '@heroicons/react/24/solid'
import type { CarritoType } from '../Types'
import { useMemo } from 'react';

type HeaderProps = {
    carrito: CarritoType[];
}

export default function Header({carrito}: HeaderProps) {

    /*
    const nombreVariable = productos.reduce( (variableAcumulado, nombreElemento) => {
        //Contenido del reduce
        return nombreVariableAcumulada + operacionX
    }, 0)
    
    */

    const hasCarrito = useMemo(() => carrito.length, [carrito])

    // todo: agregar el tel y direccion

    return (
        <>
            <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
                <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>
                <ShoppingCartIcon className="size-14 text-yellow-500 " />

                <div id="carrito" className="bg-white p-3 rounded-sm">

                {!hasCarrito ? ( <p className="text-center">El carrito esta vacio </p> 
                    ) : 
                    ( 
                        <>
                            <table className="w-96 table ">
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
                                        <tr>
                                            <td>
                                                <img 
                                                    className="w-16"
                                                    alt={car.producto.nombre} 
                                                    src={car.producto.imagen} 
                                                />
                                            </td>
                                            <td>
                                                {car.producto.nombre} 
                                            </td>
                                            <td className="fw-bold text-center">
                                                ${car.producto.precio} 
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    type="button"
                                                    className="table-cell align-middle text-center bg-violet-900 text-white rounded-md px-1 font-bold"
                                                >
                                                    -
                                                </button>
                                                <span className='px-2'>
                                                    {car.cantidad} 
                                                </span>
                                                <button
                                                    type="button"
                                                    className="table-cell align-middle text-center bg-violet-900 text-white rounded-md px-1 font-bold"
                                                >
                                                    +
                                                </button>
                                            </td>
                                            <td className='text-center'>
                                                <button
                                                    className="btn btn-danger"
                                                    type="button"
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
                                Total pagar: {' '} <span className="fw-bold">$899</span>
                            </p>
                            <div className='flex justify-center'>
                                <button 
                                    className="btn bg-violet-900 text-white rounded-md w-40 mt-3 p-2">
                                        Vaciar Carrito
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </header>
        </>
    )
}
