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

// Dummy Data
let users = [
    { id: 1, name: "Disha", email: "disha@gmail.com" },
    { id: 2, name: "khushi", email: "khushi@gmail.com" }
];

// 🔹 GET - Fetch all users
app.get('/users', (req, res) => {
    res.json(users);
});

// 🔹 GET (by ID)
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.json(user);
});

// 🔹 POST - Add new user
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// 🔹 PUT - Full update
app.put('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);
    if (index === -1) return res.status(404).send("User not found");

    users[index] = {
        id: parseInt(req.params.id),
        name: req.body.name,
        email: req.body.email
    };

    res.json(users[index]);
});

// 🔹 PATCH - Partial update
app.patch('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).send("User not found");

    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;

    res.json(user);
});

// 🔹 DELETE - Remove user
app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.send("User deleted successfully");
});

// 🔹 UPDATE (custom route example)
app.patch('/users/update-email/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).send("User not found");

    user.email = req.body.email;
    res.json(user);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});