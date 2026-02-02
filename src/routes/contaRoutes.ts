import { Router } from "express";
import { ContaController } from "../controller/contaController.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { cadastroContaSchema } from "../validation/conta.schema.js";

const contaRouter = Router();
const contaController = new ContaController();

contaRouter.get("/extrato/:idConta", contaController.extrato);
contaRouter.post("/contas", validateBody(cadastroContaSchema), contaController.cadastrarConta);

export default contaRouter;