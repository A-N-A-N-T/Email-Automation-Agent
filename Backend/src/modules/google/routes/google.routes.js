import { Router } from "express";

import {
  connectGoogle,
  callback,
} from "../controllers/google.controller.js";
import authenticate from "../../../middleware/auth.middleware.js";

const router = Router();

router.get("/connect",authenticate, connectGoogle);

router.get("/callback", callback);

export default router;