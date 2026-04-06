import TodoItem from "../models/todoItem.js";

export async function getTodoItem(req, res, next) {
  try {
    const todoItems = await TodoItem.find();
    res.status(200).json(todoItems);
  } catch (error) {
    next(error);
  }
}

export async function createTodoItem(req, res, next) {
  try {
    const { task, date } = req.body;
    if (!task) {
      return res.status(400).json({ message: "Task is required" });
    } else if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }
    const todoItem = new TodoItem({ task, date });
    await todoItem.save();
    res.status(201).json({
      message: "Todo created successfully",
      data: todoItem,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteTodoItem(req, res, next) {
  try {
    const id = req.params.id;
    const deletedItem = await TodoItem.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({
      message: "Todo deleted successfully",
      data: deletedItem,
    });
  } catch (error) {
    next(error);
  }
}

export async function markCompleted(req, res, next) {
  try {
    const id = req.params.id;
    const todoItem = await TodoItem.findById(id);
    if (!todoItem) {
      return res.status(404).json({ message: "Todo not found" });
    }
    todoItem.completed = true;
    await todoItem.save();
    res.status(200).json({
      message: "Todo marked as completed",
      data: todoItem,
    });
  } catch (error) {
    next(error);
  }
}
