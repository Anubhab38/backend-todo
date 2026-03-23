require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("backend is running")
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongodb connected")
})
.catch((err)=>{
    console.log(err)
})

const todoSchema = new mongoose.Schema({
    text: String,
    userId: String
}) 

const Todo = mongoose.model("Todo", todoSchema)

app.post("/add", async (req, res) => {
  try {
    const newTodo = new Todo({
      text: req.body.text,
      userId: req.body.userId
    })

    await newTodo.save()

    res.send("Todo added successfully")
  } catch (err) {
    res.send(err)
  }
})

app.get("/todos/:userId", async (req, res)=>{
    try{
        const todos = await Todo.find({userId: req.params.userId})
        res.json(todos)
    }
    catch(err){
        res.send(err)
    }
})

//delete button clicking removes from database as well
app.delete("/delete/:id", async(req, res)=>{
    try{
        await Todo.findByIdAndDelete(req.params.id)
        res.send("deleted successfully")
    }
    catch(err){
        res.send(err)
    }
})

app.listen(3000, ()=>{
    console.log("server running on port 3000")
})