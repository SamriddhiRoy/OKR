import express from 'express';
import cors from 'cors';
import goalsRouter from './routes/goals.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
	res.json({ status: 'ok' });
});

app.use('/api/goals', goalsRouter);

app.use((err, _req, res, _next) => {
	console.error(err);
	res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
	console.log(`OKR server running on http://localhost:${PORT}`);
});


