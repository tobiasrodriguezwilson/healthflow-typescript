import { Request, Response } from 'express';
import pkg from '../generated/client/index.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const registrar = async (req: Request, res: Response) => {
    try {
        const { nombre, email, password } = req.body;
        await prisma.usuario.create({
            data: { nombre, email, password }
        });
        res.status(201).json({ mensaje: "Usuario creado con éxito" });
    } catch (error) {
        res.status(400).json({ error: "El email ya está registrado" });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const usuario = await prisma.usuario.findUnique({ where: { email } });

        if (usuario && usuario.password === password) {
            res.json({ mensaje: "Login correcto", nombre: usuario.nombre });
        } else {
            res.status(401).json({ error: "Email o contraseña incorrectos" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
};
