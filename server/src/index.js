import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes/main.routes.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// Rutas

app.use(routes);



// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});


//export default app;
