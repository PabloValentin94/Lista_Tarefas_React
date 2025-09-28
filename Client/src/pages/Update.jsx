import Form from "../components/Form.jsx";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { find, edit } from "../api/api.js";
import Task from "../models/task-model.js";

function Update() {
  const { id } = useParams();

  const [task, setTask] = useState(new Task("", "", new Date(Date.now()).toISOString().split("T")[0], false));
  
  async function getTask(taskCode) {
    const register = await find(taskCode);

    setTask(Task.standardizeDates(register.data.value));
  }

  async function updateTask(formData) {
    await edit(formData._id, formData);
  }

  useEffect(() => {
    getTask(id);
  }, [id]);

  return (
    <Form
      model={task}
      handleSubmit={updateTask}
    />
  );
}

export default Update;
