const mongoose = require('mongoose')
const uniqueValidator = require('mongoose-unique-validator')
const { MONGODB_URI } = require('../utils/config')

mongoose.connect(MONGODB_URI)

const personSchema = new mongoose.Schema({
	name: { type: String, required: true, unique: true },
	number: { type: String, required: true },
})

personSchema.plugin(uniqueValidator)
personSchema.set('toJSON', {
	transform: (doc, ret) => {
		ret.id = ret._id.toString()
		delete ret._id
		delete ret.__v
	},
})

module.exports = mongoose.model('Person', personSchema)
