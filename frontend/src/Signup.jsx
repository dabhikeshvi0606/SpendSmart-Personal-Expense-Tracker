import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Signup(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const navigate = useNavigate();

const handleSignup = async () => {

try{

await axios.post(`${API}/signup`,{
name,
email,
password
});

alert("Signup Successful");
navigate("/");

}catch(err){
alert("User already exists");
}

};

return(

<div className="auth-page">

<div className="auth-card">

<h2>Signup</h2>

<input
type="text"
placeholder="Enter Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Enter Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleSignup}>
Signup
</button>

<p>
Already have an account? <Link to="/">Login</Link>
</p>

</div>

</div>

);

}

export default Signup;