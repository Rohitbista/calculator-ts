import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) =>{
    res.send({message: 'Server is up and running'});
});