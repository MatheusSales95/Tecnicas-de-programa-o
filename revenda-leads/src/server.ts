import express from 'express';
import leadRoutes from './routes/leadRoutes';

const app = express();
app.use(express.json());
app.use('/api', leadRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));