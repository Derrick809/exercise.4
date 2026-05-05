// // install "npm i express nodemon cors "
// // after that "npm i -D dotenv" at the terminal first to install the dependencies for the project

// // const express = require('express'); 
// const cors = require('cors');

// // initialization of app
// const app = express();
// // const port = 5000

// app.set(cors(), express.json());
// // mockdata
// const names =[
//    { id: 1, name: 'Kofi' },
//     { id: 2, name: 'Jane Smith' },
//     { id: 3, name: 'Alice Johnson' },
//     { id: 4, name: 'Bob Brown' }
// ];

// // get request to the root route (middleware)
// app.use('/', (req, res) => {
//   res.json(names);
// });
// //crud create, read , update, delete
// app.get("/",   (req, res) => {
//   res.status(200).json("here we meet again")
//   //const label = req.names;
  
//   //const newpersom ={
//     //id: names.length + 1,
//     //label : "kwame",
//   //}
//   //names.push(newpersom);
//     //res.json({body: names});
// });

// // for params
// app.get("/:k",(req,res)=>{
//   const {k} = req.params;
//   res.json("hello world")
// })
// //app.post ('/create ', async (req, res) =>{
//   //const body =await req.body;
//   //console.log (body)
//   //return res.json(body)

// //})

// // get by id
// //app.get("/:id", (req,res) => {
//   //const{id} = req.params;
//  // console.log (id)
//   //const obj = names.filter((item) => item.id == id);
//   //res.json(obj)
// //})


// // listen
// app.listen( port, ()=> {console.log(`server is working succesffully http://localhost:${port}`) })