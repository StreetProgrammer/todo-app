const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required for a TODO item.'],
        trim: true,
        maxlength: [50, 'Title cannot be more than 100 characters.']
    },
    description: {
        type: String,
        trim: true,
        default: null 
    },
    done: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

const Todo = mongoose.model('Todo', TodoSchema);

module.exports = Todo;