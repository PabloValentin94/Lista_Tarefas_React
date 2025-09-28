import Task from "../models/task-model.js";
import { Types } from "mongoose";

class TaskController {
    static async create(request, response) {
        const { title, description, expirationDate, isFinished } = request.body;

        if (!title || !description || !expirationDate) {
            return response.status(422).json({ error: "Preencha os campos obrigatórios!" });
        }

        const task = new Task({
            title: title,
            description: description,
            expirationDate: expirationDate,
            isFinished: isFinished
        });

        try {
            const newTask = await task.save();

            return response.status(201).json({ message: "Tarefa criada com sucesso.", model: newTask });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }

    static async update(request, response) {
        const taskId = request.params.taskCode;

        const objectId = Types.ObjectId;

        if (!objectId.isValid(taskId)) {
            return response.status(422).json({ error: "Documento (Registro) não encontrado!" });
        }

        try {
            const { title, description, expirationDate, isFinished } = request.body;

            const task = { title, description, expirationDate, isFinished };

            await Task.replaceOne({ _id: taskId }, task);

            return response.status(200).json({ message: "Tarefa atualizada com sucesso.", model: task });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }

    static async remove(request, response) {
        const taskId = request.params.taskCode;

        const objectId = Types.ObjectId;

        if (!objectId.isValid(taskId)) {
            return response.status(422).json({ error: "Documento (Registro) não encontrado!" });
        }

        try {
            const task = await Task.findOne({ _id: taskId });

            if (!task) {
                return response.status(404).json({ error: "Tarefa não encontrada!" });
            }

            await Task.findByIdAndDelete(taskId);

            return response.status(200).json({ message: "Tarefa deletada com sucesso." });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }

    static async fetch(request, response) {
        try {
            const tasks = await Task.find({})

            return response.status(200).json({ value: tasks });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }

    static async find(request, response) {
        const taskId = request.params.taskCode;

        const objectId = Types.ObjectId;

        if (!objectId.isValid(taskId)) {
            return response.status(422).json({ error: "Documento (Registro) não encontrado!" });
        }

        try {
            const task = await Task.findOne({ _id: taskId });

            if (!task) {
                return response.status(404).json({ error: "Tarefa não encontrada!" });
            }

            return response.status(200).json({ value: task });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }

    static async complete(request, response) {
        const taskId = request.params.taskCode;

        const objectId = Types.ObjectId;

        if (!objectId.isValid(taskId)) {
            return response.status(422).json({ error: "Documento (Registro) não encontrado!" });
        }

        try {
            const { title, description, expirationDate, isFinished } = request.body;

            const task = { title, description, expirationDate, isFinished };

            await Task.replaceOne({ _id: taskId }, task);

            return response.status(200).json({ message: "Tarefa finalizada com sucesso.", model: task });
        }
        catch (error) {
            console.error(error);

            return response.status(500).json({ error: error });
        }
    }
}

export default TaskController;
