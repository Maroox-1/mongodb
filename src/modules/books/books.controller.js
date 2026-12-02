import { Router } from "express";
import {
    addBook, addManyBooks, updateBook, findBookWithTitle, findBooksByDate, findBooksByGenre,
    skipLimitBooks, excludeGenres, deleteBeforeYear, aggregate1, aggregate2, aggregate3,aggregate4
} from "./books.service.js";

const router = Router();

router.post("/", addBook);
router.post("/batch", addManyBooks);
router.patch("/:title", updateBook);
router.get("/title", findBookWithTitle);
router.get("/year", findBooksByDate);
router.get("/genre", findBooksByGenre);
router.get("/skip-limit", skipLimitBooks);
router.get("/exclude-genres", excludeGenres);
router.delete("/before-year", deleteBeforeYear);
router.get("/aggregate1", aggregate1);
router.get("/aggregate2", aggregate2);
router.get("/aggregate3", aggregate3);
router.get("/aggregate4", aggregate4);



export default router;