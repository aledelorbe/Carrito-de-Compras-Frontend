export type ProductoType = {
    id: number;
    nombre: string;
    descripcion: string;
    marca: string;
    categoria: string;
    precio: number;
    imagen: string;
 }

export type CarritoType = {
    producto: ProductoType;
    cantidad: number;
}

