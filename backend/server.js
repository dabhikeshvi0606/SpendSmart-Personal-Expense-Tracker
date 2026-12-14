const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.JWT_SECRET) {
  console.error("Missing required environment variables. Check backend/.env.example");
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 DB CONNECTION
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "spendsmart",
  port: Number(process.env.DB_PORT || 3306)
});

db.connect(err => {
  if(err) console.log(err);
  else console.log("✅ MySQL Connected");
});


// ================= AUTH =================

// 🔐 SIGNUP
app.post("/signup", (req,res)=>{

const { name, email, password } = req.body;

// 🔍 CHECK IF USER EXISTS
db.query(
"SELECT * FROM users WHERE email = ?",
[email],
(err,result)=>{

if(err){
console.log("CHECK ERROR:", err);   // 👈 HERE
return res.status(500).send(err);
}

// ❌ USER ALREADY EXISTS
if(result.length > 0){
return res.status(400).json({ message: "User already exists" });
}

// ✅ INSERT USER
db.query(
"INSERT INTO users (name,email,password) VALUES (?,?,?)",
[name,email,password],
(err,result)=>{

if(err){
console.log("INSERT ERROR:", err);   // 👈 AND HERE
return res.status(500).send(err);
}

res.send("Signup successful");

});

});

});


// 🔐 LOGIN

app.post("/login", (req, res) => {

const { email, password } = req.body;

db.query(
"SELECT * FROM users WHERE email = ?",
[email],
(err, result) => {

if (err) return res.status(500).send(err);

// ❌ USER NOT FOUND
if (result.length === 0) {
return res.status(401).json({ message: "User not found" });
}

// ✅ CHECK PASSWORD
const user = result[0];

if (user.password !== password) {
return res.status(401).json({ message: "Wrong password" });
}

// ✅ CREATE TOKEN
const token = jwt.sign(
{ id: user.id },
"secretkey",
{ expiresIn: "1h" }
);

res.json({ token });

}
);

});


// ================= EXPENSE =================

// ➕ ADD EXPENSE
app.post("/add-expense",(req,res)=>{
  const {category,amount,date,userId} = req.body;

  db.query(
    "INSERT INTO expenses (user_id,category,amount,date) VALUES (?,?,?,?)",
    [userId,category,amount,date],
    (err,result)=>{
      if(err) return res.send(err);
      res.send("Expense added");
    }
  );
});


// 📊 GET EXPENSES
app.get("/expenses/:userId",(req,res)=>{

const { userId } = req.params;

db.query(
"SELECT * FROM expenses WHERE user_id = ?",
[userId],
(err,result)=>{
if(err) return res.status(500).send(err);
res.json(result);
});

});


// ❌ DELETE EXPENSE
app.delete("/delete/:id",(req,res)=>{
  db.query(
    "DELETE FROM expenses WHERE id=?",
    [req.params.id],
    (err,result)=>{
      if(err) return res.send(err);
      res.send("Deleted");
    }
  );
});


// ================= BUDGET =================

// 💰 SET BUDGET
app.post("/set-budget",(req,res)=>{
  const {userId,amount} = req.body;

  db.query(
    "DELETE FROM budgets WHERE user_id=?",
    [userId],
    ()=>{

      db.query(
        "INSERT INTO budgets (user_id,amount) VALUES (?,?)",
        [userId,amount],
        (err,result)=>{
          if(err) return res.send(err);
          res.send("Budget saved");
        }
      );

    }
  );
});


// 📥 GET BUDGET
app.get("/get-budget/:userId",(req,res)=>{
  const userId = req.params.userId;

  db.query(
    "SELECT * FROM budgets WHERE user_id=?",
    [userId],
    (err,result)=>{

      if(result.length === 0){
        return res.json({amount:0});
      }

      res.json(result[0]);
    }
  );
});


// ❌ DELETE BUDGET
app.delete("/delete-budget/:userId",(req,res)=>{
  db.query(
    "DELETE FROM budgets WHERE user_id=?",
    [req.params.userId],
    (err,result)=>{
      if(err) return res.send(err);
      res.send("Budget deleted");
    }
  );
});


// ================= SERVER =================

app.listen(5000,()=>{
  console.log("🚀 Server running on port 5000");
});
app.get("/user/:id",(req,res)=>{

const { id } = req.params;

db.query(
"SELECT id,name,email FROM users WHERE id = ?",
[id],
(err,result)=>{
if(err) return res.status(500).send(err);
res.json(result[0]);
});

});


//signup
