import { Router } from 'express';
import type { Request } from 'express';

export const router = Router();

router.get('/', (req: Request, res) =>{
    res.send({message: 'Server is up and running', timestamp: req.timestamp});
});