import React, { useEffect } from "react";

function Nosotros(){
    

    useEffect(() => {

        const clickear = () => {
            console.log("Click");
        }

        window.addEventListener("click", clickear)

        return () => {
            window.removeEventListener("click", clickear)
        }

    }, [])
    
    
    
    
    return(
        <div className="container">
            <h1 className="main-title">Nosotros</h1>
            <p>Somos una empresa que busca la excelencia</p>
        </div>
    )
}

export default Nosotros;