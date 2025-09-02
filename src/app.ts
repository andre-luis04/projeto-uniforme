import express from "express";
import { AppDataSource } from "./config/DataSource";

const app = express();
app.use(express.json());

AppDataSource.initialize().then(() => {
  console.log("banco de dados conectado");
})
.catch((err) =>{
  console.error(err);
})


export default app;