const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3000;
const mongoUrl = process.env.MONGO_URL || 'mongodb://admin:passwort@mongo:27017/meine_datenbank?authSource=admin';

app.use(express.json());

app.get('/', async (req, res) => {
    try {
        const client = await MongoClient.connect(mongoUrl);
        const db = client.db();
        const collections = await db.listCollections().toArray();
        await client.close();
        res.json({
            message: 'Node.js + MongoDB läuft!',
            collections: collections.map(c => c.name)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server läuft auf Port ${port}`);
});
