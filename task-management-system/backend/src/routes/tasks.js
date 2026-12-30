import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router = Router();
router.use(auth);

router.get("/", async (req, res, next) => {
  try {
    const { q = "", status = "All", priority = "All" } = req.query;
    const filter = { user: req.userId };
    if (status !== "All") filter.status = status;
    if (priority !== "All") filter.priority = priority;
    if (q.trim()) filter.$or = [
      { title: { $regex: q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      { description: { $regex: q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
    ];
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description = "", priority = "Medium", dueDate = null } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: "Task title is required." });
    const task = await Task.create({ user: req.userId, title: title.trim(), description, priority, dueDate: dueDate || null });
    res.status(201).json({ task });
  } catch (error) { next(error); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const allowed = ["title", "description", "priority", "status", "dueDate"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (updates.title !== undefined && !updates.title.trim())
      return res.status(400).json({ message: "Task title cannot be empty." });
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ task });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted." });
  } catch (error) { next(error); }
});

export default router;
