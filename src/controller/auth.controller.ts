import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { ClienteRepository } from "../repository/clienteRepository.js";

const clienteRepository = new ClienteRepository();

export class AuthController {
    login = async (req: Request, res: Response) => {
        const { email } = req.body;

        const cliente = await clienteRepository.findClienteId(email);
        console.log(cliente.id)
        if (!cliente) {
            return res.status(401).json({ message: "Login ou senha invalidos." });
        }

        const secret = process.env.JWT_SECRET as string;

        const token = jwt.sign(
            {
                userId: cliente.id,
                email: cliente.email,
            },
            secret,
            {
                expiresIn: "1h",
            }
        );

        return res.json({
            token,
        });
    }
}


