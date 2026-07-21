import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import { config } from "./config.js";
import { router } from "./routes/route.js";

// Init express
const app = express();

let envConfigs = config();
// Initialize middleware
app.use(morgan(envConfigs.NODE_ENV === "development" ? "dev" : "combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

// Initialize routes
app.use("/", router);

app.listen(envConfigs.SERVICE_PORT, () => {
  console.log(`Server running on port ${envConfigs.SERVICE_PORT}`);
});
