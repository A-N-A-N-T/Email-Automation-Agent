import api from "./api";

export const generateEmail = async (data) => {

    const response = await api.post(
        "/ai/generate-email",
        data
    );

    return response.data;
};

export const sendEmail = async (data) => {

    const response = await api.post(
        "/ai/send-email",
        data
    );

    return response.data;
};