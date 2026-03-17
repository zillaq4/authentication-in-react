import React from "react";
import  { useState} from "react";

function Register() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '', 
        });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
    };

    return(
        <form onSubmit={handleSubmit}>
            <h2>Register page</h2>
            <label>First Name</label> <br />
            <input type="text" name="firstName"  value={formData.firstName} onChange={handleChange} /> <br />

             <label>Last Name</label> <br />
             <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} /> <br />

             <label>Email</label> <br />
             <input type="email" name="email" value={formData.email} onChange={handleChange} /> <br />

             <label>Password</label> <br />
              <input type="password" name="password" value={formData.password} onChange={handleChange} /><br />

             <label> Confirm Password</label> <br />
              <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} /><br /> <br />


            <button type="submit">Register</button>

            <p>Already have an account? <a href="/login">Login </a></p>
        </form> 
       
    );
}
export default Register