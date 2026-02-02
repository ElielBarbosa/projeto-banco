import { ClienteCreateDTO } from "../entities/clienteCreateDTO.js";
import { prisma } from "../prisma.js";
import type { Cliente } from "@prisma/client";

export class ClienteRepository {

    async cadastrarCliente(cliente: ClienteCreateDTO): Promise<Cliente> {
        return await prisma.cliente.create({
            data: cliente
        });
    }

    async findClienteId(email: string): Promise<Cliente> {
        const row = await prisma.$queryRaw`
            select * from public.cliente
            where email = ${email};
        ` as Cliente;

        return row;
    }
}
