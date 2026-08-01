import { google } from "googleapis";

import oauth2Client from "../utils/oauthClient.js";

import User from "../../auth/models/user.model.js";

const SCOPES = [
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/userinfo.profile",
];

const generateGoogleAuthUrl = (userId) => {
    return oauth2Client.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: SCOPES,
        state: userId,
    });
};

const googleCallback = async (code,userId) => {
  const { tokens } = await oauth2Client.getToken(code);

  oauth2Client.setCredentials(tokens);

  const oauth2 = google.oauth2({
    auth: oauth2Client,
    version: "v2",
  });

  const { data } = await oauth2.userinfo.get();
  const user = await User.findById(userId);

  user.googleId = data.id;
  user.gmailEmail = data.email;
  user.avatar = data.picture;
  user.isGoogleConnected = true;

  if (tokens.refresh_token) {
    user.refreshToken = tokens.refresh_token;
  }

  await user.save();
    
  return user;
};

export {
  generateGoogleAuthUrl,
  googleCallback,
};