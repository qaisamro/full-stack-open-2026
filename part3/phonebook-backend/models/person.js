const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

if (url) {
  mongoose
    .connect(url)
    .then(() => {
      console.log('connected to MongoDB')
    })
    .catch(error => {
      console.log('error connecting to MongoDB:', error.message)
    })
} else {
  console.log(
    'MONGODB_URI is not set: starting without a database connection. ' +
      'Copy .env.example to .env and set MONGODB_URI to your MongoDB Atlas connection string.'
  )
}

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 3,
    required: true,
  },
  number: {
    type: String,
    minlength: 8,
    required: true,
    validate: {
      validator: value => /^\d{2,3}-\d+$/.test(value),
      message: props =>
        `${props.value} is not a valid phone number! ` +
        'The number must be of the form XX-XXXXXXX or XXX-XXXXXXX ' +
        'and at least 8 characters long.',
    },
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

module.exports = mongoose.model('Person', personSchema)
