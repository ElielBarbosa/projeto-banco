import { Router } from "express";
import { ClienteController } from "../controller/clienteController.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { cadastroClinteSchema } from "../validation/cliente.schema.js";

const clienteRouter = Router();
const clienteController = new ClienteController();

clienteRouter.post("/clientes", validateBody(cadastroClinteSchema), clienteController.cadastrarCliente);

export default clienteRouter;