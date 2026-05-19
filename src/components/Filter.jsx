const Filter = ({ value, onChange }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        value={value}
        onChange={onChange}
        placeholder="Search contact..."
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          border: '1px solid #ccc'
        }}
      />
    </div>
  )
}

export default Filter