import { validationResult } from "express-validator";
import ApiError from "../shared/errors/ApiError.js";
import HTTP_STATUS from "../shared/constants/httpStatus.js";

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      errors.array()[0].msg
    );
  }

  next();
};

export default validate;