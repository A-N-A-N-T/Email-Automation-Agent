import asyncHandler from "../../../shared/helpers/asyncHandler.js";
import * as sendService from "../services/send.service.js";

const sendEmail = asyncHandler(async (req, res) => {

    const token = req.cookies.accessToken;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required."
        });
    }

    const result = await sendService.sendEmail(
        token,
        req.body
    );

    return res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Email sent successfully.",
        data: result
    });

});

export {
    sendEmail
};