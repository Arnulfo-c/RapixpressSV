const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const conectarDB = require("./config/database");

dotenv.config();
conectarDB();

const app = express();
app.use(cors());
app.use(express.json());

//Rutas
app.use("/api/clientes", require("./routers/cliente.routers"));
app.use("/api/envios", require("./routers/envio.routers"));

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
})