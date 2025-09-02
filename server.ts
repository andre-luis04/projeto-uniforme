import app from "./src/app.js";

const PORTA = 6969;

app.listen(PORTA, () => {
  console.log(`Servidor executando em http://localhost:${PORTA}`);
});