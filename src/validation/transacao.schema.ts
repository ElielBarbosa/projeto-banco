import { z } from 'zod';

export const depositioSchema = z.object({
    idConta: z.number("id precisa ser um numero").int(),
    valor: z.coerce.number().positive()
})

export const saqueSchema = z.object({
    idConta: z.number("id precisa ser um numero").int(),
    valor: z.coerce.number().positive()
})
export const transferenciaSchema = z.object({
    idContaOrigem: z.number("id precisa ser um numero").int(),
    idContaDestino: z.number("id precisa ser um numero").int(),
    valor: z.coerce.number().positive()
})