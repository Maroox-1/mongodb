import { db } from "../../DB/connection.js";

export const createBooks = async (req, res) => {
    await db.createCollection("books", {
        validator: {
            $jsonSchema: {

                required: ["title"],
                properties: { title: { bsonType: "string", minLength: 1 } }
            }
        }
    });
    return res.status(201).json({ ok: 1 });
};

export const createAuthor = async (req,res)=>{
    const result = await db.collection("authors").insertOne(req.body);
    return res.status(201).json(result);
}
export const createCappedLogs = async (req,res)=>{
    const result = await db.createCollection("logs",{
        capped: true,
        size : 1024*1024
    })
    return res.status(201).json({ok: 1 });
}
export const createBooksIndex = async (req,res)=>{
    const result = await db.collection("books").createIndex({title : 1 });
    return res.status(201).json(result);
}