import React, { useContext } from "react";
import { CartContext } from "../context/CartContaxt";

function Carrito(){
    
    const {carrito, precioTotal, vaciarCarrito} = useContext(CartContext);

    const handleVaciar = () => {
        vaciarCarrito()
    }
    
    return(
        <div>
            <h1 className="main-title">Carrito</h1>

            {
                carrito.map((prod) => (
                    <div key={prod.id}>
                        <h3>{prod.title}</h3>
                        <p>Precio unitario: ${prod.price}</p>
                        <p>Precio total: ${prod.price * prod.cantidad}</p>
                        <p>Cant: {prod.cantidad}</p>
                        <br/>
                    </div>
                ))
            }
            {   carrito.length > 0 ? 
                                <> 
                                    <h2>Precio Total: ${precioTotal()}</h2> 
                                    <button onClick={handleVaciar}>Vaciar</button>
                                </> 
                                : <h2>El carrito esta vacio</h2>
            }
        
        </div>
    )
}

export default Carrito;