import { google } from "googleapis";

import oauth2Client from "./oauthClient.js";

const getGmailClient = (refreshToken) => {
  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });

  return google.gmail({
    version: "v1",
    auth: oauth2Client,
  });
};

export default getGmailClient;