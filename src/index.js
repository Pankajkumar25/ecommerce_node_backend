import dotenv from "dotenv";

dotenv.config(); // Load variables from .env file

const config = {
  port: process.env.PORT || 5000,
  mongoURI: process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce",
  jwtSecret: process.env.JWT_SECRET || "your_jwt_secret",
};

export default config;
