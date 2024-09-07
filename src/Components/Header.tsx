import { ShoppingCartIcon } from '@heroicons/react/24/solid'


export default function Header() {

    /*
    const nombreVariable = productos.reduce( (variableAcumulado, nombreElemento) => {
        //Contenido del reduce
        return nombreVariableAcumulada + operacionX
    }, 0)
    
    */

    return (
        <>
            <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
                <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>
                <ShoppingCartIcon className="size-14 text-yellow-500 " />
            </header>
        </>
  )
}
