import ContactItem from "./ContactItem";

function ContactList({ contacts, handleDelete }) {
  return (
    <ul>
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} handleDelete={handleDelete}/>
      ))}
    </ul>
  );
}

export default ContactList;