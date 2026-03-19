import express from 'express';

import { registerClinic } from '../controllers/clinicController.js';

const clinicRouter = express.Router();

clinicRouter.post('/register', registerClinic);

export default clinicRouter;