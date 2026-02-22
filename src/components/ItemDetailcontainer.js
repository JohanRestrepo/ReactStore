import React, { useEffect, useState } from "react";
import { pedirItemPorId } from "../helpers/pedirDatos";
import ItemDetail from "./ItemDetail";
import { useParams } from "react-router-dom";

function ItemDetailContainer(){

    const id = useParams().id;
    const [item, setItem] = useState(null);

    useEffect(() => {
        pedirItemPorId(Number(id))
            .then((res) => {
                setItem(res);
        })
    }, [id])

    return(
        <div>
            {item && <ItemDetail item={item}/>}
        </div>
    )
}

export default ItemDetailContainer;