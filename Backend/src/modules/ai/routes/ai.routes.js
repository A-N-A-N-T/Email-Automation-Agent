import { Router } from "express";

import authenticate from "../../../middleware/auth.middleware.js";

import { generateEmail } from "../controllers/ai.controller.js";

import { sendEmail } from "../controllers/send.controller.js";

const router = Router();

router.post(
    "/generate-email",
    authenticate,
    generateEmail
);


router.post(
    "/send-email",
    authenticate,
    sendEmail
)

export default router;