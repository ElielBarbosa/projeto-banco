import { z } from 'zod';

export const cadastroClinteSchema = z.object({
    nome: z.string("id precisa ser um numero").min(6),
    email: z.string().min(3, "login deve ter pelo menos 3 caracteres").regex(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'O E-mail deve ser válido'
    ),
    cpf: z.string().regex(
        /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/,
        'CPF inválido'
    )
})

