import { Router } from "express";

import authenticate from "../../../middleware/auth.middleware.js";

import {
  register,
  login,
  me,
  logout
} from "../controllers/auth.controller.js";

import validate from "../../../middleware/validate.middleware.js";

import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validator.js";

const router = Router();

router.post(
  "/register",
  registerValidator,
  validate,
  register
);

router.post(
  "/login",
  loginValidator,
  validate,
  login
);

router.get(
  "/me",
  authenticate,
  me
);

router.post(
  "/logout",
  authenticate,
  logout
);

export default router;
