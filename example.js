//imports
const express = require("express");
const cors = require("cors");
const data = require("./data");

//initialization of app
const app = express();
const port = 8000;

//middlewares
app.use([express.json(), cors()]);


// routes
app.get("/", (req, res)=> {
    res.json(data)
})

app.get("/user", (req,res)=>{
    res.json(data)
})
// people can queryy the data by id
app.get("user/:id", (req,res)=>{
    const {id} = req.params;
    const person = data.filter((p) => p.id == id);
    res.json(person)
})

// post request(it's advisable to use post request rather than get rquest)
app.post("/user/create", (req,res)=>{
    const userdata = req.body;
    res.json(userdata)
})


//listener
app.listen(port, ()=>{
    console.log(`Started sever successfully at http://localhost:${port}`)
})