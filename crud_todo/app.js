import express from "express"
import MainRouter from "./routes/index.js"

const app=express()
app.use(express.json())
const PORT=3000

app.use("/", MainRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})