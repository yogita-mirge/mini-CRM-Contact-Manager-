import ContactCard from "./ContactCard";

function ContactList({ contacts, onEdit, setContacts }) {
  if (contacts.length === 0) {
    return <p className="empty">No contacts found</p>;
  }

  return (
    <>
      <h2 className="list-title">Contacts</h2>
      <div className="contact-grid">
        {contacts.map((c, i) => (
          <ContactCard
            key={i}
            contact={c}
            index={i}
            onEdit={onEdit}
            setContacts={setContacts}
          />
        ))}
      </div>
    </>
  );
}

export default ContactList;
