const Persons = ({ persons }) => {
  return (
    <div>
      {persons.map(person => (
        <div
          key={person.id}
          style={{
            background: '#f8fafc',
            padding: '12px',
            borderRadius: '10px',
            marginBottom: '10px',
            border: '1px solid #e2e8f0'
          }}
        >
          <strong>{person.name}</strong>
          <br />
          {person.number}
        </div>
      ))}
    </div>
  )
}

export default Persons