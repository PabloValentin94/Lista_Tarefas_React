import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Endpoints.

export const fetch = async () => api.get("/tasks");
export const find = async (id) => api.get("/tasks/".concat(id));
export const create = async (payload) => api.post("/tasks/create", payload);
export const edit = async (id, payload) => api.patch("/tasks/".concat(id).concat("/edit"), payload);
export const remove = async (id) => api.delete("/tasks/".concat(id).concat("/remove"));
export const complete = async (id, payload) => api.patch("/tasks/".concat(id).concat("/complete"), payload);