import React from "react";
import { Link } from "react-router-dom";

function Item({prod}){
    return(
        <div className="producto">
            <img src={prod.image} alt={prod.title}/>
            <div>
                <h4>{prod.title}</h4>
                <p>Precio: ${prod.price}</p>
                <p>Descripcion: ${prod.description}</p>
                <p>Categoria: {prod.category}</p>
                <Link className="ver-mas" to={`/item/${prod.id}`}>Ver más</Link>
            </div>
        </div>
        
    );
}

export default Item;