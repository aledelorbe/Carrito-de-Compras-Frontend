import { useEffect, useState } from "react";
import Header from "./Components/Header";
import ProductDetail from "./Components/ProductDetail";
import { CarritoType, ProductoType } from "./Types";
import { data } from "./Db/data";
import { AcademicCapIcon, MapPinIcon } from '@heroicons/react/24/solid'

function App() {

    const isLocalStorageEmpty = (): CarritoType[] => {
        const carritoStorage = localStorage.getItem('carrito')
        return carritoStorage ? JSON.parse(carritoStorage) : []
    }

    const currentYear = new Date().getFullYear();
    const [productos, setProductos] = useState<ProductoType[]>(data);
    const [carrito, setCarrito] = useState<CarritoType[]>(isLocalStorageEmpty);

    useEffect( () => localStorage.setItem("carrito", JSON.stringify(carrito)), [carrito])

    // Esta funcion se puedo haber definido en ProductDetail pero tendriamos que pasar
    // via props cart, setcart y al definirla aqui, solo se pasa esta funcion a dicho
    // componente
    // Ademas por cada productDetail tendriamos una funcion de estas
    const agregarProducto = (producto: ProductoType) => {
        const posicion = carrito.findIndex(car => car.producto.id === producto.id);
        
        if(posicion === -1){
            setCarrito(prevCart => [...prevCart, {producto, cantidad: 1}])
        }
        else{
            const carritoCopia = [...carrito]
            carritoCopia[posicion].cantidad += 1 
            setCarrito(carritoCopia)
        }
    }

    const aumentarCantidadProducto = (id: ProductoType['id']) => {
        setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))

        const posicion = carrito.findIndex(car => car.producto.id === id);
        const carritoCopia = [...carrito]
        carritoCopia[posicion].cantidad++
        setCarrito(carritoCopia)
    }

    const disminuirCantidadProducto = (id: ProductoType['id']) => {
        const posicion = carrito.findIndex(car => car.producto.id === id);
        const carritoCopia = [...carrito]
        const cantidadActual = carritoCopia[posicion].cantidad

        if(cantidadActual - 1 === 0){
            setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))
        }
        else{
            carritoCopia[posicion].cantidad--
            setCarrito(carritoCopia)
        }
    }

    const eliminarProducto = (id: ProductoType['id']) => {
        setCarrito( prevCarrito => prevCarrito.filter(car => car.producto.id != id))
    }

    const vaciarCarrito = () => {
        setCarrito([])
    }

    return (
        <>

            <Header 
                carrito={carrito} 
                aumentarCantidadProducto={aumentarCantidadProducto} 
                disminuirCantidadProducto={disminuirCantidadProducto} 
                eliminarProducto={eliminarProducto} 
                vaciarCarrito={vaciarCarrito}
            />

            <div className="grid grid-cols-3 gap-6 px-10 py-8">
                {productos.map(producto => (
                    <ProductDetail key={producto.id} producto={producto} agregarProducto={agregarProducto}/>
                ))}
            </div>

            <footer className="pt-6 bg-violet-900 pb-4">
                <h2 className="text-center font-medium text-xl">Derechos Reservados por Alejandro Granados &copy; {currentYear} </h2>
                
                <div className="flex justify-around mt-3">
                    <div>
                        <h3 className="font-medium text-xl my-2 text-left">Contactame</h3>
                        <ul>
                            <li className="mb-2">
                                <a href="https://github.com/aledelorbe" target="_blank" >
                                    <svg className="inline" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="40" height="40" viewBox="0 0 64 64">
                                        <path d="M32 6C17.641 6 6 17.641 6 32c0 12.277 8.512 22.56 19.955 25.286-.592-.141-1.179-.299-1.755-.479V50.85c0 0-.975.325-2.275.325-3.637 0-5.148-3.245-5.525-4.875-.229-.993-.827-1.934-1.469-2.509-.767-.684-1.126-.686-1.131-.92-.01-.491.658-.471.975-.471 1.625 0 2.857 1.729 3.429 2.623 1.417 2.207 2.938 2.577 3.721 2.577.975 0 1.817-.146 2.397-.426.268-1.888 1.108-3.57 2.478-4.774-6.097-1.219-10.4-4.716-10.4-10.4 0-2.928 1.175-5.619 3.133-7.792C19.333 23.641 19 22.494 19 20.625c0-1.235.086-2.751.65-4.225 0 0 3.708.026 7.205 3.338C28.469 19.268 30.196 19 32 19s3.531.268 5.145.738c3.497-3.312 7.205-3.338 7.205-3.338.567 1.474.65 2.99.65 4.225 0 2.015-.268 3.19-.432 3.697C46.466 26.475 47.6 29.124 47.6 32c0 5.684-4.303 9.181-10.4 10.4 1.628 1.43 2.6 3.513 2.6 5.85v8.557c-.576.181-1.162.338-1.755.479C49.488 54.56 58 44.277 58 32 58 17.641 46.359 6 32 6zM33.813 57.93C33.214 57.972 32.61 58 32 58 32.61 58 33.213 57.971 33.813 57.93zM37.786 57.346c-1.164.265-2.357.451-3.575.554C35.429 57.797 36.622 57.61 37.786 57.346zM32 58c-.61 0-1.214-.028-1.813-.07C30.787 57.971 31.39 58 32 58zM29.788 57.9c-1.217-.103-2.411-.289-3.574-.554C27.378 57.61 28.571 57.797 29.788 57.9z"></path>
                                    </svg> {'  '}
                                    <span className="font-semibold">aledelorbe</span>
                                </a>
                                
                            </li>
                            <li className="mb-2">
                                <svg className="inline" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="40" height="40" viewBox="0 0 48 48">
                                    <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z"></path><path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z"></path><polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17"></polygon><path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z"></path><path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z"></path>
                                </svg> {'  '}
                                <span className="font-semibold">alejandro.magb@gmail.com </span>
                            </li>
                            <li className="mb-2">
                                <a href="https://linkedin.com/in/alejandro-granados-105729259" target="_blank">
                                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="40" height="40" viewBox="0 0 48 48">
                                        <path fill="#0288D1" d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"></path><path fill="#FFF" d="M12 19H17V36H12zM14.485 17h-.028C12.965 17 12 15.888 12 14.499 12 13.08 12.995 12 14.514 12c1.521 0 2.458 1.08 2.486 2.499C17 15.887 16.035 17 14.485 17zM36 36h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698-1.501 0-2.313 1.012-2.707 1.99C24.957 25.543 25 26.511 25 27v9h-5V19h5v2.616C25.721 20.5 26.85 19 29.738 19c3.578 0 6.261 2.25 6.261 7.274L36 36 36 36z"></path>
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <div>
                            <h3 className="font-medium text-xl my-2 text-left"> Acerca de mi </h3>
                            <ul >
                                <li> 
                                    <AcademicCapIcon className="size-7 inline"/> {' '}
                                    <span className="font-semibold">
                                        Ingeniero en Telemática 
                                    </span> 
                                </li>
                                <li className="mt-4"> 
                                    <MapPinIcon className="size-7 inline"/> {' '}
                                    <span className="font-semibold">
                                        Ixtapaluca, Estado de México 
                                    </span> 
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                </div>
                
            </footer>

            
     
        </>
  );
}

export default App;
