import {db} from "../../DB/connection.js"

export const addBook = async (req,res)=>{
    const result = await db.collection("books").insertOne(req.body);
    return res.status(201).json(result);
}
export const addManyBooks = async (req, res) => {
    const result = await db.collection("books").insertMany(req.body);
    return res.status(201).json(result);
};

export const updateBook = async (req,res)=>{
    const{title} = req.params;
    const result = await db.collection("books").updateOne(
    {title} , {$set: {year : 2022}},
    )
    res.status(201).json(result);
}
export const findBookWithTitle = async (req,res)=>{
    const{title} = req.query;
    const result = await db.collection("books").findOne({title});
    return res.status(201).json(result);
}
export const findBooksByDate = async (req,res)=>{
    const {from , to } = req.query;
    const result = await db.collection("books").find({
        year:{$gte: Number(from) ,$lte: Number(to)} }).toArray();
        res.status(201).json(result);
}
export const findBooksByGenre = async (req,res)=>{
    const {genre} = req.query;
    const result = await db.collection("books").find({genre:genre}).toArray();
    ;
    res.status(201).json(result);
}
export const skipLimitBooks = async (req,res)=>{
    const result = await db.collection("books")
        .find({})
        .sort({year : -1})
        .skip(2)
        .limit(3)
        .toArray()

    res.status(201).json(result);
}

export const excludeGenres = async (req,res)=>{
    const result = await db.collection("books")
        .find({genre:{$nin : ["Horror", "Science Fiction"]}}).toArray();
        res.status(201).json(result);
}

export const deleteBeforeYear = async (req,res)=>{
    const {year} = req.query;
    const result = await db.collection("books").deleteMany({year:{$lt: Number(year)}})
    res.status(201).json(result);
}
export const aggregate1 = async (req,res)=>{
    const result = await db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } }
    ]).toArray();
    return res.status(201).json(result);
}
export const aggregate2 = async (req, res) => {
    const result = await db.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ]).toArray();

    return res.status(201).json(result);
};

export const aggregate3 = async (req, res) => {
    const result = await db.collection("books").aggregate([
        { $unwind: "$genres" },
        { $project: { _id: 0, title: 1, genres: 1 } }
    ]).toArray();

    return res.status(200).json(result);
};
export const aggregate4 = async (req, res) => {
    const result = await db.collection("books").aggregate([
        {
            $lookup: {
                from: "logs",
                localField: "_id",
                foreignField: "book_id",
                as: "logs"
            }
        }
    ]).toArray();

    return res.status(200).json(result);
};