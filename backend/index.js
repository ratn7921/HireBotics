import express from 'express';
import cookieParser from 'cookie-parser';
import Cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import userRoutes from './routes/user.route.js';
import companyRoutes from './routes/company.route.js';
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import postRoute from "./routes/post.route.js";
dotenv.config({});


const app = express();

app.get("/home", (req, res) => {
    return res.status(200).json({
        message: "Hello from the server",
        success: true
    });
});

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
}

app.use(Cors(corsOptions));

const PORT = process.env.PORT || 3000;

//api`s
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);
app.use("/api/v1/post", postRoute);



app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});

