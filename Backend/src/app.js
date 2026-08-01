import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";


import {env} from "./config/env.js";

import ApiResponse from "./shared/responses/ApiResponse.js";
import HTTP_STATUS from "./shared/constants/httpStatus.js";
import MESSAGES from "./shared/constants/messages.js";

import notFoundMiddleware from "./middleware/notFound.middleware.js";
import errorMiddleware from "./middleware/error.middleware.js";


//route imports
import authRoutes from "./modules/auth/routes/auth.routes.js";
import googleRoutes from "./modules/google/routes/google.routes.js";
import emailRoutes from "./modules/email/routes/email.routes.js";
import aiRoutes from "./modules/ai/routes/ai.routes.js";


const app = express();


// this helps to get the request successfully from frontend
const allowedOrigins = [
    env.CLIENT_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
];

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests with no origin (like mobile apps, curl, etc.)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true
    })
)

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended : true}))

app.use(cookieParser())

app.use(morgan("dev"));



app.get("/api/v1/health",(req,res) => {
    return res.status(HTTP_STATUS.OK).json(
      new ApiResponse(
      HTTP_STATUS.OK,
      MESSAGES.SERVER_RUNNING
    )
    );
});

app.use("/api/v1/auth",authRoutes);

app.use("/api/v1/google", googleRoutes);

app.use("/api/v1/email", emailRoutes);

app.use(
    "/api/v1/ai",
    aiRoutes
);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;