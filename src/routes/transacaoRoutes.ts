import { Router } from "express";
import { TransacaoController } from "../controller/transacaoController.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { depositioSchema, saqueSchema, transferenciaSchema } from "../validation/transacao.schema.js";

const transacaoRouter = Router();
const transacaoController = new TransacaoController();

transacaoRouter.post("/deposito", validateBody(depositioSchema), transacaoController.depositar);
transacaoRouter.post("/saque", validateBody(saqueSchema), transacaoController.sacar);
transacaoRouter.post("/transferencia", validateBody(transferenciaSchema), transacaoController.transferir);

export default transacaoRouter;