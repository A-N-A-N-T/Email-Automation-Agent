import { body } from "express-validator";

export const sendEmailValidation = [
  body("to")
    .isEmail()
    .withMessage("Recipient email is required."),

  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Subject is required."),

  body("body")
      .trim()
      .notEmpty()
      .withMessage("Email body is required."),
];