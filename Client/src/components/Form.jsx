import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Task from "../models/task-model";

function Form({ model, handleSubmit }) {
  const navigator = useNavigate();

  const [task, setTask] = useState(new Task("", "", new Date(Date.now()).toISOString().split("T")[0], false));

  useEffect(() => {
    if (model) {
      setTask(model);
    }
  }, [model]);

  function handleFieldChange(changeEvent) {
    const { name, value } = changeEvent.target;

    setTask(oldValue => ({ ...oldValue, [name]: value }));
  }

  function onSubmit(submitEvent) {
    submitEvent.preventDefault();
    
    handleSubmit(task);

    navigator("/");
  }
  
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={onSubmit}
    >
      <div className="grid grid-cols-3 gap-4">
        <input type="hidden" value={task._id ?? ""} />
        <div className="flex flex-col items-stretch justify-start gap-2">
          <label htmlFor="title">Título:</label>
          <input
            className="border border-black rounded-sm p-2"
            type="text"
            name="title"
            id="title"
            value={task.title}
            placeholder="Insira um título..."
            required
            onChange={handleFieldChange}
          />
        </div>
        <div className="flex flex-col items-stretch justify-start gap-2">
          <label htmlFor="expirationDate">Data Limite:</label>
          <input
            className="border border-black rounded-sm p-2 cursor-pointer"
            type="date"
            name="expirationDate"
            id="expirationDate"
            value={task.expirationDate}
            required
            onChange={handleFieldChange}
          />
        </div>
        <div className="flex flex-col items-stretch justify-start gap-2">
          <label htmlFor="isFinished">Status:</label>
          <select
            className="border border-black rounded-sm p-2 cursor-pointer"
            type="text"
            name="isFinished"
            id="isFinished"
            value={task.isFinished}
            disabled
            onChange={handleFieldChange}
          >
            <option value={false}>Em Andamento</option>
            <option value={true}>Finalizada</option>
          </select>
        </div>
        <div className="col-span-3 flex flex-col items-stretch justify-start gap-2">
          <label htmlFor="description">Descrição:</label>
          <textarea
            className="border border-black rounded-sm p-2"
            type="text"
            name="description"
            id="description"
            value={task.description}
            placeholder="Insira uma descrição..."
            maxLength={255}
            required
            onChange={handleFieldChange}
          />
        </div>
      </div>
      <div className="flex items-center justify-end gap-4">
        <button
          className="w-[100px] flex items-center justify-center bg-yellow-300 rounded-md p-2 hover:font-bold"
          type="reset"
        >
          Limpar
        </button>
        <button
          className="w-[100px] flex items-center justify-center bg-green-300 rounded-md p-2 hover:font-bold"
          type="submit"
        >
          Salvar
        </button>
      </div>
    </form>
  );
}

export default Form;
