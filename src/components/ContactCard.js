function ContactCard({ contact, index, onEdit, setContacts }) {
  const deleteContact = () => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setContacts((prev) => prev.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="contact-card">
      <h3>{contact.name}</h3>
      <p>Email: {contact.email}</p>
      <p>Phone: {contact.phone}</p>
      {contact.company && <p>Company: {contact.company}</p>}

      <div className="card-actions">
        <button className="btn btn-edit" onClick={() => onEdit(index)}>
          Edit
        </button>
        <button className="btn btn-delete" onClick={deleteContact}>
          Delete
        </button>
      </div>
    </div>
  );
}



export default ContactCard;

