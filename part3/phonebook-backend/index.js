require('dotenv').config()
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const mongoose = require('mongoose')
const Person = require('./models/person')

const app = express()

app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

// Exercise 3.8: log the body of POST requests with a custom morgan token.
morgan.token('body', request =>
  request.method === 'POST' ? JSON.stringify(request.body) : ''
)
app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body')
)

const databaseAvailable = () => mongoose.connection.readyState === 1

const requireDatabase = (request, response, next) => {
  if (!databaseAvailable()) {
    return response.status(503).json({
      error:
        'database not connected: set MONGODB_URI to a MongoDB Atlas connection string',
    })
  }
  next()
}

app.get('/api/persons', requireDatabase, async (request, response) => {
  const persons = await Person.find({})
  response.json(persons)
})

app.get('/info', async (request, response) => {
  let countText = 'an unknown number of'
  if (databaseAvailable()) {
    const count = await Person.countDocuments({})
    countText = count
  }
  response.send(
    `<p>Phonebook has info for ${countText} people</p><p>${new Date()}</p>`
  )
})

app.get('/api/persons/:id', requireDatabase, async (request, response, next) => {
  try {
    const person = await Person.findById(request.params.id)
    if (person) {
      response.json(person)
    } else {
      response.status(404).end()
    }
  } catch (error) {
    next(error)
  }
})

app.delete(
  '/api/persons/:id',
  requireDatabase,
  async (request, response, next) => {
    try {
      await Person.findByIdAndDelete(request.params.id)
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  }
)

app.post('/api/persons', async (request, response, next) => {
  const { name, number } = request.body

  if (!name || !number) {
    return response.status(400).json({ error: 'name or number missing' })
  }

  const person = new Person({ name, number })

  // Run the schema validation before touching the database so invalid
  // input is rejected with 400 even if the database is unreachable.
  try {
    await person.validate()
  } catch (error) {
    return next(error)
  }

  if (!databaseAvailable()) {
    return response.status(503).json({
      error:
        'database not connected: set MONGODB_URI to a MongoDB Atlas connection string',
    })
  }

  try {
    const savedPerson = await person.save()
    response.json(savedPerson)
  } catch (error) {
    next(error)
  }
})

app.put('/api/persons/:id', requireDatabase, async (request, response, next) => {
  const { name, number } = request.body

  try {
    const updatedPerson = await Person.findByIdAndUpdate(
      request.params.id,
      { name, number },
      { new: true, runValidators: true, context: 'query' }
    )
    response.json(updatedPerson)
  } catch (error) {
    next(error)
  }
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
