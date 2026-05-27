import express from "express";
import { listVehicles, createVehicles, deleteVehicles, updateVehicles } from "./src/controllers/vehicles.js";

const app = express()

const PORT = 3000

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");

  res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE");

  res.header(
    "Access-Control-Allow-Headers",
    "X-PINGOTHER, Content-Type, Authorization",
  );

  next();
});

app.use(express.json())

app.get("/vehicles", listVehicles)
app.post("/vehicles", createVehicles)
app.put("/vehicles/:id", updateVehicles)
app.delete("/vehicles/:id", deleteVehicles)

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});