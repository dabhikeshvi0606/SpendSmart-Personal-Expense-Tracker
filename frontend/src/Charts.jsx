import React, { useEffect, useState } from "react";
import axios from "axios";
import {

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
PieChart, Pie, Cell
} from "recharts";

function Charts(){

const [expenses,setExpenses] = useState([]);

useEffect(()=>{

const userId = localStorage.getItem("userId");

axios.get(`${API}/expenses/${userId}`)
.then(res => setExpenses(res.data))
.catch(err => console.log(err));

},[]);

// CATEGORY DATA
const categoryTotals = {};

expenses.forEach(e=>{
categoryTotals[e.category] =
(categoryTotals[e.category] || 0) + e.amount;
});

const categoryData = Object.keys(categoryTotals).map(cat=>({
name:cat,
value:categoryTotals[cat]
}));

// MONTHLY DATA
const monthTotals = {};

expenses.forEach(e=>{
const month = new Date(e.date).toLocaleString("default",{month:"short"});
monthTotals[month] = (monthTotals[month] || 0) + e.amount;
});

const monthlyData = Object.keys(monthTotals).map(m=>({
month:m,
amount:monthTotals[m]
}));

const COLORS = ["#7b2ff7","#3b82f6","#10b981","#f59e0b","#ef4444"];

return(

<div>

<div className="page-header">
<h1>Charts</h1>
<p>Visualize your spending</p>
</div>

<div className="page">

<h3>Monthly Spending</h3>

<BarChart width={500} height={300} data={monthlyData}>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Legend/>
<Bar dataKey="amount" fill="#7b2ff7"/>
</BarChart>

<h3 style={{marginTop:"40px"}}>Category Breakdown</h3>

<PieChart width={400} height={300}>
<Pie
data={categoryData}
dataKey="value"
nameKey="name"
cx="50%"
cy="50%"
outerRadius={100}
label
>
{categoryData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index % COLORS.length]} />
))}
</Pie>
<Tooltip/>
<Legend/>
</PieChart>

</div>

</div>

);

}

export default Charts;