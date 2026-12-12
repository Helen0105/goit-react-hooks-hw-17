
import { useState, useEffect } from "react";
import "./App.css";
import { nanoid } from "nanoid";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import Filter from "./components/Filter";

function App() {
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts");

    return savedContacts ? JSON.parse(savedContacts) : [];
  });

  // const [name, setName] = useState("");

  // const [number, setNumber] = useState("");

  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  // const handleNameChange = (event) => {
  //   setName(event.target.value);
  // };

  // const handleSubmit = (name, number) => {
  //   const existingContact = contacts.find(
  //     (contact) => contact.name.toLowerCase() === name.toLowerCase(),
  //   );

  const addContact = (name, number) => {
    const existingContact = contacts.find(
      (contact) => contact.name.toLowerCase() === name.toLowerCase(),
    );

    if (existingContact) {
      alert(`${name} is already in contacts.`);
      return;
    }

    const newContact = {
      id: nanoid(),
      name: name,
      number: number,
    };

    setContacts([...contacts, newContact]);

    // setName("");

    // setNumber("");
  };

  const handleDelete = (contactId) => {
    setContacts(contacts.filter((contact) => contact.id !== contactId));
  };

  // const handleNumberChange = (event) => {
  //   setNumber(event.target.value);
  // };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <h1>Phonebook</h1>

      <ContactForm addContact={addContact} />

      <Filter filter={filter} handleFilterChange={handleFilterChange} />

      <ContactList
        contacts={filteredContacts}
        handleDelete={handleDelete}
      />
    </>
  );
}

export default App;
