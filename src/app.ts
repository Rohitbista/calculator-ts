import express from 'express';
import helmet from 'helmet';

const app = express();
const port = 3000;

app.use(helmet());

app.listen(port, () =>{
    console.log(`Example app listening at http://localhost:${port}`);
});