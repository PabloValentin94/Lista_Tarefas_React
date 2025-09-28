import { useNavigate } from "react-router-dom";

function Item({ task, handleDelete, handleComplete }) {
  const navigator = useNavigate();

  return (
    <div className="border border-black flex items-stretch justify-between p-2 hover:border-dashed">
      <div className="flex flex-col items-start justify-center gap-2">
        <h1 className="text-lg font-bold">{ task.title.concat((task.isFinished) ? " (Finalizada)" : " (Em Andamento)") }</h1>
        <p className="text-sm">{ task.description }</p>
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          className="w-[100px] flex items-center justify-center bg-red-300 rounded-md p-2 hover:font-bold"
          onClick={() => handleDelete(task._id)}>
          Excluir
        </button>
        {
          (!task.isFinished) && (
            // Será renderizado somente se a tarefa não estiver finalizada.
            <button
              className="w-[100px] flex items-center justify-center bg-purple-300 rounded-md p-2 hover:font-bold"
              onClick={() => navigator(`/tasks/${task._id}/edit`)}>
              Editar
            </button>
          )
        }
        {
          (!task.isFinished) && (
            // Será renderizado somente se a tarefa não estiver finalizada.
            <button
              className="w-[100px] flex items-center justify-center bg-pink-300 rounded-md p-2 hover:font-bold"
              onClick={() => handleComplete(task)}>
              Concluir
            </button>
          )
        }
      </div>
    </div>
  );
}

export default Item;
