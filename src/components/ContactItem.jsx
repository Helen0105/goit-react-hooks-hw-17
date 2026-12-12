function ContactItem({ contact, handleDelete }) {
  return (
    <li>
      {contact.name}: {contact.number}
      <button type="button" onClick={() => handleDelete(contact.id)}>  Delete</button>
    </li>
  );
}

export default ContactItem;