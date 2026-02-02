import { Request, Response } from 'express';
import { ContaRepository } from '../repository/contaRepository.js';
import { ContaCreateDTO } from '../entities/contaCreateDTO.js';
import { TransacaoRepository } from '../repository/transacaoRepository.js';


export class ContaController {
    private contaRepository: ContaRepository;
    private transacaoRepository: TransacaoRepository;

    constructor() {
        this.contaRepository = new ContaRepository();
        this.transacaoRepository = new TransacaoRepository();
    }

    cadastrarConta = async (req: Request, res: Response) => {
        const dadosNovaConta = req.body as ContaCreateDTO;
        const conta = await this.contaRepository.cadastrarConta(dadosNovaConta);

        res.json(conta).status(201);
    }


    extrato = async (req: Request, res: Response) => {
        const idConta = Number(req.params.idConta);

        const extrato = await this.transacaoRepository.extrato(idConta);
        res.json(extrato).status(200);

    }
}