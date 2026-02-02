import { ContaCreateDTO } from "../entities/contaCreateDTO.js";
import { ITransacao, ITransferencia } from "../entities/IExtrato.js";
import { prisma } from "../prisma.js";
import type { conta } from "@prisma/client";

export class ContaRepository {

    async cadastrarConta(conta: ContaCreateDTO): Promise<conta> {
        const row = await prisma.conta.create({
            data: {
                numero: conta.numeroConta,
                cliente_id: conta.clienteId,
                saldo: conta.saldo
            }
        });

        return row;
    }

    async verificarContaExistente(id_conta: number): Promise<conta[] | null> {
        const row = await prisma.$queryRaw`
            select * from public.conta
            where id = ${id_conta};
        ` as conta[];

        if (row.length == 0) {
            return null
        }
        return row;
    }

    async creditar(dadosDeposito: ITransacao): Promise<conta> {
        const { idConta, valor } = dadosDeposito as ITransacao;
        return await prisma.conta.update({
            where: { id: idConta },
            data: {
                saldo: {
                    increment: valor
                }
            },
        });
    }
    async debitar(dadosSaque: ITransacao): Promise<conta> {
        const { idConta, valor } = dadosSaque as ITransacao;

        return await prisma.conta.update({
            where: { id: idConta },
            data: {
                saldo: {
                    decrement: valor
                }
            },
        });
    }

    async transferencia(dadosTransferencia: ITransferencia): Promise<void> {
        const { idContaDestino, idContaOrigem, valor } = dadosTransferencia;

        prisma.conta.update({
            where: { id: idContaOrigem },
            data: {
                saldo: {
                    decrement: valor
                }
            }
        });
        prisma.conta.update({
            where: { id: idContaDestino },
            data: {
                saldo: {
                    increment: valor
                }
            }
        });
    }
}
