import { useState } from "react";
import React from "react";
import axios from "axios";

function Login() {

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/login", {email, password });
            localStorage.setItem("token", res.data.token);
            alert("login successful");
        } catch (err) {
            alert("Invalid credentials");
        }
    };



    return(
        <div className="login">
             <h2>LOGIN</h2>
        <form onSubmit={handleSubmit}>
            <label>Email</label><br />
            <input type="email" value={email}  onChange={(e) => setEmail(e.target.value)} /> <br />

            <label>Password</label><br />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/> <br />

            <button type="submit">Login</button> <br />

            <p>Don't have an account yet? <a href="/register">Register First</a></p>
        </form>


        </div>
    

    );
}
export default Login