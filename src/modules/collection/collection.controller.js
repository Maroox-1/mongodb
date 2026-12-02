import {Router} from 'express';
import { createBooks, createAuthor,createCappedLogs ,createBooksIndex } from "./collection.service.js";
const router = Router()

router.post("/books", createBooks)
router.post("/authors", createAuthor);
router.post("/logs/capped", createCappedLogs);
router.post("/books/index", createBooksIndex);
export default router;