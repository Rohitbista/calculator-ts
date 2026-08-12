import { Router } from 'express';
import type { Request } from 'express';

export const router = Router()

router.get('/', (req: Request, res) =>{
    res.send({message:'Simple calculator coming soon', timestamp: req.timestamp});
});

router.get('/:id', (req: Request, res) => {
    res.send({
        message: 'Get calculation by ID',
        timestamp: req.timestamp,
        id: req.params.id,
        result: 1,
    });
});