import React, { useState, useEffect } from 'react'
import * as service from './services/persons'
import Notification from './components/Notification.jsx'
import PersonForm from './components/PersonForm.jsx'
import Persons from './components/Persons.jsx'

const App = () => {
	const [persons, setPersons] = useState([])
	const [newName, setNewName] = useState('')
	const [newNumber, setNewNumber] = useState('')
	const [message, setMessage] = useState(null)
	const [msgType, setMsgType] = useState('success')

	useEffect(() => {
		service.getAll().then(data => setPersons(data))
	}, [])

	const handleAdd = e => {
		e.preventDefault()
		const trimmedName = newName.trim()
		const trimmedNumber = newNumber.trim()
		if (!trimmedName || !trimmedNumber) return

		const existing = persons.find(p => p.name === trimmedName)
		if (existing) {
			if (
				window.confirm(
					`${trimmedName} is already added, replace the old number?`
				)
			) {
				const updated = { ...existing, number: trimmedNumber }
				service
					.update(existing.id, updated)
					.then(returned => {
						setPersons(ps => ps.map(p => (p.id === returned.id ? returned : p)))
						setMessage(`Updated ${returned.name}`)
						setMsgType('success')
						setTimeout(() => setMessage(null), 5000)
					})
					.catch(err => {
						setMessage(`Information of ${trimmedName} has already been removed`)
						setMsgType('error')
						setTimeout(() => setMessage(null), 5000)
						setPersons(ps => ps.filter(p => p.id !== existing.id))
					})
			}
			return
		}

		if (persons.some(p => p.number === trimmedNumber)) {
			alert(`${trimmedNumber} is already added to phonebook`)
			return
		}

		const newPerson = { name: trimmedName, number: trimmedNumber }
		service
			.create(newPerson)
			.then(returned => {
				setPersons(ps => [...ps, returned])
				setMessage(`Added ${returned.name}`)
				setMsgType('success')
				setTimeout(() => setMessage(null), 5000)
			})
			.catch(err => {
				setMessage(`Error: ${err.response.data.error}`)
				setMsgType('error')
				setTimeout(() => setMessage(null), 5000)
			})

		setNewName('')
		setNewNumber('')
	}

	const handleDelete = id => {
		const person = persons.find(p => p.id === id)
		if (!window.confirm(`Delete ${person.name}?`)) return
		service.remove(id).then(() => setPersons(ps => ps.filter(p => p.id !== id)))
	}

	return (
		<div>
			<h2>Phonebook</h2>
			<Notification message={message} type={msgType} />
			<PersonForm
				onSubmit={handleAdd}
				name={newName}
				setName={setNewName}
				number={newNumber}
				setNumber={setNewNumber}
			/>
			<h2>Numbers</h2>
			<Persons list={persons} onDelete={handleDelete} />
		</div>
	)
}

export default App
