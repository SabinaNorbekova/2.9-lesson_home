let todos = []

const createTodo = (req, res) => {
    const { title, completed } = req.body
    if (!title) return res.status(400).json({ error: "title is required" })

    const newTodo = {
        id: String(Date.now()),
        title,
        completed: completed ?? false   
    }

    todos.push(newTodo)
    res.status(201).json(newTodo)
}

const getAllTodos = (req, res) => {
    const { title, page, limit } = req.query
    let result = todos

    const pageNum = Number(page) || 1
    const limitNum = Number(limit) || result.length

    if (title) {
        result = result.filter((t) => t.title.toLowerCase().includes(title.toLowerCase()))
    }

    const startIndex = (pageNum - 1) * limitNum
    const endIndex = pageNum * limitNum
    const paginatedTodos = result.slice(startIndex, endIndex)

    res.status(200).json({
        total: result.length,
        page: pageNum,
        limit: limitNum,
        data: paginatedTodos
    })
}

const updateTodo = (req, res) => {
    const { id } = req.params
    const foundTodo = todos.find((t) => t.id === id)
    if (!foundTodo) return res.status(404).json({ error: "Todo not found" })

    Object.assign(foundTodo, req.body)
    res.status(200).json({ message: "Successfully updated", todo: foundTodo })
}

const deleteTodo = (req, res) => {
    const { id } = req.params
    const foundTodo = todos.find((t) => t.id === id)
    if (!foundTodo) return res.status(404).json({ error: "Todo not found" })

    todos = todos.filter((t) => t.id !== id)
    res.status(200).json({ message: "Successfully deleted" })
}

export { createTodo, getAllTodos, updateTodo, deleteTodo }
