import Item from "../components/Item.jsx";

import { useEffect, useState } from "react";

import { complete, fetch, remove } from "../api/api.js";

function List() {
  const [tasks, setTasks] = useState([]);

  async function loadTasks() {
    const registers = await fetch();

    setTasks(registers.data.value);
  }

  async function handleDelete(id) {
    if (confirm("Realmente deseja apagar essa tarefa?")) {
      await remove(id);

      await loadTasks();
    }
  }

  async function handleComplete(taskData) {
    if (confirm("Realmente deseja finalizar essa tarefa?")) {
      taskData.isFinished = true;
      
      await complete(taskData._id, taskData);

      await loadTasks();
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="flex flex-col items-stretch justify-start gap-4">
      {
        (tasks.length > 0)
        ?
        (
          tasks.map((task, index) => (
            <Item
              task={task}
              key={index}
              handleDelete={handleDelete}
              handleComplete={handleComplete}
            />
          ))
        )
        :
        (
          <p>Nenhum registro encontrado no banco de dados.</p>
        )
      }
    </div>
  );
}

export default List;
