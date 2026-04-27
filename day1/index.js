const express = require("express");
const app = express();

app.use(express.json())
const PORT = 3000;


app.listen(PORT, () => {
console.log(`Server running on port: ${PORT}`)
})

let todos = [];

app.post('/todos', (req, res) => {
const todo = {id: Date.now(), task: req.body.task }
todos.push(todo)
res.status(201).json(todo)
})

app.get('/todos', (req, res) => {
res.json(todos)
})

app.put('/todos/:id', (req, res) => {

     const id = Number(req.params.id)
    const todo = todos.find(t => t.id === id);
console.log('debug todo', todo, todos)
     if(!todo) 
{
return res.status(404).send('Todo not found')

}
todo.task = req.body.task;
 res.json(todo)
})

app.delete('/todos/:id', (req, res) => {
    const id = Number(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter(t => t.id !== id);
    if (todos.length === initialLength) {
        return res.status(404).send('Todo not found');
    }
    res.sendStatus(204);
});
