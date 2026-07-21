import dotenv from "dotenv";

dotenv.config();

export const config = () => {
  return {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",
    SERVICE_PORT: process.env.SERVICE_PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || "development",
  };
};
