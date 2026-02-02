import { Request, Response } from 'express';
import { ClienteCreateDTO } from '../entities/clienteCreateDTO.js';
import { ClienteRepository } from '../repository/clienteRepository.js';

export class ClienteController {
    private clienteRepository;
    
    constructor() {
        this.clienteRepository = new ClienteRepository();
    }

    cadastrarCliente = async (req: Request, res: Response) => {
        const clienteData = req.body as ClienteCreateDTO;
        const novoCliente = await this.clienteRepository.cadastrarCliente(clienteData);
        res.status(201).json(novoCliente);
    }
}
