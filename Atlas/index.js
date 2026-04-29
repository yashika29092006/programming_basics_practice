import { MongoClient } from "mongodb";

const url = "mongodb+srv://Yashika:Yashika2909@cluster0.rhwpu8l.mongodb.net/?appName=Cluster0"

const client = new MongoClient(url)

async function main() {
    try {
        await client.connect();
        console.log("Connected to MongoDB")
    }
    catch (error) {
        console.log(error)
    }
}

main();