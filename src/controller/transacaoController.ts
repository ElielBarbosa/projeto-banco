import { ITransacao, ITransferencia } from "../entities/IExtrato.js";
import { TransacaoRepository } from "../repository/transacaoRepository.js";
import { ContaRepository } from "../repository/contaRepository.js";
import { Request, Response } from 'express';

export class TransacaoController {
    private transacaoRepository: TransacaoRepository
    private contaRepository: ContaRepository

    constructor() {
        this.transacaoRepository = new TransacaoRepository();
        this.contaRepository = new ContaRepository();
    }

    transferir = async (req: Request, res: Response) => {
        const dadosTransferencia = req.body as ITransferencia;

        if (dadosTransferencia.idContaOrigem === dadosTransferencia.idContaDestino) {
            return res.status(400).json({ messager: "Não é possível transferir para sua própria conta" })
        }

        try {
            await this.transacaoRepository.cadastroTransacao(dadosTransferencia.idContaOrigem, dadosTransferencia.valor, "DEBITO");
            await this.transacaoRepository.cadastroTransacao(dadosTransferencia.idContaDestino, dadosTransferencia.valor, "CREDITO");

            this.contaRepository.transferencia(dadosTransferencia);


            res.json({ mesager: `Você transferiu ${dadosTransferencia.valor} para conta ${dadosTransferencia.idContaDestino}` }).status(201);
        } catch (error) {
            return res.json({ mesager: `Houve um problema no registro da transferência`, erro: error }).status(500);
        }

    }

    depositar = async (req: Request, res: Response) => {
        const dadosDeposito = req.body as ITransacao;

        try {
            await this.transacaoRepository.cadastroTransacao(dadosDeposito.idConta, dadosDeposito.valor, dadosDeposito.tipo);

            this.contaRepository.creditar(dadosDeposito);
            res.json({
                messager: `valor depositado: ${dadosDeposito.valor}`
            });
        } catch (error) {
            return res.json({ mesager: `Houve um problema no registro do depósito`, erro: error }).status(500);
        }

    }

    sacar = async (req: Request, res: Response) => {
        const dadosDeposito = req.body as ITransacao;

        try {
            await this.transacaoRepository.cadastroTransacao(dadosDeposito.idConta, dadosDeposito.valor, dadosDeposito.tipo);
            this.contaRepository.debitar(dadosDeposito);
            res.json({
                messager: `valor retirado: ${dadosDeposito.valor}`
            });
        } catch (error) {
            return res.json({ mesager: `Houve um problema no registro do saque`, erro: error }).status(500);
        }

    }

}













/*
    Iria fazer uma rota unica que, de acordo com o tipo da transacao,
reagiria de formas diferentes, mas achei que seria melhor separar para serara
as responsabilidade das funções.
*/

// transacao = async (req: Request, res: Response) => {
//     const { conta_id, tipo, valor } = req.body as Transacao;
//     const transacaoRegistrada = await this.transacaoRepository.cadastroTransacao(conta_id, valor, tipo);

//     if (tipo == 'DEBITO') {
//         this.contaRepository.debitar(conta_id, valor);
//         res.json({
//             messager: `valor depositado: ${valor}`
//         });
//     } else if (tipo == 'CREDITO') {
//         this.contaRepository.debitar(conta_id, valor);
//         res.json({
//             messager: `valor depositado: ${valor}`
//         });
//     }

//     res.json(transacaoRegistrada).status(201);

// }