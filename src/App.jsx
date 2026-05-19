import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

const baseUrl = "http://localhost:3000/persons";

function App() {
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get(baseUrl).then((res) => setPersons(res.data));
  }, []);

  const addPerson = (e) => {
    e.preventDefault();

    if (!name || !number) {
      alert("املئي البيانات");
      return;
    }

    const newPerson = { name, number };

    axios.post(baseUrl, newPerson).then((res) => {
      setPersons([...persons, res.data]);
      setName("");
      setNumber("");
    });
  };

  const handleDelete = (id) => {
    axios.delete(`${baseUrl}/${id}`).then(() => {
      setPersons(persons.filter((p) => p.id !== id));
    });
  };

  const filtered = persons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">📞 Phonebook</h1>

      <input
        className="search"
        placeholder="🔍 Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={addPerson} className="form">
        <input
          className="input"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          placeholder="Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <button className="btn" type="submit">
          ➕ Add Contact
        </button>
      </form>

      <div className="list">
        {filtered.length === 0 ? (
          <p className="empty">🚫 No contacts found</p>
        ) : (
          filtered.map((p) => (
            <div key={p.id} className="card">
              <div>
                <h3>{p.name}</h3>
                <p>{p.number}</p>
              </div>

              <button
                className="deleteBtn"
                onClick={() => handleDelete(p.id)}
              >
                ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;