import List from "./pages/List.jsx";
import Create from "./pages/Create.jsx";
import Update from "./pages/Update.jsx";

import { Link, Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mx-auto mb-6">
        <nav className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Lista de Tarefas</h1>
          <div className="flex items-center justify-between gap-4">
            <Link
              className="w-[100px] flex items-center justify-center bg-blue-300 rounded-md p-2 hover:font-bold"
              to="/">
              Listagem
            </Link>
            <Link
              className="w-[100px] flex items-center justify-center bg-orange-300 rounded-md p-2 hover:font-bold"
              to="/tasks/create">
              Cadastro
            </Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto border border-black rounded-lg shadow p-6">
        <Routes>
          <Route
            path="/"
            element={<List />}
          />
          <Route
            path="/tasks/create"
            element={<Create />}
          />
          <Route
            path="/tasks/:id/edit"
            element={<Update />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
