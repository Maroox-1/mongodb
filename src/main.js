import express from 'express'
import {connectdb} from "./DB/connection.js";
import collectionRouter from "./modules/collection/collection.controller.js";
import booksRouter from "./modules/books/books.controller.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import logsRouter from "./modules/logs/logs.controller.js";
const app = express()
app.use(express.json());
app.use("/collection", collectionRouter);
app.use("/books", booksRouter);
app.use("/logs" , logsRouter );

app.use(globalErrorHandler);

await connectdb();
app.listen(3000, () => console.log(`App running on port 3000`));