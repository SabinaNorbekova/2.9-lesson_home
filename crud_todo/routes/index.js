import TodoRouter from "./task.routes.js"
import { Router } from "express"

const MainRouter=Router()

MainRouter.use("/todos", TodoRouter)
export default MainRouter