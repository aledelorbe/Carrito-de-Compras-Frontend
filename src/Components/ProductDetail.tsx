import type { ProductoType } from "../Types";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

type ProductDetailProps = {
    producto: ProductoType;
    agregarProducto: (producto: ProductoType) => void;
};

// TODO: Estaria chido unas transiciones para agrandar la imagen un poco, pero...
export default function ProductDetail({producto, agregarProducto}: ProductDetailProps) {
    return (
        <>
            <div className="bg-zinc-100 text-white p-4 text-center shadow-lg rounded-lg">
                <div className="flex ">
                    <div>
                        <img 
                            src={producto.imagen} 
                            alt={producto.nombre} 
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    <div>
                        <Tippy content={producto.nombre}>
                            <h3 className="font-bold text-center text-3xl text-zinc-800 truncate">
                            {producto.nombre.length > 15 
                                ? `${producto.nombre.slice(0, 15)}...` 
                                : producto.nombre
                            }
                            </h3>
                        </Tippy>
                        <p className="text-left px-6 pt-3 text-zinc-600">
                            {producto.descripcion}
                        </p>
                        <h4 className="text-left font-bold text-2xl px-6 pt-3 text-yellow-500">
                            ${producto.precio}
                        </h4>
                    </div>
                </div>

                <div className="py-4 w-full flex justify-center">
                    <button
                        className="text-white rounded-md bg-violet-600 w-44 h-8 hover:bg-violet-900"
                        onClick={() => agregarProducto(producto)}
                    >
                        Agregar al carrito
                    </button>
                </div>
            </div>
        </>
    );
}

