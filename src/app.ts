import express from 'express';
import helmet from 'helmet';
import { healthRouter } from './routers/index.js'; 

const app = express();
const port = 3000;

app.use(helmet());

app.use('/health', healthRouter);

app.listen(port, () =>{
    console.log(`Example app listening at http://localhost:${port}`);
});