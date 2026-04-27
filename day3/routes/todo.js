
const express = require("express");
const Todo = require("../models/Todo");
const auth = require("../middleware/auth");

const router = express.Router();

// Create todo
router.post("/", auth, async (req, res) => {
  try {
    const todo = await Todo.create({
      ...req.body,
      userId: req.user.userId
    });
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all todos of authenticated user
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ userId: req.user.userId });
  res.json(todos);
});

// Update todo (only if belongs to user)
router.put("/:id", auth, async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedTodo)
      return res.status(404).json({ error: "Not found or unauthorized" });

    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete todo (only if belongs to user)
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!deleted)
      return res.status(404).json({ error: "Not found or unauthorized" });

    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
