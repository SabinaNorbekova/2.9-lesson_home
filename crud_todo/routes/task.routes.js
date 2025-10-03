import {Router} from "express"
import { createTodo, updateTodo, getAllTodos, deleteTodo } from "../controllers/task.controller.js"

const TodoRouter=Router()

TodoRouter.get("/", getAllTodos)
TodoRouter.post("/", createTodo)
TodoRouter.put("/:id", updateTodo)
TodoRouter.delete("/:id", deleteTodo)

export default TodoRouter