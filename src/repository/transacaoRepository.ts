import { ITransacao } from "../entities/IExtrato.js";
import { prisma } from "../prisma.js";
import type { transacao } from "@prisma/client";



export class TransacaoRepository {
    constructor() { }

    async cadastroTransacao(idConta: number, valor: number, tipo: string): Promise<transacao> {
        const rows = await prisma.transacao.create({
            data: {
                tipo: tipo,
                valor: valor,
                conta_id: idConta,
            }
        })

        return rows;
    }

    async extrato(id: number): Promise<transacao[]> {
        const rows = await prisma.$queryRaw`
            select * from public.transacao 
            where conta_id = ${id} limit 20;
        ` as transacao[];

        if (rows.length == 0) {
            return [];
        }

        return rows;
    }


}