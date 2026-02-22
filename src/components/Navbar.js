import React from "react";
import '../main.css';
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function Navbar(){
    return (
        <nav className='navbar'>
            <Link to="/" className="logo"><h1>Shop</h1></Link>
            <ul className='menu'>
                <li><Link className="menu-link" to="/">Inicio</Link></li>
                <li><Link className="menu-link" to="/productos">Productos</Link></li>
                <li><Link className="menu-link" to="/productos/bronce">Bronce</Link></li>
                <li><Link className="menu-link" to="/productos/plata">Plata</Link></li>
                <li><Link className="menu-link" to="/productos/oro">Oro</Link></li>
                <li><Link className="menu-link" to="/productos/platino">Platino</Link></li>
                <li><Link className="menu-link" to="/productos/esmeralda">Esmeralda</Link></li>
                <li><Link className="menu-link" to="/nosotros">Nosotros</Link></li>
                <li><Link className="menu-link" to="/contacto">Contacto</Link></li>
                <li><CartWidget/></li>
            </ul>
        </nav>
    );
}

export default Navbar;