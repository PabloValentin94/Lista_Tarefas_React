import mongoose from "../db/database.js";

const { Schema } = mongoose;

const taskSchema = new Schema({
    // Campos da coleção.

    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    expirationDate: {
        type: Date,
        required: true
    },
    isFinished: {
        type: Boolean
    }
}, {
    // Campos adicionais gerados e controlados pelo MongoDB.

    timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
