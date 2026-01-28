import { useEffect, useState } from "react";

function ContactForm({ contacts, setContacts, editIndex, setEditIndex }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (editIndex !== null) {
      setForm(contacts[editIndex]);
    }
  }, [editIndex, contacts]);

  const handleSubmit = () => {
    const { name, email, phone } = form;

    if (!name || !email || !phone) {
      setError("Full Name, Email and Phone are required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (editIndex !== null) {
      const updated = [...contacts];
      updated[editIndex] = form;
      setContacts(updated);
      setEditIndex(null);
    } else {
      setContacts([...contacts, form]);
    }

    setForm({ name: "", email: "", phone: "", company: "" });
    setError("");
  };

  return (
    <section className="card form-card">
      <h2>{editIndex !== null ? "Update Contact" : "Add Contact"}</h2>
      <p className="error">{error}</p>

      <div className="form-grid">
        {["name", "email", "phone", "company"].map((field) => (
          <input
            key={field}
            placeholder={
              field === "company"
                ? "Company (optional)"
                : field.replace(/^\w/, (c) => c.toUpperCase()) + " *"
            }
            value={form[field]}
            onChange={(e) =>
              setForm({ ...form, [field]: e.target.value })
            }
          />
        ))}
      </div>

      <button className="primary-btn" onClick={handleSubmit}>
        Save Contact
      </button>
    </section>
  );
}

export default ContactForm;
  