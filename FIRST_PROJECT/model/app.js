const express = require('express');
const app = express();
app.use(express.json());
const mongoose = require('mongoose');
// 
mongoose.connect("mongodb://127.0.0.1:27017/myDB")
.then(() => {
    console.log("connected to MongoDB");
})
.catch((err) => {
    console.log("error connecting to MongoDB", err);
});

//schema
const newSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true   }

});
const User = mongoose.model("User",newSchema);
app.post('/users',async(req,res)=>{
    const data =req.body;
    const user = await User.create(data);
    return res.json(user);
    

})

// app.use(express.urlencoded({extended:true}));



app.listen(5400,()=>{
    console.log("server is running on port http://localhost:5400");
});