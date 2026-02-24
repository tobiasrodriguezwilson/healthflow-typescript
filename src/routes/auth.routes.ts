import { Router } from 'express';
import { registrar, login } from '../controladores/UsuarioControlador.js';

const router = Router();

router.post('/registro', registrar);
router.post('/login', login);

export default router;
