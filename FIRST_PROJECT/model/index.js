// const express = require('express');
// const app = express();
// const fs = require('fs');


// const users =require("./users_400.json");
// app.use(express.json());
// app.use(express.urlencoded({extended:true}));

// app.get('/',(req,res)=>{
//    res.send("welcome to home page");
// });
// app.get('/api/users',(req,res)=>{
//     return res.json(users);
// })
// app.get('/users',(req,res)=>{
//     const html = `
//     <ul>
//     ${users.map((user) => `<li>${user.name}</li>`).join(' ')}
//     </ul>
//     `
//     res.send(html);
// });

// app.get('/api/users/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     console.log(id);
//     const user = users.find(users=>{
//        return users.id === id;

//     });
// });

// app.post('/users',(req,res)=>{

//    // will do this with MongoDB or Postman
//     const newdata = {
//         "id": 1,
//     "name": "User 1",
//     "email": "user1@example.com",
//     "phone": "9000000001",
//     "address": {
//       "street": "Street 1",
//       "city": "City 1",
//       "state": "State 1",
//       "pincode": "100001"
//     }
    

//     }
//     fs.appendFile('users_400.json', JSON.stringify(newdata), (err)=>{
//         if(err){
//             console.log(err);
//         }  else res.send("data added successfully");
//     });
    
    
// });

// app.post('/api/users',(req,res)=>{
//     const data = req.body;
//     console.log(data);
//     return res.json({msg:"data received successfully", data});
// });

// app.patch('/api/users/:id',(req,res)=>{

//     // will do this with MongoDB or Postman
// })

// app.listen(5400,()=>{
//     console.log("server is running on port http://localhost:5400");
// });

const express = require('express');
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
  res.send("Welcome to Backend App 🚀");
});

// Dummy data
let users = [
  { id: 1, name: "Disha" },
  { id: 2, name: "Rahul" }
];

// GET
app.get('/users', (req, res) => {
  res.send(users);
});

// POST
app.post('/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(user);
  res.send(user);
});

// PUT (update full)
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  users = users.map(u =>
    u.id == id ? { id: id, name: req.body.name } : u
  );
  res.send("Updated");
});

// PATCH (update partial)
app.patch('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (req.body.name) user.name = req.body.name;
  res.send(user);
});

// DELETE
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send("Deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});