import { Router } from "express";
import { AuthController } from "../controller/auth.controller.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { loginSchema } from "../validation/login.schema.js";

const authController = new AuthController();
export const authRoutes = Router();

authRoutes.post("/login", validateBody(loginSchema), authController.login);