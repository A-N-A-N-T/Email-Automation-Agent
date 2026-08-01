import ApiError from "../shared/errors/ApiError.js";

const notFoundMiddleware = (req, res, next) => {
  next(new ApiError(404, "Requested route not found."));
};

export default notFoundMiddleware;