import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Charts from "./Charts";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense";
import ExpenseList from "./ExpenseList";
import Summary from "./Summary";
import Login from "./Login";
import Signup from "./Signup";
import Profile from "./Profile";

function App() {

return(

<BrowserRouter>


<Routes>
<Route path="/" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/add" element={<AddExpense/>}/>
<Route path="/expenses" element={<ExpenseList/>}/>
<Route path="/summary" element={<Summary/>}/>
<Route path="/charts" element={<Charts/>}/>
<Route path="/profile" element={<Profile/>}/>

</Routes>

</BrowserRouter>

)

}

export default App