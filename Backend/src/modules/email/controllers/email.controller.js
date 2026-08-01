import asyncHandler from "../../../shared/helpers/asyncHandler.js";

import ApiResponse from "../../../shared/responses/ApiResponse.js";

import HTTP_STATUS from "../../../shared/constants/httpStatus.js";

import { getProfile } from "../services/email.service.js";

import { sendEmail } from "../services/email.service.js";


const profile = asyncHandler(async (req, res) => {
  const data = await getProfile(req.user.id);

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      "Profile fetched successfully.",
      data
    )
  );
});


const send = asyncHandler(async (req, res) => {

    const data = await sendEmail(
        req.user.id,
        req.body
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            "Email sent successfully.",
            data
        )
    );

});

export { profile , send };