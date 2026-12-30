// Exercise 3.12: command line tool for the phonebook database.
//
// Usage:
//   node mongo.js <mongodb-uri>                list all persons
//   node mongo.js <mongodb-uri> <name> <number>  add a person, then list all
//
// The first argument can also be just the Atlas password if the
// MONGODB_URI environment variable contains a <password> placeholder.

const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give the MongoDB URI (or password) as an argument')
  process.exit(1)
}

let url = process.argv[2]
if (!url.startsWith('mongodb')) {
  const template = process.env.MONGODB_URI || ''
  if (!template.includes('<password>')) {
    console.log(
      'set MONGODB_URI with a <password> placeholder, or pass the full URI'
    )
    process.exit(1)
  }
  url = template.replace('<password>', encodeURIComponent(url))
}

mongoose.set('strictQuery', false)
mongoose.connect(url)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

const listPersons = () => {
  Person.find({}).then(result => {
    console.log('phonebook:')
    result.forEach(person => {
      console.log(person.name, person.number)
    })
    mongoose.connection.close()
  })
}

if (process.argv.length === 3) {
  listPersons()
} else if (process.argv.length === 5) {
  const person = new Person({
    name: process.argv[3],
    number: process.argv[4],
  })

  person.save().then(() => {
    console.log(`added ${person.name} number ${person.number} to phonebook`)
    listPersons()
  })
} else {
  console.log('usage: node mongo.js <uri-or-password> [name number]')
  process.exit(1)
}
