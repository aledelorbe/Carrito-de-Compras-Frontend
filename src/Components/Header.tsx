import { ShoppingBagIcon } from '@heroicons/react/24/outline'

export default function Header() {
  return (
    <>
        <header className="bg-violet-900 p-4 flex justify-between items-center px-16 py-10">
            <h1 className="text-white text-4xl font-bold">Carrito de Compras</h1>
            <ShoppingBagIcon className="size-14 text-yellow-500" />
        </header>
    </>
  )
}
