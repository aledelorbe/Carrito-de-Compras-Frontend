import { ShoppingCartIcon } from '@heroicons/react/24/solid'
import { ProductoType } from '../Types'

type HeaderProps = {
  productos: ProductoType[]
}

export default function Header({productos}: HeaderProps) {
  return (
    <>
        <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
            <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>
            <ShoppingCartIcon className="size-14 text-yellow-500 " />
        </header>
    </>
  )
}
