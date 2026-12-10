import express from "express";
import router from "./routers/router.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";

const app = express();

app.use(logger);           // first, so every request is logged
app.use(express.json());
app.use(express.static("public"));

app.use(router);

app.use(notFound);

app.use(errorHandler);
export default app;