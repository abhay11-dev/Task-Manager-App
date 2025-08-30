const express = require("express");
const jwt = require("jsonwebtoken");
const Task = require("../models/Task");
const router = express.Router();

const auth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Not authorized" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
};

router.post("/", auth, async (req, res) => {
  try {
    const task = await Task.create({ title: req.body.title, completed: !!req.body.completed, user: req.userId });
    res.json(task);
  } catch (e) {
    res.status(400).json({ error: "Invalid task data" });
  }
});

router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.put("/:id", auth, async (req, res) => {
  const { id } = req.params;
  const update = {};
  if (typeof req.body.title === "string") update.title = req.body.title;
  if (typeof req.body.completed === "boolean") update.completed = req.body.completed;
  const task = await Task.findOneAndUpdate({ _id: id, user: req.userId }, update, { new: true });
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;
  const del = await Task.findOneAndDelete({ _id: id, user: req.userId });
  if (!del) return res.status(404).json({ error: "Task not found" });
  res.json({ message: "Task deleted" });
});

module.exports = router;
