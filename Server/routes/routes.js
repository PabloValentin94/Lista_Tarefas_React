import { Router } from "express";

import TaskController from "../controllers/task-controller.js";

const routes = Router();

routes.get("/tasks", TaskController.fetch);
routes.get("/tasks/:taskCode", TaskController.find);
routes.post("/tasks/create", TaskController.create);
routes.patch("/tasks/:taskCode/edit", TaskController.update);
routes.delete("/tasks/:taskCode/remove", TaskController.remove);
routes.patch("/tasks/:taskCode/complete", TaskController.complete);

export default routes;
