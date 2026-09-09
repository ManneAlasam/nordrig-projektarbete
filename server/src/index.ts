import express from 'express';
import './db/schema.js';
import { productsRouter } from './routes/products.js';

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
  res.send('NordRig server is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
