import { MongoClient } from 'mongodb';
const client = new MongoClient("mongodb://127.0.0.1:27017");
export const db = client.db("assignment6")
export const connectdb = async () => {
    await client.connect()
    console.log("db Connected")
}