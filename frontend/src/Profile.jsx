import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Profile(){

const [user,setUser] = useState(null);
const navigate = useNavigate();

useEffect(()=>{

const userId = localStorage.getItem("userId");

if(!userId){
navigate("/");
return;
}

axios.get(`${API}/user/${userId}`)
.then(res => setUser(res.data))
.catch(()=> alert("Error fetching user"));

},[]);

const logout = () => {
localStorage.removeItem("userId");
navigate("/");
};

return(

<div className="profile-page">

<div className="profile-card">

<h2>👤 Profile</h2>

{user ? (
<>
<p><strong>Name:</strong> {user.name}</p>
<p><strong>Email:</strong> {user.email}</p>

<button onClick={logout}>
Logout
</button>
</>
) : (
<p>Loading...</p>
)}

</div>

</div>

);

}

export default Profile;