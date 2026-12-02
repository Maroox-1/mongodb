import {Router} from "express";
import {addLog} from "./logs.service.js";

const router = Router();
router.post("/", addLog);
export default router;