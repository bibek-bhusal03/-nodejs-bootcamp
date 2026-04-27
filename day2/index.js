const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
dotenv.config();

const app = express()
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI).then(() => console.log('Connected to Mongodb')).catch((err) => console.error('Mongodb connection err: ', err))

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const Todo = mongoose.model('Todo', todoSchema)

//Routes
//create todo
app.post('/todos', async(req, res) => {
    try {
        const todo = new Todo(req.body)
        const savedTodo = await todo.save()
        res.status(201).json(savedTodo)
    }catch(err) {
        res.status(400).json({error: err.message})
    }
})


//get todo
app.get('/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos)
})


//update todo
app.put('/todos/:id', async (req, res) => {
    try{
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true, runValidators: true}
        )
        if(!updatedTodo) return res.status(404).json({error: 'Todo not found'})

            res.json(updatedTodo)

    } catch(err) {
    res.json(400).json({ error: err.message})
    }
})


//delete todo
app.delete('/todos/:id', async(req, res) => {
    try{
   const deletedTodo = await Todo.findByIdAndDelete(req.params.id)

   if(!deletedTodo) return res.status(404).json({error: 'Todo not found'})
    res.json({message: 'Todo deleted succesfully'})
    }catch(err){
        res.status(400).json({error: err.message})
    }
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`Server started on port: ${PORT}`)
})