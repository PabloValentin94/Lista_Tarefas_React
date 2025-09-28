import mongoose from "mongoose";

// Estabelecendo uma conexão com o MongoDB.

async function setup() {
    await mongoose.connect("mongodb://localhost:27017/lista_tarefas_react");
}

// Tratamento de possíveis erros da conexão.

setup().catch((error) => console.error(error));

export default mongoose;
