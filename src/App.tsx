import { useEffect, useState } from "react";
import Header from "./Components/Header";
import ProductDetail from "./Components/ProductDetail";
import { ProductoType } from "./Types";
import { data } from "./Db/data";


function App() {

    const [productos, setProductos] = useState<ProductoType[]>([])

    useEffect( () => {
        setProductos(data)
        console.log(data)
    }, []) 

    return (
        <>
        <main className="bg-violet-200">
            <Header />
            <ProductDetail />
        </main>


        </>
    );
};

export default App


