import { useEffect } from "react";
import Header from "./Components/Header";
import ProductDetail from "./Components/ProductDetail";


function App() {


  useEffect( () => {
    // Contenido de la funcion
  }, []) 

  return (
    <>
      <Header />
      <ProductDetail />

    </>
  );
};

export default App


