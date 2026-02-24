import { Request, Response } from 'express';
import pkg from '../generated/client/index.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

// Tu función original intacta
export const crearTurno = async (req: Request, res: Response) => {
    try {
        const { paciente, email, especialidad, fecha } = req.body;
        
        if (!paciente || !email || !especialidad || !fecha) {
            return res.status(400).json({ error: "Todos los campos son obligatorios" });
        }

        const nuevoTurno = await prisma.turno.create({
            data: { 
                paciente, 
                email, 
                especialidad, 
                fecha: new Date(fecha) 
            }
        });

        console.log("✅ Turno guardado:", nuevoTurno);
        res.status(201).json({ mensaje: "Turno agendado con éxito", id: nuevoTurno.id });
    } catch (error) {
        console.error("❌ Error en el controlador:", error);
        res.status(500).json({ error: "Error interno al guardar el turno" });
    }
};

// Agregamos esta para que los turnos APAREZCAN en la tabla
export const obtenerTurnos = async (req: Request, res: Response) => {
    try {
        const turnos = await prisma.turno.findMany({
            orderBy: { fecha: 'asc' }
        });
        res.json(turnos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los turnos" });
    }
};
