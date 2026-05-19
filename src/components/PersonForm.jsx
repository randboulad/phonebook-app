const PersonForm = ({
  onSubmit,
  name,
  number,
  onNameChange,
  onNumberChange
}) => {
  return (
    <form onSubmit={onSubmit}>
      <input
        value={name}
        onChange={onNameChange}
        placeholder="Enter name"
        style={inputStyle}
      />

      <input
        value={number}
        onChange={onNumberChange}
        placeholder="Enter number"
        style={inputStyle}
      />

      <button style={buttonStyle} type="submit">
        Add Contact
      </button>
    </form>
  )
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '15px',
  borderRadius: '8px',
  border: '1px solid #ccc'
}

const buttonStyle = {
  width: '100%',
  padding: '12px',
  background: '#4f46e5',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '16px'
}

export default PersonForm