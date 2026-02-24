import { Router } from 'express';
import { crearTurno, obtenerTurnos } from '../controladores/turno.controller.js';

const router = Router();

router.post('/agendar', crearTurno);
router.get('/listar', obtenerTurnos);

export default router;