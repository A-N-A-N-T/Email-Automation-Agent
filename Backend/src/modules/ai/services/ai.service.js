import axios from "axios";
import { env } from "../../../config/env.js";

const generateEmail = async (token, payload) => {

    const response = await axios.post(
       
        `${env.AI_SERVICE_URL}/ai/generate-email`,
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
     generateEmail
};