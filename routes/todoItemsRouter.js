//External Modules
import express from "express";

//Local Modules
import {
  getTodoItem,
  createTodoItem,
  deleteTodoItem,
  markCompleted,
} from "../controllers/todoItemsController.js";

const todoItemsRouter = express.Router();

todoItemsRouter.get("/", getTodoItem);
todoItemsRouter.post("/", createTodoItem);
todoItemsRouter.delete("/:id", deleteTodoItem);
todoItemsRouter.put("/:id/completed", markCompleted);

export default todoItemsRouter;
