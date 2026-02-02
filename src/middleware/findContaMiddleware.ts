import { NextFunction, Request, Response } from "express";
import { ContaRepository } from "../repository/contaRepository.js";


const contaRepository = new ContaRepository();

export const verificarConta = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (req.body.idConta) {
            const body = req.body;
            const conta = await contaRepository.verificarContaExistente(Number(body.idConta));

            if (!conta) {
                return res.status(404).json({ mensagem: "Conta não existe" });
            }

            return next();
        }

        const body = req.body;
        const contaDestino = await contaRepository.verificarContaExistente(Number(body.idContaDestino));

        if (!contaDestino) {
            return res.status(404).json({ mensagem: "Conta de destino não existe" })
        }

        return next();

    } catch (error) {
        return res.status(500).json({
            message: "Erro ao verificar conta",
        });
    }

}

