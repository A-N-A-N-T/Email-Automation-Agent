import { Router } from "express";

import authenticate from "../../../middleware/auth.middleware.js";

import { profile, send } from "../controllers/email.controller.js";

import validateRequest from "../../../middleware/validate.middleware.js"
import { sendEmailValidation } from "../validator/email.validator.js";

const router = Router();

router.get(
  "/profile",
  authenticate,
  profile
);

router.post(
    "/send",
    authenticate,
    sendEmailValidation,
    validateRequest,
    send
);
export default router;