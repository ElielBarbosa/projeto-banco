import { z } from 'zod';

export const cadastroContaSchema = z.object({
    clienteId: z.number("id precisa ser um numero").int().positive(),
    numeroConta: z.string(),
    saldo: z.number().positive()
});