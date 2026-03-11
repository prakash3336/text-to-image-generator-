import express from 'express';
import 'dotenv/config'; 
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import connectDB from './config/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

const PORT = process.env.PORT || 8081;
const app = express();

await connectDB();

// ✅ Body parsers (BOTH)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// ✅ Routes AFTER body parsers
app.use('/api/users', userRouter);
app.use('/api/image', imageRouter);

app.get('/', (req, res) => res.send('API is a running...'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
