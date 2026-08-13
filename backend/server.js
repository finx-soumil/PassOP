const express = require('express')
const app = express()
const port = 3000
const dotenv = require('dotenv')
const bodyparser = require('body-parser')
const cors = require('cors')

app.use(bodyparser.json())
app.use(cors())
dotenv.config()

console.log(process.env.MONGO_URI)

const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'PassOP';

async function startServer() {

    await client.connect();
    console.log("Connected to MongoDB");

    app.get('/', async (req, res) => {
        const db = client.db(dbName);
        const collection = db.collection('passOP');

        const findResult = await collection.find({}).toArray();

        res.json(findResult);
    });

    app.post('/', async (req, res) => {
        const password=req.body
        const db = client.db(dbName);
        const collection = db.collection('passOP');

        const findResult = await collection.insertOne(password);

        res.send({success:true,result:findResult})
    });

    app.delete('/', async (req, res) => {
        const password=req.body
        const db = client.db(dbName);
        const collection = db.collection('passOP');

        const findResult = await collection.deleteOne(password);

        res.send({success:true,result:findResult})
    });

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`)
    })
}

startServer();