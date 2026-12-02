import { ObjectId } from "mongodb";
import { db } from "../../DB/connection.js";

export const addLog = async (req, res) => {
    const { book_id, action } = req.body;
    const result = await db.collection("logs").insertOne({
        book_id: new ObjectId(book_id),
        action
    });
    return res.status(201).json(result);
}