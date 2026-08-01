import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

import ApiError from "../shared/errors/ApiError.js";

import HTTP_STATUS from "../shared/constants/httpStatus.js";

const authenticate = (req, res, next) => {
  const token =
    req.cookies.accessToken ||
    req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return next(
      new ApiError(
        HTTP_STATUS.UNAUTHORIZED,
        "Authentication required."
      )
    );
  }

  try {
    const decoded = jwt.verify(
      token,
      env.JWT_SECRET
    );

    req.user = decoded;

    next();
  } catch (error) {
    next(
      new ApiError(
        HTTP_STATUS.UNAUTHORIZED,
        "Invalid or expired token."
      )
    );
  }
};

export default authenticate;