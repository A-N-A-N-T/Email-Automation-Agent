import User from "../../auth/models/user.model.js"
import getGmailClient from "../../google/utils/gmailClient.js";
import ApiError from "../../../shared/errors/ApiError.js";
import HTTP_STATUS from "../../../shared/constants/httpStatus.js";

const getProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      "User not found."
    );
  }

  if (!user.isGoogleConnected || !user.refreshToken) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      "Google account is not connected."
    );
  }

  const gmail = getGmailClient(user.refreshToken);

  const response = await gmail.users.getProfile({
    userId: "me",
  });

  return response.data;
};


const sendEmail = async (userId, payload) => {
  const user = await User.findById(userId);

  if (!user || !user.refreshToken) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      "Google account not connected."
    );
  }

  const gmail = getGmailClient(user.refreshToken);

  const email = [
    `To: ${payload.to}`,
    `Subject: ${payload.subject}`,
    "",
    payload.body, 
  ].join("\n");

  const encodedMessage = Buffer.from(email)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedMessage,
    },
  });

  return response.data;
};

export { getProfile , sendEmail };