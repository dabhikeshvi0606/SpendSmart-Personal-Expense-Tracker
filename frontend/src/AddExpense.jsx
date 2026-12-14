import React, { useState, useEffect } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AddExpense(){

const [expenses,setExpenses] = useState([]);
const [category,setCategory] = useState("Food");
const [amount,setAmount] = useState("");
const [date,setDate] = useState("");

const userId = localStorage.getItem("userId");

// FETCH EXPENSES
useEffect(()=>{
axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data));
},[]);

// ADD EXPENSE
const addExpense = async () => {

if(!amount || !date) return;

await axios.post(`${API}/add-expense`,{
category,
amount,
date,
userId
});

// refresh list
axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data));

setAmount("");
setDate("");

};

// DELETE EXPENSE
const deleteExpense = async (id) => {

await axios.delete(`${API}/delete/${id}`);

setExpenses(expenses.filter(e => e.id !== id));

};

return(

<div>

<div className="page-header">
<h1>Add Expense</h1>
<p>Add and manage your expenses</p>
</div>

<div className="page">

<div className="expense-card">

<h2>Add Expense</h2>

<div className="form">

<select value={category} onChange={(e)=>setCategory(e.target.value)}>
<option>Food</option>
<option>Travel</option>
<option>Stationary</option>
<option>Shopping</option>
<option>Other</option>
</select>

<input type="number" placeholder="Amount" value={amount}
onChange={(e)=>setAmount(e.target.value)} />

<input type="date" value={date}
onChange={(e)=>setDate(e.target.value)} />

<button onClick={addExpense}>Add</button>

</div>

</div>

<h3 style={{marginTop:"40px"}}>Expense List</h3>

<div className="grid">

{expenses.map(e => (

<div className="card" key={e.id}>
<h4>{e.category}</h4>
<p className="amount">₹{e.amount}</p>
<small>{e.date}</small>
<br/><br/>
<button className="delete-btn" onClick={()=>deleteExpense(e.id)}>
Delete
</button>
</div>

))}

</div>

</div>

</div>

)

}

export default AddExpense;