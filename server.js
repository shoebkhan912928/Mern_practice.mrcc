// console.log("First");

// setTimeout(() => {
//     console.log("Second");
// }, 0);

// console.log("Third");
// console.log("this is the fourth expression ")
// console.log("this is the five expression")
// setTimeout(()=>{
//     console.log("this is the last operation ")
// }, 2000)
// const express=require('express')
// const app=express();
// const PORT=4000
// app.use("/", (req,res)=>{
//     res.send("it is run ")
// })
// app.listen(PORT,()=>{
//     console.log(`erver started on port no ${PORT}`)
// })
//buffer memory is a temporary memory it is used to handle files images network data , it will not return palne string it return as a binaray number 
// const buf=Buffer.from("hello")
// console.log(buf)
// console.log(buf.toString()) 
// console.log(buf.length)
// EventEmitter it used to crated custume event as in youtube when you upload video then all subscription goes to notification then other can get u upload new video
// const EventEmitter=require('events')
// const emitter=new EventEmitter()
// emitter.on('great', (name)=>{
//     console.log("Hello " + name)
// })
// emitter.emit("great", 'Nitin kumar ')
// const express= require('express')
// const app= express()
// require("dotenv").config();//load .env into process.env
// const port=process.env.PORT||4000;
// app.listen(port, ()=>{
//     console.log(`server starte on port ${port}`)
// })
// here i am going to create a express server
// const express=require('express')
// const app= express();
// const middleware=(req,res,next)=>{
//     console.log("Middleware executed ....")
// }
// app.use(middleware) 
// app.use(express.json())
// app.get("/", (req,res)=>{
//     res.send("Welcome to mern Bankend ......... it is home page data ")

// });
// const jwt =require('jasonwebtoken')
// const token=jwt.sign(
//     {userId:"123"},
//     process.env.JWT_SECRET, 
//     {expiresIn:"1h"}
// )
// console.log("secret token is here ", token)
// const a=34

// app.get("/users/:id", (req,res)=>{
//     console.log(req.params.id);
//     console.log(req.query.city)
// });
// app.post("/users", (req,res)=>{
//     console.log(req.body)
// })
// app.listen(5000, ()=>{
//     console.log(  `server started on port 5000 `)
// })
// const stri=prompt("Enter the name it will reversed automatically ")
// console.log("here is the server end ......")
// function reverseStr(str){
//     return str.split("").reverse().join("")

// }
// console.log(reverseStr(stri))
// function isPolindrome(str){
//     return str=== str.split("").reverse().join("")
// }
// print("shoeb" + " khan " )
// let a=[1,2,3,4,5]
// let b=[...a, 34,56,756]
// console.log(b)
// const name = prompt("Enter your name:");
// console.log(`Hello, ${name}`);
// const people = [
//   { id: 1, name: "Shoeb", age: 22, city: "Delhi", skills: ["JS", "React"] },
//   { id: 2, name: "Sita", age: 22, city: "Mumbai", skills: ["Node"] },
//   { id: 3, name: "Amit", age: 25, city: "Delhi", skills: [] },
// ];
// const all=obj.find({city:"Dehli"})
// console.log(all)
console.log("here is server is going to strarted .......")