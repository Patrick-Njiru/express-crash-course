import express from "express";
import path from "path";
import posts from "./routes/posts.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";
import { fileURLToPath } from "url";

const port = process.env.PORT || 8080;
const app = express();

// Get the directory name
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Body parse middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// logger middleware
app.use(logger);

// setup static folder
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/posts", posts);

// Error Handler -  should come beneath the routes
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => console.log("Server is running on port " + port));
