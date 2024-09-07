export default function ProductDetail() {
  return (
    <>
        <div className="grid grid-cols-3 gap-6 px-10 py-8">
            <div className="bg-zinc-100 text-white p-4 text-center shadow-lg rounded-lg">
                <div className="flex ">
                    <div>
                        <img
                            src="https://http2.mlstatic.com/D_NQ_NP_804148-MLM42305590814_062020-O.jpg"
                            alt="Imagen de ejemplo"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div>
                        <h3 className="font-bold text-center text-3xl text-zinc-800">
                            Assassin's Creed
                        </h3>
                        <p className="text-left px-6 pt-3 text-zinc-600">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
                            lacinia odio vitae vestibulum vestibulum. Cras vehicula erat.
                        </p>
                        <h4 className="text-left font-bold text-2xl px-6 pt-3 text-yellow-500">
                            $700
                        </h4>
                    </div>
                </div>

          <div className="py-4 w-full flex justify-center">
            <button className="text-white rounded-md bg-violet-600 w-44 h-8 hover:bg-violet-900">
              Agregar al carrito
            </button>
          </div>
        </div>

        <div className="bg-green-500 text-white p-4 text-center">
          Columna 2, Fila 1
        </div>
        <div className="bg-red-500 text-white p-4 text-center">
          Columna 3, Fila 1
        </div>
        <div className="bg-yellow-500 text-white p-4 text-center">
          Columna 4, Fila 1
        </div>
        <div className="bg-purple-500 text-white p-4 text-center">
          Columna 1, Fila 2
        </div>
        <div className="bg-indigo-500 text-white p-4 text-center">
          Columna 2, Fila 2
        </div>
        <div className="bg-pink-500 text-white p-4 text-center">
          Columna 3, Fila 2
        </div>
        <div className="bg-teal-500 text-white p-4 text-center">
          Columna 4, Fila 2
        </div>
      </div>
    </>
  );
}
