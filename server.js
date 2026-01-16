import express from 'express'
import cors from 'cors'
import './loadEnv.js'
import { MongoClient } from 'mongodb'

const port = process.env.PORT || 5000
const app = express()

app.use(cors())
app.use(express.json())

const client = new MongoClient(process.env.ATLAS_URI)
let conn
try {
  conn = await client.connect()
  console.log('Successfully connected to MongoDB.')
} catch(e) {
  console.error(e)
}

let db = conn.db('mernapp')

// Get all items
app.get('/api/items', async (req, res) => {
  try {
    const items = await db.collection('items').find({}).toArray()
    res.json(items)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: e.message })
  }
})

// Create new item
app.post('/api/items', async (req, res) => {
  try {
    const newItem = {
      title: req.body.title,
      description: req.body.description,
      createdAt: new Date()
    }
    const result = await db.collection('items').insertOne(newItem)
    res.status(201).json(result)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: e.message })
  }
})

// Update item
app.put('/api/items/:id', async (req, res) => {
  try {
    const result = await db.collection('items').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: {
        title: req.body.title,
        description: req.body.description,
        updatedAt: new Date()
      }}
    )
    res.json(result)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: e.message })
  }
})

// Delete item
app.delete('/api/items/:id', async (req, res) => {
  try {
    const result = await db.collection('items').deleteOne({
      _id: new ObjectId(req.params.id)
    })
    res.json(result)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: e.message })
  }
})

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`)
})