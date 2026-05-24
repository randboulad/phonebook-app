import { useState, useEffect } from 'react'
import axios from 'axios'

import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Countries from './Countries'

function App() {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const handleNumberChange = (event) => {
    const value = event.target.value

    if (/^[0-9]*$/.test(value)) {
      setNewNumber(value)
    }
  }

  const addPerson = (event) => {
    event.preventDefault()

    if (newName.trim() === '' || newNumber.trim() === '') {
      alert('Please fill all fields')
      return
    }

    const existingPerson = persons.find(
      person =>
        person.name.toLowerCase() ===
        newName.toLowerCase()
    )

    if (existingPerson) {
      const confirmUpdate = window.confirm(
        `${newName} already exists. Do you want to update the number?`
      )

      if (confirmUpdate) {
        const updatedPersons = persons.map(person =>
          person.id === existingPerson.id
            ? { ...person, number: newNumber }
            : person
        )

        setPersons(updatedPersons)

        alert('Number updated successfully')
      }

      setNewName('')
      setNewNumber('')
      return
    }

    const personObject = {
      id: String(persons.length + 1),
      name: newName,
      number: newNumber
    }

    setPersons(persons.concat(personObject))

    setNewName('')
    setNewNumber('')
  }

  const personsToShow = filter
    ? persons.filter(person =>
        person.name
          .toLowerCase()
          .includes(filter.toLowerCase())
      )
    : persons

  return (
    <div
      style={{
        backgroundColor: '#f4f4f4',
        minHeight: '100vh',
        padding: '30px',
        fontFamily: 'Arial'
      }}
    >
      <div
        style={{
          maxWidth: '500px',
          margin: 'auto',
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}
      >
        <h1 style={{ textAlign: 'center' }}>
          📱 Phonebook App
        </h1>

        <Filter
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        />

        <h2>Add Contact</h2>

        <PersonForm
          onSubmit={addPerson}
          name={newName}
          number={newNumber}
          onNameChange={(e) =>
            setNewName(e.target.value)
          }
          onNumberChange={handleNumberChange}
        />

        <h2>Contacts</h2>

        <Persons persons={personsToShow} />

        <Countries />
      </div>
    </div>
  )
}

export default App