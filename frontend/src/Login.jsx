import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const navigate = useNavigate();

const handleLogin = async () => {

try{

const res = await axios.post(`${API}/login`,{
email,
password
});

localStorage.setItem("token", res.data.token);
// store userId
const payload = JSON.parse(atob(res.data.token.split(".")[1]));
localStorage.setItem("userId",payload.id);

navigate("/dashboard");

}catch(err){
console.log(err.response?.data);
alert("Invalid Credentials");
}

};

return(

<div className="auth-page">

<div className="auth-card">

<h2>Login</h2>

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

<button onClick={handleLogin}>
Login
</button>

<p>
Don't have an account? <Link to="/signup">Signup</Link>
</p>

</div>

</div>

);

}

export default Login;