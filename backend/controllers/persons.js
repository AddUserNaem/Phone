const router = require('express').Router()
const Person = require('../models/person')

router.get('/', (req, res, next) => {
	Person.find({})
		.then(persons => res.json(persons))
		.catch(next)
})

router.get('/:id', (req, res, next) => {
	Person.findById(req.params.id)
		.then(person => (person ? res.json(person) : res.status(404).end()))
		.catch(next)
})

router.post('/', (req, res, next) => {
	const { name, number } = req.body
	const person = new Person({ name, number })
	person
		.save()
		.then(saved => res.status(201).json(saved))
		.catch(next)
})

router.put('/:id', (req, res, next) => {
	const { name, number } = req.body
	Person.findByIdAndUpdate(
		req.params.id,
		{ name, number },
		{ new: true, runValidators: true, context: 'query' }
	)
		.then(updated => res.json(updated))
		.catch(next)
})

router.delete('/:id', (req, res, next) => {
	Person.findByIdAndRemove(req.params.id)
		.then(() => res.status(204).end())
		.catch(next)
})

module.exports = router
