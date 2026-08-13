import express from 'express';
import helmet from 'helmet';
import { healthRouter, calculatorRouter } from './routers/index.js'; 
import { logger, addTimestamp, errorHandler } from './middlewares/index.js';

const app = express();
const port = 3000;

app.use(helmet());

// Middlewares
app.use(express.json())
app.use(logger);
app.use(addTimestamp);

// Different routes
app.use('/health', healthRouter);
app.use('/calculator', calculatorRouter);

// Middleware to capture error
app.use(errorHandler);

app.listen(port, () =>{
    console.log(`Example app listening at http://localhost:${port}`);
});