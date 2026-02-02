import clienteRouter from "./routes/clienteRoutes.js";
import contaRouter from "./routes/contaRoutes.js";
import transacaoRouter from "./routes/transacaoRoutes.js";
import cors from 'cors';
import express, { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { security } from "./middleware/security.middleware.js";
import { authRoutes } from "./routes/authRoutes.js";
import { verificarConta } from "./middleware/findContaMiddleware.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(authRoutes);
app.use(clienteRouter);
app.use(security);
app.use(contaRouter);
app.use(verificarConta);
app.use(transacaoRouter);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Dados inválidos",
      issues: err.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }

  console.error(err);
  return res.status(500).json({ message: "Erro interno" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});