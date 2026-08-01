import asyncHandler from "../../../shared/helpers/asyncHandler.js";
import { env } from "../../../config/env.js";

import {
  generateGoogleAuthUrl,
  googleCallback,
} from "../services/google.service.js";

const connectGoogle = asyncHandler(async (req, res) => {
  const url = generateGoogleAuthUrl(req.user.id);

  return res.redirect(url);
});

const callback = asyncHandler(async (req, res) => {
  const { code, state } = req.query;

  await googleCallback(code,state);

return res.redirect(env.FRONTEND_URL + "/dashboard");
});

export {
  connectGoogle,
  callback,
};