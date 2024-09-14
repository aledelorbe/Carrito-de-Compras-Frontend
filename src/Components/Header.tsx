import { ShoppingCartIcon, XCircleIcon } from '@heroicons/react/24/solid'
import type { CarritoType } from '../Types'
import { Menu, MenuButton, MenuItems } from '@headlessui/react'
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { Dispatch, useMemo } from 'react';
import { CarritoActions } from '../Reducers/carrito-reducer';

type HeaderProps = {
    carrito: CarritoType[],
    dispatch: Dispatch<CarritoActions>
}

export default function Header({
    carrito,
    dispatch
}: HeaderProps) {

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

    return (
        <>
            <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
                <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>

                {/* Se quito el demoMode para que por default el dropdwon este cerrado */}
                <Menu>
                    <MenuButton
                        className="inline-flex items-center gap-2 rounded-md  py-1.5 px-3 text-sm/6 font-semibold text-white focus:outline-none data-[focus]:outline-1 relative"
                    >

                        <ShoppingCartIcon className="size-14 text-yellow-500 " />

                        <div className={`absolute top-1/2 left-1/2 text-white p-2 rounded-full transform -translate-x-1/2 -translate-y-[60%] font-bold z-10 ${hasCarrito ? 'opacity-100' : 'opacity-0'}`} >
                            {quantityProducts}
                        </div>
                    </MenuButton>

                    {/* Contenido que se desplegara del dropdwon */}
                    <MenuItems
                        transition
                        anchor="bottom end"
                        className="border border-slate-400 origin-top-right rounded-xl  bg-white/5 text-sm/6 transition duration-100 ease-out [--anchor-gap:var(--spacing-1)] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
                    >
                        {!hasCarrito ? (<p className="text-center font-semibold w-48 bg-zinc-100 rounded-md py-2">El carrito esta vacio </p>
                        ) :
                            (
                                <>
                                    <div className='bg-zinc-100 p-2 w-auto'>
                                        <table className="w-96 table  shadow-lg rounded-lg">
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
                                                                onClick={() => dispatch({type: 'decreaseQuantity', payload: {id: car.producto.id}})}
                                                            >
                                                                -
                                                            </button>
                                                            <span className='px-2'>
                                                                {car.cantidad}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="table-cell align-middle text-center bg-violet-900 text-white rounded-md px-1 font-bold"
                                                                onClick={() => dispatch({type: 'increseQuantity', payload: {id: car.producto.id}})}
                                                            >
                                                                +
                                                            </button>
                                                        </td>
                                                        <td className='text-center'>
                                                            <button
                                                                className="btn btn-danger"
                                                                type="button"
                                                                onClick={() => dispatch({type: 'deleteProduct', payload: {id: car.producto.id}})}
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
                                            className="text-end font-bold mt-3 bg-white"
                                        >
                                            Total pagar: {' '} <span className="fw-bold">${total}</span>
                                        </p>
                                        <div className='flex justify-center'>
                                            <button
                                                className="btn bg-violet-900 text-white rounded-md w-40 mt-3 p-2"
                                                onClick={() => dispatch({type: 'vaciarCarrito'})}
                                            >
                                                Vaciar Carrito
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                    </MenuItems>
                </Menu>
            </header>
        </>
    )
}
