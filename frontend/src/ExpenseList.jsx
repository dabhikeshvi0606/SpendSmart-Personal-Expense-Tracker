import React, { useState, useEffect } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function ExpenseList(){

const [expenses,setExpenses] = useState([]);
const [filter,setFilter] = useState("All");

const userId = localStorage.getItem("userId");

useEffect(()=>{
axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data));
},[]);

const deleteExpense = async (id) => {

await axios.delete(`${API}/delete/${id}`);

setExpenses(expenses.filter(e => e.id !== id));

};

const filteredExpenses =
filter === "All"
? expenses
: expenses.filter(e => e.category === filter);

return(
<div>
<div className="page-header">
<h1>All Expenses</h1>
<p>View and filter your transactions</p>
</div>

<div className="page">

<select className="filter" value={filter}
onChange={(e)=>setFilter(e.target.value)}>

<option value="All">All</option>
<option value="Food">Food</option>
<option value="Travel">Travel</option>
<option value="Stationary">Stationary</option>
<option value="Shopping">Shopping</option>
<option value="Other">Other</option>

</select>

<div className="grid">

{filteredExpenses.map(expense => (

<div className="card" key={expense.id}>
<h4>{expense.category}</h4>
<p className="amount">₹{expense.amount}</p>
<small>{expense.date}</small>
<br/><br/>

<button onClick={()=>deleteExpense(expense.id)}
style={{background:"#e63946"}}>

Delete
</button>

</div>

))}

</div>

</div>

</div>
)

}

export default ExpenseList;