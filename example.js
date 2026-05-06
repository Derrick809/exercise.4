//imports
const express = require("express");
const cors = require("cors");
const data = require("./data");
const userRoute = require("./Routes/user");

//initialization of app
const app = express();
const port = 8000;

//middlewares
app.use([express.json(), cors()]);
app.use("/user", userRoute);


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

    const newdata = {
        id: data.length + 1,
        ...userdata
    }
    data.push(newdata)
    res.json(data)
})

app.put('/user/:id', (req, res) => {
    const { id } = req.params;
    const updatedData = req.body;
    
    const uniqueperson = data.filter((p) => p.id == id);
    const updatedPerson = uniqueperson[0] = {...uniqueperson[0],
        age: updatedData.age,
        city: updatedData.city
    }
    res.json(uniqueperson[0])
   
});


//listener
app.listen(port, ()=>{
    console.log(`Started sever successfully at http://localhost:${port}`)
})