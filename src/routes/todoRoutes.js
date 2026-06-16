import { Router } from "express";
import Todo from "../models/Todo.js";

const router = Router();
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function formatTodo(todo) {
  return {
    id: todo._id.toString(),
    text: todo.text,
    completed: todo.completed,
    date: todo.date,
    createdAt: todo.createdAt.getTime(),
    updatedAt: todo.updatedAt.getTime(),
  };
}

router.get("/", async (req, res) => {
  try {
    const { date } = req.query;

    if (date && !DATE_KEY_PATTERN.test(date)) {
      return res.status(400).json({ message: "날짜는 YYYY-MM-DD 형식이어야 합니다." });
    }

    const filter = date ? { date } : {};
    const todos = await Todo.find(filter).sort({ createdAt: -1 });

    res.json(todos.map(formatTodo));
  } catch (error) {
    res.status(500).json({ message: "할 일 목록 조회 실패", detail: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { text, date } = req.body;
    const todo = await Todo.create({ text, date });

    res.status(201).json(formatTodo(todo));
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((err) => err.message)
        .join(" ");
      return res.status(400).json({ message });
    }

    res.status(500).json({ message: "할 일 생성 실패", detail: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { text, completed } = req.body;
    const updates = {};

    if (text !== undefined) updates.text = text;
    if (completed !== undefined) updates.completed = completed;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "수정할 항목이 없습니다." });
    }

    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });
    }

    res.json(formatTodo(todo));
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "잘못된 ID입니다." });
    }

    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((err) => err.message)
        .join(" ");
      return res.status(400).json({ message });
    }

    res.status(500).json({ message: "할 일 수정 실패", detail: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "할 일을 찾을 수 없습니다." });
    }

    res.json({ message: "할 일이 삭제되었습니다.", id: todo._id.toString() });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "잘못된 ID입니다." });
    }

    res.status(500).json({ message: "할 일 삭제 실패", detail: error.message });
  }
});

export default router;
