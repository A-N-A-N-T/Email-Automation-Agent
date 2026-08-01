import axios from "axios";
import { env } from "../../../config/env.js";

const sendEmail = async (token, payload) => {

    const response = await axios.post(
        `${env.AI_SERVICE_URL}/ai/send-email`,
        payload,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export {
   sendEmail
}