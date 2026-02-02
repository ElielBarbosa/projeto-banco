import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().min(3, "login deve ter pelo menos 3 caracteres").regex(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'O E-mail deve ser válido'
    )
});

