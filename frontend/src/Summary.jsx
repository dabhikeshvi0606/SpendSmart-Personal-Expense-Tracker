import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Summary(){

const [expenses,setExpenses] = useState([]);

useEffect(()=>{

const userId = localStorage.getItem("userId");

axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data))
.catch(err => console.log(err));

},[]);

const total = expenses.reduce((sum,e)=>sum+e.amount,0);

const avg = expenses.length
? (total / expenses.length).toFixed(2)
: 0;

const now = new Date();

const monthTotal = expenses
.filter(e => {
const d = new Date(e.date);
return d.getMonth() === now.getMonth();
})
.reduce((sum,e)=>sum+e.amount,0);

const categoryTotals = {};

expenses.forEach(e=>{
categoryTotals[e.category] =
(categoryTotals[e.category] || 0) + e.amount;
});

return(

<div>

<div className="page-header">
<h1>Expense Summary</h1>
<p>Analyze your spending</p>
</div>

<div className="page">

<div className="summary-grid">

<div className="summary-card">
<h3>Total Spent</h3>
<p>₹{total}</p>
</div>

<div className="summary-card">
<h3>This Month</h3>
<p>₹{monthTotal}</p>
</div>

<div className="summary-card">
<h3>Average Expense</h3>
<p>₹{avg}</p>
</div>

<div className="summary-card">
<h3>Transactions</h3>
<p>{expenses.length}</p>
</div>

</div>

<h3 style={{marginTop:"40px"}}>Category Breakdown</h3>

<div className="grid">

{Object.entries(categoryTotals).map(([cat,value]) => (

<div className="card" key={cat}>
<h4>{cat}</h4>
<p className="amount">₹{value}</p>
</div>

))}

</div>

</div>

</div>

);

}

export default Summary;