import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Dashboard(){

const [expenses,setExpenses] = useState([]);
const [budget,setBudget] = useState(0);
const [showBudgetCard,setShowBudgetCard] = useState(false);
const [budgetInput,setBudgetInput] = useState("");

const userId = localStorage.getItem("userId");
const navigate = useNavigate();


// 🔐 PROTECT ROUTE
useEffect(()=>{
if(!userId){
navigate("/");
}
},[]);


// 📊 FETCH EXPENSES
useEffect(()=>{
axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data));
},[]);


// 💰 FETCH BUDGET
useEffect(()=>{
axios.get(`${API}/get-budget/${userId}`)
.then(res => setBudget(res.data.amount));
},[]);


// ➕ SAVE BUDGET
const saveBudget = async () => {

if(!budgetInput) return;

await axios.post(`${API}/set-budget`,{
userId,
amount:budgetInput
});

setBudget(Number(budgetInput));
setShowBudgetCard(false);
setBudgetInput("");

};


// ❌ DELETE BUDGET
const deleteBudget = async () => {

await axios.delete(`${API}/delete-budget/${userId}`);

setBudget(0);
setShowBudgetCard(false);

};


// 🔢 CALCULATIONS
const total = expenses.reduce((sum,e)=>sum+e.amount,0);
const categories = new Set(expenses.map(e=>e.category)).size;
const recent = expenses.slice(-4).reverse();
const progress = budget ? (total/budget)*100 : 0;


return(

<div>

{/* HERO */}
<div className="hero">

<div className="hero-header">

<div>
<h1>💰 SpendSmart</h1>
<p className="hero-subtitle">Track your spending easily</p>
</div>

<div style={{display:"flex", gap:"10px"}}>

<button
className="limit-btn"
onClick={()=>setShowBudgetCard(true)}
>
Set Budget Limit
</button>
<button
className="profile-btn"
onClick={()=>window.location.href="/profile"}
>
Profile
</button>

<button
className="logout-btn"
onClick={()=>{
localStorage.removeItem("userId");
localStorage.removeItem("token");
window.location.href = "/";
}}
>
Logout
</button>

</div>

</div>


{/* TOTAL CARD */}
<div className="total-card">

<p>Total Spent</p>
<h2>₹{total.toFixed(2)}</h2>
<span>{expenses.length} transactions • {categories} categories</span>

</div>


{/* BUDGET */}
{budget > 0 && (

<div className="budget-container">

<div className="budget-text">
<span>Spent: ₹{total}</span>
<span>Budget: ₹{budget}</span>
</div>

<div className="progress-bar">
<div
className={`progress-fill ${total > budget ? "danger" : ""}`}
style={{ width: `${Math.min(progress,100)}%` }}
></div>
</div>

{total > budget && (
<div className="budget-warning">
⚠ Budget limit exceeded!
</div>
)}

</div>

)}

</div>


{/* NAVIGATION */}
<div className="nav-cards">

<Link to="/add" className="nav-card purple">Add Expense</Link>
<Link to="/expenses" className="nav-card blue">View Expenses</Link>
<Link to="/summary" className="nav-card green">Summary</Link>
<Link to="/charts" className="nav-card purple">Charts</Link>

</div>


{/* STATS */}
<div className="stats">

<div className="card">
<p>Total Spent</p>
<h3>₹{total}</h3>
</div>

<div className="card">
<p>Transactions</p>
<h3>{expenses.length}</h3>
</div>

<div className="card">
<p>Categories</p>
<h3>{categories}</h3>
</div>

</div>


{/* RECENT */}
<div className="recent">

<h3>Recent Expenses</h3>

<div className="grid">

{recent.map(e=>(

<div className="card" key={e.id}>
<h4>{e.category}</h4>
<p className="amount">₹{e.amount}</p>
<small>{e.date}</small>
</div>

))}

</div>

</div>


{/* MODAL */}
{showBudgetCard && (

<div className="modal-overlay">

<div className="budget-card">

<h3>Set Monthly Budget</h3>

<input
type="number"
placeholder="Enter budget amount"
value={budgetInput}
onChange={(e)=>setBudgetInput(e.target.value)}
/>

<div className="budget-actions">

<button onClick={saveBudget}>Save</button>

<button
className="cancel-btn"
onClick={()=>setShowBudgetCard(false)}
>
Cancel
</button>

<button
className="delete-budget"
onClick={deleteBudget}
>
Delete Budget
</button>

</div>

</div>

</div>

)}

</div>

);

}

export default Dashboard;