import React from "react";
import Item from "./Item";
import '../main.css';

function ItemList({productos}){

    return (
        <div className="container">
            <h2 className="main-title">Productos</h2>

            <div className="productos">
                {productos.map((prod) => 
                    <Item key={prod.id} prod={prod} />
                )}
            </div>
        </div>
    );
}

export default ItemList;