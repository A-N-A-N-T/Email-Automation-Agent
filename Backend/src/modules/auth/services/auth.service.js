import User from "../models/user.model.js";

import ApiError from "../../../shared/errors/ApiError.js";
import HTTP_STATUS from "../../../shared/constants/httpStatus.js";

import hashPassword from "../../../shared/utils/hashPassword.js";
import comparePassword from "../../../shared/utils/comparePassword.js";
import generateToken from "../../../shared/utils/generateToken.js";

const registerUser = async ({ fullName, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(
      HTTP_STATUS.CONFLICT,
      "User already exists."
    );
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const userObject = user.toObject({ versionKey: false });
  delete userObject.password;
  delete userObject.refreshToken;

  return userObject;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      "Invalid email or password."
    );
  }

  const isPasswordMatched = await comparePassword(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    throw new ApiError(
      HTTP_STATUS.UNAUTHORIZED,
      "Invalid email or password."
    );
  }

  const token = generateToken({
    id: user._id,
  });

  const userObject = user.toObject({ versionKey: false });
  delete userObject.password;
  delete userObject.refreshToken;

  return {
    token,
    user: userObject,
  };
};

export { registerUser, loginUser };