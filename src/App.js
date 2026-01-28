import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState(
    JSON.parse(localStorage.getItem("contacts")) || []
  );
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("az");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = contacts
    .filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "az"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  return (
    <>
      <header className="header">
        <h1>Mini CRM</h1>
        <p>Contact Manager</p>
      </header>

      <main className="container">
        <ContactForm
          contacts={contacts}
          setContacts={setContacts}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
        />

        <div className="card controls-card">
          <input
            placeholder="Search by name..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setSortOrder(e.target.value)}>
            <option value="az">A–Z by name</option>
            <option value="za">Z–A by name</option>
          </select>
        </div>

        <ContactList
          contacts={filteredContacts}
          onEdit={setEditIndex}
          setContacts={setContacts}
        />
      </main>
    </>
  );
}

export default App;