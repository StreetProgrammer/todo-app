const Todo = require('../models/Todo');

const handleAsync = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

const getAllTodos = handleAsync(async (req, res) => {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
});

const createTodo = handleAsync(async (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Title is required to create a new TODO item.' });
    }

    const newTodo = await Todo.create({ title, description });
    res.status(201).json(newTodo);
});

const updateTodo = handleAsync(async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;

    if (title === undefined && description === undefined) {
        return res.status(400).json({ message: 'At least the title or description must be provided for update.' });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
        id,
        { title, description },
        { 
            new: true, 
            runValidators: true 
        } 
    );

    if (!updatedTodo) {
        return res.status(404).json({ message: `TODO item with ID ${id} not found.` });
    }

    res.status(200).json(updatedTodo);
});

const toggleStatus = handleAsync(async (req, res) => {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
        return res.status(404).json({ message: `TODO item with ID ${id} not found.` });
    }

    todo.done = !todo.done;
    await todo.save();

    res.status(200).json(todo);
});

const deleteTodo = handleAsync(async (req, res) => {
    const { id } = req.params;

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
        return res.status(404).json({ message: `TODO item with ID ${id} not found.` });
    }

    res.status(200).json({ message: 'TODO item deleted successfully.', deletedId: id });
});

module.exports = {
    getAllTodos,
    createTodo,
    updateTodo,
    toggleStatus,
    deleteTodo
};