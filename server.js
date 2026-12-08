import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';


import testRoutes from './routes/testRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { toNodeHandler } from 'better-auth/node';
// import requireAuth from './middleware/requireAuth.js';


dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;



const startServer = async () => {
  try {
    1.
    await connectDB();
    2.
    const auth = createAuth();
    app.locals.auth = auth;
    3.
    app.use(cors({
      origin:process.env.CLIENT_URL,
      credentials:true,
    }))
    4.
    app.all('/api/auth/*splat', toNodeHandler(auth));
    5.
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    6.
    app.use('/api', testRoutes);
    app.use('/api/tasks', taskRoutes);
    7.
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    })
  }
  catch (error) {
    console.log('Error in starting server', error.message);
    process.exit(1);
  }
}

startServer();
