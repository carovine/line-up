import express from 'express';

import { registerClinic , loginClinic} from '../controllers/clinicUserController.js';

const clinicUserRouter = express.Router();

clinicUserRouter.post('/register', registerClinic);

clinicUserRouter.post('/login', loginClinic);


export default clinicUserRouter;