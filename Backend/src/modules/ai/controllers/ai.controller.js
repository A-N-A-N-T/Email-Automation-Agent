import asyncHandler from "../../../shared/helpers/asyncHandler.js";
import * as aiService from "../services/ai.service.js";

const generateEmail = asyncHandler(async (req, res) => {

    try {

        console.log("========== AI CONTROLLER ==========");
        console.log("Authorization:", req.headers.authorization);
        console.log("Body:", req.body);

        const token = req.cookies.accessToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });
        }

        const result = await aiService.generateEmail(
            token,
            req.body
        );

        console.log("========== AI RESPONSE ==========");
        console.log(result);

        return res.status(200).json({
            success: true,
            statusCode: 200,
            message: "Email generated successfully.",
            data: result
        });

    } catch (error) {

        console.log("========== AI CONTROLLER ERROR ==========");

        if (error.response) {

            console.log("Status:", error.response.status);
            console.log("Response:", error.response.data);

        } else {

            console.log(error);

        }

        console.log("========================================");

        throw error;

    }

});

export {
    generateEmail
};