import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';

import clinicUserRouter from './routes/clinicUserRoute.js';

const app = express();
app.use(cors());
app.use(bodyParser.json());
dotenv.config();

app.use('/api/clinic/', clinicUserRouter);

const port = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', message: 'Hello World!' });
});

app.use(bodyParser.json());

const mongoURI = process.env.MONGO_URI;

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server.js running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

export default app;
// app.listen(port, () => {
//   console.log(`Server.js running at http://localhost:${port}`);
// });
