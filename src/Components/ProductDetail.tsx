import type { ProductoType } from "../Types";
import Tippy from '@tippyjs/react';
import { Dispatch } from "react";
import 'tippy.js/dist/tippy.css';
import { CarritoActions } from "../Reducers/carrito-reducer";

type ProductDetailProps = {
    product: ProductoType;
    dispatch: Dispatch<CarritoActions>
};


export default function ProductDetail({product, dispatch}: ProductDetailProps) {
    return (
        <>
            <div className="bg-white border border-gray-200 text-white p-4 text-center shadow-lg rounded-lg">
                <div className="flex ">
                    <div>
                        <img 
                            src={product.imagen} 
                            alt={product.nombre} 
                            className="w-80 h-auto object-cover transition-transform duration-255 ease-in-out transform hover:scale-110 hover:rotate-6"
                        />
                    </div>

                    <div>
                        <Tippy content={product.nombre}>
                            <h3 className="font-bold text-center text-2xl sm:text-3xl text-zinc-800 truncate">
                                {product.nombre.length > 15 
                                    ? `${product.nombre.slice(0, 15)}...` 
                                    : product.nombre
                                }
                            </h3>
                        </Tippy>
                        <p className="text-left px-6 pt-3 text-zinc-600">
                            {product.descripcion}
                        </p>
                        <h4 className="text-left font-bold text-2xl px-6 pt-3 text-yellow-500">
                            ${product.precio}
                        </h4>
                    </div>
                </div>

                <div className="py-4 w-full flex justify-center">
                    <button
                        className="text-white rounded-md w-44 h-8 bg-blue-900 hover:bg-blue-950"
                        onClick={() => dispatch({type: 'addProduct', payload: {product}})}
                    >
                        Agregar al carrito
                    </button>
                </div>
            </div>
        </>
    );
}

