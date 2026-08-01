import asyncHandler from "../../../shared/helpers/asyncHandler.js";

import ApiResponse from "../../../shared/responses/ApiResponse.js";

import HTTP_STATUS from "../../../shared/constants/httpStatus.js";

import ApiError from "../../../shared/errors/ApiError.js";

import User from "../models/user.model.js";

import {
  registerUser,
  loginUser,
} from "../services/auth.service.js";

const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  return res.status(HTTP_STATUS.CREATED).json(
    new ApiResponse(
      HTTP_STATUS.CREATED,
      "User registered successfully.",
      user
    )
  );
});

const login = asyncHandler(async (req, res) => {
  const { token, user } = await loginUser(req.body);

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      "Login successful.",
      user
    )
  );
});

const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      "User not found."
    );
  }

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      "User authenticated.",
      user
    )
  );
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      "Logged out successfully."
    )
  );
});

export {
  register,
  login,
  me,
  logout,
};
