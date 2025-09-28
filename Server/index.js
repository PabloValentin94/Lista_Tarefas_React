import cors from "cors";
import express from "express";
import routes from "./routes/routes.js";

const serverPort = 5000;

const server = new express();

// Middleware para análise do conteúdo (Body) da requisição efetuada.

server.use(
    express.urlencoded({
        extended: true
    })
);

// Permitindo o tráfego de dados JSON.

server.use(express.json());

// Conectando-se ao Front-End.

server.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}));

// Configurações do ambiente do servidor.

server.use("/api", routes);

server.listen(serverPort, (error) => {
    if (error) {
        console.error(error);
        
        return;
    }

    console.log(`Local: http://localhost:${serverPort}`);
});
