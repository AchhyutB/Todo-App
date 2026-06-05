import { Router } from "express";
import pool from "../db.js";

const router = Router();

// creating a new todo

router.post("/", async (req, res) => {
  try {
    const { description, completed } = req.body;

    const newTodo = await pool.query(
      "INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *",
      [description, completed ?? false],
    );

    res.json(newTodo.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server Error");
  }
});

// Get all todos

router.get("/", async (req, res) => {
  try {
    const allTodos = await pool.query("SELECT * from todo");
    res.json(allTodos.rows);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server Error");
  }
});

// Update Todo

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description, completed } = req.body;

    const updatedTodo = await pool.query(
      `UPDATE todo
       SET description = COALESCE($1, description),
           completed = COALESCE($2, completed)
       WHERE todo_id = $3
       RETURNING *`,
      [description, completed, id],
    );

    res.json({
      message: "Todo was updated.",
      todo: updatedTodo.rows[0],
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server Error");
  }
});

// Delete a Todo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM todo WHERE todo_id =$1", [id]);
    res.json("Todo was Deleted");
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server Error");
  }
});

export default router;
