
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

    return(
        <>
        <div className="navbar">
            <h1 className="logo">SYSTEM</h1>
            <Link to="/">Home</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
        </div>
        
        </>
    );
}

export default Navbar